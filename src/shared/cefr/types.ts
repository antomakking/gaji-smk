/**
 * Kurikulum bahasa berjenjang A1–C2 (Arab fusha dan Inggris) untuk menu Belajar Bahasa.
 * Jenjang mengikuti skala global CEFR (Common European Framework of Reference for Languages,
 * Council of Europe 2001 & Companion Volume 2020), dengan padanan perkiraan ACTFL.
 * Materi bahasa Arab diambil dari kurikulum Belajar Fusha di Haramain Life.
 *
 * `tx` = teks dalam bahasa sasaran (Arab berharakat atau Inggris), `id` = arti/terjemahan Indonesia.
 * Di dalam teks Indonesia, {…} = potongan teks bahasa sasaran.
 */
export type LevelId = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

export interface Vocab {
  tx: string;
  id: string;
  /** Cara baca (Arab: transliterasi latin; Inggris: lafal sederhana). */
  lat?: string;
}

export interface Example {
  tx: string;
  id: string;
}

export interface Grammar {
  title: string;
  /** Paragraf penjelasan; {…} = teks bahasa sasaran. */
  body: string[];
  table?: { head: string[]; rows: string[][] };
  examples?: Example[];
}

export interface Reading {
  title: string;
  /** Kalimat/paragraf bahasa sasaran, sejajar dengan terjemahan `id`. */
  tx: string[];
  id: string[];
  note?: string;
}

export interface DialogLine {
  /** 0 = penutur pertama, 1 = penutur kedua. */
  who: 0 | 1;
  tx: string;
  id: string;
}

export interface Dialog {
  title: string;
  people: [string, string];
  lines: DialogLine[];
}

/** Soal pilihan ganda. Jawaban benar selalu `opts[0]`; urutan diacak saat ditampilkan. */
export interface Question {
  q: string;
  opts: string[];
  why?: string;
}

export interface Unit {
  id: string;
  title: string;
  /** Judul unit dalam bahasa sasaran. */
  titleTx: string;
  goals: string[];
  vocab: Vocab[];
  grammar: Grammar[];
  reading?: Reading;
  dialog?: Dialog;
  quiz: Question[];
}

export interface Level {
  id: LevelId;
  code: string;
  name: string;
  /** Nama jenjang dalam bahasa sasaran. */
  nameTx: string;
  /** Padanan perkiraan pada skala ACTFL. */
  actfl: string;
  summary: string;
  /** Deskriptor "saya bisa" (diringkas dari skala global CEFR). */
  canDo: string[];
  units: Unit[];
}

export const v = (tx: string, id: string, lat?: string): Vocab => (lat ? { tx, id, lat } : { tx, id });
export const ex = (tx: string, id: string): Example => ({ tx, id });
/** Soal: jawaban benar ditulis pertama. */
export const Q = (q: string, opts: string[], why?: string): Question => (why ? { q, opts, why } : { q, opts });
