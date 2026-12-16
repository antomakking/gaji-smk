/**
 * Kurikulum menu Belajar Guru (model PPG) di SIM Pegawai.
 * Isi diringkas dari buku ajar PPG dan dokumen resmi Kemendikdasmen tentang Filosofi Pendidikan,
 * Pembelajaran Mendalam, Asesmen, dan Pembelajaran Sosial Emosional (CASEL).
 *
 * Struktur: Modul → Topik → Sesi. Setiap topik memiliki 7 sesi mengikuti alur belajar PPG
 * (Mulai dari Diri → Eksplorasi Konsep → Ruang Kolaborasi → Demonstrasi Kontekstual →
 * Elaborasi Pemahaman → Koneksi Antar Materi → Aksi Nyata), lalu tes akhir topik.
 */

/** Alur belajar PPG; setiap topik memakai ketujuh alur ini berurutan. */
export type AlurId = 'mulai' | 'konsep' | 'kolaborasi' | 'demonstrasi' | 'elaborasi' | 'koneksi' | 'aksi';

export const ALUR: Record<AlurId, { nama: string; arti: string }> = {
  mulai: { nama: 'Mulai dari Diri', arti: 'Merefleksikan pengalaman dan pemahaman awal Anda.' },
  konsep: { nama: 'Eksplorasi Konsep', arti: 'Mempelajari konsep inti dari bahan ajar.' },
  kolaborasi: { nama: 'Ruang Kolaborasi', arti: 'Menganalisis kasus atau tugas, sebaiknya bersama rekan guru.' },
  demonstrasi: { nama: 'Demonstrasi Kontekstual', arti: 'Menerapkan konsep pada konteks kelas dan sekolah Anda.' },
  elaborasi: { nama: 'Elaborasi Pemahaman', arti: 'Memperdalam pemahaman dan menjawab tantangan penerapan.' },
  koneksi: { nama: 'Koneksi Antar Materi', arti: 'Mengaitkan topik ini dengan materi lain.' },
  aksi: { nama: 'Aksi Nyata', arti: 'Merencanakan dan menjalankan perubahan nyata di kelas.' },
};
export const URUTAN_ALUR: AlurId[] = ['mulai', 'konsep', 'kolaborasi', 'demonstrasi', 'elaborasi', 'koneksi', 'aksi'];

/** Satu blok isi bacaan. */
export type Blok =
  /** Paragraf biasa. **teks** = tebal. */
  | { t: 'p'; isi: string }
  /** Daftar butir; `nomor` = daftar bernomor. */
  | { t: 'daftar'; judul?: string; isi: string[]; nomor?: boolean }
  /** Tabel ringkas (maks. ±4 kolom agar terbaca di HP). */
  | { t: 'tabel'; judul?: string; head: string[]; rows: string[][] }
  /** Kotak sorotan: contoh, kasus, kutipan tokoh, atau catatan penting. */
  | { t: 'kotak'; jenis: 'contoh' | 'kasus' | 'kutipan' | 'penting'; judul?: string; isi: string };

/** Soal pilihan ganda. Jawaban benar selalu `opts[0]`; urutan diacak saat ditampilkan. */
export interface Soal {
  q: string;
  opts: string[];
  /** Penjelasan singkat mengapa jawaban itu benar. */
  why?: string;
}

/** Tugas tertulis (refleksi, analisis, rencana). Setiap `isian` = satu kotak jawaban yang disimpan. */
export interface Tugas {
  petunjuk: string;
  isian: string[];
}

export interface Sesi {
  id: string;
  alur: AlurId;
  judul: string;
  /** Perkiraan waktu belajar (menit). */
  menit: number;
  tujuan: string[];
  /** Pertanyaan pemantik/esensial (opsional). */
  pemantik?: string[];
  bacaan: Blok[];
  /** Poin kunci (3–6 butir) untuk diingat. */
  poin: string[];
  tugas?: Tugas;
  /** Cek pemahaman (2–3 soal); sesi tuntas bila semuanya dijawab benar. */
  cek: Soal[];
  /** Rujukan ke dokumen asal, mis. "Buku Ajar Filosofi Pendidikan dan Pendidikan Nilai, Topik 1 Materi 1". */
  sumber: string;
}

export interface Topik {
  id: string;
  judul: string;
  ringkas: string;
  /** Capaian/tujuan topik (2–4 butir). */
  tujuan: string[];
  sesi: Sesi[];
  /** Tes akhir topik (10 soal). */
  tes: Soal[];
}

export interface Modul {
  id: string;
  kode: string;
  judul: string;
  ringkas: string;
  /** Dokumen sumber modul ini. */
  sumber: string[];
  topik: Topik[];
}

/** Soal: jawaban benar ditulis pertama. */
export const Q = (q: string, opts: string[], why?: string): Soal => (why ? { q, opts, why } : { q, opts });
export const p = (isi: string): Blok => ({ t: 'p', isi });
export const daftar = (isi: string[], judul?: string, nomor?: boolean): Blok => ({ t: 'daftar', isi, ...(judul ? { judul } : {}), ...(nomor ? { nomor } : {}) });
export const tabel = (head: string[], rows: string[][], judul?: string): Blok => ({ t: 'tabel', head, rows, ...(judul ? { judul } : {}) });
export const kotak = (jenis: 'contoh' | 'kasus' | 'kutipan' | 'penting', isi: string, judul?: string): Blok => ({ t: 'kotak', jenis, isi, ...(judul ? { judul } : {}) });
