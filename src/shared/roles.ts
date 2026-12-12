/**
 * Hak akses berjenjang SIM Pegawai. Dipakai server (penegakan) dan browser (menu).
 *
 * Akun login dipakai bersama dengan SIM Sarpras (tabel sarpras_users).
 * Peran di aplikasi ini disimpan terpisah (data.sdmRole) sehingga peran SIM Sarpras
 * seseorang tidak berubah. Bila belum diatur, peran diturunkan dari peran SIM Sarpras.
 *
 * SIM Pegawai memakai tiga peran:
 * - Kepala Sekolah: seluruh fitur, termasuk menyetujui izin, cuti, dan udzur terlambat.
 * - Guru: hanya data dirinya sendiri, dan dapat memantau progres pengajuannya.
 * - Tenaga Kependidikan (termasuk Bendahara): sama seperti Guru, tanpa jadwal mengajar; bisa diperbantukan sebagai guru pengganti.
 * "Admin SDM" tetap ada untuk akun teknis IT (Admin Utama SIM Sarpras) dengan akses sama seperti Kepala Sekolah,
 * tetapi tidak ditawarkan saat mengatur peran.
 */
export const SDM_ROLE = {
  ADMIN: 'Admin SDM',
  KEPSEK: 'Kepala Sekolah',
  GURU: 'Guru',
  TENDIK: 'Tenaga Kependidikan',
} as const;

export type SdmRole = (typeof SDM_ROLE)[keyof typeof SDM_ROLE];
export const ALL_SDM_ROLES = Object.values(SDM_ROLE) as SdmRole[];
/** Peran yang dapat dipilih di menu Akun & Peran. */
export const PILIHAN_PERAN: SdmRole[] = [SDM_ROLE.KEPSEK, SDM_ROLE.GURU, SDM_ROLE.TENDIK];

export const SDM_ROLE_DESCRIPTION: Record<SdmRole, string> = {
  [SDM_ROLE.ADMIN]: 'Akun teknis IT. Aksesnya sama dengan Kepala Sekolah.',
  [SDM_ROLE.KEPSEK]: 'Seluruh fitur: data pegawai, kehadiran, jadwal, infal, kinerja, penggajian, akun, pengaturan, dan log. Menyetujui izin, cuti, dan udzur terlambat.',
  [SDM_ROLE.GURU]: 'Hanya data diri sendiri: absen mandiri, jadwal mengajar, mengajukan izin/cuti/udzur terlambat dan melihat progres persetujuannya, penilaian diri, kinerja, dan slip gaji.',
  [SDM_ROLE.TENDIK]: 'Tenaga kependidikan, termasuk Bendahara. Sama seperti Guru (hanya data diri sendiri), tanpa jadwal mengajar; dapat diperbantukan sebagai guru pengganti dan melihat tugas infalnya.',
};

const FROM_SARPRAS: Record<string, SdmRole> = {
  'Admin Utama': SDM_ROLE.ADMIN,
  'Super Admin / IT Admin': SDM_ROLE.ADMIN,
  'Kepala Sekolah': SDM_ROLE.KEPSEK,
  'Bendahara': SDM_ROLE.TENDIK,
};
/** Peran lama yang tersimpan (sebelum Des 2026) dipetakan ke peran baru. */
const PERAN_LAMA: Record<string, SdmRole> = { Bendahara: SDM_ROLE.TENDIK, 'Petugas Kehadiran': SDM_ROLE.TENDIK };

/**
 * Peran akun di SIM Pegawai. Bila belum diatur, diturunkan dari peran SIM Sarpras,
 * lalu dari jenis pegawai yang tertaut (guru / tendik).
 */
export function resolveSdmRole(sdmRole: unknown, sarprasRole: string, jenisPegawai?: string | null): SdmRole {
  if (typeof sdmRole === 'string' && (ALL_SDM_ROLES as string[]).includes(sdmRole)) return sdmRole as SdmRole;
  if (typeof sdmRole === 'string' && PERAN_LAMA[sdmRole]) return PERAN_LAMA[sdmRole];
  return FROM_SARPRAS[sarprasRole] ?? (jenisPegawai === 'tendik' ? SDM_ROLE.TENDIK : SDM_ROLE.GURU);
}

export type Permission =
  | 'pegawai.view'
  | 'pegawai.edit'
  | 'gaji.view'
  | 'gaji.manage'
  | 'gaji.approve1'
  | 'gaji.approve2'
  | 'gaji.transfer'
  | 'hadir.view'
  | 'hadir.manage'
  | 'izin.approve'
  | 'infal.manage'
  | 'jadwal.manage'
  | 'kinerja.view'
  | 'kinerja.nilai'
  | 'kinerja.final'
  | 'users.manage'
  | 'settings.manage'
  | 'logs.view'
  | 'saran.view'
  | 'info.manage'
  | 'kajian.pantau'
  | 'sop.manage';

const { ADMIN, KEPSEK } = SDM_ROLE;

/** Semua hak akses hanya dimiliki Kepala Sekolah (dan akun teknis Admin SDM). Guru dan Tenaga Kependidikan hanya mengakses data dirinya. */
const MATRIX: Record<Permission, SdmRole[]> = {
  'pegawai.view': [ADMIN, KEPSEK],
  'pegawai.edit': [ADMIN, KEPSEK],
  'gaji.view': [ADMIN, KEPSEK],
  'gaji.manage': [ADMIN, KEPSEK],
  'gaji.approve1': [ADMIN, KEPSEK],
  'gaji.approve2': [ADMIN, KEPSEK],
  'gaji.transfer': [ADMIN, KEPSEK],
  'hadir.view': [ADMIN, KEPSEK],
  'hadir.manage': [ADMIN, KEPSEK],
  'izin.approve': [ADMIN, KEPSEK],
  'infal.manage': [ADMIN, KEPSEK],
  'jadwal.manage': [ADMIN, KEPSEK],
  'kinerja.view': [ADMIN, KEPSEK],
  'kinerja.nilai': [ADMIN, KEPSEK],
  'kinerja.final': [ADMIN, KEPSEK],
  'users.manage': [ADMIN, KEPSEK],
  'settings.manage': [ADMIN, KEPSEK],
  'logs.view': [ADMIN, KEPSEK],
  'saran.view': [ADMIN, KEPSEK],
  'info.manage': [ADMIN, KEPSEK],
  'kajian.pantau': [ADMIN, KEPSEK],
  'sop.manage': [ADMIN, KEPSEK],
};

export function can(role: string | undefined, perm: Permission) {
  return !!role && (MATRIX[perm] as string[]).includes(role);
}
