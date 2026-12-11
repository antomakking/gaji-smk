import React, { useCallback, useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, CalendarCheck, ClipboardList, Users, Wallet, Award, Settings, LogOut, Menu, History, UserCog, Repeat,
  KeyRound, ExternalLink, X, Lock, Boxes, CalendarClock,
} from 'lucide-react';
import { api, setUnauthorizedHandler } from './lib/api';
import { AppProvider, useApp, type Boot } from './lib/app';
import { Button, Field, Input, Modal, Spinner, Toaster, cn, run } from './components/ui';
import type { Permission } from './shared/roles';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import KehadiranPage from './pages/Kehadiran';
import IzinPage from './pages/Izin';
import InfalPage from './pages/Infal';
import KinerjaPage from './pages/Kinerja';
import GajiPage from './pages/Gaji';
import PegawaiPage from './pages/Pegawai';
import AkunPage from './pages/Akun';
import PengaturanPage from './pages/Pengaturan';
import LogPage from './pages/Log';
import JadwalPage from './pages/Jadwal';

export default function App() {
  const [boot, setBoot] = useState<Boot | null | undefined>(undefined);
  const load = useCallback(() => {
    api<Boot>('/bootstrap').then(setBoot).catch(() => setBoot(null));
  }, []);
  useEffect(() => {
    setUnauthorizedHandler(() => setBoot(null));
    load();
  }, [load]);

  if (boot === undefined) return <Spinner label="Menyiapkan aplikasi…" />;
  return (
    <>
      <Toaster />
      {boot === null ? (
        <Login onLogin={load} />
      ) : (
        <AppProvider boot={boot} onLogout={() => setBoot(null)}>
          <Shell />
        </AppProvider>
      )}
    </>
  );
}

