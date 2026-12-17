import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarCheck, ClipboardList, LogOut, Menu, KeyRound, ExternalLink, X, Lock, Boxes, Home, Fingerprint, LayoutGrid, Smartphone,
} from 'lucide-react';
import { api, setUnauthorizedHandler } from './lib/api';
import { AppProvider, useApp, type Boot } from './lib/app';
import { ShellProvider, TampilanProvider, useShell, useTampilan } from './lib/tampilan';
import { GRUP_ADMIN, inisial, menuUntuk } from './lib/menu';
import { sapaan } from './shared/sapaan';
import { Button, Field, Input, Modal, Spinner, Toaster, cn, run } from './components/ui';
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
import AbsenPage from './pages/Absen';
import MenuPage from './pages/Menu';
import SaranPage from './pages/Saran';
import InfoPage from './pages/Info';
import KajianPage from './pages/Kajian';
import BahasaPage from './pages/Bahasa';
import VideoResmiPage from './pages/VideoResmi';
import SopPage from './pages/Sop';
/** Materi Belajar Guru cukup besar, jadi dimuat hanya saat menu dibuka. */
const BelajarGuruPage = lazy(() => import('./pages/BelajarGuru'));
const DataPtkPage = lazy(() => import('./pages/DataPtk'));

export default function App() {
  return (
    <TampilanProvider>
      <AppRoot />
    </TampilanProvider>
  );
}

function AppRoot() {
  const [boot, setBoot] = useState<Boot | null | undefined>(undefined);
  const navigate = useNavigate();
  const load = useCallback(() => {
    api<Boot>('/bootstrap').then(setBoot).catch(() => setBoot(null));
  }, []);
  // Begitu berhasil masuk (atau keluar), aplikasi selalu kembali ke beranda,
  // apa pun halaman terakhir yang terbuka (mis. Menu, Absen, atau halaman saat sesi habis).
  const masuk = useCallback(() => {
    navigate('/', { replace: true });
    load();
  }, [navigate, load]);
  const keluar = useCallback(() => {
    navigate('/', { replace: true });
    setBoot(null);
  }, [navigate]);
  useEffect(() => {
    setUnauthorizedHandler(() => setBoot(null));
    load();
  }, [load]);

  if (boot === undefined) return <Spinner label="Menyiapkan aplikasi…" />;
  return (
    <>
      <Toaster />
      {boot === null ? (
        <Login onLogin={masuk} />
      ) : (
        <AppProvider boot={boot} onLogout={keluar}>
          <Shell />
        </AppProvider>
      )}
    </>
  );
}

/** Kerangka aplikasi: tampilan desktop (sidebar) atau tampilan app (navigasi bawah), otomatis menurut layar. */
function Shell() {
  const { user } = useApp();
  const { mode } = useTampilan();
  const [pw, setPw] = useState(user.defaultPassword);
  const loc = useLocation();
  useEffect(() => {
    if (mode === 'app') window.scrollTo(0, 0);
  }, [loc.pathname, mode]);
  return (
    <ShellProvider value={{ gantiSandi: () => setPw(true) }}>
      {mode === 'app' ? <AppShell /> : <DesktopShell />}
      <ChangePassword open={pw} forced={user.defaultPassword} onClose={() => setPw(false)} />
    </ShellProvider>
  );
}

function Halaman() {
  const { can } = useApp();
  const { mode } = useTampilan();
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/absen" element={<AbsenPage />} />
      <Route path="/menu" element={mode === 'app' ? <MenuPage /> : <Navigate to="/" replace />} />
      <Route path="/kehadiran" element={<KehadiranPage />} />
      <Route path="/jadwal" element={<JadwalPage />} />
      <Route path="/izin" element={<IzinPage />} />
      <Route path="/infal" element={<InfalPage />} />
      <Route path="/kinerja" element={<KinerjaPage />} />
      <Route path="/data-ptk" element={<Suspense fallback={<Spinner label="Memuat Data PTK…" />}><DataPtkPage /></Suspense>} />
      <Route path="/gaji" element={<GajiPage />} />
      <Route path="/saran" element={<SaranPage />} />
      <Route path="/info" element={<InfoPage />} />
      <Route path="/kajian" element={<KajianPage />} />
      <Route path="/belajar-guru" element={<Suspense fallback={<Spinner label="Memuat materi…" />}><BelajarGuruPage /></Suspense>} />
      <Route path="/bahasa" element={<BahasaPage />} />
      <Route path="/video-resmi" element={<VideoResmiPage />} />
      <Route path="/sop" element={<SopPage />} />
      {can('pegawai.view') && <Route path="/pegawai" element={<PegawaiPage />} />}
      {can('users.manage') && <Route path="/akun" element={<AkunPage />} />}
      {can('settings.manage') && <Route path="/pengaturan" element={<PengaturanPage />} />}
      {can('settings.manage') && <Route path="/jam-khusus" element={<Navigate to="/pengaturan?tab=jam-khusus" replace />} />}
      {can('logs.view') && <Route path="/log" element={<LogPage />} />}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/* ------------------------------ Tampilan app (HP) ------------------------------ */

/** Kolom aplikasi selebar HP dengan navigasi bawah; di layar lebar tampil di tengah. */
function AppShell() {
  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-[480px] overflow-x-clip bg-sand shadow-[0_0_40px_rgba(36,52,68,0.10)]">
      <main className="px-4 pb-[calc(7rem+env(safe-area-inset-bottom))]">
        <Halaman />
      </main>
      <BottomNav />
    </div>
  );
}

