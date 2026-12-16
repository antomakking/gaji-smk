/**
 * Model data & aturan bisnis bersama (server + browser):
 * periode gaji, kode kehadiran, instrumen kinerja, dan rumus penggajian.
 */
import type { KalenderKaldik } from './kaldik';

/* --------------------------------- Kehadiran -------------------------------- */

export const STATUS_HADIR = {
  H: { label: 'Hadir', short: 'H', color: 'green', hadir: true },
  T: { label: 'Terlambat', short: 'T', color: 'amber', hadir: true },
  DL: { label: 'Dinas Luar', short: 'DL', color: 'sky', hadir: true },
  S: { label: 'Sakit', short: 'S', color: 'violet', hadir: false },
  I: { label: 'Izin', short: 'I', color: 'slate', hadir: false },
  C: { label: 'Cuti', short: 'C', color: 'slate', hadir: false },
  A: { label: 'Alpa (tanpa keterangan)', short: 'A', color: 'rose', hadir: false },
  L: { label: 'Libur / Tidak terjadwal', short: 'L', color: 'zinc', hadir: false },
} as const;
export type StatusHadir = keyof typeof STATUS_HADIR;
export const STATUS_HADIR_KEYS = Object.keys(STATUS_HADIR) as StatusHadir[];

export interface Kehadiran {
  id: string;
  pegawaiId: string;
  tanggal: string;
  status: StatusHadir;
  jamMasuk: string;
  jamPulang: string;
  menitTerlambat: number;
  jpMengajar: number;
  jamLembur: number;
  metode: 'admin' | 'mandiri' | 'izin';
  keterangan: string;
  dicatatOleh: string;
  /** Udzur syar'i atas keterlambatan: '' (tidak ada) | DIAJUKAN | DITERIMA | DITOLAK */
  udzur: UdzurStatus;
  alasanUdzur: string;
  /** Pengaju (saat DIAJUKAN) atau pemutus (saat DITERIMA/DITOLAK) */
  udzurOleh?: string;
  /** Waktu udzur diajukan (ISO, dari log pengajuan); kosong bila tidak tercatat */
  udzurDiajukanAt?: string;
  /** Pernyataan saat absen masuk: menggunakan seragam rapi, ID pegawai & sepatu sesuai aturan ('' = tidak diisi) */
  pakaianRapi?: '' | 'YA' | 'TIDAK';
  alasanPakaian?: string;
  /** Pernyataan saat absen pulang: tadarus hari ini dan kerapian area kerja */
  tadarus?: '' | 'YA' | 'TIDAK';
  tadarusJumlah?: number;
  tadarusSatuan?: '' | 'HALAMAN' | 'LEMBAR';
  alasanTadarus?: string;
  areaRapi?: '' | 'YA' | 'TIDAK';
  alasanArea?: string;
}

export type UdzurStatus = '' | 'DIAJUKAN' | 'DITERIMA' | 'DITOLAK';
export const UDZUR_LABEL: Record<Exclude<UdzurStatus, ''>, string> = {
  DIAJUKAN: 'Udzur diajukan',
  DITERIMA: "Udzur syar'i diterima",
  DITOLAK: 'Udzur ditolak',
};

export interface RekapHadir {
  hariKerja: number;
  tercatat: number;
  hadir: number; // H + T + DL
  tepatWaktu: number; // H + DL
  terlambat: number;
  menitTerlambat: number;
  /** Menit terlambat yang dipotong (tanpa udzur syar'i yang diterima) */
  menitTerlambatDipotong: number;
  udzurDiterima: number;
  udzurMenunggu: number;
  sakit: number;
  izin: number;
  cuti: number;
  alpa: number;
  jpMengajar: number;
  jamLembur: number;
  persenHadir: number; // terhadap hari kerja
  persenTepatWaktu: number; // terhadap hari hadir
}

/**
 * Rekap kehadiran. `bukanHariWajib(tanggal)` = true untuk hari libur (kaldik/pengaturan) atau hari yang
 * tidak wajib hadir bagi pegawai itu: catatan pada hari itu tidak menimbulkan alpa, ketidakhadiran,
 * maupun potongan terlambat; yang datang tetap tercatat hadir (JP & lembur tetap dihitung).
 */
