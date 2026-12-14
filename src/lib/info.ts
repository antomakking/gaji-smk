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

/** Kunci pengelompokan sumber: tiap akun Instagram dipisah, info tambahan sekolah jadi satu. */
export function kunciSumber(sumber: string, akun: string) {
  return sumber === 'instagram' ? `instagram:${akun}` : sumber;
}

/** Nama sumber untuk pilihan penyaring. */
export function namaKunciSumber(kunci: string) {
  if (kunci === 'manual') return 'Tambahan sekolah';
  const [sumber, akun = ''] = kunci.split(':');
  return labelSumber(sumber, akun);
}

/** Jenis sumber untuk warna & ikon: situs resmi, Instagram, atau tambahan sekolah. */
export function jenisSumber(sumber: string): 'situs' | 'instagram' | 'sekolah' {
  if (sumber === 'instagram') return 'instagram';
  if (sumber === 'manual') return 'sekolah';
  return 'situs';
}

const URUTAN_SUMBER = ['kemendikdasmen', 'ditsmk', 'instagram:direktoratsmk', 'instagram:bppmpv.kptk'];
/** Urutan tetap: situs Kemendikdasmen, situs Direktorat SMK, IG Direktorat SMK, IG BPPMPV KPTK, akun IG lain, tambahan sekolah. */
export function urutSumber(a: string, b: string) {
  const r = (k: string) => {
    const i = URUTAN_SUMBER.indexOf(k);
    if (i >= 0) return i;
    return k === 'manual' ? 99 : 50;
  };
  return r(a) - r(b) || a.localeCompare(b);
}
