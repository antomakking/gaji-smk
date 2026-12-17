/**
 * Data PTK (Pendidik dan Tenaga Kependidikan): daftar isian mengacu formulir GTK Dapodik
 * (data pribadi, kepegawaian, kontak, riwayat) dan ringkasan Info GTK (kualifikasi, sertifikasi,
 * pembelajaran, indikator kelengkapan). Dipakai server (validasi) dan browser (formulir, PDF).
 *
 * Penyimpanan: tabel sdm_ptk (satu baris per pegawai, data jsonb). Isian bertanda `kolom`
 * disimpan di kolom sdm_pegawai yang sudah ada agar tidak dobel (NIK, NUPTK, NIP, dsb.).
 * Data rekening, status, jabatan, TMT, dan pendidikan untuk gaji tetap diubah lewat Data Pegawai.
 */

export type JenisIsian = 'text' | 'date' | 'select' | 'textarea' | 'angka';

export interface Isian {
  key: string;
  label: string;
  jenis?: JenisIsian;
  pilihan?: string[];
  hint?: string;
  /** Disimpan di kolom sdm_pegawai (nama kolom) */
  kolom?: string;
  /** Data pribadi sensitif: disamarkan di PDF kecuali dipilih ditampilkan */
  sensitif?: boolean;
  /** Jumlah digit wajib (mis. NIK 16) */
  digit?: number;
  /** Wajib untuk kelengkapan */
  wajib?: boolean;
  /** Hanya untuk guru (bukan tenaga kependidikan) */
  guru?: boolean;
  lebar?: 'penuh';
}

export interface Bagian {
  key: string;
  label: string;
  isian: Isian[];
}

export interface KolomRiwayat {
  key: string;
  label: string;
  jenis?: JenisIsian;
  pilihan?: string[];
  /** Lebar relatif kolom di PDF */
  w?: number;
}

export interface Riwayat {
  key: string;
  label: string;
  desc: string;
  kolom: KolomRiwayat[];
  guru?: boolean;
}

const JENJANG = ['SD/MI', 'SMP/MTs', 'SMA/MA', 'SMK', 'D1', 'D2', 'D3', 'D4', 'S1', 'S2', 'S3', 'Profesi (PPG)', 'Pesantren/Mahad'];
const TINGKAT = ['Sekolah', 'Kecamatan', 'Kabupaten/Kota', 'Provinsi', 'Nasional', 'Internasional'];

