import { Link } from 'react-router-dom';
import { Boxes, ChevronRight, Download, ExternalLink, KeyRound, LayoutGrid, LogOut, Monitor, Share, Smartphone, Wand2 } from 'lucide-react';
import { useApp } from '../lib/app';
import { GRUP_ADMIN, inisial, menuUntuk } from '../lib/menu';
import { useShell, useTampilan, usePasangAplikasi, type PilihanTampilan } from '../lib/tampilan';
import { PageHeader, cn } from '../components/ui';

const PILIHAN: { v: PilihanTampilan; label: string; icon: typeof Monitor }[] = [
  { v: 'otomatis', label: 'Otomatis', icon: Wand2 },
  { v: 'app', label: 'App', icon: Smartphone },
  { v: 'desktop', label: 'Desktop', icon: Monitor },
];

/** Halaman "Menu" di tampilan app: profil, semua fitur, pilihan tampilan, pasang aplikasi, dan keluar. */
export default function MenuPage() {
  const { user, can, settings, logout, pegawaiById } = useApp();
  const { gantiSandi } = useShell();
  const { pilihan, setPilihan } = useTampilan();
  const pasang = usePasangAplikasi();
  const peg = user.pegawaiId ? pegawaiById.get(user.pegawaiId) : undefined;
  const semua = menuUntuk(user, can).filter((g) => g.label !== 'Utama');
  // SIM Sarpras ditaruh sebelum grup administrasi, sama dengan beranda dan sidebar desktop.
  const grup = semua.filter((g) => g.label !== GRUP_ADMIN);
  const grupAdmin = semua.filter((g) => g.label === GRUP_ADMIN);

  return (
    <div>
      <PageHeader icon={LayoutGrid} kicker="Profil, fitur, dan pengaturan tampilan" title="Menu" />

      {/* Profil */}
      <div className="rounded-[22px] border border-line bg-white p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-200 text-lg font-extrabold uppercase text-brand-900">{inisial(user.name)}</span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[15px] font-extrabold text-ink truncate">{user.name}</p>
            <p className="m-0 text-xs text-slate-500 truncate">{user.email}</p>
            <p className="m-0 mt-0.5 text-[11px] font-semibold text-gold-deep truncate">{user.role}{peg?.jabatan && peg.jabatan !== user.role ? ` · ${peg.jabatan}` : ''}</p>
          </div>
        </div>
        <button type="button" onClick={gantiSandi}
          className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-line text-sm font-bold text-ink active:bg-slate-50">
          <KeyRound className="h-4 w-4" /> Ganti kata sandi
        </button>
      </div>

      {grup.map((g) => (
        <section key={g.label} className="mt-5">
          <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{g.label}</p>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white divide-y divide-slate-100">
            {g.items.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className="flex items-center gap-3 px-4 py-3 active:bg-slate-50">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-brand-100"><Icon className="h-5 w-5 text-brand-800" /></span>
                <span className="flex-1 text-sm font-semibold text-ink">{label}</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      ))}

      {settings.sekolah.linkSarpras && (
        <section className="mt-5">
          <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Aplikasi terhubung</p>
          <a href={settings.sekolah.linkSarpras} target="_blank" rel="noreferrer"
            className="flex items-center gap-3 rounded-[22px] border border-line bg-white px-4 py-3 active:bg-slate-50">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-cream"><Boxes className="h-5 w-5 text-gold-deep" /></span>
            <span className="flex-1 text-sm font-semibold text-ink">SIM Sarpras</span>
            <ExternalLink className="h-4 w-4 text-slate-400" />
          </a>
        </section>
      )}
      {grupAdmin.map((g) => (
        <section key={g.label} className="mt-5">
          <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{g.label}</p>
          <div className="overflow-hidden rounded-[22px] border border-line bg-white divide-y divide-slate-100">
            {g.items.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className="flex items-center gap-3 px-4 py-3 active:bg-slate-50">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-brand-100"><Icon className="h-5 w-5 text-brand-800" /></span>
                <span className="flex-1 text-sm font-semibold text-ink">{label}</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      ))}


      {/* Pilihan tampilan */}
      <section className="mt-5">
        <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Tampilan</p>
        <div className="rounded-[22px] border border-line bg-white p-3">
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1">
            {PILIHAN.map(({ v, label, icon: Icon }) => (
              <button key={v} type="button" onClick={() => setPilihan(v)} aria-pressed={pilihan === v}
                className={cn('flex h-10 items-center justify-center gap-1.5 rounded-xl text-[13px] font-bold transition',
                  pilihan === v ? 'bg-ink text-white shadow-sm' : 'text-slate-600')}>
                <Icon className={cn('h-4 w-4', pilihan === v && 'text-gold')} /> {label}
              </button>
            ))}
          </div>
          <p className="m-0 mt-2 px-1 text-[11px] leading-relaxed text-slate-500">
            Otomatis: tampilan app di HP, tampilan desktop di laptop/komputer. Pilihan ini hanya berlaku di perangkat ini.
          </p>
        </div>
      </section>

      {/* Pasang sebagai aplikasi */}
      {!pasang.terpasang && (pasang.bisaPasang || pasang.ios) && (
        <section className="mt-5 rounded-[22px] bg-ink p-4 text-white">
          <p className="m-0 flex items-center gap-2 text-[15px] font-extrabold"><Smartphone className="h-[18px] w-[18px] text-gold" /> Pasang di layar utama HP</p>
          {pasang.bisaPasang ? (
            <>
              <p className="m-0 mt-1 text-xs text-sub">SIM Pegawai bisa dibuka seperti aplikasi, tanpa mengetik alamat.</p>
              <button type="button" onClick={pasang.pasang}
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-gold text-sm font-extrabold text-ink">
                <Download className="h-4 w-4" /> Pasang aplikasi
              </button>
            </>
          ) : (
            <p className="m-0 mt-1 text-xs leading-relaxed text-sub">
              Di iPhone: ketuk tombol <Share className="inline h-3.5 w-3.5 -mt-0.5" /> Bagikan di Safari, lalu pilih <b className="text-white">Tambah ke Layar Utama</b>.
            </p>
          )}
        </section>
      )}

      <button type="button" onClick={logout}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-rose-500 text-sm font-extrabold text-white active:bg-rose-600">
        <LogOut className="h-4 w-4" /> Keluar
      </button>
      <p className="m-0 mt-3 text-center text-[11px] text-slate-400">SIM Pegawai · SMK IT Ibnul Qayyim Makassar</p>
    </div>
  );
}
