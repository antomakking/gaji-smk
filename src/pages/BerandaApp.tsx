import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BookOpen, Boxes, CalendarCheck, CalendarClock, Clock, ExternalLink, IdCard, Repeat, Target, Users, Wallet, Wrench,
} from 'lucide-react';
import { useApp } from '../lib/app';
import { GRUP_ADMIN, inisial, menuUntuk, type NavItem } from '../lib/menu';
import { JENIS_IZIN, PRED_COLOR, doaHariIni } from '../lib/beranda';
import { jumlahInfoBaru } from '../lib/info';
import { sapaan, sapaanNama } from '../shared/sapaan';
import { HARI, STATUS_SLIP, formatRp } from '../shared/model';
import { AbsenKartu } from '../components/Absen';
import { Badge, Progres, cn, fmtTanggal, fmtWaktuDetik, diajukanUdzur } from '../components/ui';

/**
 * Beranda tampilan app (HP). Tata letak terinspirasi Haramain Life:
 * bagian atas gelap dengan kartu sapaan, banner absen yang menumpang, grid ikon menu,
 * lalu kartu-kartu ringkas. Warna tetap biru baja logo SMK IT Ibnul Qayyim dengan aksen emas.
 */
export default function BerandaApp({ d, sarpras, reload }: { d: any; sarpras: any; reload: () => void }) {
  const { user, settings, can, namaPegawai } = useApp();
  const s = d.saya;
  const t = d.tim;
  const tgl = d.tanggal ? new Date(`${d.tanggal}T00:00:00`) : new Date();
  const hariStr = `${HARI[tgl.getDay()]}, ${fmtTanggal(d.tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const menunggu = t ? t.izinMenunggu + (t.udzurMenunggu || 0) : 0;
  const grupMenu = menuUntuk(user, can);
  // Urutan kartu: menu harian & informasi, lalu SIM Sarpras, lalu menu administrasi (kepsek/admin) di akhir.
  // Penggajian dan Kinerja tidak ditaruh di grid ikon (sudah ada kartu Slip gaji dan Kinerja di bawah) agar jumlah ikon pas.
  const menu = grupMenu.filter((g) => g.label !== GRUP_ADMIN).flatMap((g) => g.items).filter((i) => i.to !== '/' && !i.sembunyiDiBeranda);
  const menuAdmin = grupMenu.filter((g) => g.label === GRUP_ADMIN).flatMap((g) => g.items);
  const kartu = ({ to, label, pendek, icon: Icon }: NavItem) => (
    <Link key={to} to={to} className="flex min-w-0 flex-col items-center gap-2">
      <span className="relative flex h-16 w-16 items-center justify-center rounded-[20px] border border-line bg-white transition-transform active:scale-95">
        <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-brand-100">
          <Icon className="h-[22px] w-[22px] text-brand-800" />
        </span>
        {lencana[to] > 0 && (
          <span className="absolute -top-[9px] left-1/2 -translate-x-1/2 rounded-lg bg-gold px-[7px] py-0.5 text-[9px] font-extrabold whitespace-nowrap text-ink">
            {lencana[to]} {teksLencana[to] || 'menunggu'}
          </span>
        )}
      </span>
      <span className="w-full text-center text-xs font-semibold leading-tight text-ink break-words line-clamp-2">{pendek || label}</span>
    </Link>
  );
  const lencana: Record<string, number> = {
    '/izin': t?.izinMenunggu || 0, '/kehadiran': t?.udzurMenunggu || 0, '/saran': t?.saranBaru || 0, '/sop': t?.sopMasukanBaru || 0, '/info': jumlahInfoBaru(user.id, d.infoTerbaru),
  };
  const teksLencana: Record<string, string> = { '/info': 'baru' };

  return (
    <div className="-mx-4">
      {/* Bagian atas gelap */}
      <div className="flex flex-col gap-[18px] bg-ink px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[120px]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1.5">
              <img src="/logo.png" alt="Logo SMK IT Ibnul Qayyim" className="h-full w-full object-contain" />
            </span>
            <div className="min-w-0">
              <h1 className="m-0 text-[22px] font-extrabold leading-tight tracking-tight text-white">SIM <span className="text-gold">Pegawai</span></h1>
              <p className="m-0 text-[11px] font-semibold text-sub truncate">SMK IT Ibnul Qayyim Makassar</p>
            </div>
          </div>
          <Link to="/menu" aria-label="Profil dan menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-edge text-[13px] font-extrabold uppercase text-white">
            {inisial(user.name)}
          </Link>
        </div>

        {/* Kartu sapaan & jam kerja */}
        <div className="relative overflow-hidden rounded-[22px] border border-ink-line bg-ink-2 p-[18px]">
          <img src="/logo.png" alt="" aria-hidden className="pointer-events-none absolute -right-8 -top-6 h-40 w-40 opacity-[0.07]" />
          <p className="relative m-0 text-xs font-semibold text-sub">Assalamu&rsquo;alaikum,</p>
          <p className="relative m-0 mt-0.5 line-clamp-2 text-lg font-bold text-white">{sapaanNama(user.name, user.jenisKelamin)}</p>
          <p className="relative m-0 mt-1 text-xs leading-snug text-sub line-clamp-2">{doaHariIni(d.tanggal)}</p>
          <div className="relative mt-3 grid grid-cols-2 border-t border-ink-line">
            <div className="py-3 pr-3">
              <p className="m-0 text-[11px] font-semibold text-sub">{hariStr}</p>
              <p className="m-0 mt-1 text-[22px] font-extrabold tracking-tight text-white num">
                {d.hariKerjaHariIni ? (d.jamKerja?.fleksibel ? 'Fleksibel' : `${d.jamKerja?.masuk}–${d.jamKerja?.pulang}`) : 'Libur'}
              </p>
              <p className="m-0 text-[11px] text-sub">{d.hariKerjaHariIni ? (d.jamKerja?.fleksibel ? 'jam kerja, cukup absen masuk & pulang' : 'jam kerja WITA') : (d.liburHariIni || 'bukan hari kerja')}</p>
            </div>
            <Link to="/kehadiran" className="block border-l border-ink-line py-3 pl-4">
              <p className="m-0 text-[11px] font-semibold text-sub">Kehadiran {d.periodeInfo?.label ?? 'periode ini'}</p>
              {s ? (
                <>
                  <p className="m-0 mt-1 text-[22px] font-extrabold text-gold num">{s.rekap.persenHadir}%</p>
                  <p className="m-0 text-[11px] text-sub">{s.rekap.hadir}/{s.rekap.hariKerja} hari · {s.rekap.persenTepatWaktu}% tepat waktu</p>
                </>
              ) : t ? (
                <>
                  <p className="m-0 mt-1 text-[22px] font-extrabold text-gold num">{t.rataHadir}%</p>
                  <p className="m-0 text-[11px] text-sub">rata-rata sekolah</p>
                </>
              ) : <p className="m-0 mt-1 text-sm font-bold text-white">-</p>}
            </Link>
          </div>
          {d.hariKerjaHariIni && d.kaldikHariIni?.keterangan?.length > 0 && (
            <p className="relative m-0 mt-1 rounded-xl bg-white/[0.06] px-3 py-2 text-[11px] text-sub">Kalender pendidikan: {d.kaldikHariIni.keterangan.join(' · ')}</p>
          )}
        </div>
      </div>

      {/* Banner absen, menumpang di bagian gelap */}
      <div className="relative mx-5 -mt-[100px]">
        {s ? <AbsenKartu d={d} reload={reload} variant="app" /> : (
          <div className="rounded-[22px] bg-cream p-4 text-sm text-[#6b4a0c] shadow-[0_8px_24px_rgba(36,52,68,0.14)]">
            {can('hadir.view')
              ? <>Akun ini tidak ditautkan ke data pegawai, jadi tidak absen. <Link to="/kehadiran" className="font-bold underline">Buka lembar kehadiran</Link></>
              : 'Akun ini belum ditautkan ke data pegawai. Hubungi Admin SDM agar dapat absen dan melihat kinerja/slip gaji.'}
          </div>
        )}
      </div>

      {/* Grid menu */}
      <nav aria-label="Menu" className="grid grid-cols-4 gap-x-2.5 gap-y-[22px] px-5 pt-[26px]">
        {menu.map(kartu)}
        {settings.sekolah.linkSarpras && (
          <a href={settings.sekolah.linkSarpras} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2">
            <span className="relative flex h-16 w-16 items-center justify-center rounded-[20px] border border-line bg-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-cream">
                <Boxes className="h-[22px] w-[22px] text-gold-deep" />
              </span>
              <ExternalLink className="absolute right-1.5 top-1.5 h-3 w-3 text-slate-400" />
            </span>
            <span className="text-center text-xs font-semibold leading-tight text-ink">SIM Sarpras</span>
          </a>
        )}
        {menuAdmin.map(kartu)}
      </nav>

      <div className="space-y-3 px-5 pt-7">
        {/* Tugas infal hari ini */}
        {s?.tugasInfal?.some((x: any) => x.guruPenggantiId === user.pegawaiId) && (
          <div className="rounded-[22px] border border-amber-200 bg-amber-50 p-4 text-sm">
            <p className="m-0 flex items-center gap-2 font-extrabold text-amber-900"><Repeat className="h-4 w-4" /> Tugas menggantikan hari ini</p>
            {s.tugasInfal.filter((x: any) => x.guruPenggantiId === user.pegawaiId).map((x: any) => (
              <p key={x.id} className="m-0 mt-1 text-amber-900">{x.jam ? x.jam.replace('-', '–') : ''} · <b>{x.kelas}</b> {x.mapel}, menggantikan {namaPegawai(x.guruAbsenId).split(',')[0]}</p>
            ))}
          </div>
        )}

        {/* Jadwal hari ini */}
        {s && (user.role !== 'Tenaga Kependidikan' || s.jadwal?.length > 0) && (
          <section>
            <JudulBagian icon={CalendarClock} judul="Jadwal hari ini" ke="/jadwal" teks="Lengkap" />
            {s.jadwal?.length ? (
              <div className="scroll-row -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
                {s.jadwal.map((j: any) => (
                  <div key={j.id} className={cn('w-[150px] shrink-0 rounded-[18px] border p-3', j.jamKe ? 'border-line bg-white' : 'border-transparent bg-slate-100')}>
                    <p className="m-0 text-[11px] font-bold text-gold-deep">{j.jamKe ? `Jam ke-${j.jamKe}` : 'Kegiatan'}</p>
                    <p className="m-0 mt-0.5 text-[15px] font-extrabold text-ink num">{j.jamMulai}–{j.jamSelesai}</p>
                    <p className="m-0 mt-1 text-xs font-semibold text-slate-700 truncate">{j.kelas}</p>
                    <p className="m-0 text-[11px] text-slate-500 truncate">{j.mapel || 'Pendampingan'}</p>
                  </div>
                ))}
              </div>
            ) : <p className="m-0 rounded-[18px] border border-line bg-white p-3.5 text-sm text-slate-500">Tidak ada jadwal mengajar hari ini.</p>}
          </section>
        )}

        {/* Ringkasan sekolah untuk Kepala Sekolah / Admin */}
        {t && (
          <section className="rounded-[22px] bg-ink p-4 text-white">
            <p className="m-0 flex items-center gap-2 text-[15px] font-extrabold"><Users className="h-[18px] w-[18px] text-gold" /> Ringkasan sekolah hari ini</p>
            <p className="m-0 mt-0.5 text-[11px] text-sub">Pegawai induk SMK{t.jumlahNonInduk ? ` · ${t.jumlahNonInduk} guru honor JP tidak dihitung` : ''}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Angka label="Hadir" nilai={`${t.hariIni.H + t.hariIni.T + t.hariIni.DL}/${t.jumlahPegawai}`} ket={`${t.hariIni.T} terlambat`} />
              <Angka label="Belum tercatat" nilai={t.hariIni.belum} ket="pegawai" />
              <Angka label="Rata-rata hadir" nilai={`${t.rataHadir}%`} ket={`${t.hariKerja} hari kerja`} />
              <Angka label="Tepat waktu" nilai={`${t.rataTepatWaktu}%`} ket={`${t.totalMenitTerlambat} mnt terlambat`} />
            </div>
            {menunggu > 0 ? (
              <Link to="/izin" className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-gold px-3.5 py-3 text-sm font-extrabold text-ink">
                <span>{t.izinMenunggu} izin · {t.udzurMenunggu || 0} udzur menunggu keputusan</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ) : <p className="m-0 mt-3 text-xs text-sub">Tidak ada pengajuan yang menunggu keputusan.</p>}
          </section>
        )}

        {/* Slip gaji & kinerja */}
        {s && (
          <section className="grid grid-cols-2 gap-3">
            <Link to="/gaji" className="relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-[linear-gradient(150deg,#FFFFFF_35%,#FBF0D6_100%)] p-4">
              <Wallet aria-hidden className="pointer-events-none absolute -right-5 -bottom-6 h-24 w-24 text-gold/[0.14]" />
              <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-gold text-ink"><Wallet className="h-[22px] w-[22px]" /></span>
              <span className="relative mt-3 text-[13px] font-extrabold text-ink">Slip gaji</span>
              {s.slip ? (
                <>
                  <span className="relative text-[11px] text-slate-500">{s.slip.rincian?.periode?.label}</span>
                  <span className="relative mt-1"><Badge color={s.slip.status === 'DITRANSFER' ? 'green' : 'sky'}>{STATUS_SLIP[s.slip.status as keyof typeof STATUS_SLIP]}</Badge></span>
                </>
              ) : <span className="relative mt-1 text-xs text-slate-500">Belum ada slip yang disetujui.</span>}
            </Link>
            <Link to="/kinerja" className="relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-[linear-gradient(150deg,#FFFFFF_35%,#E6EDF4_100%)] p-4">
              <Award aria-hidden className="pointer-events-none absolute -right-5 -bottom-6 h-24 w-24 text-brand-700/[0.08]" />
              <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-brand-700 text-white"><Award className="h-[22px] w-[22px]" /></span>
              <span className="relative mt-3 text-[13px] font-extrabold text-ink">Kinerja</span>
              {s.kinerja ? (
                <>
                  <span className="relative text-[11px] text-slate-500">Final {s.kinerja.periode}</span>
                  <span className="relative mt-1 flex items-center gap-1.5"><span className="text-xl font-extrabold text-ink num">{s.kinerja.nilai}</span><Badge color={PRED_COLOR[s.kinerja.predikat]}>{s.kinerja.predikat}</Badge></span>
                </>
              ) : <span className="relative mt-1 text-xs text-slate-500">Belum ada penilaian final.</span>}
              <span className="relative mt-1 text-[11px] text-slate-500">Penilaian diri: {s.penilaianDiri ? (s.penilaianDiri.status === 'FINAL' ? 'terkirim' : 'draf') : 'belum diisi'}</span>
            </Link>
          </section>
        )}

        {/* Rekap kehadiran pribadi */}
        {s && (
          <Link to="/kehadiran" className="flex items-center gap-3.5 rounded-[22px] border border-line bg-white p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-brand-100 text-brand-800"><CalendarCheck className="h-6 w-6" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-extrabold text-ink">Kehadiran saya</span>
              <span className="block text-xs leading-snug text-slate-500">
                {s.rekap.jpMengajar} JP mengajar · {s.rekap.terlambat}× terlambat · sakit {s.rekap.sakit}, izin {s.rekap.izin + s.rekap.cuti}, alpa {s.rekap.alpa}
              </span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><ArrowRight className="h-4 w-4" /></span>
          </Link>
        )}

        {/* Data PTK */}
        {s && (
          <Link to="/data-ptk" className="flex items-center gap-3.5 rounded-[22px] border border-line bg-white p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-gold/20 text-ink"><IdCard className="h-6 w-6" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-extrabold text-ink">Data PTK saya</span>
              <span className="block text-xs leading-snug text-slate-500">Biodata, kepegawaian, riwayat pendidikan & sertifikasi. Unduh sebagai PDF riwayat hidup.</span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><ArrowRight className="h-4 w-4" /></span>
          </Link>
        )}

        {/* Progres pengajuan */}
        {s && (s.izin?.length > 0 || s.udzur?.length > 0) && (
          <section className="rounded-[22px] border border-line bg-white p-4">
            <JudulBagian icon={Target} judul="Progres pengajuan saya" ke="/izin" teks="Semua" dalam />
            <ul className="m-0 list-none divide-y divide-slate-100 p-0">
              {(s.izin || []).slice(0, 3).map((iz: any) => (
                <li key={iz.id} className="py-2.5">
                  <div className="text-sm"><b>{JENIS_IZIN[iz.jenis] || iz.jenis}</b> <span className="text-slate-600">{fmtTanggal(iz.tanggalMulai)}{iz.tanggalSelesai !== iz.tanggalMulai ? ` – ${fmtTanggal(iz.tanggalSelesai)}` : ''}</span></div>
                  <Progres status={iz.status === 'DIAJUKAN' ? 'MENUNGGU' : iz.status === 'DISETUJUI' ? 'SETUJU' : 'TOLAK'}
                    diajukan={iz.createdAt ? fmtWaktuDetik(iz.createdAt) : undefined} oleh={iz.diputuskanOleh} catatan={iz.catatan} />
                </li>
              ))}
              {(s.udzur || []).slice(0, 2).map((k: any) => (
                <li key={k.id} className="py-2.5">
                  <div className="text-sm"><b>Udzur terlambat</b> <span className="text-slate-600">{fmtTanggal(k.tanggal)} · {k.menitTerlambat} menit</span></div>
                  <Progres status={k.udzur === 'DIAJUKAN' ? 'MENUNGGU' : k.udzur === 'DITERIMA' ? 'SETUJU' : 'TOLAK'} diajukan={diajukanUdzur(k)}
                    oleh={k.udzur !== 'DIAJUKAN' ? k.udzurOleh : undefined} labelSetuju="Diterima, tidak dipotong" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Dari SIM Sarpras */}
        {s && sarpras && sarpras.peminjaman.length + sarpras.pemeliharaan.length + sarpras.buku.length > 0 && (
          <section className="rounded-[22px] border border-line bg-white p-4">
            <p className="m-0 flex items-center gap-2 text-[14px] font-extrabold text-ink"><Boxes className="h-[18px] w-[18px] text-gold-deep" /> Dari SIM Sarpras</p>
            <div className="mt-2 space-y-2 text-sm">
              {sarpras.peminjaman.map((x: any) => <p key={x.id} className="m-0 flex gap-2"><Boxes className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /><span>{x.item} <span className="text-xs text-slate-500">({fmtTanggal(x.mulai)}–{fmtTanggal(x.selesai)}, {x.status})</span></span></p>)}
              {sarpras.buku.map((x: any) => <p key={x.id} className="m-0 flex gap-2"><BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /><span>{x.judul} <span className="text-xs text-slate-500">(jatuh tempo {fmtTanggal(x.jatuhTempo)})</span></span></p>)}
              {sarpras.pemeliharaan.map((x: any) => <p key={x.id} className="m-0 flex gap-2"><Wrench className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" /><span>{x.judul || x.aset} <span className="text-xs text-slate-500">({x.status})</span></span></p>)}
            </div>
          </section>
        )}

        <p className="m-0 flex items-start gap-1.5 px-1 pt-1 text-[11px] leading-relaxed text-slate-400">
          <Clock className="mt-0.5 h-3 w-3 shrink-0" />
          <span>Terlambat tanpa udzur syar&rsquo;i dipotong {formatRp(settings.tarif.potonganTerlambatPerMenit)}/menit. Bila ada udzur, {sapaan(user.jenisKelamin)} bisa mengajukannya dari kartu absen.</span>
        </p>
      </div>
    </div>
  );
}

function JudulBagian({ icon: Icon, judul, ke, teks, dalam }: { icon: React.ComponentType<{ className?: string }>; judul: string; ke: string; teks: string; dalam?: boolean }) {
  return (
    <div className={cn('flex items-center justify-between', dalam ? 'mb-1' : 'mb-2.5 px-1')}>
      <p className="m-0 flex items-center gap-2 text-[15px] font-extrabold text-ink"><Icon className="h-[18px] w-[18px] text-gold-deep" /> {judul}</p>
      <Link to={ke} className="flex items-center gap-1 text-xs font-bold text-brand-700">{teks} <ArrowRight className="h-3.5 w-3.5" /></Link>
    </div>
  );
}

function Angka({ label, nilai, ket }: { label: string; nilai: React.ReactNode; ket: string }) {
  return (
    <div className="rounded-2xl border border-ink-line bg-ink-2 p-3">
      <p className="m-0 text-[11px] font-semibold text-sub">{label}</p>
      <p className="m-0 mt-0.5 text-xl font-extrabold text-white num">{nilai}</p>
      <p className="m-0 text-[11px] text-sub">{ket}</p>
    </div>
  );
}