export const BAGIAN_PTK: Bagian[] = [
  {
    key: 'identitas',
    label: 'Identitas pribadi',
    isian: [
      { key: 'gelarDepan', label: 'Gelar depan', hint: 'Mis. Dr., Ir., Ustadz (boleh kosong)' },
      { key: 'gelarBelakang', label: 'Gelar belakang', hint: 'Mis. S.Pd., M.Pd.' },
      { key: 'nik', label: 'NIK', kolom: 'nik', sensitif: true, digit: 16, wajib: true, hint: '16 digit sesuai KTP/KK' },
      { key: 'noKk', label: 'Nomor KK', sensitif: true, digit: 16, hint: '16 digit' },
      { key: 'jenisKelamin', label: 'Jenis kelamin', jenis: 'select', pilihan: ['L', 'P'], kolom: 'jenis_kelamin', wajib: true },
      { key: 'tempatLahir', label: 'Tempat lahir', kolom: 'tempat_lahir', wajib: true },
      { key: 'tanggalLahir', label: 'Tanggal lahir', jenis: 'date', kolom: 'tanggal_lahir', wajib: true },
      { key: 'namaIbu', label: 'Nama ibu kandung', wajib: true, hint: 'Sesuai KK, dipakai untuk validasi Dapodik' },
      { key: 'agama', label: 'Agama', jenis: 'select', pilihan: ['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'], wajib: true },
      { key: 'kewarganegaraan', label: 'Kewarganegaraan', jenis: 'select', pilihan: ['Indonesia (WNI)', 'Asing (WNA)'] },
      { key: 'statusKawin', label: 'Status perkawinan', jenis: 'select', pilihan: ['Belum kawin', 'Kawin', 'Cerai hidup', 'Cerai mati'], wajib: true },
      { key: 'golDarah', label: 'Golongan darah', jenis: 'select', pilihan: ['A', 'B', 'AB', 'O', 'Tidak tahu'] },
    ],
  },
  {
    key: 'alamat',
    label: 'Alamat & kontak',
    isian: [
      { key: 'alamat', label: 'Alamat jalan', wajib: true, lebar: 'penuh', hint: 'Nama jalan, nomor rumah, kompleks/perumahan' },
      { key: 'rt', label: 'RT' },
      { key: 'rw', label: 'RW' },
      { key: 'dusun', label: 'Dusun/lingkungan' },
      { key: 'desa', label: 'Kelurahan/desa', wajib: true },
      { key: 'kecamatan', label: 'Kecamatan', wajib: true },
      { key: 'kabupaten', label: 'Kabupaten/kota', wajib: true },
      { key: 'provinsi', label: 'Provinsi', wajib: true },
      { key: 'kodePos', label: 'Kode pos' },
      { key: 'noHp', label: 'Nomor HP/WA', kolom: 'no_hp', wajib: true },
      { key: 'telpRumah', label: 'Telepon rumah' },
      { key: 'emailPribadi', label: 'Email pribadi', hint: 'Email akun login tetap diatur admin' },
    ],
  },
  {
    key: 'kepegawaian',
    label: 'Kepegawaian',
    isian: [
      {
        key: 'jenisPtk', label: 'Jenis PTK', jenis: 'select', wajib: true,
        pilihan: ['Kepala Sekolah', 'Guru Mapel', 'Guru Produktif (Kejuruan)', 'Guru BK', 'Guru Tahfidz', 'Tenaga Administrasi Sekolah', 'Laboran', 'Pustakawan', 'Teknisi', 'Bendahara', 'Petugas Keamanan', 'Tenaga Kebersihan', 'Lainnya'],
      },
      { key: 'nuptk', label: 'NUPTK', kolom: 'nuptk', digit: 16, hint: '16 digit, kosongkan bila belum punya' },
      { key: 'nip', label: 'NIP', kolom: 'nip', hint: 'Bagi ASN/PPPK' },
      { key: 'nrg', label: 'NRG (Nomor Registrasi Guru)', guru: true, hint: 'Ada setelah lulus sertifikasi' },
      { key: 'skPengangkatan', label: 'Nomor SK pengangkatan', wajib: true },
      { key: 'tglSkPengangkatan', label: 'Tanggal SK pengangkatan', jenis: 'date' },
      { key: 'tmtPengangkatan', label: 'TMT pengangkatan', jenis: 'date', wajib: true, hint: 'Terhitung mulai tanggal' },
      { key: 'lembagaPengangkat', label: 'Lembaga pengangkat', jenis: 'select', pilihan: ['Yayasan', 'Kepala Sekolah', 'Pemerintah Pusat', 'Pemerintah Provinsi', 'Pemerintah Kabupaten/Kota', 'Lainnya'], wajib: true },
      { key: 'sumberGaji', label: 'Sumber gaji', jenis: 'select', pilihan: ['Yayasan', 'Sekolah', 'APBN', 'APBD Provinsi', 'APBD Kabupaten/Kota', 'Lainnya'] },
      { key: 'pangkatGolongan', label: 'Pangkat/golongan', hint: 'Mis. Penata Muda, III/a (bila ada)' },
      { key: 'tmtPangkat', label: 'TMT pangkat/golongan', jenis: 'date' },
      { key: 'statusKeaktifan', label: 'Status keaktifan', jenis: 'select', pilihan: ['Aktif', 'Tugas belajar', 'Cuti', 'Tidak aktif'] },
      { key: 'karpeg', label: 'Nomor kartu pegawai' },
      { key: 'npwp', label: 'NPWP', kolom: 'npwp', sensitif: true },
      { key: 'namaWajibPajak', label: 'Nama wajib pajak' },
      { key: 'bpjsKesehatan', label: 'Nomor BPJS Kesehatan', sensitif: true },
      { key: 'bpjsTk', label: 'Nomor BPJS Ketenagakerjaan', sensitif: true },
    ],
  },
  {
    key: 'kompetensi',
    label: 'Kompetensi',
    isian: [
      { key: 'bidangStudi', label: 'Bidang studi/keahlian utama', guru: true, hint: 'Mis. Rekayasa Perangkat Lunak' },
      { key: 'mapelDiampu', label: 'Mata pelajaran yang mampu diampu', guru: true, lebar: 'penuh' },
      { key: 'keahlianKhusus', label: 'Keahlian khusus', lebar: 'penuh', hint: 'Mis. pengelolaan laboratorium, tahfidz, desain grafis, jaringan' },
      { key: 'hafalan', label: 'Hafalan Al-Qur\'an', hint: 'Mis. 5 juz' },
      { key: 'bahasa', label: 'Bahasa yang dikuasai', hint: 'Mis. Arab (aktif), Inggris (pasif)' },
    ],
  },
  {
    key: 'keluarga',
    label: 'Keluarga',
    isian: [
      { key: 'namaPasangan', label: 'Nama suami/istri' },
      { key: 'pekerjaanPasangan', label: 'Pekerjaan suami/istri' },
      { key: 'nipPasangan', label: 'NIP/NIY suami/istri', hint: 'Bila pasangan juga pegawai' },
      { key: 'jumlahAnak', label: 'Jumlah anak', jenis: 'angka' },
    ],
  },
];

