import type React from 'react';
import {
  LayoutDashboard, CalendarCheck, ClipboardList, Users, Wallet, Award, Settings, History, UserCog, Repeat, CalendarClock, MessageSquarePlus, Newspaper, MonitorPlay, Clapperboard, ScrollText, Languages, GraduationCap, IdCard,
} from 'lucide-react';
import type { Permission } from '../shared/roles';
import type { User } from './types';

export type NavItem = {
  to: string; label: string; icon: React.ComponentType<{ className?: string }>; perm?: Permission; mengajar?: boolean;
  /** Label pendek untuk grid ikon beranda app (kotak sempit, maks. ±11 huruf per baris). */
  pendek?: string;
  /** Tidak tampil di grid ikon beranda app (tetap ada di sidebar, halaman Menu, dan kartu Slip gaji / Kinerja di beranda). */
  sembunyiDiBeranda?: boolean;
};

/**
 * Menu SIM Pegawai, dipakai sidebar desktop, beranda app, dan halaman Menu di HP.
 * Urutan mengikuti alur kerja: kegiatan harian -> kinerja & gaji -> informasi & pembinaan
 * -> saran -> (SIM Sarpras) -> administrasi kepsek/admin di akhir.
 */
export const NAV: { label: string; items: NavItem[] }[] = [
  { label: 'Utama', items: [{ to: '/', label: 'Beranda', icon: LayoutDashboard }] },
  {
    label: 'Guru & Tendik',
    items: [
      { to: '/kehadiran', label: 'Kehadiran', icon: CalendarCheck },
      { to: '/jadwal', label: 'Jadwal Mengajar', icon: CalendarClock, mengajar: true },
      { to: '/izin', label: 'Izin & Cuti', icon: ClipboardList },
      { to: '/infal', label: 'Guru Pengganti', icon: Repeat },
      { to: '/kinerja', label: 'Kinerja', icon: Award, sembunyiDiBeranda: true },
      { to: '/gaji', label: 'Penggajian', icon: Wallet, sembunyiDiBeranda: true },
      { to: '/data-ptk', label: 'Data PTK', icon: IdCard, sembunyiDiBeranda: true },
    ],
  },
  {
    label: 'Lainnya',
    items: [
      { to: '/info', label: 'Info Kemendikdasmen', pendek: 'Info Resmi', icon: Newspaper },
      { to: '/video-resmi', label: 'Video Resmi', icon: Clapperboard },
      { to: '/sop', label: 'SOP Sekolah', pendek: 'SOP', icon: ScrollText },
      { to: '/kajian', label: 'Kajian IQIS TV', pendek: 'Kajian', icon: MonitorPlay },
      { to: '/belajar-guru', label: 'Belajar Guru (PPG)', pendek: 'Belajar Guru', icon: GraduationCap, mengajar: true },
      { to: '/bahasa', label: 'Belajar Bahasa', pendek: 'Bahasa', icon: Languages },
      { to: '/saran', label: 'Saran & Masukan', icon: MessageSquarePlus },
    ],
  },
  {
    label: 'Administrasi',
    items: [
      { to: '/pegawai', label: 'Data Pegawai', icon: Users, perm: 'pegawai.view' },
      { to: '/akun', label: 'Akun & Peran', icon: UserCog, perm: 'users.manage' },
      { to: '/pengaturan', label: 'Pengaturan', icon: Settings, perm: 'settings.manage' },
      { to: '/log', label: 'Log Aktivitas', icon: History, perm: 'logs.view' },
    ],
  },
];

/** Label grup administrasi; SIM Sarpras ditaruh tepat sebelum grup ini. */
export const GRUP_ADMIN = 'Administrasi';

/** Menu yang boleh dilihat akun ini. */
export function menuUntuk(user: User, can: (p: Permission) => boolean) {
  return NAV.map((g) => ({
    ...g,
    items: g.items.filter((i) => (!i.perm || can(i.perm)) && !(i.mengajar && user.role === 'Tenaga Kependidikan')),
  })).filter((g) => g.items.length > 0);
}

/** Inisial nama untuk avatar (tanpa gelar di belakang koma). */
export function inisial(nama: string) {
  return nama.replace(/,.*$/, '').split(/\s+/).filter(Boolean).map((n) => n[0]).slice(0, 2).join('') || 'SP';
}