export function rekapKehadiran(list: Kehadiran[], hariKerja: number, bukanHariWajib?: (tanggal: string) => boolean): RekapHadir {
  const r: RekapHadir = {
    hariKerja, tercatat: list.length, hadir: 0, tepatWaktu: 0, terlambat: 0, menitTerlambat: 0,
    menitTerlambatDipotong: 0, udzurDiterima: 0, udzurMenunggu: 0, sakit: 0, izin: 0, cuti: 0, alpa: 0, jpMengajar: 0, jamLembur: 0, persenHadir: 0, persenTepatWaktu: 0,
  };
  for (const k of list) {
    if (bukanHariWajib?.(k.tanggal)) {
      if (STATUS_HADIR[k.status]?.hadir) { r.hadir++; r.tepatWaktu++; }
      r.jpMengajar += Number(k.jpMengajar) || 0;
      r.jamLembur += Number(k.jamLembur) || 0;
      continue;
    }
    if (STATUS_HADIR[k.status]?.hadir) r.hadir++;
    if (k.status === 'H' || k.status === 'DL') r.tepatWaktu++;
    if (k.status === 'T') {
      const m = Number(k.menitTerlambat) || 0;
      r.terlambat++;
      r.menitTerlambat += m;
      if (k.udzur === 'DITERIMA') r.udzurDiterima++;
      else r.menitTerlambatDipotong += m;
      if (k.udzur === 'DIAJUKAN') r.udzurMenunggu++;
    }
    if (k.status === 'S') r.sakit++;
    if (k.status === 'I') r.izin++;
    if (k.status === 'C') r.cuti++;
    if (k.status === 'A') r.alpa++;
    r.jpMengajar += Number(k.jpMengajar) || 0;
    r.jamLembur += Number(k.jamLembur) || 0;
  }
  r.persenHadir = hariKerja ? Math.min(100, Math.round((r.hadir / hariKerja) * 1000) / 10) : 0;
  r.persenTepatWaktu = r.hadir ? Math.round((r.tepatWaktu / r.hadir) * 1000) / 10 : 0;
  return r;
}