export const RIWAYAT_PTK: Riwayat[] = [
  {
    key: 'pendidikan', label: 'Riwayat pendidikan formal', desc: 'Mulai dari jenjang tertinggi. Dipakai untuk kualifikasi akademik.',
    kolom: [
      { key: 'jenjang', label: 'Jenjang', jenis: 'select', pilihan: JENJANG, w: 12 },
      { key: 'satuan', label: 'Nama sekolah/perguruan tinggi', w: 30 },
      { key: 'prodi', label: 'Fakultas/prodi/jurusan', w: 26 },
      { key: 'gelar', label: 'Gelar', w: 10 },
      { key: 'tahunMasuk', label: 'Tahun masuk', jenis: 'angka', w: 10 },
      { key: 'tahunLulus', label: 'Tahun lulus', jenis: 'angka', w: 10 },
      { key: 'ipk', label: 'Nilai/IPK', w: 9 },
      { key: 'noIjazah', label: 'Nomor ijazah', w: 18 },
    ],
  },
  {
    key: 'sertifikasi', label: 'Sertifikasi', desc: 'Sertifikat pendidik, sertifikat kompetensi (BNSP/industri), dan sertifikat profesi lain.',
    kolom: [
      { key: 'jenis', label: 'Jenis', jenis: 'select', pilihan: ['Sertifikat Pendidik', 'Sertifikat Kompetensi (BNSP/LSP)', 'Sertifikat Industri', 'Sertifikat Profesi Lain'], w: 20 },
      { key: 'bidang', label: 'Bidang studi/skema', w: 26 },
      { key: 'nomor', label: 'Nomor sertifikat', w: 24 },
      { key: 'tahun', label: 'Tahun', jenis: 'angka', w: 9 },
      { key: 'lembaga', label: 'Lembaga penerbit', w: 24 },
    ],
  },
  {
    key: 'kepangkatan', label: 'Riwayat kepangkatan/golongan', desc: 'Kenaikan pangkat, golongan, atau inpassing.',
    kolom: [
      { key: 'pangkat', label: 'Pangkat/golongan', w: 26 },
      { key: 'noSk', label: 'Nomor SK', w: 26 },
      { key: 'tglSk', label: 'Tanggal SK', jenis: 'date', w: 14 },
      { key: 'tmt', label: 'TMT', jenis: 'date', w: 14 },
      { key: 'masaKerja', label: 'Masa kerja', w: 14 },
    ],
  },
  {
    key: 'jabatan', label: 'Riwayat jabatan', desc: 'Jabatan fungsional atau struktural di sekolah/yayasan.',
    kolom: [
      { key: 'jabatan', label: 'Jabatan', w: 30 },
      { key: 'noSk', label: 'Nomor SK', w: 26 },
      { key: 'tmt', label: 'TMT', jenis: 'date', w: 14 },
      { key: 'selesai', label: 'Sampai', jenis: 'date', w: 14 },
    ],
  },
  {
    key: 'tugasTambahan', label: 'Riwayat tugas tambahan', desc: 'Mis. wali kelas, kepala program keahlian, kepala laboratorium, pembina ekstrakurikuler.',
    kolom: [
      { key: 'tugas', label: 'Tugas tambahan', w: 30 },
      { key: 'noSk', label: 'Nomor SK', w: 26 },
      { key: 'tmt', label: 'TMT', jenis: 'date', w: 14 },
      { key: 'selesai', label: 'Sampai', jenis: 'date', w: 14 },
    ],
  },
  {
    key: 'karir', label: 'Riwayat pekerjaan', desc: 'Pengalaman kerja sebelum atau di luar sekolah ini.',
    kolom: [
      { key: 'instansi', label: 'Instansi/lembaga', w: 30 },
      { key: 'jabatan', label: 'Jabatan/tugas', w: 26 },
      { key: 'mulai', label: 'Tahun mulai', jenis: 'angka', w: 12 },
      { key: 'selesai', label: 'Tahun selesai', jenis: 'angka', w: 12 },
    ],
  },
  {
    key: 'diklat', label: 'Diklat & pelatihan', desc: 'Pelatihan, bimtek, workshop, seminar, magang industri.',
    kolom: [
      { key: 'nama', label: 'Nama kegiatan', w: 32 },
      { key: 'penyelenggara', label: 'Penyelenggara', w: 22 },
      { key: 'tahun', label: 'Tahun', jenis: 'angka', w: 9 },
      { key: 'jp', label: 'JP', jenis: 'angka', w: 7 },
      { key: 'peran', label: 'Peran', jenis: 'select', pilihan: ['Peserta', 'Narasumber', 'Panitia', 'Pendamping'], w: 12 },
      { key: 'noSertifikat', label: 'No. sertifikat', w: 18 },
    ],
  },
  {
    key: 'penghargaan', label: 'Penghargaan', desc: 'Prestasi dan penghargaan yang pernah diterima.',
    kolom: [
      { key: 'nama', label: 'Nama penghargaan', w: 34 },
      { key: 'tingkat', label: 'Tingkat', jenis: 'select', pilihan: TINGKAT, w: 16 },
      { key: 'pemberi', label: 'Instansi pemberi', w: 26 },
      { key: 'tahun', label: 'Tahun', jenis: 'angka', w: 9 },
    ],
  },
  {
    key: 'karya', label: 'Karya tulis & publikasi', desc: 'Buku, modul ajar, artikel, penelitian, aplikasi/produk.',
    kolom: [
      { key: 'judul', label: 'Judul', w: 38 },
      { key: 'jenis', label: 'Jenis', jenis: 'select', pilihan: ['Buku', 'Modul ajar', 'Artikel jurnal', 'Penelitian/PTK', 'Artikel populer', 'Aplikasi/produk', 'Lainnya'], w: 16 },
      { key: 'tahun', label: 'Tahun', jenis: 'angka', w: 9 },
      { key: 'penerbit', label: 'Penerbit/media', w: 22 },
    ],
  },
  {
    key: 'organisasi', label: 'Organisasi', desc: 'Organisasi profesi, kemasyarakatan, atau keagamaan.',
    kolom: [
      { key: 'nama', label: 'Nama organisasi', w: 32 },
      { key: 'jabatan', label: 'Jabatan', w: 24 },
      { key: 'mulai', label: 'Tahun mulai', jenis: 'angka', w: 12 },
      { key: 'selesai', label: 'Tahun selesai', jenis: 'angka', w: 12 },
    ],
  },
  {
    key: 'anak', label: 'Data anak', desc: 'Anak kandung, tiri, atau angkat.',
    kolom: [
      { key: 'nama', label: 'Nama anak', w: 32 },
      { key: 'jk', label: 'L/P', jenis: 'select', pilihan: ['L', 'P'], w: 8 },
      { key: 'tempatLahir', label: 'Tempat lahir', w: 18 },
      { key: 'tanggalLahir', label: 'Tanggal lahir', jenis: 'date', w: 14 },
      { key: 'pendidikan', label: 'Pendidikan/status', w: 18 },
    ],
  },
];

