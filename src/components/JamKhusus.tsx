import { useState } from 'react';
import { CalendarClock, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Button, Field, Input, Modal, cn, fmtTanggal, run } from './ui';
import { HARI, dayOfWeek, jamKerjaHari, keteranganLibur, nowWita, type Settings } from '../shared/model';

const jamTampil = (j: string) => j.replace(':', '.');

/**
 * Ringkasan jam kerja khusus di tab Umum Pengaturan. Daftar lengkapnya ada di tab "Jam kerja khusus"
 * agar Pengaturan tidak memanjang ke bawah sepanjang tahun.
 */
export function JamKhususRingkas({ onKelola }: { onKelola: () => void }) {
  const { settings } = useApp();
  const hariIni = nowWita().tanggal;
  const datang = (settings.jamKhusus || []).filter((x) => x.tanggal >= hariIni).sort((a, b) => a.tanggal.localeCompare(b.tanggal));
  const berikut = datang[0];
  return (
    <div className="sm:col-span-3 flex items-center gap-3 rounded-lg border border-slate-200 p-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><CalendarClock className="h-4 w-4" /></span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-medium text-slate-600">Jam kerja khusus per tanggal</div>
        <div className="text-[11px] text-slate-500">
          {berikut
            ? `${datang.length} tanggal akan datang. Berikutnya ${HARI[dayOfWeek(berikut.tanggal)]}, ${fmtTanggal(berikut.tanggal)}, ${berikut.fleksibel ? 'jam fleksibel' : `${jamTampil(berikut.masuk)}–${jamTampil(berikut.pulang)}`}.`
            : 'Belum ada jam khusus yang akan datang.'}
        </div>
      </div>
      <Button size="sm" variant="secondary" onClick={onKelola}>Kelola <ChevronRight className="h-3.5 w-3.5" /></Button>
    </div>
  );
}

type Pilihan = 'biasa' | 'khusus' | 'fleksibel' | 'libur';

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
  const awal: Pilihan = manualLibur ? 'libur' : khusus?.fleksibel ? 'fleksibel' : khusus ? 'khusus' : 'biasa';
  const [pilih, setPilih] = useState<Pilihan>(awal);
  const [masuk, setMasuk] = useState((!khusus?.fleksibel && khusus?.masuk) || biasa.masuk);
  const [pulang, setPulang] = useState((!khusus?.fleksibel && khusus?.pulang) || biasa.pulang);
  const [ket, setKet] = useState(khusus?.keterangan || manualLibur?.keterangan || '');
  if (!can('settings.manage') || kaldikLibur || !biasa.hariKerja) return null;

  const buka = () => {
    setPilih(awal);
    setMasuk((!khusus?.fleksibel && khusus?.masuk) || biasa.masuk);
    setPulang((!khusus?.fleksibel && khusus?.pulang) || biasa.pulang);
    setKet(khusus?.keterangan || manualLibur?.keterangan || '');
    setOpen(true);
  };
  const simpan = async () => {
    const hariLibur = settings.hariLibur.filter((h) => h.tanggal !== tanggal);
    const jamKhusus = settings.jamKhusus.filter((j) => j.tanggal !== tanggal);
    if (pilih === 'libur') hariLibur.push({ tanggal, keterangan: ket.trim() || 'Libur' });
    if (pilih === 'khusus') jamKhusus.push({ tanggal, masuk, pulang, keterangan: ket.trim() || 'Pulang lebih awal' });
    if (pilih === 'fleksibel') jamKhusus.push({ tanggal, masuk: biasa.masuk, pulang: biasa.pulang, keterangan: ket.trim() || 'Jam fleksibel', fleksibel: true });
    hariLibur.sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    setBusy(true);
    const r = await run(() => api<{ settings: Settings }>('/settings', { method: 'PUT', body: { ...settings, hariLibur, jamKhusus } }),
      pilih === 'libur' ? 'Tanggal ini dicatat libur.' : pilih === 'khusus' ? 'Jam kerja khusus tersimpan.' : pilih === 'fleksibel' ? 'Tanggal ini memakai jam fleksibel.' : 'Kembali ke jam kerja biasa.');
    setBusy(false);
    if (r) { setSettings(r.settings); setOpen(false); reload(); }
  };

  const opsi: { v: Pilihan; judul: string; sub: string }[] = [
    { v: 'biasa', judul: 'Jam kerja biasa', sub: biasa.hariKerja ? `${jamTampil(biasa.masuk)}–${jamTampil(biasa.pulang)}` : 'Bukan hari kerja' },
    { v: 'khusus', judul: 'Jam khusus', sub: 'Mis. pulang lebih awal' },
    { v: 'fleksibel', judul: 'Jam fleksibel', sub: 'Cukup absen masuk & pulang' },
    { v: 'libur', judul: 'Libur', sub: 'Tidak dihitung hari kerja' },
  ];
  return (
    <>
      <Button variant="secondary" size="sm" onClick={buka}><CalendarClock className="w-4 h-4" /> Ubah jam hari ini</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={`Jam kerja ${HARI[dayOfWeek(tanggal)]}, ${fmtTanggal(tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}`}
        footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Batal</Button><Button onClick={simpan} loading={busy}>Simpan</Button></>}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
            <Input placeholder={pilih === 'libur' ? 'mis. Libur Sabtu' : pilih === 'fleksibel' ? 'mis. Classmeeting, kegiatan luar kelas' : 'mis. Pulang lebih awal, rapat guru'} value={ket} onChange={(e) => setKet(e.target.value)} />
          </Field>
        )}
        <p className="text-[11px] text-slate-500 mt-3">
          {pilih === 'libur'
            ? 'Guru tidak perlu absen dan tanggal ini tidak dihitung hari kerja. Catatan kehadiran yang sudah ada tidak dihapus.'
            : pilih === 'khusus'
              ? 'Keterlambatan dihitung dari jam masuk ini, dan absen masuk ditutup pada jam pulang ini. Hanya berlaku untuk tanggal ini.'
              : pilih === 'fleksibel'
                ? 'Guru tetap absen masuk dan pulang di titik sekolah, tanpa status terlambat dan tanpa batas jam absen. Tetap dihitung hari kerja. Hanya berlaku untuk tanggal ini.'
                : 'Tanggal ini mengikuti jam kerja mingguan di Pengaturan.'}
        </p>
      </Modal>
    </>
  );
}
