import React, { useEffect, useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useNavigate } from 'react-router-dom';
import { X, Loader2, CheckCircle2, AlertTriangle, Info, XCircle, Clock, ArrowLeft } from 'lucide-react';
import { useTampilan } from '../lib/tampilan';

export const cn = (...a: ClassValue[]) => twMerge(clsx(a));

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export function Button({
  variant = 'primary', size = 'md', loading, className, children, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: 'sm' | 'md'; loading?: boolean }) {
  return (
    <button
      {...rest}
      disabled={rest.disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
        size === 'sm' ? 'h-8 px-2.5 text-xs' : 'h-9 px-3.5 text-sm',
        variant === 'primary' && 'bg-brand-700 text-white hover:bg-brand-800 shadow-sm',
        variant === 'secondary' && 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm',
        variant === 'ghost' && 'text-slate-600 hover:bg-slate-100',
        variant === 'danger' && 'bg-rose-600 text-white hover:bg-rose-700 shadow-sm',
        variant === 'success' && 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm',
        className,
      )}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

export function Card({ className, children, title, action, ...rest }: Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> & { title?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div {...rest} className={cn('bg-white rounded-xl border border-slate-200/80 shadow-sm', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

const BADGE: Record<string, string> = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200',
  rose: 'bg-rose-50 text-rose-700 ring-rose-200',
  sky: 'bg-sky-50 text-sky-700 ring-sky-200',
  violet: 'bg-violet-50 text-violet-700 ring-violet-200',
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  zinc: 'bg-zinc-50 text-zinc-500 ring-zinc-200',
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
};
export function Badge({ color = 'slate', children, className }: { color?: string; children: React.ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset', BADGE[color] || BADGE.slate, className)}>{children}</span>;
}

/** Progres persetujuan pengajuan (izin, cuti, udzur terlambat): Diajukan → Kepala Sekolah → Keputusan. */
export function Progres({ status, diajukan, oleh, catatan, labelSetuju = 'Disetujui' }: {
  status: 'MENUNGGU' | 'SETUJU' | 'TOLAK'; diajukan?: string; oleh?: string; catatan?: string; labelSetuju?: string;
}) {
  const selesai = status !== 'MENUNGGU';
  const langkah = [
    { label: 'Diajukan', sub: diajukan, done: true, tone: 'green' },
    { label: 'Diperiksa Kepala Sekolah', sub: selesai ? 'selesai' : 'sedang menunggu', done: selesai, tone: selesai ? 'green' : 'amber' },
    { label: status === 'TOLAK' ? 'Ditolak' : status === 'SETUJU' ? labelSetuju : 'Keputusan', sub: selesai ? [oleh, catatan && `"${catatan}"`].filter(Boolean).join(' · ') : 'belum ada', done: selesai, tone: status === 'TOLAK' ? 'rose' : status === 'SETUJU' ? 'green' : 'slate' },
  ];
  const warna: Record<string, string> = { green: 'text-emerald-600', amber: 'text-amber-500', rose: 'text-rose-600', slate: 'text-slate-300' };
  return (
    <ol className="mt-2 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-0 text-[11px]" aria-label="Progres persetujuan">
      {langkah.map((l, i) => {
        const Icon = l.tone === 'rose' ? XCircle : l.tone === 'amber' ? Clock : l.done ? CheckCircle2 : Clock;
        return (
          <li key={l.label} className="flex sm:flex-1 items-start gap-1.5 min-w-0">
            <Icon className={cn('w-4 h-4 shrink-0', warna[l.tone])} />
            <span className="min-w-0"><span className={cn('block font-semibold', l.done || l.tone === 'amber' ? 'text-slate-700' : 'text-slate-400')}>{l.label}</span>
              {l.sub && <span className="block text-slate-500 break-words">{l.sub}</span>}</span>
            {i < langkah.length - 1 && <span className="hidden sm:block flex-1 h-px bg-slate-200 mt-2 mx-2" />}
          </li>
        );
      })}
    </ol>
  );
}

export const inputCls =
  'w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-400 disabled:bg-slate-50';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...p }, ref) {
  return <input ref={ref} {...p} className={cn(inputCls, className)} />;
});
export function Select({ className, children, ...p }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...p} className={cn(inputCls, 'pr-8', className)}>{children}</select>;
}
export function Textarea({ className, ...p }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...p} className={cn(inputCls, 'h-auto py-2 min-h-20', className)} />;
}
export function Field({ label, hint, children, className }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn('block', className)}>
      <span className="block text-xs font-medium text-slate-600 mb-1">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400 mt-1">{hint}</span>}
    </label>
  );
}

