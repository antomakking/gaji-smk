import { useState } from 'react';
import { Clock, Fingerprint, LogIn, LogOut, MapPin } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { sapaan } from '../shared/sapaan';
import { STATUS_HADIR, UDZUR_LABEL, formatRp, type StatusHadir } from '../shared/model';
import { Badge, Button, Card, Field, Input, Modal, Textarea, cn, run } from './ui';

/**
 * Kartu absen hari ini (masuk/pulang, udzur terlambat) beserta formulirnya.
 * variant "card" untuk tampilan desktop, "app" untuk banner di beranda tampilan HP.
 */
export function AbsenKartu({ d, reload, variant = 'card', className }: { d: any; reload: () => void; variant?: 'card' | 'app'; className?: string }) {
  const { settings, user } = useApp();
  const s = d.saya;
  const h = s.hariIni;
  const [pulang, setPulang] = useState(false);
  const [masuk, setMasuk] = useState(false);
  const [rapi, setRapi] = useState<'' | 'YA' | 'TIDAK'>('');
  const [alasanPakaian, setAlasanPakaian] = useState('');
  const [tadarus, setTadarus] = useState<'' | 'YA' | 'TIDAK'>('');
  const [tJumlah, setTJumlah] = useState('');
  const [tSatuan, setTSatuan] = useState<'HALAMAN' | 'LEMBAR'>('HALAMAN');
  const [alasanTadarus, setAlasanTadarus] = useState('');
  const [area, setArea] = useState<'' | 'YA' | 'TIDAK'>('');
  const [alasanArea, setAlasanArea] = useState('');
  const pulangLengkap = !!tadarus && !!area
    && (tadarus === 'YA' ? Number(tJumlah) > 0 : alasanTadarus.trim().length >= 3)
    && (area === 'YA' || alasanArea.trim().length >= 3);
  const [busy, setBusy] = useState(false);
  const [cariLokasi, setCariLokasi] = useState<null | number>(null);
  const [udzur, setUdzur] = useState(false);
  const [alasan, setAlasan] = useState('');
  const ajukanUdzur = async () => {
    setBusy(true);
    const r = await run(() => api(`/kehadiran/${h.id}/udzur`, { body: { alasan } }), "Udzur terkirim. Menunggu keputusan Kepala Sekolah.");
    setBusy(false);
    if (r) { setUdzur(false); setAlasan(''); reload(); }
  };
  const absen = async (aksi: 'masuk' | 'pulang') => {
    setBusy(true);
    const r = await run(async () => {
      let pos = null;
      if (settings.lokasiAbsen?.aktif) {
        setCariLokasi(-1);
        try {
          pos = await ambilLokasi(Math.max(10, settings.lokasiAbsen.radiusMeter), (a) => setCariLokasi(a));
        } finally {
          setCariLokasi(null);
        }
      }
      const pakaian = aksi === 'masuk'
        ? { pakaianRapi: rapi, alasanPakaian: rapi === 'TIDAK' ? alasanPakaian.trim() : '' }
        : { tadarus, tadarusJumlah: tadarus === 'YA' ? Number(tJumlah) : 0, tadarusSatuan: tSatuan, alasanTadarus: tadarus === 'TIDAK' ? alasanTadarus.trim() : '',
            areaRapi: area, alasanArea: area === 'TIDAK' ? alasanArea.trim() : '' };
      return api('/absen', { body: { aksi, ...pakaian, ...(pos || {}) } });
    }, aksi === 'pulang' ? 'Absen pulang tersimpan. Selamat beristirahat, semoga Allah mudahkan.' : undefined);
    setBusy(false);
    if (r) {
      setPulang(false);
      setMasuk(false);
      reload();
    }
  };
  const st = h ? STATUS_HADIR[h.status as StatusHadir] : null;
  const bukaMasuk = () => { setRapi(''); setAlasanPakaian(''); setMasuk(true); };
  const bukaPulang = () => { setTadarus(''); setTJumlah(''); setAlasanTadarus(''); setArea(''); setAlasanArea(''); setPulang(true); };
  const bisaMasuk = !d.liburHariIni && !h?.jamMasuk && !(h && !st?.hadir);
  const bisaPulang = !d.liburHariIni && !!h?.jamMasuk && !h?.jamPulang;

  const formulir = (
    <>
      <Modal open={udzur} onClose={() => setUdzur(false)} title="Ajukan udzur syar'i keterlambatan"
        footer={<><Button variant="secondary" onClick={() => setUdzur(false)}>Batal</Button><Button onClick={ajukanUdzur} loading={busy} disabled={alasan.trim().length < 5}>Kirim</Button></>}>
        <p className="text-sm text-slate-600 mb-3">Terlambat {h?.menitTerlambat} menit hari ini. Bila udzur diterima, keterlambatan ini tidak dipotong dari gaji.</p>
        <Field label="Alasan udzur" hint="Contoh: mengantar anggota keluarga berobat, hujan deras/banjir, kecelakaan, tugas sekolah di luar."><Textarea value={alasan} onChange={(e) => setAlasan(e.target.value)} /></Field>
      </Modal>
      <Modal open={masuk} onClose={() => setMasuk(false)} title="Absen masuk"
        footer={<><Button variant="secondary" onClick={() => setMasuk(false)}>Batal</Button><Button onClick={() => absen('masuk')} loading={busy} disabled={!rapi || (rapi === 'TIDAK' && alasanPakaian.trim().length < 3)}>Simpan absen masuk</Button></>}>
        <p className="text-sm font-medium text-slate-800">Saya hari ini menggunakan seragam dengan rapi, ID pegawai dan menggunakan sepatu sesuai aturan?</p>
        <YaTidak value={rapi} onChange={setRapi} />
        {rapi === 'TIDAK' && (
          <div className="mt-3">
            <Field label="Alasan (wajib)" hint="Contoh: sepatu basah kehujanan, seragam sedang dicuci, ID pegawai tertinggal."><Textarea value={alasanPakaian} onChange={(e) => setAlasanPakaian(e.target.value)} maxLength={300} autoFocus /></Field>
          </div>
        )}
        {cariLokasi != null && (
          <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-800"><MapPin className="h-3.5 w-3.5 shrink-0" />
            {cariLokasi < 0 ? 'Mencari lokasi GPS…' : `Mencari lokasi GPS… ketepatan saat ini ± ${Math.round(cariLokasi)} m`}</p>
        )}
      </Modal>
      <Modal open={pulang} onClose={() => setPulang(false)} title="Absen pulang"
        footer={<><Button variant="secondary" onClick={() => setPulang(false)}>Batal</Button><Button onClick={() => absen('pulang')} loading={busy} disabled={!pulangLengkap}>Simpan absen pulang</Button></>}>
        <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-slate-800">Apakah hari ini sudah tadarus?</p>
          <YaTidak value={tadarus} onChange={setTadarus} />
          {tadarus === 'YA' && (
            <div className="mt-3 flex items-end gap-2">
              <Field label="Berapa?" className="flex-1"><Input type="text" inputMode="numeric" pattern="[0-9]*" maxLength={3} value={tJumlah} onChange={(e) => setTJumlah(e.target.value.replace(/\D/g, '').replace(/^0+/, ''))} placeholder="Angka saja, mis. 2" /></Field>
              <div className="flex rounded-lg border border-slate-200 overflow-hidden h-10">
                {(['HALAMAN', 'LEMBAR'] as const).map((v) => (
                  <button key={v} type="button" onClick={() => setTSatuan(v)} className={cn('px-3 text-sm', tSatuan === v ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50')}>{v === 'HALAMAN' ? 'Halaman' : 'Lembar'}</button>
                ))}
              </div>
            </div>
          )}
          {tadarus === 'TIDAK' && <div className="mt-3"><Field label="Alasan (wajib)"><Textarea value={alasanTadarus} onChange={(e) => setAlasanTadarus(e.target.value)} maxLength={300} /></Field></div>}
        </div>
        <div>
          <p className="text-sm font-medium text-slate-800">Apakah area kerja sudah rapi sebelum ditinggalkan?</p>
          <YaTidak value={area} onChange={setArea} />
          {area === 'TIDAK' && <div className="mt-3"><Field label="Alasan (wajib)"><Textarea value={alasanArea} onChange={(e) => setAlasanArea(e.target.value)} maxLength={300} /></Field></div>}
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-700">
          JP mengajar hari ini sesuai jadwal: <b className="num">{s.jpJadwal || 0} JP</b>
          <p className="text-[11px] text-slate-500 mt-0.5">Diambil otomatis dari jadwal pelajaran. Jam menggantikan (infal) dihitung terpisah.</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 leading-relaxed">
          <p className="font-semibold">Jazakumullahu khairan.</p>
          <p className="mt-1">Terima kasih atas ikhtiar dan pengabdian {sapaan(user.jenisKelamin)} hari ini. Semoga Allah menerima setiap amal kebaikan, menjadikannya pemberat timbangan, dan mengampuni segala kekurangan kita.</p>
          <p className="mt-1">Selamat beristirahat. Semoga Allah mudahkan segala urusan dan mempertemukan kita kembali esok dalam keadaan sehat dan penuh semangat. Aamiin.</p>
        </div>
        {cariLokasi != null && (
          <p className="flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-800"><MapPin className="h-3.5 w-3.5 shrink-0" />
            {cariLokasi < 0 ? 'Mencari lokasi GPS…' : `Mencari lokasi GPS… ketepatan saat ini ± ${Math.round(cariLokasi)} m`}</p>
        )}
        </div>
      </Modal>
    </>
  );

  if (variant === 'app') {
    const judul = !h
      ? (d.hariKerjaHariIni ? `${sapaan(user.jenisKelamin)} belum absen hari ini` : d.liburHariIni ? `Libur: ${d.liburHariIni}` : 'Hari ini bukan hari kerja')
      : h.jamPulang ? `Sudah pulang pukul ${h.jamPulang}` : h.jamMasuk ? `Masuk pukul ${h.jamMasuk}` : (st?.label ?? 'Tercatat');
    return (
      <div className={cn('relative rounded-[22px] bg-cream p-4 shadow-[0_8px_24px_rgba(36,52,68,0.14)]', className)}>
        <div className="flex items-center gap-3.5">
          <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-ink">
            <Fingerprint className="h-[26px] w-[26px] text-gold" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-xs font-bold text-gold-deep">Absen hari ini</p>
            <p className="m-0 mt-0.5 text-[16px] font-extrabold leading-snug text-ink">{judul}</p>
            {h && (
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <Badge color={st?.color}>{st?.label}</Badge>
                {h.menitTerlambat > 0 && <span className="text-[11px] font-semibold text-amber-800">terlambat {h.menitTerlambat} menit</span>}
              </div>
            )}
          </div>
        </div>
        {h?.status === 'T' && !h.udzur && (
          <p className="mt-3 text-xs text-[#6b4a0c]">Dipotong {formatRp(h.menitTerlambat * settings.tarif.potonganTerlambatPerMenit)} kecuali ada udzur syar'i. <button className="font-bold underline" onClick={() => setUdzur(true)}>Ajukan udzur</button></p>
        )}
        {h?.status === 'T' && h.udzur && (
          <p className="mt-3 text-xs"><Badge color={h.udzur === 'DITERIMA' ? 'green' : h.udzur === 'DITOLAK' ? 'rose' : 'amber'}>{UDZUR_LABEL[h.udzur as keyof typeof UDZUR_LABEL]}</Badge></p>
        )}
        {settings.absenMandiri ? (
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <button type="button" onClick={bukaMasuk} disabled={!bisaMasuk || busy}
              className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-sm font-extrabold text-white disabled:bg-ink/10 disabled:text-ink/40 [&:disabled_svg]:text-ink/30 active:scale-[0.98] transition">
              <LogIn className="h-[18px] w-[18px] text-gold" /> Masuk
            </button>
            <button type="button" onClick={bukaPulang} disabled={!bisaPulang || busy}
              className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-ink/15 bg-white text-sm font-extrabold text-ink disabled:bg-transparent disabled:text-ink/35 active:scale-[0.98] transition">
              <LogOut className="h-[18px] w-[18px]" /> Pulang
            </button>
          </div>
        ) : <p className="mt-3 text-xs text-[#6b4a0c]">Absen dicatat oleh Kepala Sekolah.</p>}
        {settings.absenMandiri && (
          <p className="mt-2.5 flex items-center gap-1 text-[11px] text-[#6b4a0c]">
            {settings.lokasiAbsen?.aktif ? <><MapPin className="h-3 w-3 shrink-0" /> Dalam radius {settings.lokasiAbsen.radiusMeter} m dari sekolah · jam server WITA</> : <><Clock className="h-3 w-3 shrink-0" /> Waktu dicatat dari jam server (WITA)</>}
          </p>
        )}
        {formulir}
      </div>
    );
  }

  return (
    <>
      <Card className={cn('p-5', className)}>
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Fingerprint className="w-4 h-4 text-brand-500" /> Absen hari ini</div>
        <div className="mt-4">
          {!h ? (
            <p className="text-sm text-slate-500">{d.hariKerjaHariIni ? `${sapaan(user.jenisKelamin)} belum absen.` : d.liburHariIni ? `Hari ini libur: ${d.liburHariIni}.` : 'Hari ini bukan hari kerja.'}</p>
          ) : (
            <div className="space-y-1">
              <Badge color={st?.color}>{st?.label}</Badge>
              {h.jamMasuk && <p className="text-sm text-slate-600">Masuk <b className="num">{h.jamMasuk}</b>{h.menitTerlambat > 0 && <span className="text-amber-700"> · terlambat {h.menitTerlambat} menit</span>}</p>}
              {h.status === 'T' && (
                h.udzur ? (
                  <p className="text-xs"><Badge color={h.udzur === 'DITERIMA' ? 'green' : h.udzur === 'DITOLAK' ? 'rose' : 'amber'}>{UDZUR_LABEL[h.udzur as keyof typeof UDZUR_LABEL]}</Badge> <span className="text-slate-500">{h.alasanUdzur}</span></p>
                ) : (
                  <p className="text-xs text-slate-500">Dipotong {formatRp(h.menitTerlambat * settings.tarif.potonganTerlambatPerMenit)} kecuali ada udzur syar'i. <button className="text-brand-600 underline" onClick={() => setUdzur(true)}>Ajukan udzur</button></p>
                )
              )}
              {h.pakaianRapi === 'YA' && <p className="text-xs text-emerald-700">Seragam rapi, ID pegawai & sepatu sesuai aturan</p>}
              {h.pakaianRapi === 'TIDAK' && <p className="text-xs text-rose-700">Seragam/ID pegawai/sepatu belum sesuai aturan: <span className="text-slate-600">{h.alasanPakaian}</span></p>}
              {h.jamPulang && <p className="text-sm text-slate-600">Pulang <b className="num">{h.jamPulang}</b> · {h.jpMengajar} JP mengajar</p>}
              {h.tadarus === 'YA' && <p className="text-xs text-emerald-700">Tadarus {h.tadarusJumlah} {h.tadarusSatuan === 'LEMBAR' ? 'lembar' : 'halaman'}</p>}
              {h.tadarus === 'TIDAK' && <p className="text-xs text-rose-700">Belum tadarus: <span className="text-slate-600">{h.alasanTadarus}</span></p>}
              {h.areaRapi === 'YA' && <p className="text-xs text-emerald-700">Area kerja rapi sebelum ditinggalkan</p>}
              {h.areaRapi === 'TIDAK' && <p className="text-xs text-rose-700">Area kerja belum rapi: <span className="text-slate-600">{h.alasanArea}</span></p>}
              {h.keterangan && <p className="text-xs text-slate-500">{h.keterangan}</p>}
            </div>
          )}
        </div>
        {settings.absenMandiri ? (
          <div className="mt-4 flex gap-2">
            <Button className="flex-1" onClick={bukaMasuk} loading={busy && !masuk && !pulang} disabled={!!d.liburHariIni || !!h?.jamMasuk || (h && !st?.hadir)}><LogIn className="w-4 h-4" /> Masuk</Button>
            <Button className="flex-1" variant="secondary" onClick={bukaPulang} disabled={!!d.liburHariIni || !h?.jamMasuk || !!h?.jamPulang}><LogOut className="w-4 h-4" /> Pulang</Button>
          </div>
        ) : <p className="mt-4 text-xs text-slate-500">Absen dicatat oleh Kepala Sekolah.</p>}
        <p className="mt-3 text-[11px] text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Waktu dicatat dari jam server (WITA), bukan jam HP.</p>
        {settings.absenMandiri && settings.lokasiAbsen?.aktif && (
          <p className="mt-1 text-[11px] text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> Absen hanya dalam radius {settings.lokasiAbsen.radiusMeter} m dari sekolah. Izinkan akses lokasi (GPS) saat diminta.</p>
        )}
      </Card>
      {formulir}
    </>
  );
}

function YaTidak({ value, onChange }: { value: '' | 'YA' | 'TIDAK'; onChange: (v: 'YA' | 'TIDAK') => void }) {
  return (
    <div className="mt-2 grid grid-cols-2 gap-2">
      {(['YA', 'TIDAK'] as const).map((v) => (
        <button key={v} type="button" onClick={() => onChange(v)}
          className={cn('rounded-lg border px-3 py-2.5 text-sm font-semibold transition', value === v ? (v === 'YA' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-rose-500 bg-rose-50 text-rose-700') : 'border-slate-200 text-slate-600 hover:bg-slate-50')}>
          {v === 'YA' ? 'Ya' : 'Tidak'}
        </button>
      ))}
    </div>
  );
}


/**
 * Ambil lokasi HP lewat GPS browser.
 * Bacaan pertama HP sering masih kasar (dari sinyal seluler/wifi, meleset ratusan meter),
 * jadi lokasi dipantau beberapa detik dan bacaan yang paling akurat yang dipakai.
 * Berhenti lebih cepat begitu akurasinya sudah cukup (<= targetAkurasi meter).
 */
export function ambilLokasi(
  targetAkurasi = 15,
  onProgress?: (akurasi: number) => void,
  batasMs = 20000,
): Promise<{ lat: number; lng: number; akurasi: number }> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) return reject(new Error('Browser ini tidak mendukung lokasi. Gunakan Chrome/Safari di HP.'));
    let terbaik: { lat: number; lng: number; akurasi: number } | null = null;
    let selesai = false;
    let id: number | null = null;
    const akhiri = (err?: Error) => {
      if (selesai) return;
      selesai = true;
      if (id != null) navigator.geolocation.clearWatch(id);
      clearTimeout(timer);
      if (terbaik) resolve(terbaik);
      else reject(err ?? new Error('Lokasi belum terbaca. Pastikan GPS HP aktif, lalu coba lagi.'));
    };
    const timer = setTimeout(() => akhiri(), batasMs);
    id = navigator.geolocation.watchPosition(
      (p) => {
        const baru = { lat: p.coords.latitude, lng: p.coords.longitude, akurasi: p.coords.accuracy };
        if (!terbaik || baru.akurasi <= terbaik.akurasi) terbaik = baru;
        onProgress?.(terbaik.akurasi);
        if (terbaik.akurasi <= targetAkurasi) akhiri();
      },
      (e) => {
        if (e.code === e.PERMISSION_DENIED) {
          terbaik = null;
          akhiri(new Error('Akses lokasi ditolak. Izinkan lokasi untuk situs ini di pengaturan browser, lalu coba lagi.'));
        }
        // Gagal sementara (sinyal/timeout): tetap menunggu sampai batas waktu.
      },
      { enableHighAccuracy: true, timeout: batasMs, maximumAge: 0 },
    );
  });
}