export const SEMUA_ISIAN: Isian[] = BAGIAN_PTK.flatMap((b) => b.isian);
export const ISIAN_BY_KEY = new Map(SEMUA_ISIAN.map((i) => [i.key, i]));
export const RIWAYAT_BY_KEY = new Map(RIWAYAT_PTK.map((r) => [r.key, r]));
/** Isian yang disimpan di kolom sdm_pegawai: key -> nama kolom */
export const KOLOM_PEGAWAI: Record<string, string> = Object.fromEntries(SEMUA_ISIAN.filter((i) => i.kolom).map((i) => [i.key, i.kolom!]));
export const MAKS_BARIS_RIWAYAT = 40;

export interface DataPtk {
  isian: Record<string, string>;
  riwayat: Record<string, Record<string, string>[]>;
}

/** Data inti dari Data Pegawai (hanya dibaca di halaman Data PTK). */
export interface IntiPtk {
  nama: string;
  jenis: 'guru' | 'tendik';
  niy: string;
  statusPegawai: string;
  statusInduk: string;
  jabatan: string;
  tugasTambahan: string;
  tmt: string | null;
  email: string;
  pendidikan: string;
  jurusan: string;
  bank: string;
  noRekening: string;
  atasNamaRekening: string;
}

export interface PembelajaranPtk {
  mapel: string;
  kelas: string[];
  jp: number;
}