type NavItem = { to: string; label: string; icon: React.ComponentType<{ className?: string }>; perm?: Permission; self?: boolean; mengajar?: boolean };
const NAV: { label: string; items: NavItem[] }[] = [
  { label: 'Utama', items: [{ to: '/', label: 'Dasbor', icon: LayoutDashboard }] },
  {
    label: 'Guru & Tendik',
    items: [
      { to: '/kehadiran', label: 'Kehadiran', icon: CalendarCheck },
      { to: '/jadwal', label: 'Jadwal Mengajar', icon: CalendarClock, mengajar: true },
      { to: '/izin', label: 'Izin & Cuti', icon: ClipboardList },
      { to: '/infal', label: 'Guru Pengganti', icon: Repeat, mengajar: true },
      { to: '/kinerja', label: 'Kinerja', icon: Award },
      { to: '/gaji', label: 'Penggajian', icon: Wallet },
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

function Shell() {
  const { user, settings, can, logout, pegawaiById } = useApp();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState(user.defaultPassword);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  const peg = user.pegawaiId ? pegawaiById.get(user.pegawaiId) : undefined;

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10">
        <img src="/logo.png" alt="" className="w-9 h-9 rounded-lg bg-white/90 p-0.5 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <div className="leading-tight">
          <div className="text-sm font-bold text-white">SIM Pegawai</div>
          <div className="text-[11px] text-brand-200">Kinerja · Kehadiran · Gaji</div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV.map((g) => {
          const items = g.items.filter((i) => (!i.perm || can(i.perm)) && !(i.mengajar && user.role === 'Tenaga Kependidikan'));
          if (!items.length) return null;
          return (
            <div key={g.label}>
              <div className="px-2 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300/80">{g.label}</div>
              <div className="space-y-0.5">
                {items.map((i) => (
                  <NavLink key={i.to} to={i.to} end={i.to === '/'}
                    className={({ isActive }) => cn('flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors',
                      isActive ? 'bg-white/15 text-white font-medium' : 'text-brand-100 hover:bg-white/10 hover:text-white')}>
                    <i.icon className="w-4 h-4" /> {i.label}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
        {settings.sekolah.linkSarpras && (
          <div>
            <div className="px-2 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300/80">Aplikasi terhubung</div>
            <a href={settings.sekolah.linkSarpras} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-brand-100 hover:bg-white/10 hover:text-white">
              <Boxes className="w-4 h-4" /> SIM Sarpras <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
            </a>
          </div>
        )}
      </nav>
      <div className="p-3 border-t border-white/10">
        <div className="px-2 pb-2">
          <div className="text-sm font-medium text-white truncate">{user.name}</div>
          <div className="text-[11px] text-brand-200 truncate">{user.role}{peg ? ` · ${peg.jabatan}` : ''}</div>
        </div>
        <div className="flex gap-1">
          <button onClick={() => setPw(true)} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-brand-100 hover:bg-white/10 rounded-lg py-2"><KeyRound className="w-3.5 h-3.5" /> Kata sandi</button>
          <button onClick={logout} className="flex-1 flex items-center justify-center gap-1.5 text-xs text-brand-100 hover:bg-white/10 rounded-lg py-2"><LogOut className="w-3.5 h-3.5" /> Keluar</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      <aside className="hidden lg:block w-64 shrink-0 bg-brand-900 fixed inset-y-0 left-0">{sidebar}</aside>
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="w-64 bg-brand-900 h-full">{sidebar}</div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex-1 lg:ml-64 min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 h-14 px-4 bg-white border-b border-slate-200">
          <button onClick={() => setOpen(true)} className="p-1.5 -ml-1.5 rounded-lg hover:bg-slate-100" aria-label="Menu"><Menu className="w-5 h-5" /></button>
          <span className="font-semibold text-sm">SIM Pegawai</span>
        </header>
        <main className="p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/kehadiran" element={<KehadiranPage />} />
            <Route path="/jadwal" element={<JadwalPage />} />
            <Route path="/izin" element={<IzinPage />} />
            <Route path="/infal" element={<InfalPage />} />
            <Route path="/kinerja" element={<KinerjaPage />} />
            <Route path="/gaji" element={<GajiPage />} />
            {can('pegawai.view') && <Route path="/pegawai" element={<PegawaiPage />} />}
            {can('users.manage') && <Route path="/akun" element={<AkunPage />} />}
            {can('settings.manage') && <Route path="/pengaturan" element={<PengaturanPage />} />}
            {can('logs.view') && <Route path="/log" element={<LogPage />} />}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <ChangePassword open={pw} forced={user.defaultPassword} onClose={() => setPw(false)} />
    </div>
  );
}

function ChangePassword({ open, forced, onClose }: { open: boolean; forced: boolean; onClose: () => void }) {
  const { reload, logout } = useApp();
  const [f, setF] = useState({ oldPassword: '', newPassword: '', ulang: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.newPassword !== f.ulang) return run(async () => { throw new Error('Ulangi kata sandi baru dengan benar.'); });
    setBusy(true);
    const ok = await run(() => api('/auth/change-password', { body: f }), 'Kata sandi diganti. Berlaku juga untuk SIM Sarpras.');
    setBusy(false);
    if (ok) {
      setF({ oldPassword: '', newPassword: '', ulang: '' });
      await reload();
      onClose();
    }
  };
  return (
    <Modal open={open} onClose={forced ? () => undefined : onClose} title={<span className="flex items-center gap-2"><Lock className="w-4 h-4" /> Ganti kata sandi</span>}>
      <form onSubmit={submit} className="space-y-3">
        {forced && <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">Akun Anda masih memakai kata sandi bawaan/sementara. Silakan buat kata sandi baru untuk melanjutkan.</p>}
        <p className="text-xs text-slate-500">Akun ini dipakai bersama dengan SIM Sarpras, jadi kata sandi baru juga berlaku di sana.</p>
        <Field label="Kata sandi lama"><Input type="password" required value={f.oldPassword} onChange={(e) => setF({ ...f, oldPassword: e.target.value })} autoComplete="current-password" /></Field>
        <Field label="Kata sandi baru (min. 8 karakter)"><Input type="password" required minLength={8} value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} autoComplete="new-password" /></Field>
        <Field label="Ulangi kata sandi baru"><Input type="password" required value={f.ulang} onChange={(e) => setF({ ...f, ulang: e.target.value })} autoComplete="new-password" /></Field>
        <div className="flex justify-between gap-2 pt-2">
          {forced ? <Button type="button" variant="ghost" onClick={logout}><X className="w-4 h-4" /> Keluar</Button> : <span />}
          <Button type="submit" loading={busy}>Simpan</Button>
        </div>
      </form>
    </Modal>
  );
}