/** Menit terlambat dari jam masuk (HH:mm) terhadap batas jam masuk + toleransi. */
export function hitungTerlambat(jamMasuk: string, batas: string, toleransi = 0) {
  const toMin = (s: string) => {
    const [h, m] = s.split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  if (!/^\d{1,2}:\d{2}/.test(jamMasuk)) return 0;
  const telat = toMin(jamMasuk) - toMin(batas) - toleransi;
  return telat > 0 ? telat + toleransi : 0;
}

/** Jarak dua koordinat dalam meter (rumus haversine). */
export function jarakMeter(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371000;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** Tambah n hari ke tanggal "YYYY-MM-DD". */
export function tambahHari(tanggal: string, n: number) {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/* --------------------------------- Pengaturan ------------------------------- */

export interface Settings {
  sekolah: {
    nama: string;
    alamat: string;
    /** Baris kontak di kop surat (NPSN, situs, surel) */
    kontak: string;
    kota: string;
    kepsek: string;
    kepsekNiy: string;
    bendahara: string;
    bendaharaNiy: string;
    ketuaYayasan: string;
    linkSarpras: string;
  };
  /** Jam kerja per hari (kunci 0 = Ahad … 6 = Sabtu); dipakai untuk hari yang ada di hariKerja */
  jamKerja: Record<string, { masuk: string; pulang: string }>;
  /** Cadangan bila jam hari tertentu belum diatur */
  jamMasuk: string;
  toleransiMenit: number;
  jamPulang: string;
  /** 0 = Ahad … 6 = Sabtu */
  hariKerja: number[];
  hariLibur: { tanggal: string; keterangan: string }[];
  /** Jam kerja khusus pada tanggal tertentu (mis. Sabtu pulang lebih awal); menggantikan jam kerja mingguan hari itu */
  jamKhusus: JamKhusus[];
  /** Kalender pendidikan (kaldik) sekolah: hari libur, ujian, dan hari tanpa KBM dibaca otomatis */
  kaldik: {
    aktif: boolean;
    /** Alamat berkas kaldik-sinkron.json dari situs Kalender Pendidikan */
    url: string;
    /** true = JP kelas yang sedang ujian/PKL/MPLS (KBM tidak berjalan) tetap dihitung sebagai JP mengajar */
    hitungJpSaatUjian: boolean;
  };
  /** Absen mandiri oleh guru melalui aplikasi */
  absenMandiri: boolean;
  /** Cuti diajukan paling lambat H-n sebelum tanggal mulai (0 = tanpa batas) */
  batasCutiHari: number;
  /** Absen mandiri hanya dari sekitar sekolah (lokasi HP diperiksa di server) */
  lokasiAbsen: { aktif: boolean; lat: number; lng: number; radiusMeter: number };
  tarif: {
    potonganTerlambatPerMenit: number;
    potonganAlpaPerHari: number;
    infalPerJp: number;
    ijazah: Record<string, number>;
    linier: number;
    perTahunPengalaman: number;
    perTahunMasaKerja: number;
  };
  kinerja: {
    periodeAktif: string;
    bobotAtasan: number; // persen; sisanya penilaian diri
    kaitkanTunjangan: boolean;
    faktorTunjangan: Record<Predikat, number>; // persen
  };
}

export const DEFAULT_SETTINGS: Settings = {
  sekolah: {
    nama: 'SMK IT Ibnul Qayyim Makassar',
    alamat: 'Jl. Goa Ria Taman Bunga 2, Laikang, Kec. Biringkanaya, Kota Makassar, Sulawesi Selatan 90242',
    kontak: 'NPSN 70031494 · smkit.iqis.sch.id · smkit@iqis.sch.id',
    kota: 'Makassar',
    kepsek: 'Anto, S.E.I., M.E., Gr., MCF.',
    kepsekNiy: '',
    bendahara: '',
    bendaharaNiy: '',
    ketuaYayasan: '',
    linkSarpras: 'https://sarpras.smk.iqis.sch.id',
  },
  jamKerja: {
    '1': { masuk: '07:00', pulang: '16:00' },
    '2': { masuk: '07:00', pulang: '16:00' },
    '3': { masuk: '07:00', pulang: '16:00' },
    '4': { masuk: '07:00', pulang: '16:00' },
    '5': { masuk: '07:00', pulang: '16:00' },
    '6': { masuk: '07:30', pulang: '11:00' },
  },
  jamMasuk: '07:00',
  toleransiMenit: 0,
  jamPulang: '16:00',
  hariKerja: [1, 2, 3, 4, 5, 6],
  hariLibur: [],
  jamKhusus: [],
  kaldik: { aktif: true, url: 'https://kaldik.smk.iqis.sch.id/kaldik-sinkron.json', hitungJpSaatUjian: true },
  absenMandiri: true,
  batasCutiHari: 5,
  // SMK IT Ibnul Qayyim Makassar, Jl. Goa Ria Taman Bunga 2 (Google Maps)
  lokasiAbsen: { aktif: true, lat: -5.093353, lng: 119.528738, radiusMeter: 15 },
  tarif: {
    potonganTerlambatPerMenit: 1500,
    potonganAlpaPerHari: 0,
    infalPerJp: 7500,
    ijazah: { SMA: 200000, D1: 225000, D2: 250000, D3: 275000, S1: 300000, S2: 500000, S3: 500000 },
    linier: 50000,
    perTahunPengalaman: 50000,
    perTahunMasaKerja: 50000,
  },
  kinerja: {
    periodeAktif: '2026/2027 Ganjil',
    bobotAtasan: 80,
    kaitkanTunjangan: true,
    faktorTunjangan: { 'Amat Baik': 100, Baik: 100, Cukup: 75, Kurang: 50, 'Sangat Kurang': 25 },
  },
};

export function mergeSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Settings>;
  return {
    ...DEFAULT_SETTINGS,
    ...r,
    sekolah: { ...DEFAULT_SETTINGS.sekolah, ...(r.sekolah || {}) },
    jamKerja: { ...DEFAULT_SETTINGS.jamKerja, ...(r.jamKerja || {}) },
    lokasiAbsen: { ...DEFAULT_SETTINGS.lokasiAbsen, ...(r.lokasiAbsen || {}) },
    kaldik: { ...DEFAULT_SETTINGS.kaldik, ...(r.kaldik || {}) },
    tarif: {
      ...DEFAULT_SETTINGS.tarif,
      ...(r.tarif || {}),
      ijazah: { ...DEFAULT_SETTINGS.tarif.ijazah, ...(r.tarif?.ijazah || {}) },
    },
    kinerja: {
      ...DEFAULT_SETTINGS.kinerja,
      ...(r.kinerja || {}),
      faktorTunjangan: { ...DEFAULT_SETTINGS.kinerja.faktorTunjangan, ...(r.kinerja?.faktorTunjangan || {}) },
    },
  };
}

/* ---------------------------------- Periode --------------------------------- */

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const HARI = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/**
 * Periode gaji "YYYY-MM": kehadiran & JP dihitung 23 bulan sebelumnya s.d. 22 bulan berjalan,
 * gaji dibayarkan mulai tanggal 25 (aturan yang sudah berlaku di aplikasi lama).
 */
export function periodeInfo(periode: string) {
  const [y, m] = periode.split('-').map(Number);
  const py = m === 1 ? y - 1 : y;
  const pm = m === 1 ? 12 : m - 1;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    tahun: y,
    bulan: m,
    label: `${BULAN[m - 1]} ${y}`,
    mulai: `${py}-${pad(pm)}-23`,
    selesai: `${y}-${pad(m)}-22`,
    bayar: `${y}-${pad(m)}-25`,
    labelCutoff: `23 ${BULAN[pm - 1]} ${py} s.d. 22 ${BULAN[m - 1]} ${y}`,
  };
}

/** Periode gaji yang mencakup tanggal tertentu. */
export function periodeDariTanggal(tanggal: string) {
  const [y, m, d] = tanggal.split('-').map(Number);
  if (d <= 22) return `${y}-${String(m).padStart(2, '0')}`;
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
}

export function eachDate(mulai: string, selesai: string) {
  const out: string[] = [];
  const d = new Date(`${mulai}T00:00:00Z`);
  const end = new Date(`${selesai}T00:00:00Z`);
  while (d <= end && out.length < 400) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

export const dayOfWeek = (tanggal: string) => new Date(`${tanggal}T00:00:00Z`).getUTCDay();

/** Hari kerja dalam rentang: hari kerja mingguan, dikurangi hari libur pengaturan & libur guru di kaldik. */
export function hariKerjaDalam(mulai: string, selesai: string, s: Settings, kaldik?: KalenderKaldik) {
  const libur = new Set(s.hariLibur.map((h) => h.tanggal));
  return eachDate(mulai, selesai).filter((t) => s.hariKerja.includes(dayOfWeek(t)) && !libur.has(t) && !kaldik?.[t]?.liburGuru);
}

/** Keterangan libur pada tanggal (pengaturan atau kaldik); '' bila bukan hari libur. */
export function keteranganLibur(s: Settings, tanggal: string, kaldik?: KalenderKaldik) {
  const manual = s.hariLibur.find((h) => h.tanggal === tanggal);
  if (manual) return manual.keterangan || 'Hari libur';
  return kaldik?.[tanggal]?.liburGuru || '';
}

/**
 * Jam kerja khusus per tanggal. Bila fleksibel, tanggal itu tetap hari kerja tetapi tidak terikat jam:
 * absen masuk & pulang hanya dicatat (tanpa status terlambat, absen masuk tidak ditutup oleh jam).
 * masuk/pulang tetap disimpan (jam biasa hari itu) agar data lama dan tampilan lain tetap utuh.
 */
export type JamKhusus = { tanggal: string; masuk: string; pulang: string; keterangan: string; fleksibel?: boolean };

/** Jam kerja khusus yang diatur untuk tanggal itu, bila ada. */
export const jamKhususPada = (s: Settings, tanggal: string) => (s.jamKhusus || []).find((j) => j.tanggal === tanggal);

/**
 * Jam masuk & pulang yang berlaku pada tanggal (YYYY-MM-DD) atau nomor hari tertentu.
 * Untuk tanggal, jam kerja khusus (mis. Sabtu pulang lebih awal) menggantikan jam kerja mingguan.
 */
export function jamKerjaHari(s: Settings, tanggalAtauHari: string | number) {
  const hari = typeof tanggalAtauHari === 'number' ? tanggalAtauHari : dayOfWeek(tanggalAtauHari);
  const j = s.jamKerja?.[String(hari)];
  const biasa = { masuk: j?.masuk || s.jamMasuk, pulang: j?.pulang || s.jamPulang };
  const k = typeof tanggalAtauHari === 'string' ? jamKhususPada(s, tanggalAtauHari) : undefined;
  const fleksibel = !!k?.fleksibel;
  return {
    masuk: fleksibel ? biasa.masuk : k?.masuk || biasa.masuk,
    pulang: fleksibel ? biasa.pulang : k?.pulang || biasa.pulang,
    hariKerja: s.hariKerja.includes(hari),
    /** Keterangan jam kerja khusus hari itu; '' bila jam biasa */
    khusus: k ? k.keterangan || (fleksibel ? 'Jam fleksibel' : 'Jam khusus') : '',
    /** true = hari itu jam fleksibel: kehadiran hanya dicatat, tanpa terlambat dan tanpa batas jam absen */
    fleksibel,
    biasa,
  };
}

/** Label tampilan hari jam fleksibel, mis. "Jam fleksibel" atau "Jam fleksibel (Classmeeting)". */
export const labelFleksibel = (keterangan: string) =>
  !keterangan || keterangan.trim().toLowerCase() === 'jam fleksibel' ? 'Jam fleksibel' : `Jam fleksibel (${keterangan})`;

/** Tanggal & jam saat ini di Makassar (WITA, UTC+8). */
export function nowWita() {
  const d = new Date(Date.now() + 8 * 3600_000);
  const iso = d.toISOString();
  return { tanggal: iso.slice(0, 10), jam: iso.slice(11, 16) };
}

/* --------------------------------- Kinerja ---------------------------------- */

export type Predikat = 'Amat Baik' | 'Baik' | 'Cukup' | 'Kurang' | 'Sangat Kurang';

export function predikat(nilai: number): Predikat {
  if (nilai >= 91) return 'Amat Baik';
  if (nilai >= 76) return 'Baik';
  if (nilai >= 61) return 'Cukup';
  if (nilai >= 51) return 'Kurang';
  return 'Sangat Kurang';
}

export interface Indikator {
  key: string;
  label: string;
  bukti: string; // bukti/sumber penilaian
  auto?: 'kehadiran';
}
export interface Aspek {
  key: string;
  label: string;
  bobot: number; // persen
  indikator: Indikator[];
}

/** Rubrik umum skor 1–4. */
export const RUBRIK: Record<number, string> = {
  1: 'Belum terlihat / jarang dilakukan',
  2: 'Kadang dilakukan, perlu pendampingan',
  3: 'Konsisten dilakukan sesuai standar',
  4: 'Konsisten, melampaui standar & menjadi teladan',
};

/**
 * Instrumen kinerja guru — merujuk kompetensi guru (pedagogik, profesional,
 * kepribadian, sosial) ditambah kedisiplinan & tugas, disesuaikan dengan SMK vokasi berbasis IT & pesantren.
 */
export const INSTRUMEN_GURU: Aspek[] = [
  {
    key: 'pedagogik', label: 'Pedagogik (Pembelajaran)', bobot: 30,
    indikator: [
      { key: 'p1', label: 'Menyusun modul ajar/RPP & perangkat sebelum mengajar', bukti: 'Modul ajar, ATP, jurnal' },
      { key: 'p2', label: 'Melaksanakan pembelajaran aktif, berpusat pada siswa', bukti: 'Supervisi kelas' },
      { key: 'p3', label: 'Melakukan asesmen dan memberi umpan balik tepat waktu', bukti: 'Daftar nilai, rapor' },
      { key: 'p4', label: 'Memanfaatkan teknologi/media digital dalam pembelajaran', bukti: 'LMS, media ajar' },
    ],
  },
  {
    key: 'profesional', label: 'Profesional (Keahlian)', bobot: 25,
    indikator: [
      { key: 'r1', label: 'Menguasai materi & mengaitkan dengan kebutuhan DU/DI', bukti: 'Supervisi, proyek siswa' },
      { key: 'r2', label: 'Mengikuti pengembangan diri (pelatihan, sertifikasi, MGMP)', bukti: 'Sertifikat, laporan' },
      { key: 'r3', label: 'Menghasilkan karya/inovasi (bahan ajar, produk, publikasi)', bukti: 'Karya, publikasi' },
    ],
  },
  {
    key: 'kepribadian', label: 'Kepribadian & Keteladanan', bobot: 15,
    indikator: [
      { key: 'k1', label: 'Berakhlak islami & menjadi teladan bagi siswa', bukti: 'Pengamatan, masukan' },
      { key: 'k2', label: 'Jujur, amanah, dan bertanggung jawab atas tugas', bukti: 'Pengamatan' },
    ],
  },
  {
    key: 'sosial', label: 'Sosial (Komunikasi & Kerja Sama)', bobot: 10,
    indikator: [
      { key: 's1', label: 'Berkomunikasi santun dengan siswa, orang tua, dan rekan', bukti: 'Masukan warga sekolah' },
      { key: 's2', label: 'Aktif bekerja sama dalam tim/kegiatan sekolah', bukti: 'Kepanitiaan, rapat' },
    ],
  },
  {
    key: 'disiplin', label: 'Kedisiplinan & Tugas Tambahan', bobot: 20,
    indikator: [
      { key: 'd1', label: 'Kehadiran & ketepatan waktu (otomatis dari data kehadiran)', bukti: 'Data kehadiran', auto: 'kehadiran' },
      { key: 'd2', label: 'Tertib administrasi (jurnal, absensi siswa, nilai)', bukti: 'Dokumen administrasi' },
      { key: 'd3', label: 'Melaksanakan tugas tambahan/piket sesuai amanah', bukti: 'Laporan tugas' },
    ],
  },
];

export const INSTRUMEN_TENDIK: Aspek[] = [
  {
    key: 'hasil', label: 'Kualitas & Hasil Kerja', bobot: 35,
    indikator: [
      { key: 'h1', label: 'Hasil kerja akurat, rapi, dan sesuai standar', bukti: 'Dokumen kerja' },
      { key: 'h2', label: 'Menyelesaikan pekerjaan tepat waktu', bukti: 'Target/tenggat' },
      { key: 'h3', label: 'Menguasai aplikasi & prosedur kerja di bidangnya', bukti: 'Pengamatan' },
    ],
  },
  {
    key: 'layanan', label: 'Pelayanan & Inisiatif', bobot: 25,
    indikator: [
      { key: 'l1', label: 'Melayani siswa, guru, dan tamu dengan ramah & cepat', bukti: 'Masukan pengguna layanan' },
      { key: 'l2', label: 'Berinisiatif memperbaiki cara kerja', bukti: 'Usulan, perbaikan' },
    ],
  },
  {
    key: 'pribadi', label: 'Akhlak & Kerja Sama', bobot: 20,
    indikator: [
      { key: 'a1', label: 'Berakhlak islami, jujur, dan amanah', bukti: 'Pengamatan' },
      { key: 'a2', label: 'Bekerja sama dan berkomunikasi baik dalam tim', bukti: 'Pengamatan' },
    ],
  },
  {
    key: 'disiplin', label: 'Kedisiplinan', bobot: 20,
    indikator: [
      { key: 'd1', label: 'Kehadiran & ketepatan waktu (otomatis dari data kehadiran)', bukti: 'Data kehadiran', auto: 'kehadiran' },
      { key: 'd2', label: 'Mematuhi tata tertib & prosedur kerja', bukti: 'Pengamatan' },
    ],
  },
];

export const instrumenUntuk = (jenis: string) => (jenis === 'tendik' ? INSTRUMEN_TENDIK : INSTRUMEN_GURU);

/** Skor otomatis kedisiplinan (1–4) dari rekap kehadiran. */
export function skorKehadiran(r: Pick<RekapHadir, 'persenHadir' | 'persenTepatWaktu' | 'tercatat'>) {
  if (!r.tercatat) return 0;
  const gabungan = r.persenHadir * 0.6 + r.persenTepatWaktu * 0.4;
  if (gabungan >= 95) return 4;
  if (gabungan >= 85) return 3;
  if (gabungan >= 75) return 2;
  return 1;
}

/** Nilai 0–100 dari skor indikator (rata-rata tertimbang per aspek). Indikator kosong diabaikan. */
export function hitungNilai(instrumen: Aspek[], skor: Record<string, number>) {
  let total = 0;
  let bobot = 0;
  for (const a of instrumen) {
    const vals = a.indikator.map((i) => Number(skor[i.key]) || 0).filter((v) => v > 0);
    if (!vals.length) continue;
    const rata = vals.reduce((s, v) => s + v, 0) / vals.length;
    total += (rata / 4) * 100 * a.bobot;
    bobot += a.bobot;
  }
  return bobot ? Math.round((total / bobot) * 100) / 100 : 0;
}

/** Nilai akhir = bobot atasan × nilai atasan + sisanya × nilai diri. */
export function nilaiAkhir(atasan: number | undefined, mandiri: number | undefined, bobotAtasan: number) {
  if (!atasan) return undefined;
  if (!mandiri) return atasan;
  return Math.round((atasan * bobotAtasan + mandiri * (100 - bobotAtasan))) / 100;
}

/* -------------------------------- Penggajian -------------------------------- */

export interface Komponen {
  gajiPokok: number;
  tjKepsek: number;
  tjWakasek: number;
  tjWaliKelas: number;
  tjItOfficer: number;
  tjDkm: number;
  tjAsrama: number;
  tjBendahara: number;
  tjPj: number;
  tjJabatanLain: number;
  /** null/undefined = otomatis sesuai jenjang pendidikan */
  tjIjazah?: number | null;
  linier: boolean;
  tahunPengalaman: number;
  tahunMasaKerja: number;
  tjKinerja: number;
  tjPpg: number;
  tarifJp: number;
  tarifTransport: number;
  tarifLembur: number;
  tjKeluarga: number;
  tjVokasi: number;
  potBpjsKes: number;
  potBpjsTk: number;
  potKas: number;
}

export const DEFAULT_KOMPONEN: Komponen = {
  gajiPokok: 0, tjKepsek: 0, tjWakasek: 0, tjWaliKelas: 0, tjItOfficer: 0, tjDkm: 0, tjAsrama: 0,
  tjBendahara: 0, tjPj: 0, tjJabatanLain: 0, tjIjazah: null, linier: false, tahunPengalaman: 0,
  tahunMasaKerja: 0, tjKinerja: 0, tjPpg: 0, tarifJp: 18000, tarifTransport: 20000, tarifLembur: 20000,
  tjKeluarga: 0, tjVokasi: 0, potBpjsKes: 0, potBpjsTk: 0, potKas: 0,
};

export const KOMPONEN_LABEL: Record<keyof Komponen, string> = {
  gajiPokok: 'Gaji pokok',
  tjKepsek: 'Tunjangan Kepala Sekolah',
  tjWakasek: 'Tunjangan Wakil Kepala Sekolah',
  tjWaliKelas: 'Tunjangan Wali Kelas',
  tjItOfficer: 'Tunjangan IT Officer',
  tjDkm: 'Tunjangan DKM',
  tjAsrama: 'Tunjangan Asrama',
  tjBendahara: 'Tunjangan Bendahara',
  tjPj: 'Tunjangan Penanggung Jawab (PJ)',
  tjJabatanLain: 'Tunjangan jabatan lain',
  tjIjazah: 'Tunjangan ijazah (kosong = otomatis)',
  linier: 'Linier dengan kompetensi',
  tahunPengalaman: 'Tahun pengalaman',
  tahunMasaKerja: 'Tahun masa kerja di sekolah',
  tjKinerja: 'Tunjangan kinerja (dasar)',
  tjPpg: 'Tunjangan PPG',
  tarifJp: 'Honor per JP mengajar',
  tarifTransport: 'Uang kehadiran per hari kerja',
  tarifLembur: 'Lembur per jam',
  tjKeluarga: 'Tunjangan keluarga',
  tjVokasi: 'Tunjangan khusus vokasi/IT',
  potBpjsKes: 'Potongan BPJS Kesehatan',
  potBpjsTk: 'Potongan BPJS Ketenagakerjaan',
  potKas: 'Potongan kas sekolah',
};

export interface Penyesuaian {
  /** Tambahan insidentil / tidak tetap bulan ini (mis. LDK, TKA, Tambahan lainnya) */
  tambahan?: { label: string; jumlah: number }[];
  insentifLain?: number;
  koreksiPenerimaan?: number;
  potPinjaman?: number;
  potKoperasi?: number;
  koreksiPotongan?: number;
  potLain?: number;
  catatan?: string;
}

export const PENYESUAIAN_LABEL: Record<Exclude<keyof Penyesuaian, 'catatan' | 'tambahan'>, string> = {
  insentifLain: 'Insentif lain (mis. kajian, kegiatan)',
  koreksiPenerimaan: 'Koreksi penerimaan',
  potPinjaman: 'Potongan pinjaman',
  potKoperasi: 'Potongan koperasi',
  koreksiPotongan: 'Koreksi potongan',
  potLain: 'Potongan lain',
};

export interface DasarGaji {
  hadir: number;
  alpa: number;
  /** Hari kerja periode; bila ada, uang kehadiran = hari kerja × tarif dikurangi hari tidak masuk (seperti sheet gaji) */
  hariKerja?: number;
  /** Sakit + izin + cuti + alpa yang tercatat */
  tidakMasuk?: number;
  menitTerlambat: number;
  jpMengajar: number;
  jamLembur: number;
  jpMenggantikan: number;
  jpDigantikan: number;
  predikatKinerja?: Predikat;
  nilaiKinerja?: number;
}

export interface BarisGaji {
  kode: string;
  label: string;
  jumlah: number;
  ket?: string;
}

export interface HasilGaji {
  penerimaan: BarisGaji[];
  potongan: BarisGaji[];
  totalPenerimaan: number;
  totalPotongan: number;
  gajiBersih: number;
  dasar: DasarGaji;
  faktorKinerja: number;
}

const rp = (n: number) => `Rp${Math.round(n).toLocaleString('id-ID')}`;

/**
 * Rumus penggajian (diturunkan dari aturan aplikasi gaji-smk sebelumnya).
 * Pegawai "Non Induk" hanya menerima honor JP mengajar & infal.
 */
export function hitungGaji(
  peg: { pendidikan: string; statusInduk: string },
  komponenRaw: Partial<Komponen>,
  dasar: DasarGaji,
  s: Settings,
  adj: Penyesuaian = {},
): HasilGaji {
  const k = { ...DEFAULT_KOMPONEN, ...komponenRaw };
  const nonInduk = /non/i.test(peg.statusInduk || '');
  const t = s.tarif;
  const P: BarisGaji[] = [];
  const D: BarisGaji[] = [];
  const add = (arr: BarisGaji[], kode: string, label: string, jumlah: number, ket?: string) => {
    const j = Math.round(Number(jumlah) || 0);
    if (j !== 0) arr.push({ kode, label, jumlah: j, ket });
  };

  let faktorKinerja = 1;
  if (!nonInduk) {
    add(P, 'gajiPokok', 'Gaji pokok', k.gajiPokok);
    add(P, 'tjKepsek', 'Tunjangan Kepala Sekolah', k.tjKepsek);
    add(P, 'tjWakasek', 'Tunjangan Wakil Kepala Sekolah', k.tjWakasek);
    add(P, 'tjWaliKelas', 'Tunjangan Wali Kelas', k.tjWaliKelas);
    add(P, 'tjItOfficer', 'Tunjangan IT Officer', k.tjItOfficer);
    add(P, 'tjDkm', 'Tunjangan DKM', k.tjDkm);
    add(P, 'tjAsrama', 'Tunjangan Asrama', k.tjAsrama);
    add(P, 'tjBendahara', 'Tunjangan Bendahara', k.tjBendahara);
    add(P, 'tjPj', 'Tunjangan PJ', k.tjPj);
    add(P, 'tjJabatanLain', 'Tunjangan jabatan lain', k.tjJabatanLain);
    const jenjang = (peg.pendidikan || '').toUpperCase();
    const ijazah = k.tjIjazah === null || k.tjIjazah === undefined || (k.tjIjazah as unknown) === '' ? t.ijazah[jenjang] ?? 0 : Number(k.tjIjazah);
    add(P, 'tjIjazah', `Tunjangan ijazah (${jenjang || '-'})`, ijazah);
    add(P, 'tjKompetensi', 'Tunjangan kompetensi (linier)', k.linier ? t.linier : 0);
    add(P, 'tjPengalaman', 'Tunjangan pengalaman', k.tahunPengalaman * t.perTahunPengalaman, `${k.tahunPengalaman} th × ${rp(t.perTahunPengalaman)}`);
    add(P, 'tjMasaKerja', 'Tunjangan masa kerja', k.tahunMasaKerja * t.perTahunMasaKerja, `${k.tahunMasaKerja} th × ${rp(t.perTahunMasaKerja)}`);
    if (s.kinerja.kaitkanTunjangan && dasar.predikatKinerja) {
      faktorKinerja = (s.kinerja.faktorTunjangan[dasar.predikatKinerja] ?? 100) / 100;
    }
    add(
      P, 'tjKinerja', 'Tunjangan kinerja', k.tjKinerja * faktorKinerja,
      dasar.predikatKinerja && s.kinerja.kaitkanTunjangan ? `${Math.round(faktorKinerja * 100)}% (predikat ${dasar.predikatKinerja})` : undefined,
    );
    add(P, 'tjPpg', 'Tunjangan PPG', k.tjPpg);
    if (dasar.hariKerja !== undefined) {
      add(P, 'transport', 'Kehadiran', dasar.hariKerja * k.tarifTransport, `${dasar.hariKerja} hari kerja × ${rp(k.tarifTransport)}`);
    } else {
      add(P, 'transport', 'Kehadiran', dasar.hadir * k.tarifTransport, `${dasar.hadir} hari × ${rp(k.tarifTransport)}`);
    }
  }
  add(P, 'honorJp', 'Jam mengajar', dasar.jpMengajar * k.tarifJp, `${dasar.jpMengajar} JP × ${rp(k.tarifJp)}`);
  add(P, 'honorInfal', 'Mengganti JP (infal)', dasar.jpMenggantikan * t.infalPerJp, `${dasar.jpMenggantikan} JP × ${rp(t.infalPerJp)}`);
  if (!nonInduk) {
    add(P, 'lembur', 'Honor lembur', dasar.jamLembur * k.tarifLembur, `${dasar.jamLembur} jam × ${rp(k.tarifLembur)}`);
    add(P, 'tjKeluarga', 'Tunjangan keluarga', k.tjKeluarga);
    add(P, 'tjVokasi', 'Tunjangan khusus vokasi/IT', k.tjVokasi);
    (adj.tambahan || []).forEach((x, i) => add(P, `tambahan${i}`, x.label || 'Tambahan lainnya', x.jumlah));
    add(P, 'insentifLain', 'Insentif lain', adj.insentifLain || 0);
    add(P, 'koreksiPenerimaan', 'Koreksi penerimaan', adj.koreksiPenerimaan || 0);

    add(D, 'potTerlambat', "Terlambat (tanpa udzur syar'i)", dasar.menitTerlambat * t.potonganTerlambatPerMenit, `${dasar.menitTerlambat} menit × ${rp(t.potonganTerlambatPerMenit)}`);
    if (dasar.tidakMasuk !== undefined) {
      add(D, 'potTidakMasuk', 'Tidak masuk', dasar.tidakMasuk * k.tarifTransport, `${dasar.tidakMasuk} hari × ${rp(k.tarifTransport)} (sakit/izin/cuti/alpa)`);
    }
    add(D, 'potAlpa', 'Potongan tambahan alpa', dasar.alpa * t.potonganAlpaPerHari, `${dasar.alpa} hari × ${rp(t.potonganAlpaPerHari)}`);
  }
  add(D, 'potInfal', 'Diganti JP (infal)', dasar.jpDigantikan * t.infalPerJp, `${dasar.jpDigantikan} JP × ${rp(t.infalPerJp)}`);
  if (!nonInduk) {
    add(D, 'potBpjsKes', 'BPJS Kesehatan', k.potBpjsKes);
    add(D, 'potBpjsTk', 'BPJS Ketenagakerjaan', k.potBpjsTk);
    add(D, 'potKas', 'Kas sekolah', k.potKas);
    add(D, 'potPinjaman', 'Pinjaman', adj.potPinjaman || 0);
    add(D, 'potKoperasi', 'Koperasi', adj.potKoperasi || 0);
    add(D, 'koreksiPotongan', 'Koreksi potongan', adj.koreksiPotongan || 0);
    add(D, 'potLain', 'Potongan lain', adj.potLain || 0);
  }
  const totalPenerimaan = P.reduce((a, b) => a + b.jumlah, 0);
  const totalPotongan = D.reduce((a, b) => a + b.jumlah, 0);
  return {
    penerimaan: P,
    potongan: D,
    totalPenerimaan,
    totalPotongan,
    gajiBersih: Math.max(0, totalPenerimaan - totalPotongan),
    dasar,
    faktorKinerja,
  };
}

/** Komponen yang dibayar pada transfer tahap 1 (gaji pokok + tunjangan jabatan), seperti sheet Transfer. */
const KODE_TAHAP1 = ['gajiPokok', 'tjKepsek', 'tjWakasek', 'tjWaliKelas', 'tjItOfficer', 'tjDkm', 'tjAsrama', 'tjBendahara', 'tjPj', 'tjJabatanLain'];
export function tahapTransfer(penerimaan: BarisGaji[], gajiBersih: number) {
  const t1 = Math.min(gajiBersih, penerimaan.filter((x) => KODE_TAHAP1.includes(x.kode)).reduce((a, b) => a + b.jumlah, 0));
  return { tahap1: t1, tahap2: gajiBersih - t1 };
}

export const STATUS_SLIP = {
  DRAF: 'Draf',
  DIAJUKAN: 'Diajukan ke Kepala Sekolah',
  DISETUJUI_KEPSEK: 'Disetujui Kepala Sekolah',
  DISETUJUI: 'Disetujui, siap transfer',
  DITRANSFER: 'Sudah ditransfer',
  DITOLAK: 'Dikembalikan untuk revisi',
} as const;
export type StatusSlip = keyof typeof STATUS_SLIP;

export const formatRp = (n: number) => `Rp ${Math.round(Number(n) || 0).toLocaleString('id-ID')}`;
