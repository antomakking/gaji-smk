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

/** BERLAKU: tampil untuk semua pegawai. DRAF: hanya terlihat Kepala Sekolah (misalnya belum disahkan). */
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
};
