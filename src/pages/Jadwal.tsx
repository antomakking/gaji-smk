import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarClock, Upload, Link2, AlertTriangle, Save } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Modal, PageHeader, Select, Spinner, cn, fmtWaktu, run } from '../components/ui';
import { Tab } from './Kehadiran';
import { HARI } from '../shared/model';
import { cocokkanPegawai, lengkapiKode, parseJadwal, parseKodeGuru, sesiHari, sibukPada, type SlotJadwal } from '../shared/jadwal';

type Slot = SlotJadwal & { id?: string };
interface Meta { keterangan: string; sumber: string; kelas: string[]; kodeGuru: Record<string, { nama: string; mapel: string[]; pegawaiId: string | null }>; diperbarui?: string; oleh?: string }

export function useJadwal() {
  const [data, setData] = useState<{ meta: Meta | null; slot: Slot[] } | null>(null);
  const load = useCallback(() => {
    api('/jadwal').then(setData).catch(() => setData({ meta: null, slot: [] }));
  }, []);
  useEffect(load, [load]);
  return { data, reload: load };
}

export default function JadwalPage() {
  const { can, user, now } = useApp();
  const { data, reload } = useJadwal();
  const [tab, setTab] = useState<'guru' | 'kelas' | 'kosong' | 'kode'>('guru');
  const [impor, setImpor] = useState(false);
  const hariAda = useMemo(() => [...new Set((data?.slot || []).map((s) => s.hari))].sort(), [data]);

  return (
    <div>
      <PageHeader icon={CalendarClock} kicker="Guru & Staf" title="Jadwal Mengajar"
        desc={data?.meta ? `${data.meta.keterangan || 'Jadwal pelajaran'} · ${data.slot.length} jam-kelas · diperbarui ${fmtWaktu(data.meta.diperbarui)} oleh ${data.meta.oleh}` : 'Jadwal pelajaran dari Google Sheets. Dipakai untuk melihat jam kosong dan mencari guru pengganti.'}
        actions={can('jadwal.manage') && <Button onClick={() => setImpor(true)}><Upload className="w-4 h-4" /> Impor dari Google Sheets</Button>} />
      {!data ? <Spinner /> : !data.slot.length ? (
        <Card className="p-8 text-center text-sm text-slate-600">
          Jadwal belum diimpor.{can('jadwal.manage') ? ' Unduh Google Sheets jadwal sebagai .xlsx (File → Download → Microsoft Excel), lalu klik "Impor dari Google Sheets".' : ' Hubungi Waka Kurikulum/Admin.'}
        </Card>
      ) : (
        <>
          <div className="flex gap-1 mb-4 border-b border-slate-200 overflow-x-auto">
            <Tab on={tab === 'guru'} onClick={() => setTab('guru')}>Per guru</Tab>
            <Tab on={tab === 'kelas'} onClick={() => setTab('kelas')}>Per kelas</Tab>
            <Tab on={tab === 'kosong'} onClick={() => setTab('kosong')}>Jam kosong guru</Tab>
            {can('jadwal.manage') && <Tab on={tab === 'kode'} onClick={() => setTab('kode')}>Kode guru</Tab>}
          </div>
          {tab === 'guru' && <PerGuru slot={data.slot} hariAda={hariAda} awal={user.pegawaiId || ''} />}
          {tab === 'kelas' && <PerKelas slot={data.slot} hariAda={hariAda} kelas={data.meta?.kelas || []} />}
          {tab === 'kosong' && <JamKosong slot={data.slot} hariAda={hariAda} hariAwal={new Date(`${now.tanggal}T00:00:00Z`).getUTCDay()} />}
          {tab === 'kode' && data.meta && <KodeGuru meta={data.meta} slot={data.slot} onSaved={reload} />}
        </>
      )}
      {impor && <Impor onClose={() => setImpor(false)} onSaved={() => { setImpor(false); reload(); }} />}
    </div>
  );
}

