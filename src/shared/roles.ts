/**
 * Hak akses berjenjang SIM Pegawai. Dipakai server (penegakan) dan browser (menu).
 *
 * Akun login dipakai bersama dengan SIM Sarpras (tabel sarpras_users).
 * Peran di aplikasi ini disimpan terpisah (data.sdmRole) sehingga peran SIM Sarpras
 * seseorang tidak berubah. Bila belum diatur, peran diturunkan dari peran SIM Sarpras.
 *
 * SIM Pegawai hanya memakai dua peran:
 * - Kepala Sekolah: seluruh fitur, termasuk menyetujui izin, cuti, dan udzur terlambat.
 * - Guru & Staf: hanya data dirinya sendiri, dan dapat memantau progres pengajuannya.
 * "Admin SDM" tetap ada untuk akun teknis IT (Admin Utama SIM Sarpras) dengan akses sama seperti Kepala Sekolah,
 * tetapi tidak ditawarkan saat mengatur peran.
 */
export const SDM_ROLE = {
  ADMIN: 'Admin SDM',
  KEPSEK: 'Kepala Sekolah',
  GURU: 'Guru & Staf',
} as const;

export type SdmRole = (typeof SDM_ROLE)[keyof typeof SDM_ROLE];
export const ALL_SDM_ROLES = Object.values(SDM_ROLE) as SdmRole[];
/** Peran yang dapat dipilih di menu Akun & Peran. */
export const PILIHAN_PERAN: SdmRole[] = [SDM_ROLE.KEPSEK, SDM_ROLE.GURU];

export const SDM_ROLE_DESCRIPTION: Record<SdmRole, string> = {
  [SDM_ROLE.ADMIN]: 'Akun teknis IT. Aksesnya sama dengan Kepala Sekolah.',
  [SDM_ROLE.KEPSEK]: 'Seluruh fitur: data pegawai, kehadiran, jadwal, infal, kinerja, penggajian, akun, pengaturan, dan log. Menyetujui izin, cuti, dan udzur terlambat.',
  [SDM_ROLE.GURU]: 'Hanya data diri sendiri: absen mandiri, mengajukan izin/cuti/udzur terlambat dan melihat progres persetujuannya, penilaian diri, kinerja, dan slip gaji.',
};

const FROM_SARPRAS: Record<string, SdmRole> = {
  'Admin Utama': SDM_ROLE.ADMIN,
  'Super Admin / IT Admin': SDM_ROLE.ADMIN,
  'Kepala Sekolah': SDM_ROLE.KEPSEK,
};

/** Peran tersimpan yang tidak dikenal lagi (mis. Bendahara, Tim Penilai) otomatis menjadi Guru & Staf. */
export function resolveSdmRole(sdmRole: unknown, sarprasRole: string): SdmRole {
  if (typeof sdmRole === 'string' && (ALL_SDM_ROLES as string[]).includes(sdmRole)) return sdmRole as SdmRole;
  if (typeof sdmRole === 'string' && sdmRole) return SDM_ROLE.GURU;
  return FROM_SARPRAS[sarprasRole] ?? SDM_ROLE.GURU;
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
  | 'logs.view';

const { ADMIN, KEPSEK } = SDM_ROLE;

/** Semua hak akses hanya dimiliki Kepala Sekolah (dan akun teknis Admin SDM). Guru & Staf hanya mengakses data dirinya. */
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
};

export function can(role: string | undefined, perm: Permission) {
  return !!role && (MATRIX[perm] as string[]).includes(role);
}