export interface PtkLengkap {
  pegawaiId: string;
  inti: IntiPtk;
  data: DataPtk;
  foto: string;
  terkunci: boolean;
  kunciSemua: boolean;
  dikunciOleh: string;
  dikunciAt: string | null;
  diubahOleh: string;
  updatedAt: string | null;
  bolehUbah: boolean;
  pembelajaran: PembelajaranPtk[];
}

export const DATA_KOSONG: DataPtk = { isian: {}, riwayat: {} };

/** Rapikan data kiriman klien: hanya isian/riwayat yang dikenal, teks dipotong. */
export function bersihkanData(raw: any): DataPtk {
  const isian: Record<string, string> = {};
  for (const i of SEMUA_ISIAN) {
    const v = String(raw?.isian?.[i.key] ?? '').trim().slice(0, i.jenis === 'textarea' || i.lebar ? 600 : 200);
    if (!v) continue;
    if (i.jenis === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) continue;
    if (i.jenis === 'select' && i.pilihan && !i.pilihan.includes(v)) continue;
    isian[i.key] = i.digit ? v.replace(/\s+/g, '') : v;
  }
  const riwayat: Record<string, Record<string, string>[]> = {};
  for (const r of RIWAYAT_PTK) {
    const list = Array.isArray(raw?.riwayat?.[r.key]) ? raw.riwayat[r.key] : [];
    const out: Record<string, string>[] = [];
    for (const baris of list.slice(0, MAKS_BARIS_RIWAYAT)) {
      const b: Record<string, string> = {};
      for (const k of r.kolom) {
        const v = String(baris?.[k.key] ?? '').trim().slice(0, 200);
        if (!v) continue;
        if (k.jenis === 'date' && !/^\d{4}-\d{2}-\d{2}$/.test(v)) continue;
        if (k.jenis === 'select' && k.pilihan && !k.pilihan.includes(v)) continue;
        b[k.key] = v;
      }
      if (Object.keys(b).length) out.push(b);
    }
    if (out.length) riwayat[r.key] = out;
  }
  return { isian, riwayat };
}