export function Modal({ open, onClose, title, children, wide, footer }: {
  open: boolean; onClose: () => void; title: React.ReactNode; children: React.ReactNode; wide?: boolean | 'xl'; footer?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 p-0 sm:p-4 overflow-y-auto" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      {/* Di HP muncul dari bawah (bottom sheet), di layar lebar di tengah */}
      <div className={cn('bg-white shadow-xl w-full flex flex-col rounded-t-3xl sm:rounded-2xl sm:my-4 max-h-[92dvh] sm:max-h-[calc(100vh-2rem)] pb-[env(safe-area-inset-bottom)] sm:pb-0', wide === 'xl' ? 'max-w-5xl' : wide ? 'max-w-3xl' : 'max-w-lg')}>
        <div className="sm:hidden mx-auto mt-2 h-1 w-10 rounded-full bg-slate-200" aria-hidden />
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-800">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Tutup"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
        {footer && <div className="px-5 py-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

/** Halaman yang dibuka dari navigasi bawah tampilan app: tanpa tombol kembali. */
const TAB_APP = ['/', '/kehadiran', '/absen', '/izin', '/menu'];

export function PageHeader({ icon: Icon, kicker, title, desc, actions }: { icon?: React.ComponentType<{ className?: string }>; kicker?: string; title: string; desc?: string; actions?: React.ReactNode }) {
  const { mode } = useTampilan();
  if (mode === 'app') return <PageHeaderApp icon={Icon} kicker={kicker} title={title} desc={desc} actions={actions} />;
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
      <div>
        {kicker && (
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-500 mb-1">
            {Icon && <Icon className="w-3.5 h-3.5" />} {kicker}
          </div>
        )}
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {desc && <p className="mt-1 text-sm text-slate-500 max-w-3xl">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2 no-print">{actions}</div>}
    </div>
  );
}

/** Header gelap berujung membulat untuk tampilan app (gaya Haramain Life). */
function PageHeaderApp({ icon: Icon, kicker, title, desc, actions }: { icon?: React.ComponentType<{ className?: string }>; kicker?: string; title: string; desc?: string; actions?: React.ReactNode }) {
  const navigate = useNavigate();
  const tab = TAB_APP.includes(window.location.pathname);
  const kembali = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate('/menu');
  };
  return (
    <>
      <header className="-mx-4 rounded-b-[28px] bg-ink px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-5 text-white">
        <div className="flex items-center gap-3">
          {!tab && (
            <button type="button" onClick={kembali} aria-label="Kembali"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-edge text-white active:bg-white/10">
              <ArrowLeft className="h-[22px] w-[22px]" />
            </button>
          )}
          {tab && Icon && (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold text-ink"><Icon className="h-[22px] w-[22px]" /></span>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="m-0 text-xl font-extrabold leading-tight">{title}</h1>
            {kicker && <p className="m-0 mt-0.5 text-xs text-sub truncate">{kicker}</p>}
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1"><img src="/logo.png" alt="" className="h-full w-full object-contain" /></span>
        </div>
        {desc && <p className="m-0 mt-3 text-xs leading-relaxed text-sub">{desc}</p>}
      </header>
      {actions ? <div className="mt-4 mb-4 flex flex-wrap gap-2 no-print">{actions}</div> : <div className="h-4" />}
    </>
  );
}

export function Stat({ label, value, sub, tone = 'brand', icon: Icon }: { label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: 'brand' | 'green' | 'amber' | 'rose'; icon?: React.ComponentType<{ className?: string }> }) {
  const t = { brand: 'text-brand-600 bg-brand-50', green: 'text-emerald-600 bg-emerald-50', amber: 'text-amber-600 bg-amber-50', rose: 'text-rose-600 bg-rose-50' }[tone];
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-medium text-slate-500">{label}</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 num">{value}</div>
          {sub && <div className="text-xs text-slate-500 mt-0.5">{sub}</div>}
        </div>
        {Icon && <div className={cn('p-2 rounded-lg', t)}><Icon className="w-4 h-4" /></div>}
      </div>
    </Card>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="text-center text-sm text-slate-400 py-10">{children}</div>;
}

export function Spinner({ label = 'Memuat…' }: { label?: string }) {
  return <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500"><Loader2 className="w-4 h-4 animate-spin" /> {label}</div>;
}

/* ------------------------------------ Toast ------------------------------------ */

type ToastT = { id: number; kind: 'ok' | 'err' | 'info'; msg: string };
let push: ((t: Omit<ToastT, 'id'>) => void) | null = null;
export const toast = {
  ok: (msg: string) => push?.({ kind: 'ok', msg }),
  err: (msg: string) => push?.({ kind: 'err', msg }),
  info: (msg: string) => push?.({ kind: 'info', msg }),
};
export function Toaster() {
  const [list, setList] = useState<ToastT[]>([]);
  const { mode } = useTampilan();
  useEffect(() => {
    push = (t) => {
      const id = Date.now() + Math.random();
      setList((l) => [...l, { ...t, id }]);
      setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), t.kind === 'err' ? 6000 : 3500);
    };
    return () => { push = null; };
  }, []);
  return (
    <div className={cn('fixed z-[60] flex flex-col gap-2 no-print', mode === 'app' ? 'left-4 right-4 bottom-[calc(6rem+env(safe-area-inset-bottom))] mx-auto max-w-[440px]' : 'bottom-4 right-4 max-w-sm')}>
      {list.map((t) => (
        <div key={t.id} className={cn('flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-sm shadow-lg border bg-white',
          t.kind === 'ok' && 'border-emerald-200 text-emerald-800', t.kind === 'err' && 'border-rose-200 text-rose-800', t.kind === 'info' && 'border-brand-200 text-brand-800')}>
          {t.kind === 'ok' ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : t.kind === 'err' ? <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" /> : <Info className="w-4 h-4 mt-0.5 shrink-0" />}
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

/** Jalankan aksi async dengan toast error otomatis. */
export async function run<T>(fn: () => Promise<T>, okMsg?: string): Promise<T | undefined> {
  try {
    const r = await fn();
    if (okMsg) toast.ok(okMsg);
    return r;
  } catch (e: any) {
    toast.err(e?.message || 'Terjadi kesalahan.');
    return undefined;
  }
}

export const fmtTanggal = (t?: string | null, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  t ? ahad(new Date(`${String(t).slice(0, 10)}T00:00:00`).toLocaleDateString('id-ID', opts)) : '-';
/** Sebutan hari pertama pekan: Ahad, bukan Minggu. */
const ahad = (s: string) => s.replace(/\bMinggu\b/g, 'Ahad').replace(/\bMin\b/g, 'Ahd');
/** Waktu lengkap sampai detik menurut WITA, mis. "14 Des 2026 pukul 07.43.25 WITA". */
export const fmtWaktuDetik = (t?: string | null) => {
  if (!t) return '-';
  const d = new Date(t);
  if (Number.isNaN(d.getTime())) return '-';
  const tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' });
  const jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Makassar' });
  return `${tgl} pukul ${jam} WITA`;
};
/** Teks langkah "Diajukan" untuk udzur terlambat: waktu pengajuan (bila tercatat) dan alasannya. */
export const diajukanUdzur = (k: { udzurDiajukanAt?: string; alasanUdzur?: string }) =>
  [k.udzurDiajukanAt ? fmtWaktuDetik(k.udzurDiajukanAt) : '', k.alasanUdzur ? `"${k.alasanUdzur}"` : ''].filter(Boolean).join(' · ') || undefined;
export const fmtWaktu = (t?: string) => (t ? new Date(t).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '-');
