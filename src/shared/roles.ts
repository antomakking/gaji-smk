/**
 * Hak akses berjenjang SIM SDM Guru. Dipakai server (penegakan) dan browser (menu).
 *
 * Akun login dipakai bersama dengan SIM Sarpras (tabel sarpras_users).
 * Peran di aplikasi ini disimpan terpisah (data.sdmRole) sehingga peran SIM Sarpras
 * seseorang tidak berubah. Bila belum diatur, peran diturunkan dari peran SIM Sarpras.
 */
export const SDM_ROLE = {
  ADMIN: 'Admin SDM',
  KEPSEK: 'Kepala Sekolah',
  YAYASAN: 'Ketua Yayasan',
  BENDAHARA: 'Bendahara',
  PENILAI: 'Tim Penilai (Waka)',
  PIKET: 'Petugas Kehadiran',
  GURU: 'Guru & Staf',
} as const;

export type SdmRole = (typeof SDM_ROLE)[keyof typeof SDM_ROLE];
export const ALL_SDM_ROLES = Object.values(SDM_ROLE) as SdmRole[];

export const SDM_ROLE_DESCRIPTION: Record<SdmRole, string> = {
  [SDM_ROLE.ADMIN]: 'Seluruh menu: data pegawai, akun & peran, pengaturan tarif, log.',
  [SDM_ROLE.KEPSEK]: 'Memantau semua data, menyetujui izin/cuti, memfinalkan penilaian kinerja, menyetujui gaji tahap 1.',
  [SDM_ROLE.YAYASAN]: 'Memantau kinerja & penggajian, menyetujui gaji tahap akhir.',
  [SDM_ROLE.BENDAHARA]: 'Mengelola komponen gaji, menyusun & mengajukan penggajian, mencatat transfer.',
  [SDM_ROLE.PENILAI]: 'Mencatat kehadiran & infal, mengelola jadwal mengajar, menilai kinerja guru/staf binaan.',
  [SDM_ROLE.PIKET]: 'Mencatat kehadiran harian dan guru pengganti (infal).',
  [SDM_ROLE.GURU]: 'Absen mandiri, mengajukan izin/cuti, penilaian diri, melihat kinerja & slip gaji sendiri.',
};

const FROM_SARPRAS: Record<string, SdmRole> = {
  'Admin Utama': SDM_ROLE.ADMIN,
  'Super Admin / IT Admin': SDM_ROLE.ADMIN,
  'Kepala Sekolah': SDM_ROLE.KEPSEK,
  'Bendahara': SDM_ROLE.BENDAHARA,
};

export function resolveSdmRole(sdmRole: unknown, sarprasRole: string): SdmRole {
  if (typeof sdmRole === 'string' && (ALL_SDM_ROLES as string[]).includes(sdmRole)) return sdmRole as SdmRole;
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

const { ADMIN, KEPSEK, YAYASAN, BENDAHARA, PENILAI, PIKET } = SDM_ROLE;

const MATRIX: Record<Permission, SdmRole[]> = {
  'pegawai.view': [ADMIN, KEPSEK, YAYASAN, BENDAHARA, PENILAI, PIKET],
  'pegawai.edit': [ADMIN, BENDAHARA],
  'gaji.view': [ADMIN, KEPSEK, YAYASAN, BENDAHARA],
  'gaji.manage': [ADMIN, BENDAHARA],
  'gaji.approve1': [ADMIN, KEPSEK],
  'gaji.approve2': [ADMIN, YAYASAN],
  'gaji.transfer': [ADMIN, BENDAHARA],
  'hadir.view': [ADMIN, KEPSEK, YAYASAN, BENDAHARA, PENILAI, PIKET],
  'hadir.manage': [ADMIN, KEPSEK, PENILAI, PIKET],
  'izin.approve': [ADMIN, KEPSEK],
  'infal.manage': [ADMIN, KEPSEK, PENILAI, PIKET],
  'jadwal.manage': [ADMIN, KEPSEK, PENILAI],
  'kinerja.view': [ADMIN, KEPSEK, YAYASAN, PENILAI],
  'kinerja.nilai': [ADMIN, KEPSEK, PENILAI],
  'kinerja.final': [ADMIN, KEPSEK],
  'users.manage': [ADMIN],
  'settings.manage': [ADMIN],
  'logs.view': [ADMIN, KEPSEK],
};

export function can(role: string | undefined, perm: Permission) {
  return !!role && (MATRIX[perm] as string[]).includes(role);
}
