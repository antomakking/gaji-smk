export const JENIS_IZIN: Record<string, string> = { S: 'Sakit', I: 'Izin', C: 'Cuti', DL: 'Dinas luar' };

export const PRED_COLOR: Record<string, string> = { 'Amat Baik': 'green', Baik: 'sky', Cukup: 'amber', Kurang: 'rose', 'Sangat Kurang': 'rose', 'Belum dinilai': 'zinc' };

/** Doa penyemangat, berganti setiap hari. */
const DOA = [
  'Bismillah. Semoga Allah memudahkan setiap langkah kita hari ini dan menjadikannya amal jariyah.',
  'Rabbisyrah lī shadrī wa yassir lī amrī. Ya Allah, lapangkanlah dadaku dan mudahkanlah urusanku.',
  'Rabbi zidnī ‘ilmā. Ya Allah, tambahkanlah ilmu kepadaku, dan berkahilah ilmu yang kami ajarkan.',
  'Allāhumma innī as’aluka ‘ilman nāfi‘ā, wa rizqan thayyibā, wa ‘amalan mutaqabbalā. Semoga hari ini penuh berkah.',
  'Semoga lelah hari ini menjadi penggugur dosa dan pemberat timbangan kebaikan kita. Semangat!',
  'Ya Allah, jadikanlah murid-murid kami generasi yang shalih, cerdas, dan bermanfaat bagi umat.',
  'Hasbunallāh wa ni‘mal wakīl. Cukuplah Allah bagi kami; semoga setiap ikhtiar hari ini bernilai ibadah.',
];
export function doaHariIni(tanggal: string) {
  const hari = Math.floor(new Date(`${tanggal}T00:00:00Z`).getTime() / 86400000);
  return DOA[((hari % DOA.length) + DOA.length) % DOA.length];
}
