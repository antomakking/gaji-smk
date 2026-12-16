import { TOPIK as M1T1 } from './m1t1';
import { TOPIK as M1T2 } from './m1t2';
import { TOPIK as M1T3 } from './m1t3';
import { TOPIK as M2T1 } from './m2t1';
import { TOPIK as M2T2 } from './m2t2';
import { TOPIK as M2T3 } from './m2t3';
import { TOPIK as M3T1 } from './m3t1';
import { TOPIK as M3T2 } from './m3t2';
import { TOPIK as M3T3 } from './m3t3';
import { TOPIK as M3T4 } from './m3t4';
import { TOPIK as M4T1 } from './m4t1';
import { TOPIK as M4T2 } from './m4t2';
import { TOPIK as M4T3 } from './m4t3';
import { TOPIK as M4T4 } from './m4t4';
import type { Modul, Sesi, Topik } from './types';

export * from './types';

/** Nilai minimal tes akhir topik agar topik berikutnya terbuka. */
export const NILAI_LULUS_PPG = 70;
/** Panjang minimal tiap jawaban tugas agar sesi bisa dituntaskan. */
export const MIN_JAWABAN = 20;

/** Modul belajar guru, urut dari dasar filosofi sampai pembelajaran sosial emosional. */
export const MODUL: Modul[] = [
  {
    id: 'm1', kode: 'Modul 1', judul: 'Filosofi Pendidikan dan Pendidikan Nilai',
    ringkas: 'Landasan filosofi pendidikan Indonesia dari Pancasila dan pemikiran Ki Hadjar Dewantara, pendidikan nilai, dan kode etik guru.',
    sumber: ['Buku Ajar Filosofi Pendidikan dan Pendidikan Nilai (PPG 2025)'],
    topik: [M1T1, M1T2, M1T3],
  },
  {
    id: 'm2', kode: 'Modul 2', judul: 'Konsep Pembelajaran Mendalam',
    ringkas: 'Mengapa Pembelajaran Mendalam dibutuhkan, kerangka kerjanya, dan strategi menerapkannya di sekolah.',
    sumber: ['Naskah Akademik Pembelajaran Mendalam (Kemendikdasmen 2025)', 'Paparan Pembelajaran Mendalam'],
    topik: [M2T1, M2T2, M2T3],
  },
  {
    id: 'm3', kode: 'Modul 3', judul: 'Pembelajaran Mendalam dan Asesmen',
    ringkas: 'Merancang pembelajaran dengan Understanding by Design, pembelajaran terdiferensiasi, Teaching at the Right Level, dan Culturally Responsive Teaching.',
    sumber: ['Buku Ajar Pembelajaran Mendalam dan Asesmen Umum (PPG 2025)'],
    topik: [M3T1, M3T2, M3T3, M3T4],
  },
  {
    id: 'm4', kode: 'Modul 4', judul: 'Pembelajaran Sosial Emosional',
    ringkas: 'Kompetensi sosial emosional CASEL, guru sebagai teladan, experiential learning, dan school well-being.',
    sumber: ['Buku Ajar Pembelajaran Sosial Emosional (PPG 2025)', 'Konseptual Pembelajaran Sosial Emosional', 'Pentingnya CASEL'],
    topik: [M4T1, M4T2, M4T3, M4T4],
  },
];

/** Semua topik berurutan; topik ke-n terbuka setelah tes topik ke-(n-1) lulus. */
export const SEMUA_TOPIK: Topik[] = MODUL.flatMap((m) => m.topik);
export const SEMUA_SESI: Sesi[] = SEMUA_TOPIK.flatMap((t) => t.sesi);

const TOPIK_SESI = new Map<string, Topik>();
for (const t of SEMUA_TOPIK) for (const s of t.sesi) TOPIK_SESI.set(s.id, t);

export const cariTopik = (id: unknown) => SEMUA_TOPIK.find((t) => t.id === id);
export const topikDariSesi = (sesiId: unknown) => (typeof sesiId === 'string' ? TOPIK_SESI.get(sesiId) : undefined);
export const modulDariTopik = (topikId: string) => MODUL.find((m) => m.topik.some((t) => t.id === topikId));

/** Topik sebelum topik ini (lintas modul), atau undefined untuk topik pertama. */
export function topikSebelum(id: string): Topik | undefined {
  const i = SEMUA_TOPIK.findIndex((t) => t.id === id);
  return i > 0 ? SEMUA_TOPIK[i - 1] : undefined;
}

/** Progres satu akun: s = sesi tuntas + jawaban tugas, t = nilai tes terbaik + jumlah percobaan. */
export type ProgresPpg = {
  s: Record<string, { ok: boolean; j: string[]; at?: string }>;
  t: Record<string, { n: number; x: number; at?: string }>;
};

export const topikLulus = (d: ProgresPpg, id: string) => (d.t[id]?.n ?? -1) >= NILAI_LULUS_PPG && (d.t[id]?.x ?? 0) > 0;
export function topikTerbuka(d: ProgresPpg, id: string) {
  const s = topikSebelum(id);
  return !s || topikLulus(d, s.id);
}
/** Sesi terbuka bila topiknya terbuka dan sesi sebelumnya sudah tuntas. */
export function sesiTerbuka(d: ProgresPpg, sesiId: string) {
  const t = topikDariSesi(sesiId);
  if (!t || !topikTerbuka(d, t.id)) return false;
  const i = t.sesi.findIndex((s) => s.id === sesiId);
  return i === 0 || !!d.s[t.sesi[i - 1].id]?.ok;
}
/** Tes akhir terbuka setelah ketujuh sesi topik tuntas. */
export const tesTerbuka = (d: ProgresPpg, t: Topik) => topikTerbuka(d, t.id) && t.sesi.every((s) => d.s[s.id]?.ok);