/** Pesan galat isian (mis. NIK bukan 16 digit). Kosong = tidak ada masalah. */
export function periksaIsian(d: DataPtk): string[] {
  const salah: string[] = [];
  for (const i of SEMUA_ISIAN) {
    const v = d.isian[i.key];
    if (v && i.digit && !new RegExp(`^\\d{${i.digit}}$`).test(v)) salah.push(`${i.label} harus ${i.digit} digit angka.`);
  }
  const hp = d.isian.noHp;
  if (hp && !/^[+\d][\d\s-]{7,19}$/.test(hp)) salah.push('Nomor HP tidak valid.');
  const em = d.isian.emailPribadi;
  if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) salah.push('Email pribadi tidak valid.');
  return salah;
}

const URUT_JENJANG = ['SD/MI', 'SMP/MTs', 'Pesantren/Mahad', 'SMA/MA', 'SMK', 'D1', 'D2', 'D3', 'D4', 'S1', 'Profesi (PPG)', 'S2', 'S3'];

/** Pendidikan formal tertinggi dari riwayat (Profesi/PPG tidak dihitung sebagai kualifikasi akademik). */
export function pendidikanTerakhir(d: DataPtk): Record<string, string> | null {
  const list = (d.riwayat.pendidikan || []).filter((r) => r.jenjang && r.jenjang !== 'Profesi (PPG)');
  if (!list.length) return null;
  return [...list].sort((a, b) => URUT_JENJANG.indexOf(b.jenjang) - URUT_JENJANG.indexOf(a.jenjang) || Number(b.tahunLulus || 0) - Number(a.tahunLulus || 0))[0];
}

