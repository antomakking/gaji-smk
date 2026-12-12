import { useState } from 'react';
import { CalendarClock, Plus, Trash2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Button, Field, Input, Modal, cn, fmtTanggal, run } from './ui';
import { HARI, dayOfWeek, jamKerjaHari, keteranganLibur, type Settings } from '../shared/model';

const jamTampil = (j: string) => j.replace(':', '.');

/** Daftar jam kerja khusus per tanggal di halaman Pengaturan (mis. Sabtu pulang lebih awal). */
export function JamKhususDaftar({ s, setS }: { s: Settings; setS: (s: Settings) => void }) {
  const ubah = (i: number, patch: Partial<Settings['jamKhusus'][number]>) =>
    setS({ ...s, jamKhusus: s.jamKhusus.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const tambah = () => {
    // Usulan awal: Sabtu terdekat yang belum diatur, dengan jam masuk & pulang biasa hari itu.
    const d = new Date();
    d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
    let t = d.toLocaleDateString('sv-SE');
    while (s.jamKhusus.some((x) => x.tanggal === t)) { d.setDate(d.getDate() + 7); t = d.toLocaleDateString('sv-SE'); }
    const b = jamKerjaHari({ ...s, jamKhusus: [] }, t);
    setS({ ...s, jamKhusus: [...s.jamKhusus, { tanggal: t, masuk: b.masuk, pulang: b.pulang, keterangan: 'Pulang lebih awal' }] });
  };
  return (
    <div className="sm:col-span-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-slate-600">Jam kerja khusus per tanggal</span>
        <Button size="sm" variant="ghost" onClick={tambah}><Plus className="w-3.5 h-3.5" /> Tambah</Button>
      </div>
      {s.jamKhusus.length === 0 && <p className="text-[11px] text-slate-500">Belum ada. Pakai ini bila suatu hari (mis. Sabtu) pulang lebih awal atau masuk lebih siang.</p>}
      <div className="space-y-2">{s.jamKhusus.map((x, i) => (
        <div key={i} className="grid grid-cols-2 sm:grid-cols-[150px_100px_100px_1fr_auto] gap-2 items-end rounded-lg border border-slate-200 p-2 sm:border-0 sm:p-0">
          <Field label="Tanggal" className="col-span-2 sm:col-span-1">
            <Input type="date" value={x.tanggal} onChange={(e) => ubah(i, { tanggal: e.target.value })} />
          </Field>
          <Field label="Masuk"><Input type="time" value={x.masuk} onChange={(e) => ubah(i, { masuk: e.target.value })} /></Field>
          <Field label="Pulang"><Input type="time" value={x.pulang} onChange={(e) => ubah(i, { pulang: e.target.value })} /></Field>
          <Field label="Keterangan" className="col-span-2 sm:col-span-1"><Input placeholder="mis. Rapat guru" value={x.keterangan} onChange={(e) => ubah(i, { keterangan: e.target.value })} /></Field>
          <Button variant="ghost" size="sm" className="col-span-2 sm:col-span-1 justify-self-end" aria-label="Hapus" onClick={() => setS({ ...s, jamKhusus: s.jamKhusus.filter((_, j) => j !== i) })}><Trash2 className="w-4 h-4" /></Button>
        </div>
      ))}</div>
      <p className="text-[11px] text-slate-500 mt-1">Jam khusus menggantikan jam kerja mingguan pada tanggal itu: keterlambatan dihitung dari jam masuknya, dan absen masuk ditutup pada jam pulangnya. Bila hari itu libur, masukkan tanggalnya ke Hari libur.</p>
    </div>
  );
}

type Pilihan = 'biasa' | 'khusus' | 'libur';

/**
 * Tombol "Ubah jam hari ini" di Lembar harian Kehadiran: Kepala Sekolah bisa langsung menetapkan
 * tanggal itu sebagai jam biasa, pulang lebih awal (jam khusus), atau libur, tanpa membuka Pengaturan.
 */
export function AturJamTanggal({ tanggal }: { tanggal: string }) {
  const { settings, setSettings, reload, can, kaldik } = useApp();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const biasa = jamKerjaHari({ ...settings, jamKhusus: [] }, tanggal);
  const manualLibur = settings.hariLibur.find((h) => h.tanggal === tanggal);
  const kaldikLibur = !manualLibur ? keteranganLibur(settings, tanggal, kaldik) : '';
  const khusus = settings.jamKhusus.find((j) => j.tanggal === tanggal);
  const awal: Pilihan = manualLibur ? 'libur' : khusus ? 'khusus' : 'biasa';
  const [pilih, setPilih] = useState<Pilihan>(awal);
  const [masuk, setMasuk] = useState(khusus?.masuk || biasa.masuk);
  const [pulang, setPulang] = useState(khusus?.pulang || biasa.pulang);
  const [ket, setKet] = useState(khusus?.keterangan || manualLibur?.keterangan || '');
  if (!can('settings.manage') || kaldikLibur || !biasa.hariKerja) return null;

  const buka = () => {
    setPilih(awal);
    setMasuk(khusus?.masuk || biasa.masuk);
    setPulang(khusus?.pulang || biasa.pulang);
    setKet(khusus?.keterangan || manualLibur?.keterangan || '');
    setOpen(true);
  };
  const simpan = async () => {
    const hariLibur = settings.hariLibur.filter((h) => h.tanggal !== tanggal);
    const jamKhusus = settings.jamKhusus.filter((j) => j.tanggal !== tanggal);
    if (pilih === 'libur') hariLibur.push({ tanggal, keterangan: ket.trim() || 'Libur' });
    if (pilih === 'khusus') jamKhusus.push({ tanggal, masuk, pulang, keterangan: ket.trim() || 'Pulang lebih awal' });
    hariLibur.sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    setBusy(true);
    const r = await run(() => api<{ settings: Settings }>('/settings', { method: 'PUT', body: { ...settings, hariLibur, jamKhusus } }),
      pilih === 'libur' ? 'Tanggal ini dicatat libur.' : pilih === 'khusus' ? 'Jam kerja khusus tersimpan.' : 'Kembali ke jam kerja biasa.');
    setBusy(false);
    if (r) { setSettings(r.settings); setOpen(false); reload(); }
  };

  const opsi: { v: Pilihan; judul: string; sub: string }[] = [
    { v: 'biasa', judul: 'Jam kerja biasa', sub: biasa.hariKerja ? `${jamTampil(biasa.masuk)}–${jamTampil(biasa.pulang)}` : 'Bukan hari kerja' },
    { v: 'khusus', judul: 'Jam khusus', sub: 'Mis. pulang lebih awal' },
    { v: 'libur', judul: 'Libur', sub: 'Tidak dihitung hari kerja' },
  ];
  return (
    <>
      <Button variant="secondary" size="sm" onClick={buka}><CalendarClock className="w-4 h-4" /> Ubah jam hari ini</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={`Jam kerja ${HARI[dayOfWeek(tanggal)]}, ${fmtTanggal(tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}`}
        footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Batal</Button><Button onClick={simpan} loading={busy}>Simpan</Button></>}>
        <div className="grid grid-cols-3 gap-2">
          {opsi.map((o) => (
            <button key={o.v} type="button" onClick={() => setPilih(o.v)}
              className={cn('rounded-xl border p-2.5 text-left transition-colors', pilih === o.v ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-slate-200 hover:border-slate-300')}>
              <div className="text-sm font-semibold text-slate-800">{o.judul}</div>
              <div className="text-[11px] text-slate-500">{o.sub}</div>
            </button>
          ))}
        </div>
        {pilih === 'khusus' && (
          <div className="grid grid-cols-2 gap-3 mt-4">
            <Field label="Jam masuk"><Input type="time" value={masuk} onChange={(e) => setMasuk(e.target.value)} /></Field>
            <Field label="Jam pulang"><Input type="time" value={pulang} onChange={(e) => setPulang(e.target.value)} /></Field>
          </div>
        )}
        {pilih !== 'biasa' && (
          <Field label="Keterangan" className="mt-3">
            <Input placeholder={pilih === 'libur' ? 'mis. Libur Sabtu' : 'mis. Pulang lebih awal, rapat guru'} value={ket} onChange={(e) => setKet(e.target.value)} />
          </Field>
        )}
        <p className="text-[11px] text-slate-500 mt-3">
          {pilih === 'libur'
            ? 'Guru tidak perlu absen dan tanggal ini tidak dihitung hari kerja. Catatan kehadiran yang sudah ada tidak dihapus.'
            : pilih === 'khusus'
              ? 'Keterlambatan dihitung dari jam masuk ini, dan absen masuk ditutup pada jam pulang ini. Hanya berlaku untuk tanggal ini.'
              : 'Tanggal ini mengikuti jam kerja mingguan di Pengaturan.'}
        </p>
      </Modal>
    </>
  );
}