const TAB = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/kehadiran', label: 'Kehadiran', icon: CalendarCheck },
  { to: '/izin', label: 'Izin', icon: ClipboardList },
  { to: '/menu', label: 'Menu', icon: LayoutGrid },
];

function TabItem({ to, label, icon: Icon, end }: (typeof TAB)[number]) {
  return (
    <NavLink to={to} end={end}
      className={({ isActive }) => cn('flex min-h-12 flex-col items-center justify-center gap-1', isActive ? 'text-gold-deep' : 'text-slate-500')}>
      {({ isActive }) => (
        <>
          <Icon className={cn('h-6 w-6', isActive ? 'stroke-[2.2]' : 'stroke-[1.8]')} />
          <span className={cn('text-[11px]', isActive ? 'font-extrabold' : 'font-semibold')}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

function BottomNav() {
  return (
    <nav aria-label="Menu utama"
      className="fixed bottom-0 left-1/2 z-40 grid h-[calc(80px+env(safe-area-inset-bottom))] w-full max-w-[480px] -translate-x-1/2 grid-cols-5 items-center rounded-t-3xl border-t border-line bg-white px-1.5 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(36,52,68,0.06)] no-print">
      <TabItem {...TAB[0]} />
      <TabItem {...TAB[1]} />
      <NavLink to="/absen" aria-label="Absen" className="flex justify-center">
        {({ isActive }) => (
          <span className={cn('-mt-10 flex h-[68px] w-[68px] flex-col items-center justify-center gap-px rounded-full border-4 border-sand bg-ink transition-transform active:scale-95', isActive && 'ring-2 ring-gold')}>
            <Fingerprint className="h-[22px] w-[22px] text-gold" />
            <span className="text-[10px] font-extrabold text-white">Absen</span>
          </span>
        )}
      </NavLink>
      <TabItem {...TAB[2]} />
      <TabItem {...TAB[3]} />
    </nav>
  );
}

/* ------------------------------ Tampilan desktop ------------------------------ */

function DesktopShell() {
  const { user, settings, can, logout, pegawaiById } = useApp();
  const { pilihan, setPilihan } = useTampilan();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  const peg = user.pegawaiId ? pegawaiById.get(user.pegawaiId) : undefined;
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150',
      isActive
        ? 'bg-white/[0.12] text-white font-semibold before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-[3px] before:rounded-full before:bg-[#A9BDD2]'
        : 'text-white/70 hover:bg-white/[0.06] hover:text-white',
    );

  // Sidebar disamakan dengan SIM Sarpras (warna, ukuran, penanda menu aktif, profil di bawah)
  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="h-16 shrink-0 border-b border-white/10 flex items-center px-4 gap-3">
        <div className="w-9 h-9 shrink-0 rounded-lg bg-white p-0.5 flex items-center justify-center">
          <img src="/logo.png" alt="Logo SMK IT Ibnul Qayyim" className="w-full h-full object-contain" />
        </div>
        <div className="overflow-hidden">
          <div className="text-white font-bold text-sm tracking-tight truncate">SMK IT Ibnul Qayyim</div>
          <div className="text-white/60 text-[11px] font-medium tracking-wide">SIM Pegawai Terpadu</div>
        </div>
      </div>
      <div className="px-3 py-4 flex-1 overflow-y-auto sidebar-scrollbar">
        <nav className="space-y-5">
          {menuUntuk(user, can).filter((g) => g.label !== GRUP_ADMIN).map((g) => (
            <div key={g.label} className="space-y-0.5">
              <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/40">{g.label}</p>
              {g.items.map((i) => (
                <NavLink key={i.to} to={i.to} end={i.to === '/'} className={linkCls}>
                  <i.icon className="h-[18px] w-[18px] shrink-0 opacity-90" />
                  <span className="truncate">{i.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
          {settings.sekolah.linkSarpras && (
            <div className="space-y-0.5">
              <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/40">Aplikasi terhubung</p>
              <a href={settings.sekolah.linkSarpras} target="_blank" rel="noreferrer" className={linkCls({ isActive: false })}>
                <Boxes className="h-[18px] w-[18px] shrink-0 opacity-90" />
                <span className="truncate">SIM Sarpras</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-60" />
              </a>
            </div>
          )}
          {menuUntuk(user, can).filter((g) => g.label === GRUP_ADMIN).map((g) => (
            <div key={g.label} className="space-y-0.5">
              <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/40">{g.label}</p>
              {g.items.map((i) => (
                <NavLink key={i.to} to={i.to} end={i.to === '/'} className={linkCls}>
                  <i.icon className="h-[18px] w-[18px] shrink-0 opacity-90" />
                  <span className="truncate">{i.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-white/10 shrink-0">
        <ProfilSidebar peg={peg} />
        {pilihan === 'desktop' && (
          <button type="button" onClick={() => setPilihan('otomatis')}
            className="mt-2 w-full flex items-center justify-center gap-2 rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white text-xs font-semibold py-2 transition-colors lg:hidden">
            <Smartphone className="w-4 h-4" /> Pakai tampilan app
          </button>
        )}
        <button type="button" onClick={logout}
          className="mt-2 w-full flex items-center justify-center gap-2 rounded-lg text-white/70 hover:bg-white/[0.06] hover:text-white text-xs font-semibold py-2 transition-colors lg:bg-transparent max-lg:bg-rose-500/90 max-lg:text-white max-lg:text-sm max-lg:py-2.5 max-lg:hover:bg-rose-600">
          <LogOut className="w-4 h-4" /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      <aside className="hidden lg:block w-64 shrink-0 bg-[#33475C] border-r border-[#3D546B] fixed inset-y-0 left-0">{sidebar}</aside>
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="w-64 bg-[#33475C] border-r border-[#3D546B] h-full">{sidebar}</div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex-1 lg:ml-64 min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between p-4 bg-[#33475C] text-white border-b border-[#3D546B] shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-white p-0.5 flex items-center justify-center shadow-sm">
              <img src="/logo.png" alt="Logo SMK IT" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-tight">SMK IT Ibnul Qayyim</span>
              <span className="text-[10px] font-medium text-[#EAF0F6] block tracking-wide">SIM Pegawai Terpadu</span>
            </div>
          </div>
          <button onClick={() => setOpen(true)} className="p-2 text-slate-200 hover:bg-[#3D546B] rounded-lg transition-colors" aria-label="Menu"><Menu className="w-6 h-6" /></button>
        </header>
        <main className="p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto">
          <Halaman />
        </main>
      </div>
    </div>
  );
}

function ProfilSidebar({ peg }: { peg?: { jabatan?: string } }) {
  const { user } = useApp();
  const { gantiSandi } = useShell();
  return (
    <>
      <button type="button" onClick={gantiSandi} title="Ganti kata sandi akun saya"
        className="w-full text-left flex items-center gap-3 p-2 hover:bg-white/[0.06] rounded-lg transition-colors">
        <div className="w-8 h-8 shrink-0 rounded-full bg-[#A9BDD2] text-[#22323F] font-semibold flex items-center justify-center text-xs uppercase">{inisial(user.name)}</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate">{user.name}</p>
          <p className="text-[11px] text-white/50 truncate">{user.email}</p>
        </div>
        <KeyRound className="w-3.5 h-3.5 text-white/40 shrink-0" />
      </button>
      <p className="px-2 mt-1 text-[11px] text-white/50 truncate">{user.role}{peg?.jabatan && peg.jabatan !== user.role ? ` · ${peg.jabatan}` : ''}</p>
    </>
  );
}

function ChangePassword({ open, forced, onClose }: { open: boolean; forced: boolean; onClose: () => void }) {
  const { reload, logout, user } = useApp();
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
        {forced && <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">Akun {sapaan(user.jenisKelamin)} masih memakai kata sandi bawaan/sementara. Silakan buat kata sandi baru untuk melanjutkan.</p>}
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
