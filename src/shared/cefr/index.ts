import type { Bahasa } from '../bahasa';
import { A1 as AR_A1 } from './ar/a1';
import { A2 as AR_A2 } from './ar/a2';
import { B1 as AR_B1 } from './ar/b1';
import { B2 as AR_B2 } from './ar/b2';
import { C1 as AR_C1 } from './ar/c1';
import { C2 as AR_C2 } from './ar/c2';
import { A1 as EN_A1 } from './en/a1';
import { A2 as EN_A2 } from './en/a2';
import { B1 as EN_B1 } from './en/b1';
import { B2 as EN_B2 } from './en/b2';
import { C1 as EN_C1 } from './en/c1';
import { C2 as EN_C2 } from './en/c2';
import type { Level, Question, Unit } from './types';

export * from './types';

/** Jenjang A1–C2 per bahasa. */
export const JENJANG: Record<Bahasa, Level[]> = {
  ar: [AR_A1, AR_A2, AR_B1, AR_B2, AR_C1, AR_C2],
  en: [EN_A1, EN_A2, EN_B1, EN_B2, EN_C1, EN_C2],
};

export function cariJenjang(bahasa: Bahasa, id: string | undefined): Level | undefined {
  return JENJANG[bahasa].find((l) => l.id === id);
}

export function cariUnit(level: Level, id: string | undefined): Unit | undefined {
  return level.units.find((u) => u.id === id);
}

/** Acak urutan (Fisher–Yates) tanpa mengubah array asal. */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const NAMA_KATA: Record<Bahasa, string> = { ar: 'Kata Arab', en: 'Kata Inggris' };

/** Soal kosakata otomatis dari daftar kosakata unit: arti → pilih kata yang tepat. */
export function vocabQuestions(bahasa: Bahasa, unit: Unit, count: number): Question[] {
  const pool = unit.vocab;
  if (pool.length < 4) return [];
  return shuffle(pool)
    .slice(0, count)
    .map((w) => {
      const others = shuffle(pool.filter((o) => o.tx !== w.tx && o.id !== w.id)).slice(0, 3);
      return { q: `${NAMA_KATA[bahasa]} untuk “${w.id}”`, opts: [w.tx, ...others.map((o) => o.tx)] };
    });
}

/** Soal kuis satu unit: soal tulisan tangan + 3 soal kosakata. */
export function unitQuestions(bahasa: Bahasa, unit: Unit): Question[] {
  return [...unit.quiz, ...vocabQuestions(bahasa, unit, 3)];
}

/** Ujian jenjang: soal acak dari tiap unit + soal kosakata, total ±20. */
export function levelExam(bahasa: Bahasa, level: Level): Question[] {
  const perUnit = Math.max(2, Math.ceil(14 / level.units.length));
  const hand = level.units.flatMap((u) => shuffle(u.quiz).slice(0, perUnit));
  const vocabPer = Math.max(1, Math.ceil((20 - hand.length) / level.units.length));
  const voc = level.units.flatMap((u) => vocabQuestions(bahasa, u, vocabPer));
  return shuffle([...hand, ...voc]).slice(0, 20);
}

/** Unit tuntas bila nilai kuis terbaik ≥ nilai lulus; jenjang lulus bila nilai ujian ≥ nilai lulus. */
export const NILAI_LULUS = 70;

/**
 * Jenjang dibuka berurutan: A1 selalu terbuka, jenjang berikutnya terbuka setelah
 * ujian jenjang sebelumnya lulus (nilai terbaik ≥ NILAI_LULUS).
 */
export function jenjangTerbuka(bahasa: Bahasa, id: string, ujian: Record<string, number>): boolean {
  const i = JENJANG[bahasa].findIndex((l) => l.id === id);
  if (i <= 0) return i === 0;
  return (ujian[JENJANG[bahasa][i - 1].id] ?? -1) >= NILAI_LULUS;
}

/** Jenjang sebelum `id`, atau undefined untuk A1. */
export function jenjangSebelum(bahasa: Bahasa, id: string): Level | undefined {
  const i = JENJANG[bahasa].findIndex((l) => l.id === id);
  return i > 0 ? JENJANG[bahasa][i - 1] : undefined;
}