/** Masa kerja dari TMT sampai tanggal acuan, mis. "5 tahun 3 bulan". */
export function masaKerja(tmt: string | null | undefined, acuan: string): string {
  if (!tmt || !/^\d{4}-\d{2}-\d{2}$/.test(tmt)) return '';
  const [y1, m1, d1] = tmt.split('-').map(Number);
  const [y2, m2, d2] = acuan.split('-').map(Number);
  let bulan = (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
  if (bulan < 0) return '';
  const th = Math.floor(bulan / 12);
  bulan %= 12;
  return `${th} tahun ${bulan} bulan`;
}

export function usia(tglLahir: string | undefined, acuan: string): number | null {
  if (!tglLahir || !/^\d{4}-\d{2}-\d{2}$/.test(tglLahir)) return null;
  const [y1, m1, d1] = tglLahir.split('-').map(Number);
  const [y2, m2, d2] = acuan.split('-').map(Number);
  return y2 - y1 - (m2 < m1 || (m2 === m1 && d2 < d1) ? 1 : 0);
}

export const isianUntuk = (jenis: 'guru' | 'tendik', b: Bagian) => b.isian.filter((i) => !(i.guru && jenis === 'tendik'));
export const riwayatUntuk = (jenis: 'guru' | 'tendik') => RIWAYAT_PTK.filter((r) => !(r.guru && jenis === 'tendik'));

/** Kelengkapan: isian wajib + riwayat pendidikan (+ sertifikasi/NUPTK tidak wajib). */
export function kelengkapan(d: DataPtk, jenis: 'guru' | 'tendik', foto: boolean) {
  const wajib = SEMUA_ISIAN.filter((i) => i.wajib && !(i.guru && jenis === 'tendik'));
  const kurang: string[] = [];
  for (const i of wajib) if (!d.isian[i.key]) kurang.push(i.label);
  if (!(d.riwayat.pendidikan || []).length) kurang.push('Riwayat pendidikan formal');
  if (!foto) kurang.push('Pas foto');
  const total = wajib.length + 2;
  return { persen: Math.round(((total - kurang.length) / total) * 100), kurang };
}

export type StatusIndikator = 'sesuai' | 'perlu' | 'info';
export interface Indikator {
  label: string;
  status: StatusIndikator;
  ket: string;
}

/**
 * Indikator bergaya Info GTK. Hanya pemeriksaan kelengkapan di SIM Pegawai,
 * bukan hasil validasi resmi Kemendikdasmen.
 */
export function indikatorPtk(p: Pick<PtkLengkap, 'inti' | 'data' | 'pembelajaran'>, acuan: string): Indikator[] {
  const d = p.data;
  const out: Indikator[] = [];
  const nik = d.isian.nik || '';
  out.push({ label: 'NIK', status: /^\d{16}$/.test(nik) ? 'sesuai' : 'perlu', ket: nik ? (/^\d{16}$/.test(nik) ? '16 digit' : 'Belum 16 digit') : 'Belum diisi' });
  out.push({ label: 'Nama ibu kandung', status: d.isian.namaIbu ? 'sesuai' : 'perlu', ket: d.isian.namaIbu ? 'Terisi' : 'Belum diisi' });
  const nuptk = d.isian.nuptk || '';
  out.push({ label: 'NUPTK', status: /^\d{16}$/.test(nuptk) ? 'sesuai' : nuptk ? 'perlu' : 'info', ket: nuptk ? (/^\d{16}$/.test(nuptk) ? 'Terisi' : 'Belum 16 digit') : 'Belum memiliki/belum diisi' });
  const pt = pendidikanTerakhir(d);
  const s1 = !!pt && ['D4', 'S1', 'S2', 'S3'].includes(pt.jenjang);
  out.push({
    label: 'Kualifikasi akademik',
    status: p.inti.jenis === 'tendik' ? (pt ? 'sesuai' : 'perlu') : s1 ? 'sesuai' : 'perlu',
    ket: pt ? `${pt.jenjang}${pt.prodi ? ` ${pt.prodi}` : ''}${p.inti.jenis === 'guru' && !s1 ? ' (guru: minimal S1/D4)' : ''}` : 'Riwayat pendidikan belum diisi',
  });
  if (p.inti.jenis === 'guru') {
    const serdik = (d.riwayat.sertifikasi || []).find((s) => s.jenis === 'Sertifikat Pendidik');
    out.push({ label: 'Sertifikat pendidik', status: serdik ? 'sesuai' : 'info', ket: serdik ? `${serdik.bidang || 'Terisi'}${serdik.tahun ? ` (${serdik.tahun})` : ''}` : 'Belum bersertifikat/belum diisi' });
    const jp = p.pembelajaran.reduce((a, b) => a + b.jp, 0);
    out.push({ label: 'Beban mengajar', status: jp >= 24 ? 'sesuai' : 'info', ket: `${jp} JP tatap muka per minggu (jadwal sekolah)${jp < 24 ? '; acuan umum 24 JP termasuk ekuivalen tugas tambahan' : ''}` });
  }
  const mk = masaKerja(d.isian.tmtPengangkatan || p.inti.tmt, acuan);
  out.push({ label: 'TMT & SK pengangkatan', status: (d.isian.tmtPengangkatan || p.inti.tmt) && d.isian.skPengangkatan ? 'sesuai' : 'perlu', ket: mk ? `Masa kerja ${mk}` : 'TMT belum diisi' });
  const alamat = ['alamat', 'desa', 'kecamatan', 'kabupaten', 'provinsi'].every((k) => d.isian[k]);
  out.push({ label: 'Alamat domisili', status: alamat ? 'sesuai' : 'perlu', ket: alamat ? 'Lengkap' : 'Belum lengkap' });
  return out;
}

/** Samarkan angka sensitif untuk PDF: 7371********0001. */
export function samarkan(v: string) {
  const s = v.replace(/\s+/g, '');
  if (s.length <= 6) return '*'.repeat(s.length);
  return `${s.slice(0, 4)}${'*'.repeat(s.length - 8 > 0 ? s.length - 8 : 2)}${s.slice(-4)}`;
}

/** Nama lengkap dengan gelar. */
export function namaBergelar(nama: string, d: DataPtk) {
  const dep = d.isian.gelarDepan ? `${d.isian.gelarDepan} ` : '';
  const bel = d.isian.gelarBelakang && !nama.includes(',') ? `, ${d.isian.gelarBelakang}` : '';
  return `${dep}${nama}${bel}`;
}
