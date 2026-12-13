/**
 * Menu SOP Sekolah: daftar Standar Operasional Prosedur SMK IT Ibnul Qayyim Makassar.
 * Bagian isi mengikuti TEMPLATE SOP sekolah (Okt 2026): tujuan, ruang lingkup, definisi, peran & tanggung jawab,
 * prinsip & nilai keislaman, kriteria & ketentuan, alur prosedur kerja, dan dokumen terkait.
 */

export const BIDANG_SOP = [
  { v: 'kurikulum', label: 'Kurikulum & Pembelajaran' },
  { v: 'kesiswaan', label: 'Kesiswaan & BK' },
  { v: 'sdm', label: 'Kepegawaian' },
  { v: 'sarpras', label: 'Sarana & Prasarana' },
  { v: 'humas', label: 'Humas & Hubungan Industri' },
  { v: 'keuangan', label: 'Keuangan' },
  { v: 'tu', label: 'Tata Usaha & Persuratan' },
  { v: 'umum', label: 'Umum & Mutu' },
] as const;
export type BidangSop = (typeof BIDANG_SOP)[number]['v'];
export const labelBidang = (v: string) => BIDANG_SOP.find((b) => b.v === v)?.label || 'Umum & Mutu';

/** BERLAKU: SOP yang sudah ditetapkan; pegawai dapat mengajukan revisi. DRAF: belum disahkan; pegawai dapat menyatakan setuju atau perlu perbaikan. */
export const STATUS_SOP = ['BERLAKU', 'DRAF'] as const;
export type StatusSop = (typeof STATUS_SOP)[number];

/** Bagian isi SOP (teks bebas; baris yang diawali "-" atau angka tampil sebagai daftar). */
export const BAGIAN_SOP = [
  { k: 'tujuan', label: 'Tujuan' },
  { k: 'ruangLingkup', label: 'Ruang lingkup' },
  { k: 'definisi', label: 'Definisi' },
  { k: 'peran', label: 'Peran dan tanggung jawab' },
  { k: 'prinsip', label: 'Prinsip dan nilai keislaman' },
  { k: 'ketentuan', label: 'Kriteria dan ketentuan' },
] as const;
export type KunciBagian = (typeof BAGIAN_SOP)[number]['k'];

export type LangkahSop = { kegiatan: string; pelaksana: string; waktu: string; output: string };

export type Sop = {
  id: string;
  nomor: string;
  judul: string;
  bidang: string;
  status: StatusSop;
  tanggalTerbit: string;
  revisi: string;
  isi: Partial<Record<KunciBagian, string>>;
  langkah: LangkahSop[];
  dokumenTerkait: string;
  url: string;
  urutan: number;
  diubahOleh: string;
  updatedAt: string;
  /** Hitungan tanggapan (Kepala Sekolah: semua; pegawai: miliknya). */
  masukan?: RingkasMasukan;
  /** Tanggapan pegawai yang sedang masuk atas SOP draf ini, bila ada. */
  tanggapanSaya?: JenisMasukan | '';
};

/** Tanggapan pegawai: SETUJU/PERBAIKAN untuk SOP draf, REVISI untuk usulan revisi SOP yang berlaku. */
export const JENIS_MASUKAN = ['SETUJU', 'PERBAIKAN', 'REVISI'] as const;
export type JenisMasukan = (typeof JENIS_MASUKAN)[number];
export const LABEL_MASUKAN: Record<JenisMasukan, string> = { SETUJU: 'Setuju', PERBAIKAN: 'Perlu perbaikan', REVISI: 'Usulan revisi' };

export type MasukanSop = {
  id: string;
  sopId: string;
  nama: string;
  peran: string;
  jenis: JenisMasukan;
  isi: string;
  status: 'BARU' | 'DIBACA';
  createdAt: string;
  updatedAt: string;
};

/** Ringkasan tanggapan per SOP. Kepala Sekolah: hitungan semua pegawai. Pegawai: hanya miliknya sendiri. */
export type RingkasMasukan = { setuju: number; perbaikan: number; revisi: number; baru: number };
