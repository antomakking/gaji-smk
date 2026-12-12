/**
 * Progres menonton kajian (menu Kajian IQIS TV). Dipakai browser (pencatat) dan server (penggabung & rekap).
 *
 * Video dibagi menjadi potongan 5 detik. Sebuah potongan dihitung "ditonton" bila sedikitnya 3 detiknya
 * benar-benar diputar. Riwayat beberapa kali menonton digabung (potongan yang pernah ditonton tetap terhitung).
 */
export const POTONGAN_DETIK = 5;
/** Lompatan maju lebih dari ini (detik) dihitung sebagai "skip". */
export const AMBANG_LOMPAT = 15;

export type StatusTonton = 'full' | 'skip' | 'sebagian' | 'buka';

export const LABEL_TONTON: Record<StatusTonton | 'belum', string> = {
  full: 'Lihat full',
  skip: 'Diskip',
  sebagian: 'Sebagian',
  buka: 'Sekadar buka',
  belum: 'Belum dibuka',
};

export const jumlahPotongan = (durasi: number) => Math.max(1, Math.ceil(Math.max(0, durasi) / POTONGAN_DETIK));

/** Gabungkan dua catatan potongan ('1' = ditonton). Panjang hasil mengikuti durasi. */
export function gabungSegmen(a: string, b: string, durasi: number) {
  const n = jumlahPotongan(durasi);
  let out = '';
  for (let i = 0; i < n; i++) out += a[i] === '1' || b[i] === '1' ? '1' : '0';
  return out;
}

export function persenTonton(segmen: string, durasi: number) {
  if (!(durasi > 0)) return 0;
  const n = jumlahPotongan(durasi);
  let isi = 0;
  for (let i = 0; i < n; i++) if (segmen[i] === '1') isi++;
  return Math.round((isi / n) * 100);
}

/**
 * - Lihat full: sedikitnya 90% video benar-benar diputar.
 * - Diskip: belum 90%, dan pernah melompat maju lebih dari 15 detik atau langsung ke dekat akhir.
 * - Sekadar buka: diputar kurang dari 10% (atau kurang dari 30 detik) tanpa melompat.
 * - Sebagian: selain itu (menonton sebagian, belum selesai).
 */
export function statusTonton(r: { segmen: string; durasi: number; lompat: number; posisiTerjauh: number }): { status: StatusTonton; persen: number } {
  const persen = persenTonton(r.segmen, r.durasi);
  if (persen >= 90) return { status: 'full', persen };
  if (r.lompat > 0 || (r.durasi > 0 && r.posisiTerjauh >= r.durasi * 0.9)) return { status: 'skip', persen };
  const detik = (persen / 100) * r.durasi;
  if (persen < 10 || detik < 30) return { status: 'buka', persen };
  return { status: 'sebagian', persen };
}
