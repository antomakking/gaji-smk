import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, CalendarClock, Fingerprint, LogIn, LogOut, Clock, CalendarCheck, Award, Wallet, AlertTriangle, Users, Boxes, Wrench, BookOpen, Target, TrendingUp, MapPin,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { sapaan, sapaanNama } from '../shared/sapaan';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Progres, Spinner, Stat, Textarea, fmtTanggal, run, cn } from '../components/ui';
import { STATUS_HADIR, UDZUR_LABEL, formatRp, HARI, type StatusHadir } from '../shared/model';
import { STATUS_SLIP } from '../shared/model';

const JENIS_IZIN: Record<string, string> = { S: 'Sakit', I: 'Izin', C: 'Cuti', DL: 'Dinas luar' };

const PRED_COLOR: Record<string, string> = { 'Amat Baik': 'green', Baik: 'sky', Cukup: 'amber', Kurang: 'rose', 'Sangat Kurang': 'rose', 'Belum dinilai': 'zinc' };

export default function Dashboard() {
  const { user, settings, can } = useApp();
  const [d, setD] = useState<any>(null);
  const [sarpras, setSarpras] = useState<any>(null);
  const load = useCallback(() => {
    api('/dashboard').then(setD).catch(() => setD({}));
  }, []);
  useEffect(() => {
    load();
    api('/sarpras/saya').then(setSarpras).catch(() => setSarpras(null));
  }, [load]);
  if (!d) return <Spinner />;
  const hariStr = `${HARI[new Date(`${d.tanggal}T00:00:00`).getDay()]}, ${fmtTanggal(d.tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}`;

  return (
    <div className="space-y-6">
      <PageHeader icon={LayoutDashboard} kicker={hariStr} title={`Assalamu'alaikum, ${sapaanNama(user.name, user.jenisKelamin)}`}
        desc={doaHariIni(d.tanggal)} />

      {d.saya ? <Pribadi d={d} reload={load} sarpras={sarpras} /> : (
        !can('hadir.view') && <Card className="p-5 text-sm text-slate-600">Akun ini belum ditautkan ke data pegawai. Hubungi Admin SDM agar dapat absen dan melihat kinerja/slip gaji.</Card>
      )}

      {d.tim && <Tim d={d} />}
      {d.gaji && (
        <Card title={<span className="flex items-center gap-2"><Wallet className="w-4 h-4 text-brand-500" /> Penggajian {d.gaji.label}</span>}
          action={<Link to="/gaji" className="text-xs text-brand-600 hover:underline">Buka penggajian →</Link>}>
          <div className="px-4 pb-4">
            {d.gaji.perStatus.length === 0 ? <p className="text-sm text-slate-500">Gaji periode ini belum dihitung.</p> : (
              <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {d.gaji.perStatus.map((s: any) => (
                  <div key={s.status} className="rounded-lg bg-slate-50 p-3">
                    <div className="text-[11px] text-slate-500">{STATUS_SLIP[s.status as keyof typeof STATUS_SLIP] ?? s.status}</div>
                    <div className="font-semibold num">{s.n} slip</div>
                    <div className="text-xs text-slate-600 num">{formatRp(s.total)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      )}
      <p className="text-xs text-slate-400">
        {d.hariKerjaHariIni ? `Jam kerja hari ini ${d.jamKerja?.masuk}–${d.jamKerja?.pulang} WITA.` : d.liburHariIni ? `Hari ini libur: ${d.liburHariIni}.` : 'Hari ini bukan hari kerja.'}
        {d.hariKerjaHariIni && d.kaldikHariIni?.keterangan?.length ? ` Kalender pendidikan: ${d.kaldikHariIni.keterangan.join(' · ')}.` : ''} Terlambat tanpa udzur syar'i dipotong {formatRp(settings.tarif.potonganTerlambatPerMenit)}/menit.
      </p>
    </div>
  );
}

function Pribadi({ d, reload, sarpras }: { d: any; reload: () => void; sarpras: any }) {
  const { settings, user, namaPegawai } = useApp();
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
      const pos = settings.lokasiAbsen?.aktif ? await ambilLokasi() : null;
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
  const rk = s.rekap;

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <Card className="p-5 lg:col-span-1">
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
              {h.pakaianRapi === 'YA' && <p className="text-xs text-emerald-700">Seragam rapi & sepatu sesuai aturan</p>}
              {h.pakaianRapi === 'TIDAK' && <p className="text-xs text-rose-700">Seragam/sepatu belum sesuai aturan: <span className="text-slate-600">{h.alasanPakaian}</span></p>}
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
            <Button className="flex-1" onClick={() => { setRapi(''); setAlasanPakaian(''); setMasuk(true); }} loading={busy && !masuk && !pulang} disabled={!!d.liburHariIni || !!h?.jamMasuk || (h && !st?.hadir)}><LogIn className="w-4 h-4" /> Masuk</Button>
            <Button className="flex-1" variant="secondary" onClick={() => { setTadarus(''); setTJumlah(''); setAlasanTadarus(''); setArea(''); setAlasanArea(''); setPulang(true); }} disabled={!!d.liburHariIni || !h?.jamMasuk || !!h?.jamPulang}><LogOut className="w-4 h-4" /> Pulang</Button>
          </div>
        ) : <p className="mt-4 text-xs text-slate-500">Absen dicatat oleh Kepala Sekolah.</p>}
        <p className="mt-3 text-[11px] text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Waktu dicatat dari jam server (WITA), bukan jam HP.</p>
        {settings.absenMandiri && settings.lokasiAbsen?.aktif && (
          <p className="mt-1 text-[11px] text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> Absen hanya dalam radius {settings.lokasiAbsen.radiusMeter} m dari sekolah. Izinkan akses lokasi (GPS) saat diminta.</p>
        )}
      </Card>

      <Card className="p-5 lg:col-span-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarCheck className="w-4 h-4 text-brand-500" /> Kehadiran saya — periode {d.periodeInfo.label}</div>
          <Link to="/kehadiran" className="text-xs text-brand-600 hover:underline">Rincian →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          <Mini label="Hadir" value={`${rk.hadir}/${rk.hariKerja}`} sub={`${rk.persenHadir}% hari kerja`} />
          <Mini label="Tepat waktu" value={`${rk.persenTepatWaktu}%`} sub={`${rk.terlambat}× terlambat · ${rk.menitTerlambatDipotong ?? rk.menitTerlambat} mnt dipotong`} tone={rk.terlambat ? 'amber' : undefined} />
          <Mini label="JP mengajar" value={rk.jpMengajar} sub="tercatat periode ini" />
          <Mini label="Sakit / Izin / Alpa" value={`${rk.sakit} / ${rk.izin + rk.cuti} / ${rk.alpa}`} tone={rk.alpa ? 'rose' : undefined} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/izin"><Button variant="secondary" size="sm">Ajukan izin / cuti</Button></Link>
        </div>
        {(s.izin?.length > 0 || s.udzur?.length > 0) && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="text-sm font-semibold text-slate-800 mb-1">Progres pengajuan saya</div>
            <ul className="divide-y divide-slate-100">
              {(s.izin || []).map((iz: any) => (
                <li key={iz.id} className="py-2.5">
                  <div className="text-sm"><b>{JENIS_IZIN[iz.jenis] || iz.jenis}</b> <span className="text-slate-600">{fmtTanggal(iz.tanggalMulai)}{iz.tanggalSelesai !== iz.tanggalMulai ? ` – ${fmtTanggal(iz.tanggalSelesai)}` : ''}</span></div>
                  <Progres status={iz.status === 'DIAJUKAN' ? 'MENUNGGU' : iz.status === 'DISETUJUI' ? 'SETUJU' : 'TOLAK'}
                    diajukan={iz.createdAt ? fmtTanggal(String(iz.createdAt).slice(0, 10)) : undefined} oleh={iz.diputuskanOleh} catatan={iz.catatan} />
                </li>
              ))}
              {(s.udzur || []).map((k: any) => (
                <li key={k.id} className="py-2.5">
                  <div className="text-sm"><b>Udzur terlambat</b> <span className="text-slate-600">{fmtTanggal(k.tanggal)} · {k.menitTerlambat} menit</span></div>
                  <Progres status={k.udzur === 'DIAJUKAN' ? 'MENUNGGU' : k.udzur === 'DITERIMA' ? 'SETUJU' : 'TOLAK'} diajukan={k.alasanUdzur}
                    oleh={k.udzur !== 'DIAJUKAN' ? k.udzurOleh : undefined} labelSetuju="Diterima, tidak dipotong" />
                </li>
              ))}
            </ul>
            <Link to="/izin" className="text-xs text-brand-600 hover:underline">Semua pengajuan izin & cuti →</Link>
          </div>
        )}
      </Card>

      {(user.role !== 'Tenaga Kependidikan' || s.jadwal?.length > 0 || s.tugasInfal?.length > 0) && <Card className="p-5 lg:col-span-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarClock className="w-4 h-4 text-brand-500" /> Jadwal saya hari ini</div>
          <Link to="/jadwal" className="text-xs text-brand-600 hover:underline">Jadwal lengkap →</Link>
        </div>
        {s.tugasInfal?.some((t: any) => t.guruPenggantiId === user.pegawaiId) && (
          <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
            <div className="font-semibold text-amber-800">Tugas menggantikan (infal) hari ini</div>
            {s.tugasInfal.filter((t: any) => t.guruPenggantiId === user.pegawaiId).map((t: any) => (
              <div key={t.id} className="text-amber-900">{t.jam ? t.jam.replace('-', '–') : ''} · <b>{t.kelas}</b> {t.mapel} — menggantikan {namaPegawai(t.guruAbsenId).split(',')[0]}</div>
            ))}
          </div>
        )}
        {s.tugasInfal?.some((t: any) => t.guruAbsenId === user.pegawaiId) && (
          <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
            Kelas {sapaan(user.jenisKelamin)} hari ini digantikan oleh: {s.tugasInfal.filter((t: any) => t.guruAbsenId === user.pegawaiId).map((t: any) => `${t.kelas} (${t.jam ? t.jam.replace('-', '–') : ''}) → ${namaPegawai(t.guruPenggantiId).split(',')[0]}`).join('; ')}
          </div>
        )}
        {s.jadwal?.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {s.jadwal.map((j: any) => (
              <div key={j.id} className={cn('rounded-lg px-3 py-2 text-xs', j.jamKe ? 'bg-brand-50 text-brand-900' : 'bg-slate-100 text-slate-600')}>
                <div className="font-semibold">{j.jamKe ? `Jam ke-${j.jamKe}` : 'Kegiatan'} · {j.jamMulai}–{j.jamSelesai}</div>
                <div>{j.kelas} · {j.mapel || 'Pendampingan'}</div>
              </div>
            ))}
          </div>
        ) : <p className="mt-3 text-sm text-slate-500">Tidak ada jadwal mengajar hari ini.</p>}
      </Card>}

      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Award className="w-4 h-4 text-brand-500" /> Kinerja saya</div>
          <Link to="/kinerja" className="text-xs text-brand-600 hover:underline">Buka →</Link>
        </div>
        {s.kinerja ? (
          <div className="mt-3">
            <div className="flex items-end gap-2"><span className="text-3xl font-bold num">{s.kinerja.nilai}</span><Badge color={PRED_COLOR[s.kinerja.predikat]}>{s.kinerja.predikat}</Badge></div>
            <div className="text-xs text-slate-500 mt-1">Penilaian final {s.kinerja.periode}</div>
            {s.kinerja.rtl && <div className="mt-3 text-sm bg-brand-50 rounded-lg p-3"><div className="text-[11px] font-semibold text-brand-700 flex items-center gap-1"><Target className="w-3 h-3" /> Rencana tindak lanjut</div><p className="text-slate-700 mt-1 whitespace-pre-line">{s.kinerja.rtl}</p></div>}
          </div>
        ) : <p className="mt-3 text-sm text-slate-500">Belum ada penilaian final dari atasan.</p>}
        <div className="mt-3 text-xs text-slate-600">
          Penilaian diri {settings.kinerja.periodeAktif}: {s.penilaianDiri ? <Badge color={s.penilaianDiri.status === 'FINAL' ? 'green' : 'amber'}>{s.penilaianDiri.status === 'FINAL' ? 'terkirim' : 'draf'}</Badge> : <Link className="text-brand-600 underline" to="/kinerja">isi sekarang</Link>}
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Wallet className="w-4 h-4 text-brand-500" /> Slip gaji terakhir</div>
          <Link to="/gaji" className="text-xs text-brand-600 hover:underline">Semua slip →</Link>
        </div>
        {s.slip ? (
          <div className="mt-3">
            <div className="text-xs text-slate-500">{s.slip.rincian?.periode?.label}</div>
            <div className="text-2xl font-bold num mt-0.5">{formatRp(s.slip.gajiBersih)}</div>
            <Badge color={s.slip.status === 'DITRANSFER' ? 'green' : 'sky'}>{STATUS_SLIP[s.slip.status as keyof typeof STATUS_SLIP]}</Badge>
          </div>
        ) : <p className="mt-3 text-sm text-slate-500">Belum ada slip yang disetujui.</p>}
      </Card>

      <Card className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Boxes className="w-4 h-4 text-brand-500" /> Dari SIM Sarpras</div>
        {!sarpras ? <p className="mt-3 text-sm text-slate-500">Tidak dapat memuat data sarpras.</p> : (
          <div className="mt-3 space-y-2 text-sm">
            {sarpras.peminjaman.length + sarpras.pemeliharaan.length + sarpras.buku.length === 0 && <p className="text-slate-500">Tidak ada peminjaman aktif atau laporan kerusakan atas nama {sapaan(user.jenisKelamin)}.</p>}
            {sarpras.peminjaman.map((x: any) => <p key={x.id} className="flex gap-2"><Boxes className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" /><span>{x.item} <span className="text-xs text-slate-500">({fmtTanggal(x.mulai)}–{fmtTanggal(x.selesai)}, {x.status})</span></span></p>)}
            {sarpras.buku.map((x: any) => <p key={x.id} className="flex gap-2"><BookOpen className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" /><span>{x.judul} <span className="text-xs text-slate-500">(jatuh tempo {fmtTanggal(x.jatuhTempo)})</span></span></p>)}
            {sarpras.pemeliharaan.map((x: any) => <p key={x.id} className="flex gap-2"><Wrench className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" /><span>{x.judul || x.aset} <span className="text-xs text-slate-500">({x.status})</span></span></p>)}
          </div>
        )}
      </Card>

      <Modal open={udzur} onClose={() => setUdzur(false)} title="Ajukan udzur syar'i keterlambatan"
        footer={<><Button variant="secondary" onClick={() => setUdzur(false)}>Batal</Button><Button onClick={ajukanUdzur} loading={busy} disabled={alasan.trim().length < 5}>Kirim</Button></>}>
        <p className="text-sm text-slate-600 mb-3">Terlambat {h?.menitTerlambat} menit hari ini. Bila udzur diterima, keterlambatan ini tidak dipotong dari gaji.</p>
        <Field label="Alasan udzur" hint="Contoh: mengantar anggota keluarga berobat, hujan deras/banjir, kecelakaan, tugas sekolah di luar."><Textarea value={alasan} onChange={(e) => setAlasan(e.target.value)} /></Field>
      </Modal>
      <Modal open={masuk} onClose={() => setMasuk(false)} title="Absen masuk"
        footer={<><Button variant="secondary" onClick={() => setMasuk(false)}>Batal</Button><Button onClick={() => absen('masuk')} loading={busy} disabled={!rapi || (rapi === 'TIDAK' && alasanPakaian.trim().length < 3)}>Simpan absen masuk</Button></>}>
        <p className="text-sm font-medium text-slate-800">Saya hari ini menggunakan seragam rapi dan menggunakan sepatu sesuai aturan?</p>
        <YaTidak value={rapi} onChange={setRapi} />
        {rapi === 'TIDAK' && (
          <div className="mt-3">
            <Field label="Alasan (wajib)" hint="Contoh: sepatu basah kehujanan, seragam sedang dicuci."><Textarea value={alasanPakaian} onChange={(e) => setAlasanPakaian(e.target.value)} maxLength={300} autoFocus /></Field>
          </div>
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
        </div>
      </Modal>
    </div>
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

function Mini({ label, value, sub, tone }: { label: string; value: React.ReactNode; sub?: string; tone?: 'amber' | 'rose' }) {
  return (
    <div className={cn('rounded-lg p-3', tone === 'amber' ? 'bg-amber-50' : tone === 'rose' ? 'bg-rose-50' : 'bg-slate-50')}>
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="text-lg font-bold num">{value}</div>
      {sub && <div className="text-[11px] text-slate-500">{sub}</div>}
    </div>
  );
}

function Tim({ d }: { d: any }) {
  const t = d.tim;
  const k = d.kinerja;
  const hadirHariIni = t.hariIni.H + t.hariIni.T + t.hariIni.DL;
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2"><Users className="w-4 h-4" /> Ringkasan sekolah</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat label="Hadir hari ini" value={`${hadirHariIni}/${t.jumlahPegawai}`} sub={`${t.hariIni.T} terlambat · ${t.hariIni.belum} belum tercatat`} icon={CalendarCheck} tone="green" />
        <Stat label="Rata-rata kehadiran periode" value={`${t.rataHadir}%`} sub={`${t.hariKerja} hari kerja berjalan`} icon={TrendingUp} />
        <Stat label="Rata-rata tepat waktu" value={`${t.rataTepatWaktu}%`} sub={`total ${t.totalMenitTerlambat} menit terlambat`} icon={Clock} tone={t.rataTepatWaktu < 90 ? 'amber' : 'green'} />
        <Stat label="Menunggu keputusan" value={t.izinMenunggu + (t.udzurMenunggu || 0)} sub={<span><Link className="text-brand-600 underline" to="/izin">{t.izinMenunggu} izin</Link> · <Link className="text-brand-600 underline" to="/kehadiran?tab=udzur">{t.udzurMenunggu || 0} udzur terlambat</Link></span>} icon={AlertTriangle} tone={t.izinMenunggu + (t.udzurMenunggu || 0) ? 'amber' : 'brand'} />
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <Card title="Belum tercatat hari ini" action={<Link to="/kehadiran" className="text-xs text-brand-600 hover:underline">Isi lembar →</Link>}>
          <div className="px-4 pb-4 max-h-64 overflow-y-auto">
            {t.belumAbsen.length === 0 ? <Empty>Semua sudah tercatat. Alhamdulillah.</Empty> : (
              <ul className="text-sm divide-y divide-slate-100">{t.belumAbsen.map((p: any) => <li key={p.id} className="py-1.5">{p.nama}</li>)}</ul>
            )}
          </div>
        </Card>
        <Card title="Keterlambatan terbanyak (periode ini)">
          <div className="px-4 pb-4">
            {t.palingSeringTerlambat.length === 0 ? <Empty>Belum ada keterlambatan.</Empty> : (
              <ul className="text-sm divide-y divide-slate-100">{t.palingSeringTerlambat.map((p: any) => (
                <li key={p.id} className="py-1.5 flex justify-between gap-2"><span className="truncate">{p.nama}</span><span className="text-amber-700 num shrink-0">{p.terlambat}× · {p.menitTerlambat} mnt</span></li>
              ))}</ul>
            )}
          </div>
        </Card>
        {k && (
          <Card title={`Kinerja ${k.periode}`} action={<Link to="/kinerja" className="text-xs text-brand-600 hover:underline">Penilaian →</Link>}>
            <div className="px-4 pb-4 space-y-2">
              {Object.entries(k.sebaran as Record<string, number>).map(([p, n]) => {
                const total = Object.values(k.sebaran as Record<string, number>).reduce((a, b) => a + b, 0) || 1;
                return (
                  <div key={p} className="text-xs">
                    <div className="flex justify-between"><span>{p}</span><span className="num">{n}</span></div>
                    <div className="h-1.5 rounded-full bg-slate-100 mt-1"><div className={cn('h-1.5 rounded-full', p === 'Belum dinilai' ? 'bg-slate-300' : p === 'Amat Baik' || p === 'Baik' ? 'bg-emerald-500' : p === 'Cukup' ? 'bg-amber-500' : 'bg-rose-500')} style={{ width: `${(n / total) * 100}%` }} /></div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}
      </div>
      {k && k.pembinaan.length > 0 && (
        <Card title={<span className="flex items-center gap-2"><Target className="w-4 h-4 text-amber-500" /> Perlu pendampingan / pembinaan</span>}>
          <div className="px-4 pb-4">
            <p className="text-xs text-slate-500 mb-2">Diambil otomatis dari nilai kinerja &lt; 76, kehadiran &lt; 85%, atau terlambat ≥ 4 kali dalam periode berjalan. Gunakan sebagai bahan coaching, bukan sanksi.</p>
            <ul className="text-sm divide-y divide-slate-100">{k.pembinaan.map((p: any) => <li key={p.id} className="py-1.5 flex flex-col sm:flex-row sm:justify-between gap-1"><span className="font-medium">{p.nama}</span><span className="text-slate-600">{p.alasan}</span></li>)}</ul>
          </div>
        </Card>
      )}
    </div>
  );
}

/** Ambil lokasi HP lewat GPS browser. */
function ambilLokasi(): Promise<{ lat: number; lng: number; akurasi: number }> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) return reject(new Error('Browser ini tidak mendukung lokasi. Gunakan Chrome/Safari di HP.'));
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, akurasi: p.coords.accuracy }),
      (e) => reject(new Error(e.code === e.PERMISSION_DENIED
        ? 'Akses lokasi ditolak. Izinkan lokasi untuk situs ini di pengaturan browser, lalu coba lagi.'
        : 'Lokasi belum terbaca. Pastikan GPS HP aktif, lalu coba lagi.')),
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
    );
  });
}

/** Doa penyemangat, berganti setiap hari. */
const DOA = [
  'Bismillah. Semoga Allah memudahkan setiap langkah kita hari ini dan menjadikannya amal jariyah.',
  'Rabbisyrah lī shadrī wa yassir lī amrī. Ya Allah, lapangkanlah dadaku dan mudahkanlah urusanku.',
  'Rabbi zidnī ‘ilmā. Ya Allah, tambahkanlah ilmu kepadaku, dan berkahilah ilmu yang kami ajarkan.',
  'Allāhumma innī as’aluka ‘ilman nāfi‘ā, wa rizqan thayyibā, wa ‘amalan mutaqabbalā. Semoga hari ini penuh berkah.',
  'Semoga lelah hari ini menjadi penggugur dosa dan pemberat timbangan kebaikan kita. Semangat!',
  'Ya Allah, jadikanlah murid-murid kami generasi yang shalih, cerdas, dan bermanfaat bagi umat.',
  'Hasbunallāh wa ni‘mal wakīl. Cukuplah Allah bagi kami; semoga setiap ikhtiar hari ini bernilai ibadah.',
];
function doaHariIni(tanggal: string) {
  const hari = Math.floor(new Date(`${tanggal}T00:00:00Z`).getTime() / 86400000);
  return DOA[((hari % DOA.length) + DOA.length) % DOA.length];
}
