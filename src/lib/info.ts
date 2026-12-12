/** Tanda "info baru" per perangkat: waktu terakhir guru membuka menu Info Kemendikdasmen. */
const KUNCI = 'sim-pegawai:info-dilihat';

export function infoTerakhirDilihat(userId: string): number {
  try {
    return Number(localStorage.getItem(`${KUNCI}:${userId}`) || 0);
  } catch {
    return 0;
  }
}

export function tandaiInfoDilihat(userId: string) {
  try {
    localStorage.setItem(`${KUNCI}:${userId}`, String(Date.now()));
  } catch {
    /* penyimpanan tidak tersedia */
  }
}

/** Jumlah info yang masuk setelah kunjungan terakhir (dibatasi 20). */
export function jumlahInfoBaru(userId: string, waktuMasuk: string[] | undefined) {
  const t = infoTerakhirDilihat(userId);
  return (waktuMasuk || []).filter((w) => new Date(w).getTime() > t).length;
}

export const KATEGORI_INFO: { v: string; label: string; color: string }[] = [
  { v: 'pengumuman', label: 'Pengumuman', color: 'amber' },
  { v: 'berita', label: 'Berita guru & SMK', color: 'brand' },
  { v: 'pelatihan', label: 'Webinar & pelatihan', color: 'green' },
  { v: 'lainnya', label: 'Lainnya', color: 'slate' },
];

export function labelSumber(sumber: string, akun: string) {
  if (sumber === 'kemendikdasmen') return 'Kemendikdasmen';
  if (sumber === 'ditsmk') return 'Direktorat SMK';
  if (sumber === 'instagram') {
    if (akun === 'direktoratsmk') return 'IG Direktorat SMK';
    if (akun === 'bppmpv.kptk') return 'IG BPPMPV KPTK';
    return `IG @${akun}`;
  }
  return akun || 'Kepala Sekolah';
}