function Grid({ slot, hariAda, isi }: { slot: Slot[]; hariAda: number[]; isi: (hari: number, jamMulai: string) => React.ReactNode }) {
  // baris = gabungan semua jam (urut waktu) dari jadwal
  const jam = useMemo(() => {
    const m = new Map<string, { jamMulai: string; jamSelesai: string; jamKe: string }>();
    for (const s of slot) {
      const cur = m.get(s.jamMulai);
      if (!cur) m.set(s.jamMulai, { jamMulai: s.jamMulai, jamSelesai: s.jamSelesai, jamKe: s.jamKe });
      else if (!cur.jamKe && s.jamKe) cur.jamKe = s.jamKe;
    }
    return [...m.values()].sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));
  }, [slot]);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead><tr className="bg-slate-50 text-slate-500">
          <th className="px-2 py-2 text-left font-medium w-24">Jam</th>
          {hariAda.map((h) => <th key={h} className="px-2 py-2 text-left font-medium">{HARI[h]}</th>)}
        </tr></thead>
        <tbody>
          {jam.map((j) => (
            <tr key={j.jamMulai} className="border-t border-slate-100 align-top">
              <td className="px-2 py-1.5 text-slate-500 whitespace-nowrap">{j.jamKe ? <b className="text-slate-700">{j.jamKe}</b> : '·'} {j.jamMulai}–{j.jamSelesai}</td>
              {hariAda.map((h) => <td key={h} className="px-1.5 py-1">{isi(h, j.jamMulai)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PerGuru({ slot, hariAda, awal }: { slot: Slot[]; hariAda: number[]; awal: string }) {
  const { pegawai, namaPegawai } = useApp();
  const guru = useMemo(() => pegawai.filter((p) => slot.some((s) => s.pegawaiId === p.id)), [pegawai, slot]);
  const [id, setId] = useState(guru.some((g) => g.id === awal) ? awal : guru[0]?.id || '');
  const milik = slot.filter((s) => s.pegawaiId === id);
  const jpMinggu = new Set(milik.filter((s) => s.jamKe).map((s) => `${s.hari}|${s.jamMulai}`)).size;
  const jamAdaPerHari = (h: number) => new Set(slot.filter((s) => s.hari === h).map((s) => s.jamMulai));
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-3 p-4 border-b border-slate-100">
        <Select value={id} onChange={(e) => setId(e.target.value)} className="w-80">
          {guru.map((g) => <option key={g.id} value={g.id}>{g.nama}</option>)}
        </Select>
        <Badge color="brand">{jpMinggu} JP/minggu</Badge>
        <span className="text-xs text-slate-500">Sel kosong berwarna hijau = jam kosong (bisa diminta menjadi guru pengganti).</span>
      </div>
      {id ? (
        <Grid slot={slot} hariAda={hariAda} isi={(h, jm) => {
          const s = milik.filter((x) => x.hari === h && x.jamMulai === jm);
          if (s.length) return s.map((x) => (
            <div key={x.kelas} className={cn('rounded-md px-1.5 py-1 mb-0.5', x.jamKe ? 'bg-brand-100 text-brand-900' : 'bg-slate-100 text-slate-600')}>
              <b>{x.kelas}</b> <span className="block truncate max-w-40">{x.mapel || (x.jamKe ? '' : 'Kegiatan')}</span>
            </div>
          ));
          const adaPelajaran = slot.some((x) => x.hari === h && x.jamMulai === jm && x.jamKe);
          return jamAdaPerHari(h).has(jm) && adaPelajaran ? <div className="rounded-md px-1.5 py-1 bg-emerald-50 text-emerald-700">kosong</div> : null;
        }} />
      ) : <Empty>Belum ada guru yang tertaut ke jadwal.</Empty>}
      {id && <p className="px-4 py-2 text-[11px] text-slate-500 border-t border-slate-100">{namaPegawai(id)}</p>}
    </Card>
  );
}

function PerKelas({ slot, hariAda, kelas }: { slot: Slot[]; hariAda: number[]; kelas: string[] }) {
  const { namaPegawai } = useApp();
  const daftar = kelas.length ? kelas : [...new Set(slot.map((s) => s.kelas))];
  const [k, setK] = useState(daftar.find((x) => x.startsWith('10')) || daftar[0] || '');
  const milik = slot.filter((s) => s.kelas === k);
  return (
    <Card>
      <div className="flex items-center gap-3 p-4 border-b border-slate-100">
        <Select value={k} onChange={(e) => setK(e.target.value)} className="w-40">{daftar.map((x) => <option key={x}>{x}</option>)}</Select>
      </div>
      <Grid slot={slot} hariAda={hariAda} isi={(h, jm) => {
        const x = milik.find((s) => s.hari === h && s.jamMulai === jm);
        return x ? (
          <div className={cn('rounded-md px-1.5 py-1', x.jamKe ? 'bg-brand-50' : 'bg-slate-100')}>
            <span className="block truncate max-w-44 font-medium">{x.mapel || '—'}</span>
            <span className="text-slate-500">{x.pegawaiId ? namaPegawai(x.pegawaiId).split(',')[0] : x.kode}</span>
          </div>
        ) : null;
      }} />
    </Card>
  );
}

function JamKosong({ slot, hariAda, hariAwal }: { slot: Slot[]; hariAda: number[]; hariAwal: number }) {
  const { namaPegawai } = useApp();
  const [hari, setHari] = useState(hariAda.includes(hariAwal) ? hariAwal : hariAda[0]);
  const guru = useMemo(() => [...new Set(slot.map((s) => s.pegawaiId).filter(Boolean) as string[])], [slot]);
  const sesi = sesiHari(slot, hari).filter((s) => s.jamKe);
  return (
    <Card>
      <div className="flex items-center gap-2 p-4 border-b border-slate-100">
        {hariAda.map((h) => <Button key={h} size="sm" variant={h === hari ? 'primary' : 'secondary'} onClick={() => setHari(h)}>{HARI[h]}</Button>)}
      </div>
      <ul className="divide-y divide-slate-100">
        {sesi.map((s) => {
          const sibuk = sibukPada(slot, hari, s.jamMulai);
          const kosong = guru.filter((g) => !sibuk.has(g)).sort((a, b) => namaPegawai(a).localeCompare(namaPegawai(b)));
          return (
            <li key={s.key} className="px-4 py-2.5 flex flex-col md:flex-row gap-2">
              <span className="w-36 shrink-0 text-sm"><b>Jam ke-{s.jamKe}</b> <span className="text-slate-500">{s.jamMulai}–{s.jamSelesai}</span></span>
              <div className="flex flex-wrap gap-1">
                {kosong.length ? kosong.map((g) => <Badge key={g} color="green">{namaPegawai(g).split(',')[0]}</Badge>) : <span className="text-xs text-slate-400">Semua guru mengajar</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function KodeGuru({ meta, slot, onSaved }: { meta: Meta; slot: Slot[]; onSaved: () => void }) {
  const { pegawai } = useApp();
  const ubah = async (kode: string, pegawaiId: string) => {
    if (await run(() => api(`/jadwal/kode/${kode}`, { method: 'PUT', body: { pegawaiId: pegawaiId || null } }), `Kode ${kode} diperbarui.`)) onSaved();
  };
  return (
    <Card>
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs text-slate-500"><tr>{['Kode', 'Nama di jadwal', 'Mapel', 'JP/minggu', 'Data pegawai'].map((h) => <th key={h} className="text-left font-medium px-4 py-2">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-slate-100">
          {Object.entries(meta.kodeGuru).filter(([k]) => slot.some((s) => s.kode === k)).sort().map(([k, v]) => (
            <tr key={k}>
              <td className="px-4 py-2 font-mono font-semibold">{k}</td>
              <td className="px-4 py-2">{v.nama}</td>
              <td className="px-4 py-2 text-xs text-slate-500">{v.mapel.join(', ')}</td>
              <td className="px-4 py-2">{new Set(slot.filter((s) => s.kode === k && s.jamKe).map((s) => `${s.hari}|${s.jamMulai}`)).size}</td>
              <td className="px-4 py-2">
                <Select value={v.pegawaiId || ''} onChange={(e) => ubah(k, e.target.value)} className={cn('h-8 text-xs w-64', !v.pegawaiId && 'border-amber-400')}>
                  <option value="">— belum ditautkan —</option>
                  {pegawai.filter((p) => p.aktif).map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
                </Select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

/* --------------------------------- Impor --------------------------------- */

function Impor({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const { pegawai } = useApp();
  const [sheets, setSheets] = useState<{ sheet: string; data: unknown[][] }[] | null>(null);
  const [namaFile, setNamaFile] = useState('');
  const [sJadwal, setSJadwal] = useState('');
  const [sKode, setSKode] = useState('');
  const [peta, setPeta] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const baca = async (f: File) => {
    setErr('');
    setNamaFile(f.name);
    try {
      const { default: readXlsx } = await import('read-excel-file/browser');
      const all = (await readXlsx(f)) as any as { sheet: string; data: unknown[][] }[];
      setSheets(all);
      const j = all.find((x) => /new of all/i.test(x.sheet)) || all.find((x) => x.data.some((r) => String(r?.[0] ?? '').trim().toLowerCase() === 'waktu'));
      const k = all.find((x) => /^plan$/i.test(x.sheet)) || all.find((x) => x.data.some((r) => /kode/i.test(String(r?.[2] ?? ''))));
      setSJadwal(j?.sheet || all[0]?.sheet || '');
      setSKode(k?.sheet || '');
    } catch (e: any) {
      setErr(`File tidak dapat dibaca: ${e?.message || e}. Pastikan formatnya .xlsx.`);
    }
  };

  const hasil = useMemo(() => {
    if (!sheets || !sJadwal) return null;
    try {
      const j = parseJadwal(sheets.find((x) => x.sheet === sJadwal)!.data);
      const plan = sKode ? parseKodeGuru(sheets.find((x) => x.sheet === sKode)!.data) : {};
      const kode = lengkapiKode(j.slot, plan);
      const dipakai = [...new Set(j.slot.map((s) => s.kode))].sort();
      const otomatis: Record<string, string> = {};
      for (const k of dipakai) otomatis[k] = (kode[k] && cocokkanPegawai(kode[k].nama, pegawai)) || '';
      return { ...j, kode, dipakai, otomatis, error: '' };
    } catch (e: any) {
      return { error: e?.message || String(e) } as any;
    }
  }, [sheets, sJadwal, sKode, pegawai]);

  useEffect(() => { if (hasil?.otomatis) setPeta(hasil.otomatis); }, [hasil]);

  const simpan = async () => {
    if (!hasil || hasil.error) return;
    const kodeGuru = Object.fromEntries(hasil.dipakai.map((k: string) => [k, { nama: hasil.kode[k]?.nama || k, mapel: hasil.kode[k]?.mapel || [], pegawaiId: peta[k] || null }]));
    setBusy(true);
    const ok = await run(() => api('/jadwal', { method: 'PUT', body: { slot: hasil.slot, kodeGuru, kelas: hasil.kelas, keterangan: hasil.keterangan, sumber: namaFile } }), 'Jadwal tersimpan.');
    setBusy(false);
    if (ok) onSaved();
  };
  const belum = hasil?.dipakai?.filter((k: string) => !peta[k]) || [];

  return (
    <Modal open onClose={onClose} wide title="Impor jadwal dari Google Sheets"
      footer={hasil && !hasil.error && <><span className="mr-auto text-xs text-slate-500 self-center">Jadwal lama akan diganti seluruhnya.</span><Button variant="secondary" onClick={onClose}>Batal</Button><Button onClick={simpan} loading={busy}><Save className="w-4 h-4" /> Simpan jadwal</Button></>}>
      <ol className="text-sm text-slate-600 list-decimal pl-5 space-y-1 mb-4">
        <li>Buka Google Sheets jadwal → <b>File → Download → Microsoft Excel (.xlsx)</b>.</li>
        <li>Pilih file hasil unduhan di bawah. Sheet jadwal ("New of ALL") dan daftar kode guru ("Plan") dikenali otomatis.</li>
        <li>Periksa tautan kode guru ke data pegawai, lalu simpan.</li>
      </ol>
      <input type="file" accept=".xlsx" onChange={(e) => e.target.files?.[0] && baca(e.target.files[0])} className="text-sm" />
      {err && <p className="mt-3 text-sm text-rose-700">{err}</p>}
      {sheets && (
        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          <Field label="Sheet jadwal"><Select value={sJadwal} onChange={(e) => setSJadwal(e.target.value)}>{sheets.map((s) => <option key={s.sheet}>{s.sheet}</option>)}</Select></Field>
          <Field label="Sheet daftar kode guru"><Select value={sKode} onChange={(e) => setSKode(e.target.value)}><option value="">— tidak ada —</option>{sheets.map((s) => <option key={s.sheet}>{s.sheet}</option>)}</Select></Field>
        </div>
      )}
      {hasil?.error && <p className="mt-3 text-sm text-rose-700 flex gap-2"><AlertTriangle className="w-4 h-4 shrink-0" /> {hasil.error}</p>}
      {hasil && !hasil.error && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2 text-xs">
            <Badge color="brand">{hasil.slot.length} jam-kelas</Badge>
            <Badge>{hasil.kelas.length} kelas: {hasil.kelas.join(', ')}</Badge>
            <Badge>{hasil.dipakai.length} kode guru</Badge>
            {hasil.keterangan && <Badge color="green">{hasil.keterangan}</Badge>}
            {hasil.peringatan.length > 0 && <Badge color="amber">{hasil.peringatan.length} peringatan</Badge>}
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500"><tr><th className="text-left px-3 py-1.5">Kode</th><th className="text-left px-3 py-1.5">Nama di jadwal</th><th className="text-left px-3 py-1.5">Data pegawai</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {hasil.dipakai.map((k: string) => (
                <tr key={k}>
                  <td className="px-3 py-1.5 font-mono font-semibold">{k}</td>
                  <td className="px-3 py-1.5">{hasil.kode[k]?.nama || <span className="text-amber-700">tidak ada di daftar kode</span>}</td>
                  <td className="px-3 py-1.5">
                    <Select value={peta[k] || ''} onChange={(e) => setPeta({ ...peta, [k]: e.target.value })} className={cn('h-8 text-xs', !peta[k] && 'border-amber-400')}>
                      <option value="">— belum ditautkan —</option>
                      {pegawai.filter((p) => p.aktif).map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {belum.length > 0 && <p className="text-xs text-amber-700 flex gap-1"><Link2 className="w-3.5 h-3.5" /> {belum.length} kode belum ditautkan ({belum.join(', ')}) — jam mengajarnya tidak dihitung dalam pencarian guru pengganti.</p>}
        </div>
      )}
    </Modal>
  );
}
