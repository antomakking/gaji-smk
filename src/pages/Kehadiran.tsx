import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, Save, Download, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Input, PageHeader, Select, Spinner, cn, fmtTanggal, run } from '../components/ui';
import { AturJamTanggal } from '../components/JamKhusus';
import { RekapPernyataan } from '../components/RekapPernyataan';
import { HARI, STATUS_HADIR, STATUS_HADIR_KEYS, UDZUR_LABEL, formatRp, hitungTerlambat, jamKerjaHari, keteranganLibur, labelFleksibel, periodeDariTanggal, periodeInfo, type Kehadiran, type RekapHadir, type StatusHadir, type UdzurStatus } from '../shared/model';
import { useSearchParams } from 'react-router-dom';
import { Field, Modal, Progres, Textarea, diajukanUdzur, fmtWaktuDetik } from '../components/ui';

const shiftDate = (t: string, n: number) => {
  const d = new Date(`${t}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const shiftPeriode = (p: string, n: number) => {
  const [y, m] = p.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.toISOString().slice(0, 7);
};

export default function KehadiranPage() {
  const { can } = useApp();
  const [sp] = useSearchParams();
  const [tab, setTab] = useState<'harian' | 'rekap' | 'tadarus' | 'udzur' | 'saya'>(sp.get('tab') === 'udzur' && can('izin.approve') ? 'udzur' : sp.get('tab') === 'tadarus' && can('hadir.view') ? 'tadarus' : can('hadir.view') ? 'harian' : 'saya');
  return (
    <div>
      <PageHeader icon={CalendarCheck} kicker="Guru & Tendik" title="Kehadiran"
        desc="Catatan kehadiran harian menjadi dasar tunjangan transport, honor JP mengajar, potongan keterlambatan tanpa udzur syar'i, dan skor kedisiplinan pada penilaian kinerja." />
      <div className="flex gap-1 mb-4 overflow-x-auto scroll-row shadow-[inset_0_-1px_0_var(--color-slate-200)]">
        {can('hadir.view') && <Tab on={tab === 'harian'} onClick={() => setTab('harian')}>Lembar harian</Tab>}
        {can('hadir.view') && <Tab on={tab === 'rekap'} onClick={() => setTab('rekap')}>Rekap periode</Tab>}
        {can('hadir.view') && <Tab on={tab === 'tadarus'} onClick={() => setTab('tadarus')}>Tadarus & jawaban absen</Tab>}
        {can('izin.approve') && <Tab on={tab === 'udzur'} onClick={() => setTab('udzur')}>Udzur terlambat</Tab>}
        <Tab on={tab === 'saya'} onClick={() => setTab('saya')}>Kehadiran saya</Tab>
      </div>
      {tab === 'harian' && <LembarHarian />}
      {tab === 'rekap' && <Rekap />}
      {tab === 'tadarus' && <RekapPernyataan />}
      {tab === 'udzur' && <Udzur />}
      {tab === 'saya' && <Saya />}
    </div>
  );
}

export function Tab({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className={cn('px-3 py-2 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0', on ? 'border-brand-600 text-brand-800 font-medium' : 'border-transparent text-slate-500 hover:text-slate-800')}>
      {children}
    </button>
  );
}

type Row = { status: StatusHadir | ''; jamMasuk: string; jamPulang: string; jpMengajar: string; jamLembur: string; keterangan: string; udzur?: UdzurStatus; alasanUdzur?: string; udzurDiajukanAt?: string; metode?: string; pakaianRapi?: string; alasanPakaian?: string; tadarus?: string; tadarusJumlah?: number; tadarusSatuan?: string; alasanTadarus?: string; areaRapi?: string; alasanArea?: string; dirty?: boolean };

function LembarHarian() {
  const { pegawai, now, settings, can, kaldik } = useApp();
  const aktif = pegawai.filter((p) => p.aktif);
  const [tanggal, setTanggal] = useState(now.tanggal);
  const [rows, setRows] = useState<Record<string, Row>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const editable = can('hadir.manage');
  const libur = keteranganLibur(settings, tanggal, kaldik);
  const infoKaldik = !libur ? kaldik[tanggal]?.keterangan || [] : [];
  const jk = jamKerjaHari(settings, tanggal);
  const bukanHariKerja = !jk.hariKerja;

  const load = useCallback(async () => {
    setLoading(true);
    const r = await run(() => api<{ kehadiran: Kehadiran[] }>(`/kehadiran?mulai=${tanggal}&selesai=${tanggal}`));
    const m: Record<string, Row> = {};
    for (const k of r?.kehadiran || []) {
      m[k.pegawaiId] = { status: k.status, jamMasuk: k.jamMasuk, jamPulang: k.jamPulang, jpMengajar: String(k.jpMengajar || ''), jamLembur: String(k.jamLembur || ''), keterangan: k.keterangan, udzur: k.udzur, alasanUdzur: k.alasanUdzur, udzurDiajukanAt: k.udzurDiajukanAt, metode: k.metode, pakaianRapi: k.pakaianRapi, alasanPakaian: k.alasanPakaian, tadarus: k.tadarus, tadarusJumlah: k.tadarusJumlah, tadarusSatuan: k.tadarusSatuan, alasanTadarus: k.alasanTadarus, areaRapi: k.areaRapi, alasanArea: k.alasanArea };
    }
    setRows(m);
    setLoading(false);
  }, [tanggal]);
  useEffect(() => { load(); }, [load]);

  const set = (id: string, patch: Partial<Row>) =>
    setRows((r) => ({ ...r, [id]: { ...(r[id] || { status: '', jamMasuk: '', jamPulang: '', jpMengajar: '', jamLembur: '', keterangan: '' }), ...patch, dirty: true } }));
  const dirty = Object.values(rows).filter((r) => r.dirty).length;

  const isiHadir = () => {
    for (const p of aktif) if (!rows[p.id]?.status) set(p.id, { status: 'H', jamMasuk: jk.masuk });
  };

  const simpan = async () => {
    const items = Object.entries(rows).filter(([, r]) => r.dirty).map(([pegawaiId, r]) =>
      r.status === '' ? { pegawaiId, tanggal, hapus: true } : {
        pegawaiId, tanggal, status: r.status, jamMasuk: r.jamMasuk, jamPulang: r.jamPulang, jpMengajar: Number(r.jpMengajar) || 0,
        jamLembur: Number(r.jamLembur) || 0, keterangan: r.keterangan, udzur: r.udzur || '', alasanUdzur: r.alasanUdzur || '',
        menitTerlambat: !jk.fleksibel && (r.status === 'H' || r.status === 'T') ? hitungTerlambat(r.jamMasuk, jk.masuk, settings.toleransiMenit) : 0,
      });
    setBusy(true);
    const ok = await run(() => api('/kehadiran', { method: 'PUT', body: { items } }), `${items.length} catatan tersimpan.`);
    setBusy(false);
    if (ok) load();
  };

  const hit = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of aktif) { const s = rows[p.id]?.status || '-'; c[s] = (c[s] || 0) + 1; }
    return c;
  }, [rows, aktif]);

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <Button variant="secondary" size="sm" onClick={() => setTanggal(shiftDate(tanggal, -1))} aria-label="Sebelumnya"><ChevronLeft className="w-4 h-4" /></Button>
        <Input type="date" value={tanggal} onChange={(e) => e.target.value && setTanggal(e.target.value)} className="w-40" />
        <Button variant="secondary" size="sm" onClick={() => setTanggal(shiftDate(tanggal, 1))} aria-label="Berikutnya"><ChevronRight className="w-4 h-4" /></Button>
        <span className="text-sm text-slate-600">{HARI[new Date(`${tanggal}T00:00:00Z`).getUTCDay()]}{jk.hariKerja && !libur && (jk.fleksibel ? ' · jam fleksibel' : ` · jam kerja ${jk.masuk}–${jk.pulang}`)}</span>
        {jk.hariKerja && !libur && jk.khusus && <Badge color={jk.fleksibel ? 'green' : 'sky'}>{jk.fleksibel ? labelFleksibel(jk.khusus) : `Jam khusus: ${jk.khusus}`}</Badge>}
        {(libur || bukanHariKerja) && <Badge color="amber">{libur ? `Libur: ${libur}` : 'Bukan hari kerja'}</Badge>}
        {infoKaldik.length > 0 && <Badge color="sky" className="max-w-full whitespace-normal">Kaldik: {infoKaldik.join(' · ')}</Badge>}
        <div className="flex-1" />
        <div className="hidden md:flex gap-1.5 text-xs">
          {STATUS_HADIR_KEYS.filter((k) => hit[k]).map((k) => <Badge key={k} color={STATUS_HADIR[k].color}>{k}: {hit[k]}</Badge>)}
          {hit['-'] ? <Badge color="zinc">Belum: {hit['-']}</Badge> : null}
        </div>
        <AturJamTanggal key={tanggal} tanggal={tanggal} />
        {editable && <Button variant="secondary" size="sm" onClick={isiHadir}><CheckCircle2 className="w-4 h-4" /> Isi "Hadir" yang kosong</Button>}
        {editable && <Button size="sm" onClick={simpan} loading={busy} disabled={!dirty}><Save className="w-4 h-4" /> Simpan {dirty ? `(${dirty})` : ''}</Button>}
      </div>
      {loading ? <Spinner /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="text-left font-medium px-4 py-2 min-w-48">Pegawai</th>
                <th className="text-left font-medium px-2 py-2">Status</th>
                <th className="text-left font-medium px-2 py-2">Masuk</th>
                <th className="text-left font-medium px-2 py-2">Pulang</th>
                <th className="text-left font-medium px-2 py-2">JP</th>
                <th className="text-left font-medium px-2 py-2">Lembur (jam)</th>
                <th className="text-left font-medium px-2 py-2 min-w-40">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {aktif.map((p) => {
                const r = rows[p.id];
                const telat = r && !jk.fleksibel && (r.status === 'H' || r.status === 'T') ? hitungTerlambat(r.jamMasuk, jk.masuk, settings.toleransiMenit) : 0;
                const hadir = r?.status && STATUS_HADIR[r.status as StatusHadir].hadir;
                return (
                  <tr key={p.id} className={cn(r?.dirty && 'bg-amber-50/50')}>
                    <td className="px-4 py-1.5">
                      <div className="font-medium text-slate-800">{p.nama}</div>
                      <div className="text-[11px] text-slate-500">{p.jabatan}{r?.metode === 'mandiri' ? ' · absen mandiri' : r?.metode === 'izin' ? ' · dari izin' : ''}</div>
                    </td>
                    <td className="px-2 py-1.5">
                      <Select disabled={!editable} value={r?.status || ''} onChange={(e) => set(p.id, { status: e.target.value as StatusHadir, ...(e.target.value === 'H' && !r?.jamMasuk ? { jamMasuk: jk.masuk } : {}) })} className="w-36 h-8">
                        <option value="">— belum —</option>
                        {STATUS_HADIR_KEYS.map((k) => <option key={k} value={k}>{k} · {STATUS_HADIR[k].label}</option>)}
                      </Select>
                    </td>
                    <td className="px-2 py-1.5">
                      <Input disabled={!editable || !hadir} type="time" value={r?.jamMasuk || ''} onChange={(e) => set(p.id, { jamMasuk: e.target.value })} className="w-28 h-8" />
                      {telat > 0 && <div className="text-[11px] text-amber-700">+{telat} mnt</div>}
                    </td>
                    <td className="px-2 py-1.5"><Input disabled={!editable || !hadir} type="time" value={r?.jamPulang || ''} onChange={(e) => set(p.id, { jamPulang: e.target.value })} className="w-28 h-8" /></td>
                    <td className="px-2 py-1.5"><Input disabled={!editable || !hadir} type="number" min={0} max={16} value={r?.jpMengajar || ''} onChange={(e) => set(p.id, { jpMengajar: e.target.value })} className="w-16 h-8" /></td>
                    <td className="px-2 py-1.5"><Input disabled={!editable || !hadir} type="number" min={0} max={12} step={0.5} value={r?.jamLembur || ''} onChange={(e) => set(p.id, { jamLembur: e.target.value })} className="w-20 h-8" /></td>
                    <td className="px-2 py-1.5">
                      <Input disabled={!editable} value={r?.keterangan || ''} onChange={(e) => set(p.id, { keterangan: e.target.value })} className="h-8" />
                      {r?.pakaianRapi === 'TIDAK' && <div className="mt-1 text-[11px] text-rose-700 truncate max-w-64" title={r.alasanPakaian}>Seragam/ID/sepatu tidak sesuai: {r.alasanPakaian}</div>}
                      {r?.tadarus === 'YA' && <div className="mt-1 text-[11px] text-emerald-700">Tadarus {r.tadarusJumlah} {r.tadarusSatuan === 'LEMBAR' ? 'lembar' : 'halaman'}</div>}
                      {r?.tadarus === 'TIDAK' && <div className="mt-1 text-[11px] text-rose-700 truncate max-w-64" title={r.alasanTadarus}>Belum tadarus: {r.alasanTadarus}</div>}
                      {r?.areaRapi === 'TIDAK' && <div className="mt-1 text-[11px] text-rose-700 truncate max-w-64" title={r.alasanArea}>Area kerja belum rapi: {r.alasanArea}</div>}
                      {telat > 0 && (
                        <div className="mt-1 flex items-center gap-1">
                          <Select disabled={!editable} value={r?.udzur || ''} onChange={(e) => set(p.id, { udzur: e.target.value as UdzurStatus })} className={cn('h-7 text-[11px] w-44 shrink-0', r?.udzur === 'DITERIMA' ? 'border-emerald-400' : r?.udzur === 'DIAJUKAN' ? 'border-amber-400' : '')}>
                            <option value="">Tanpa udzur · dipotong</option>
                            <option value="DIAJUKAN">Udzur diajukan</option>
                            <option value="DITERIMA">Udzur diterima</option>
                            <option value="DITOLAK">Udzur ditolak</option>
                          </Select>
                          {r?.alasanUdzur && <span className="text-[11px] text-slate-500 truncate max-w-40" title={[r.alasanUdzur, r.udzurDiajukanAt && `Diajukan ${fmtWaktuDetik(r.udzurDiajukanAt)}`].filter(Boolean).join(' · ')}>{r.alasanUdzur}</span>}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {aktif.length === 0 && <Empty>Belum ada data pegawai aktif.</Empty>}
        </div>
      )}
      <p className="px-4 py-3 text-[11px] text-slate-500 border-t border-slate-100">{jk.fleksibel ? <>Tanggal ini berjam fleksibel: jam masuk dan pulang hanya dicatat, tanpa status terlambat dan tanpa potongan keterlambatan. </> : null}Status "Hadir" otomatis menjadi "Terlambat" bila jam masuk melewati {jk.masuk}{settings.toleransiMenit ? ` (+${settings.toleransiMenit} menit toleransi)` : ''}. Terlambat tanpa udzur syar'i dipotong {formatRp(settings.tarif.potonganTerlambatPerMenit)}/menit; pilih "Udzur syar'i diterima" agar tidak dipotong. Hari yang dikosongkan dihapus dari catatan.</p>
    </Card>
  );
}

function Rekap() {
  const { pegawai, now } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [data, setData] = useState<{ hariKerja: number; rekap: Record<string, RekapHadir> } | null>(null);
  useEffect(() => {
    setData(null);
    api(`/kehadiran/rekap?mulai=${info.mulai}&selesai=${info.selesai}`).then(setData).catch(() => setData({ hariKerja: 0, rekap: {} }));
  }, [info.mulai, info.selesai]);
  const list = pegawai.filter((p) => p.aktif && data?.rekap[p.id]).map((p) => ({ p, r: data!.rekap[p.id] }));

  const unduh = () => {
    const head = ['Nama', 'Jabatan', 'Hari kerja', 'Tercatat', 'Hadir', 'Terlambat (kali)', 'Terlambat (menit)', 'Terlambat dipotong (menit)', 'Sakit', 'Izin', 'Cuti', 'Alpa', 'JP mengajar', 'Lembur (jam)', '% Hadir', '% Tepat waktu'];
    const lines = list.map(({ p, r }) => [p.nama, p.jabatan, r.hariKerja, r.tercatat, r.hadir, r.terlambat, r.menitTerlambat, r.menitTerlambatDipotong, r.sakit, r.izin, r.cuti, r.alpa, r.jpMengajar, r.jamLembur, r.persenHadir, r.persenTepatWaktu]);
    const csv = [head, ...lines].map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `rekap-kehadiran-${periode}.csv`;
    a.click();
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, -1))}><ChevronLeft className="w-4 h-4" /></Button>
        <div className="text-sm font-semibold w-40 text-center">{info.label}</div>
        <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, 1))}><ChevronRight className="w-4 h-4" /></Button>
        <span className="text-xs text-slate-500">{info.labelCutoff} · {data?.hariKerja ?? '…'} hari kerja berjalan</span>
        <div className="flex-1" />
        <Button variant="secondary" size="sm" onClick={unduh} disabled={!list.length}><Download className="w-4 h-4" /> Unduh Excel (CSV)</Button>
      </div>
      {!data ? <Spinner /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="text-left font-medium px-4 py-2">Pegawai</th>
                {['Hadir', '% Hadir', 'Tepat waktu', 'Terlambat', 'S', 'I/C', 'A', 'JP', 'Lembur'].map((h) => <th key={h} className="text-right font-medium px-3 py-2">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map(({ p, r }) => (
                <tr key={p.id}>
                  <td className="px-4 py-2"><div className="font-medium">{p.nama}</div><div className="text-[11px] text-slate-500">{r.tercatat} hari tercatat</div></td>
                  <td className="px-3 py-2 text-right">{r.hadir}</td>
                  <td className={cn('px-3 py-2 text-right', r.persenHadir < 85 && r.tercatat ? 'text-rose-600 font-semibold' : '')}>{r.persenHadir}%</td>
                  <td className="px-3 py-2 text-right">{r.persenTepatWaktu}%</td>
                  <td className={cn('px-3 py-2 text-right', r.terlambat ? 'text-amber-700' : '')} title={`${r.udzurDiterima} kali dengan udzur syar'i diterima`}>{r.terlambat}× / {r.menitTerlambat}m{r.menitTerlambatDipotong !== r.menitTerlambat && <div className="text-[11px] text-slate-500">dipotong {r.menitTerlambatDipotong}m</div>}</td>
                  <td className="px-3 py-2 text-right">{r.sakit}</td>
                  <td className="px-3 py-2 text-right">{r.izin + r.cuti}</td>
                  <td className={cn('px-3 py-2 text-right', r.alpa ? 'text-rose-600 font-semibold' : '')}>{r.alpa}</td>
                  <td className="px-3 py-2 text-right">{r.jpMengajar}</td>
                  <td className="px-3 py-2 text-right">{r.jamLembur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function Saya() {
  const { user, now } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [list, setList] = useState<Kehadiran[] | null>(null);
  const [aju, setAju] = useState<Kehadiran | null>(null);
  const [alasan, setAlasan] = useState('');
  const [rev, setRev] = useState(0);
  const kirim = async () => {
    if (!aju) return;
    if (await run(() => api(`/kehadiran/${aju.id}/udzur`, { body: { alasan } }), 'Udzur terkirim ke Kepala Sekolah.')) { setAju(null); setAlasan(''); setRev((x) => x + 1); }
  };
  useEffect(() => {
    if (!user.pegawaiId) return setList([]);
    setList(null);
    api<{ kehadiran: Kehadiran[] }>(`/kehadiran?mulai=${info.mulai}&selesai=${info.selesai}&pegawaiId=${user.pegawaiId}`).then((r) => setList(r.kehadiran)).catch(() => setList([]));
  }, [info.mulai, info.selesai, user.pegawaiId, rev]);
  if (!user.pegawaiId) return <Card className="p-5 text-sm text-slate-600">Akun ini belum ditautkan ke data pegawai.</Card>;
  return (
    <Card>
      <div className="flex items-center gap-2 p-4 border-b border-slate-100">
        <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, -1))}><ChevronLeft className="w-4 h-4" /></Button>
        <div className="text-sm font-semibold w-40 text-center">{info.label}</div>
        <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, 1))}><ChevronRight className="w-4 h-4" /></Button>
        <span className="text-xs text-slate-500">{info.labelCutoff}</span>
      </div>
      <Modal open={!!aju} onClose={() => setAju(null)} title="Ajukan udzur syar'i keterlambatan"
        footer={<><Button variant="secondary" onClick={() => setAju(null)}>Batal</Button><Button onClick={kirim} disabled={alasan.trim().length < 5}>Kirim</Button></>}>
        {aju && <p className="text-sm text-slate-600 mb-3">{fmtTanggal(aju.tanggal, { weekday: 'long', day: 'numeric', month: 'long' })} — terlambat {aju.menitTerlambat} menit.</p>}
        <Field label="Alasan udzur"><Textarea value={alasan} onChange={(e) => setAlasan(e.target.value)} /></Field>
      </Modal>
      {!list ? <Spinner /> : list.length === 0 ? <Empty>Belum ada catatan kehadiran pada periode ini.</Empty> : (
        <ul className="divide-y divide-slate-100">
          {[...list].reverse().map((k) => (
            <li key={k.id} className="px-4 py-2.5 flex flex-wrap items-center gap-3 text-sm">
              <span className="w-36 text-slate-600">{fmtTanggal(k.tanggal, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <Badge color={STATUS_HADIR[k.status].color}>{STATUS_HADIR[k.status].label}</Badge>
              {k.jamMasuk && <span className="num text-slate-600">{k.jamMasuk}{k.jamPulang ? `–${k.jamPulang}` : ''}</span>}
              {k.menitTerlambat > 0 && <span className="text-amber-700 text-xs">+{k.menitTerlambat} menit</span>}
              {k.status === 'T' && (k.udzur
                ? <Badge color={k.udzur === 'DITERIMA' ? 'green' : k.udzur === 'DITOLAK' ? 'rose' : 'amber'}>{UDZUR_LABEL[k.udzur as keyof typeof UDZUR_LABEL]}</Badge>
                : <button className="text-xs text-brand-600 underline" onClick={() => setAju(k)}>Ajukan udzur</button>)}
              {k.jpMengajar > 0 && <span className="text-xs text-slate-500">{k.jpMengajar} JP</span>}
              {k.keterangan && <span className="text-xs text-slate-500">{k.keterangan}</span>}
              {k.pakaianRapi === 'TIDAK' && <span className="text-xs text-rose-700">Seragam/ID/sepatu tidak sesuai: {k.alasanPakaian}</span>}
              {k.tadarus === 'YA' && <span className="text-xs text-emerald-700">Tadarus {k.tadarusJumlah} {k.tadarusSatuan === 'LEMBAR' ? 'lembar' : 'halaman'}</span>}
              {k.tadarus === 'TIDAK' && <span className="text-xs text-rose-700">Belum tadarus: {k.alasanTadarus}</span>}
              {k.areaRapi === 'TIDAK' && <span className="text-xs text-rose-700">Area kerja belum rapi: {k.alasanArea}</span>}
              {k.status === 'T' && k.udzur && (
                <div className="basis-full pl-0 sm:pl-[9.75rem]">
                  <Progres status={k.udzur === 'DIAJUKAN' ? 'MENUNGGU' : k.udzur === 'DITERIMA' ? 'SETUJU' : 'TOLAK'} diajukan={diajukanUdzur(k)}
                    oleh={k.udzur !== 'DIAJUKAN' ? k.udzurOleh : undefined} labelSetuju="Diterima, tidak dipotong" />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function Udzur() {
  const { namaPegawai, settings } = useApp();
  const [status, setStatus] = useState<'DIAJUKAN' | 'DITERIMA' | 'DITOLAK'>('DIAJUKAN');
  const [list, setList] = useState<Kehadiran[] | null>(null);
  const load = useCallback(() => {
    setList(null);
    api<{ kehadiran: Kehadiran[] }>(`/kehadiran/udzur?status=${status}`).then((r) => setList(r.kehadiran)).catch(() => setList([]));
  }, [status]);
  useEffect(load, [load]);
  const putuskan = async (k: Kehadiran, keputusan: 'DITERIMA' | 'DITOLAK') => {
    if (await run(() => api(`/kehadiran/${k.id}/udzur/putuskan`, { body: { keputusan } }), keputusan === 'DITERIMA' ? 'Udzur diterima — tidak dipotong.' : 'Udzur ditolak — keterlambatan dipotong.')) load();
  };
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
        <Select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-56">
          <option value="DIAJUKAN">Menunggu verifikasi</option>
          <option value="DITERIMA">Diterima</option>
          <option value="DITOLAK">Ditolak</option>
        </Select>
        <span className="text-xs text-slate-500">Keterlambatan dengan udzur syar'i yang diterima tidak dipotong; selain itu dipotong {formatRp(settings.tarif.potonganTerlambatPerMenit)}/menit.</span>
      </div>
      {!list ? <Spinner /> : list.length === 0 ? <Empty>Tidak ada data.</Empty> : (
        <ul className="divide-y divide-slate-100">
          {list.map((k) => (
            <li key={k.id} className="p-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="font-medium">{namaPegawai(k.pegawaiId)}</div>
                <div className="text-sm text-slate-600">{fmtTanggal(k.tanggal, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · masuk {k.jamMasuk} · terlambat <b>{k.menitTerlambat} menit</b> ({formatRp(k.menitTerlambat * settings.tarif.potonganTerlambatPerMenit)})</div>
                <div className="text-sm mt-1">Alasan: <span className="text-slate-700">{k.alasanUdzur || '-'}</span></div>
                <div className="text-xs text-slate-500 mt-1">Diajukan {k.udzurDiajukanAt ? fmtWaktuDetik(k.udzurDiajukanAt) : '(waktu tidak tercatat)'}</div>
              </div>
              <div className="flex gap-2">
                {k.udzur !== 'DITERIMA' && <Button size="sm" variant="success" onClick={() => putuskan(k, 'DITERIMA')}>Terima udzur</Button>}
                {k.udzur !== 'DITOLAK' && <Button size="sm" variant="secondary" onClick={() => putuskan(k, 'DITOLAK')}>Tolak</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
