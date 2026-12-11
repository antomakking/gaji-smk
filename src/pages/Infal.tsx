import React, { useCallback, useEffect, useState } from 'react';
import { Repeat, Plus, Trash2, UserCheck, Wand2, CalendarClock } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { sapaan } from '../shared/sapaan';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Spinner, cn, fmtTanggal, run, toast } from '../components/ui';
import { HARI } from '../shared/model';
import { Link } from 'react-router-dom';
import { formatRp, periodeDariTanggal, periodeInfo } from '../shared/model';
import type { Infal } from '../lib/types';

export default function InfalPage() {
  const { can, pegawai, namaPegawai, now, settings, user } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [list, setList] = useState<Infal[] | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ tanggal: now.tanggal, guruAbsenId: '', guruPenggantiId: '', kelas: '', mapel: '', jumlahJp: '2', alasan: '' });
  const guru = pegawai.filter((p) => p.aktif && p.jenis === 'guru');
  // Tenaga kependidikan tidak punya jadwal mengajar, tetapi bisa diperbantukan sebagai guru pengganti
  const calonPengganti = pegawai.filter((p) => p.aktif && (p.jenis === 'guru' || p.jenis === 'tendik'));

  const load = useCallback(() => {
    setList(null);
    api<{ infal: Infal[] }>(`/infal?mulai=${info.mulai}&selesai=${info.selesai}`).then((r) => setList(r.infal)).catch(() => setList([]));
  }, [info.mulai, info.selesai]);
  useEffect(load, [load]);

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api('/infal', { body: { ...f, jumlahJp: Number(f.jumlahJp) } }), 'Guru pengganti tercatat.');
    setBusy(false);
    if (ok) { setOpen(false); setF({ ...f, kelas: '', mapel: '', alasan: '' }); load(); }
  };
  const hapus = async (x: Infal) => {
    if (!confirm('Hapus catatan ini?')) return;
    if (await run(() => api(`/infal/${x.id}`, { method: 'DELETE' }), 'Dihapus.')) load();
  };
  const total = (list || []).reduce((a, x) => a + Number(x.jumlahJp), 0);

  return (
    <div>
      <PageHeader icon={Repeat} kicker="Guru & Tendik" title="Guru Pengganti (Infal)"
        desc={`Guru yang menggantikan menerima ${formatRp(settings.tarif.infalPerJp)}/JP; guru yang digantikan dipotong dengan nilai yang sama pada gaji periode berjalan.`}
        actions={can('infal.manage') && <Button onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Catat infal</Button>} />
      {can('hadir.view') && <Kebutuhan onChange={load} />}
      <h2 className="text-sm font-semibold text-slate-700 mt-6 mb-2">Riwayat guru pengganti</h2>
      <div className="flex items-center gap-2 mb-3">
        <Input type="month" value={periode} onChange={(e) => e.target.value && setPeriode(e.target.value)} className="w-44" />
        <span className="text-xs text-slate-500">Periode gaji {info.label}: {info.labelCutoff} · total {total} JP</span>
      </div>
      <Card>
        {!list ? <Spinner /> : list.length === 0 ? <Empty>Belum ada catatan guru pengganti pada periode ini.</Empty> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>{['Tanggal', 'Jam', 'Berhalangan', 'Pengganti', 'Kelas / Mapel', 'JP', 'Alasan', ''].map((h) => <th key={h} className="text-left font-medium px-4 py-2">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((x) => (
                  <tr key={x.id} className={x.guruPenggantiId === user.pegawaiId || x.guruAbsenId === user.pegawaiId ? 'bg-brand-50/40' : ''}>
                    <td className="px-4 py-2 whitespace-nowrap">{fmtTanggal(x.tanggal)}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-slate-500">{x.jam ? x.jam.replace('-', '–') : '-'}</td>
                    <td className="px-4 py-2">{namaPegawai(x.guruAbsenId)}</td>
                    <td className="px-4 py-2 font-medium">{namaPegawai(x.guruPenggantiId)}</td>
                    <td className="px-4 py-2">{[x.kelas, x.mapel].filter(Boolean).join(' · ') || '-'}</td>
                    <td className="px-4 py-2">{x.jumlahJp}</td>
                    <td className="px-4 py-2 text-slate-500">{x.alasan || '-'}</td>
                    <td className="px-4 py-2 text-right">{can('infal.manage') && <Button size="sm" variant="ghost" onClick={() => hapus(x)} aria-label="Hapus"><Trash2 className="w-4 h-4" /></Button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Catat guru pengganti">
        <form onSubmit={simpan} className="space-y-3">
          <Field label="Tanggal"><Input type="date" required value={f.tanggal} onChange={(e) => setF({ ...f, tanggal: e.target.value })} /></Field>
          <Field label="Guru yang berhalangan">
            <Select required value={f.guruAbsenId} onChange={(e) => setF({ ...f, guruAbsenId: e.target.value })}>
              <option value="">— pilih —</option>{guru.map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
            </Select>
          </Field>
          <Field label="Guru pengganti">
            <Select required value={f.guruPenggantiId} onChange={(e) => setF({ ...f, guruPenggantiId: e.target.value })}>
              <option value="">— pilih —</option>{calonPengganti.filter((p) => p.id !== f.guruAbsenId).map((p) => <option key={p.id} value={p.id}>{p.nama}{p.jenis === 'tendik' ? ' (Tendik)' : ''}</option>)}
            </Select>
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Kelas"><Input value={f.kelas} onChange={(e) => setF({ ...f, kelas: e.target.value })} placeholder="X RPL 1" /></Field>
            <Field label="Mapel" className="col-span-1"><Input value={f.mapel} onChange={(e) => setF({ ...f, mapel: e.target.value })} /></Field>
            <Field label="Jumlah JP"><Input type="number" min={1} max={12} required value={f.jumlahJp} onChange={(e) => setF({ ...f, jumlahJp: e.target.value })} /></Field>
          </div>
          <Field label="Alasan berhalangan"><Input value={f.alasan} onChange={(e) => setF({ ...f, alasan: e.target.value })} placeholder="Sakit, dinas luar, …" /></Field>
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" loading={busy}>Simpan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

/* ------------------------- Kebutuhan guru pengganti ------------------------- */

interface Kandidat { pegawaiId: string; nama: string; jpHariIni: number; infalPeriode: number; samaMapel: boolean; samaKelas: boolean; status: string | null; tendik?: boolean }
interface SlotKebutuhan { jam: string; jamKe: string; kelas: string; mapel: string; infal: Infal | null; kandidat: Kandidat[] }
interface Kebutuhan { tanggal: string; hari: number; adaJadwal: boolean; absen: { pegawaiId: string; nama: string; alasan: string; slot: SlotKebutuhan[] }[] }

function Kebutuhan({ onChange }: { onChange: () => void }) {
  const { now, can, namaPegawai, user } = useApp();
  const [tanggal, setTanggal] = useState(now.tanggal);
  const [data, setData] = useState<Kebutuhan | null>(null);
  const [busy, setBusy] = useState('');
  const bisa = can('infal.manage');

  const load = useCallback(() => {
    setData(null);
    api<Kebutuhan>(`/infal/kebutuhan?tanggal=${tanggal}`).then(setData).catch(() => setData({ tanggal, hari: 0, adaJadwal: false, absen: [] }));
  }, [tanggal]);
  useEffect(load, [load]);

  const tetapkan = async (a: Kebutuhan['absen'][number], s: SlotKebutuhan, k: Kandidat, diam = false) => {
    const body = { tanggal, guruAbsenId: a.pegawaiId, guruPenggantiId: k.pegawaiId, kelas: s.kelas, mapel: s.mapel, jumlahJp: 1, jam: s.jam, alasan: a.alasan.slice(0, 200) };
    setBusy(`${a.pegawaiId}|${s.jam}|${s.kelas}`);
    const ok = diam ? await api('/infal', { body }).then(() => true).catch((e) => { toast.err(e.message); return false; })
      : await run(() => api('/infal', { body }), `${k.nama.split(',')[0]} menggantikan ${s.kelas} jam ${s.jam.replace('-', '–')}.`);
    setBusy('');
    return !!ok;
  };

  const otomatis = async () => {
    if (!data) return;
    const kosong = data.absen.flatMap((a) => a.slot.filter((s) => !s.infal && s.kandidat.length).map((s) => ({ a, s })));
    if (!kosong.length) return toast.info('Tidak ada jam yang perlu diisi.');
    if (!confirm(`Tetapkan otomatis ${kosong.length} jam dengan calon teratas (sama mapel, lalu beban infal paling sedikit)? ${sapaan(user.jenisKelamin)} tetap bisa menghapus/mengganti setelahnya.`)) return;
    const dipakai = new Set<string>();
    let n = 0;
    for (const { a, s } of kosong) {
      const k = s.kandidat.find((c) => !dipakai.has(`${c.pegawaiId}|${s.jam}`));
      if (!k) continue;
      if (await tetapkan(a, s, k, true)) { dipakai.add(`${k.pegawaiId}|${s.jam}`); n++; }
    }
    toast.ok(`${n} jam berhasil diisi guru pengganti.`);
    load();
    onChange();
  };

  const total = data?.absen.reduce((x, a) => x + a.slot.length, 0) || 0;
  const terisi = data?.absen.reduce((x, a) => x + a.slot.filter((s) => s.infal).length, 0) || 0;

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <UserCheck className="w-4 h-4 text-brand-500" />
        <span className="text-sm font-semibold">Kebutuhan guru pengganti</span>
        <Input type="date" value={tanggal} onChange={(e) => e.target.value && setTanggal(e.target.value)} className="w-40 ml-2" />
        {data?.hari ? <span className="text-sm text-slate-500">{HARI[data.hari]}</span> : null}
        {data?.adaJadwal && total > 0 && <Badge color={terisi === total ? 'green' : 'amber'}>{terisi}/{total} jam terisi</Badge>}
        <div className="flex-1" />
        {bisa && data?.adaJadwal && terisi < total && <Button size="sm" onClick={otomatis}><Wand2 className="w-4 h-4" /> Isi otomatis</Button>}
      </div>
      {!data ? <Spinner /> : !data.adaJadwal ? (
        <Empty>Jadwal mengajar belum diimpor. <Link to="/jadwal" className="text-brand-600 underline">Impor jadwal</Link> agar jam kosong guru bisa dihitung.</Empty>
      ) : data.absen.length === 0 ? (
        <Empty>Tidak ada guru berhalangan yang memiliki jam mengajar pada tanggal ini. Guru berhalangan terdeteksi dari lembar kehadiran (Sakit/Izin/Cuti/Dinas Luar/Alpa) atau izin yang disetujui.</Empty>
      ) : (
        <div className="divide-y divide-slate-100">
          {data.absen.map((a) => (
            <div key={a.pegawaiId} className="p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-semibold">{a.nama}</span>
                <span className="text-xs text-slate-500">{a.alasan}</span>
              </div>
              <div className="space-y-2">
                {a.slot.map((s) => (
                  <div key={s.jam + s.kelas} className={cn('rounded-xl border p-3', s.infal ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-200 bg-amber-50/40')}>
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <Badge color="slate"><CalendarClock className="w-3 h-3" /> Jam ke-{s.jamKe} · {s.jam.replace('-', '–')}</Badge>
                      <b>{s.kelas}</b><span className="text-slate-600">{s.mapel || '—'}</span>
                      {s.infal && <Badge color="green">Digantikan {namaPegawai(s.infal.guruPenggantiId).split(',')[0]}</Badge>}
                    </div>
                    {!s.infal && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {s.kandidat.length === 0 && <span className="text-xs text-rose-700">Tidak ada guru yang jam kosong pada jam ini.</span>}
                        {s.kandidat.map((k, i) => (
                          <button key={k.pegawaiId} disabled={!bisa || !!busy} onClick={async () => { if (await tetapkan(a, s, k)) { load(); onChange(); } }}
                            title={`${k.jpHariIni} JP hari ini · ${k.infalPeriode} JP infal periode ini${k.status ? ` · hadir: ${k.status}` : ' · belum absen'}`}
                            className={cn('text-left rounded-lg border px-2.5 py-1.5 text-xs transition-colors disabled:cursor-default',
                              i === 0 ? 'border-brand-400 bg-white shadow-sm' : 'border-slate-200 bg-white', bisa && 'hover:border-brand-600 hover:bg-brand-50')}>
                            <span className="font-medium">{k.nama.split(',')[0]}</span>
                            {k.samaMapel && <span className="ml-1 text-emerald-700">· mapel sama</span>}
                            {!k.samaMapel && k.samaKelas && <span className="ml-1 text-sky-700">· kenal kelas</span>}
                            {k.tendik && <span className="ml-1 text-violet-700">· tendik</span>}
                            <span className="block text-slate-500">{k.tendik ? 'tanpa jadwal mengajar' : `${k.jpHariIni} JP hari ini`} · infal {k.infalPeriode} JP</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="px-4 py-2 text-[11px] text-slate-500 border-t border-slate-100">Calon pengganti = guru yang hadir/belum tercatat tidak hadir dan sedang jam kosong, diurutkan: mapel sama → beban infal periode ini paling sedikit → mengajar kelas itu → JP hari ini paling sedikit. Tenaga kependidikan yang hadir ditampilkan sebagai cadangan setelah guru. {bisa ? 'Klik nama untuk menetapkan (1 jam = 1 JP).' : ''}</p>
    </Card>
  );
}
