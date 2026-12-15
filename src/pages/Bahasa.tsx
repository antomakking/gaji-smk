import '@fontsource/amiri/arabic-400.css';
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Languages, Check, GraduationCap, ChevronRight, Layers, RotateCcw, BarChart3, BookOpen, Trophy, Search, Users,
  Hand, ClipboardCheck, MessageCircleQuestion, ThumbsUp, ShieldAlert, NotebookPen, Moon, HeartHandshake, Stethoscope, MonitorCog, Flag, DoorOpen, MessagesSquare,
  type LucideIcon,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Card, Empty, Input, Modal, PageHeader, Select, Spinner, cn, toast } from '../components/ui';
import {
  KATEGORI_BAHASA, LABEL_BAHASA, SEMUA_FRASA, teksFrasa, type Bahasa, type Frasa,
} from '../shared/bahasa';
import type { CatatCefr, CefrSaya } from './BahasaCefr';
import { Batang, CatatanSuara, Kembali, TombolDengar, acak, persen, useSuara, type Suara } from './bahasaUi';

/** Jenjang A1–C2 dimuat terpisah agar menu tetap ringan bagi yang hanya memakai ungkapan sekolah. */
const BahasaCefr = lazy(() => import('./BahasaCefr'));

type Catat = { hafal: boolean; benar: number; salah: number };
type Saya = Record<Bahasa, Record<string, Catat>>;
type Tampil = { jenis: 'beranda' } | { jenis: 'kategori'; id: string } | { jenis: 'kartu' } | { jenis: 'kuis' };

const IKON: Record<string, LucideIcon> = {
  salam: Hand, absensi: ClipboardCheck, instruksi: BookOpen, tanya: MessageCircleQuestion, puji: ThumbsUp, tegur: ShieldAlert,
  tugas: NotebookPen, ibadah: Moon, adab: HeartHandshake, izin: Stethoscope, lab: MonitorCog, kegiatan: Flag, penutup: DoorOpen, harian: MessagesSquare,
};

const KUNCI_KELAS = 'sim-bahasa-kelas';
const CEFR_KOSONG = (): Record<Bahasa, CefrSaya> => ({ ar: { u: {}, x: {}, c: {} }, en: { u: {}, x: {}, c: {} } });
const simpanLokal = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* abaikan */ } };
const bacaLokal = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };

/** Teks ungkapan dalam bahasa sasaran (Arab: huruf Arab berharakat + cara baca). */
function TeksSasaran({ f, bahasa, putri, besar }: { f: Frasa; bahasa: Bahasa; putri: boolean; besar?: boolean }) {
  const t = teksFrasa(f, bahasa, putri);
  if (bahasa === 'en') return <p lang="en" className={cn('m-0 font-bold leading-snug text-ink', besar ? 'text-xl' : 'text-base')}>{t.utama}</p>;
  return (
    <div>
      <p lang="ar" dir="rtl" className={cn("m-0 font-['Amiri',serif] leading-[1.9] text-ink", besar ? 'text-[28px]' : 'text-[23px]')}>{t.utama}</p>
      <p className="m-0 text-[13px] italic leading-snug text-slate-500">{t.baca}</p>
    </div>
  );
}

/* ----------------------------------- Halaman ----------------------------------- */

/** Menu Belajar Bahasa: ungkapan bahasa Arab & Inggris untuk percakapan guru dengan murid di sekolah. */
export default function BahasaPage() {
  const { can, user } = useApp();
  const pantau = can('kajian.pantau');
  const [tab, setTab] = useState<'belajar' | 'progres'>('belajar');
  // Setiap kali menu dibuka, mulai dari Bahasa Arab, Percakapan sekolah.
  const [bahasa, setBahasaState] = useState<Bahasa>('ar');
  const [putri, setPutriState] = useState<boolean>(() => {
    const s = bacaLokal(KUNCI_KELAS);
    return s ? s === 'putri' : String(user.jenisKelamin || '').toUpperCase() === 'P';
  });
  const [mode, setModeState] = useState<'sekolah' | 'jenjang'>('sekolah');
  const [saya, setSaya] = useState<Saya | null>(null);
  const [cefr, setCefr] = useState<Record<Bahasa, CefrSaya>>(CEFR_KOSONG);
  const [gagal, setGagal] = useState(false);
  const [tampil, setTampil] = useState<Tampil>({ jenis: 'beranda' });
  const suara = useSuara();

  const setBahasa = (b: Bahasa) => { setBahasaState(b); suara.henti(); };
  const setMode = (m: 'sekolah' | 'jenjang') => { setModeState(m); suara.henti(); };
  const setPutri = (p: boolean) => { setPutriState(p); simpanLokal(KUNCI_KELAS, p ? 'putri' : 'putra'); };

  const load = useCallback(() => api<{ saya: Saya; cefr?: Record<Bahasa, CefrSaya> }>('/bahasa').then((r) => { setSaya(r.saya); setCefr(r.cefr || CEFR_KOSONG()); setGagal(false); }).catch(() => setGagal(true)), []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [tampil]);

  /** Simpan progres satu ungkapan (langsung tampil, lalu dikirim ke server). */
  const catat = useCallback((frasaId: string, aksi: 'hafal' | 'lupa' | 'benar' | 'salah') => {
    setSaya((s) => {
      if (!s) return s;
      const lama = s[bahasa][frasaId] || { hafal: false, benar: 0, salah: 0 };
      const baru: Catat = {
        hafal: aksi === 'hafal' || aksi === 'benar' ? true : aksi === 'lupa' ? false : lama.hafal,
        benar: lama.benar + (aksi === 'benar' ? 1 : 0),
        salah: lama.salah + (aksi === 'salah' ? 1 : 0),
      };
      return { ...s, [bahasa]: { ...s[bahasa], [frasaId]: baru } };
    });
    api('/bahasa/catat', { body: { bahasa, frasaId, aksi } }).catch((e) => { toast.err(e.message || 'Progres belum tersimpan.'); load(); });
  }, [bahasa, load]);

  const ulang = useCallback(async (kategori?: string) => {
    try {
      await api('/bahasa/ulang', { body: { bahasa, kategori } });
      await load();
    } catch (e) { toast.err((e as Error).message); }
  }, [bahasa, load]);

  /** Simpan progres jenjang A1–C2 (langsung tampil, lalu dikirim ke server). */
  const catatCefr = useCallback((c: CatatCefr) => {
    setCefr((s) => {
      const d = s[bahasa];
      let baru: CefrSaya = d;
      if (c.jenis === 'materi') baru = { ...d, u: { ...d.u, [c.unit]: { m: true, q: d.u[c.unit]?.q ?? null } } };
      else if (c.jenis === 'kuis') baru = { ...d, u: { ...d.u, [c.unit]: { m: d.u[c.unit]?.m ?? false, q: Math.max(c.nilai, d.u[c.unit]?.q ?? 0) } } };
      else if (c.jenis === 'ujian') baru = { ...d, x: { ...d.x, [c.jenjang]: Math.max(c.nilai, d.x[c.jenjang] ?? 0) } };
      else {
        const lama = new Set(d.c[c.jenjang] || []);
        if (c.centang) lama.add(c.indeks); else lama.delete(c.indeks);
        baru = { ...d, c: { ...d.c, [c.jenjang]: [...lama] } };
      }
      return { ...s, [bahasa]: baru };
    });
    api('/bahasa/cefr', { body: { bahasa, ...c } }).catch((e) => { toast.err(e.message || 'Progres belum tersimpan.'); load(); });
  }, [bahasa, load]);

  const ulangCefr = useCallback(async (jenjang: string) => {
    try {
      await api('/bahasa/cefr/ulang', { body: { bahasa, jenjang } });
      await load();
    } catch (e) { toast.err((e as Error).message); }
  }, [bahasa, load]);

  const hafal = useMemo(() => new Set(Object.entries(saya?.[bahasa] || {}).filter(([, c]) => c.hafal).map(([id]) => id)), [saya, bahasa]);

  return (
    <div>
      <PageHeader icon={Languages} kicker="Lainnya" title="Belajar Bahasa"
        desc="Ungkapan bahasa Arab dan Inggris untuk percakapan bersama murid di sekolah, ditambah belajar berjenjang A1 sampai C2. Dengarkan, latih, lalu pantau progresnya." />

      {pantau && (
        <div className="mb-4 flex rounded-2xl border border-line bg-white p-1 text-sm font-semibold">
          {([['belajar', 'Belajar', Languages], ['progres', 'Progres pegawai', BarChart3]] as const).map(([v, l, Ikon]) => (
            <button key={v} type="button" onClick={() => setTab(v)} aria-pressed={tab === v}
              className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2', tab === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-50')}>
              <Ikon className="h-4 w-4" /> {l}
            </button>
          ))}
        </div>
      )}

      {pantau && tab === 'progres' ? <ProgresBahasa /> : (
        <>
          {/* Pilihan bahasa */}
          <div className="mb-3 grid grid-cols-2 gap-2">
            {(['ar', 'en'] as const).map((b) => (
              <button key={b} type="button" onClick={() => setBahasa(b)} aria-pressed={bahasa === b}
                className={cn('flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-sm font-bold',
                  bahasa === b ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                <span className={cn('text-base', b === 'ar' && "font-['Amiri',serif]")}>{b === 'ar' ? 'ع' : 'A'}</span> {LABEL_BAHASA[b]}
              </button>
            ))}
          </div>
          {/* Pilihan cara belajar */}
          <div className="mb-3 flex rounded-2xl border border-line bg-white p-1 text-xs font-bold">
            {([['sekolah', 'Percakapan sekolah', Languages], ['jenjang', 'Level A1–C2', GraduationCap]] as const).map(([v, l, Ikon]) => (
              <button key={v} type="button" onClick={() => setMode(v)} aria-pressed={mode === v}
                className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2', mode === v ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-50')}>
                <Ikon className="h-4 w-4" /> {l}
              </button>
            ))}
          </div>
          {mode === 'sekolah' && (
            <div className="mb-4 flex items-center gap-2 rounded-2xl border border-line bg-white p-1 text-xs font-semibold">
              <span className="pl-2 text-slate-500">Sapaan untuk</span>
              {([[false, 'Kelas putra'], [true, 'Kelas putri']] as const).map(([v, l]) => (
                <button key={l} type="button" onClick={() => setPutri(v)} aria-pressed={putri === v}
                  className={cn('flex-1 rounded-xl px-2 py-1.5', putri === v ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-50')}>{l}</button>
              ))}
            </div>
          )}

          <CatatanSuara suara={suara} />

          {!saya ? (
            <Card>{gagal ? <Empty>Progres belajar belum bisa dimuat. Periksa koneksi lalu buka lagi menu ini.</Empty> : <Spinner label="Memuat materi…" />}</Card>
          ) : mode === 'jenjang' ? (
            <Suspense fallback={<Card><Spinner label="Memuat materi jenjang…" /></Card>}>
              <BahasaCefr bahasa={bahasa} data={cefr[bahasa]} catat={catatCefr} ulang={ulangCefr} suara={suara} />
            </Suspense>
          ) : tampil.jenis === 'kategori' ? (
            <LihatKategori id={tampil.id} bahasa={bahasa} putri={putri} hafal={hafal} catat={catat} suara={suara} kembali={() => setTampil({ jenis: 'beranda' })} />
          ) : tampil.jenis === 'kartu' ? (
            <LatihanKartu bahasa={bahasa} putri={putri} hafal={hafal} catat={catat} ulang={ulang} suara={suara} kembali={() => setTampil({ jenis: 'beranda' })} />
          ) : tampil.jenis === 'kuis' ? (
            <Kuis bahasa={bahasa} putri={putri} hafal={hafal} catat={catat} suara={suara} kembali={() => setTampil({ jenis: 'beranda' })} />
          ) : (
            <Beranda bahasa={bahasa} hafal={hafal} saya={saya} buka={setTampil} />
          )}
        </>
      )}
    </div>
  );
}

/* ----------------------------------- Beranda ----------------------------------- */

function Beranda({ bahasa, hafal, saya, buka }: { bahasa: Bahasa; hafal: Set<string>; saya: Saya; buka: (t: Tampil) => void }) {
  const total = SEMUA_FRASA.length;
  const nHafal = SEMUA_FRASA.filter((f) => hafal.has(f.id)).length;
  const kuis = Object.values(saya[bahasa]).reduce((a, c) => ({ benar: a.benar + c.benar, salah: a.salah + c.salah }), { benar: 0, salah: 0 });
  const lain: Bahasa = bahasa === 'ar' ? 'en' : 'ar';
  const nLain = Object.values(saya[lain]).filter((c) => c.hafal).length;

  return (
    <>
      {/* Ringkasan progres */}
      <div className="mb-3 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-xs text-sub">Progres {LABEL_BAHASA[bahasa]}</p>
            <p className="m-0 text-3xl font-extrabold num">{persen(nHafal, total)}%</p>
          </div>
          <p className="m-0 text-right text-xs text-sub">{nHafal} dari {total} ungkapan hafal<br />{LABEL_BAHASA[lain]}: {persen(nLain, total)}%</p>
        </div>
        <div className="mt-3"><Batang nilai={persen(nHafal, total)} gelap /></div>
        {kuis.benar + kuis.salah > 0 && (
          <p className="m-0 mt-2 text-[11px] text-sub">Kuis: {kuis.benar} jawaban benar dari {kuis.benar + kuis.salah} ({persen(kuis.benar, kuis.benar + kuis.salah)}%)</p>
        )}
      </div>

      {/* Latihan */}
      <div className="mb-5 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={() => buka({ jenis: 'kartu' })}
          className="flex flex-col items-start gap-2 rounded-[18px] border border-line bg-white p-3.5 text-left hover:bg-slate-50 active:scale-[0.98]">
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-cream"><Layers className="h-5 w-5 text-gold-deep" /></span>
          <span><span className="block text-sm font-bold text-ink">Kartu hafalan</span><span className="block text-xs text-slate-500">Tebak, lihat, tandai hafal</span></span>
        </button>
        <button type="button" onClick={() => buka({ jenis: 'kuis' })}
          className="flex flex-col items-start gap-2 rounded-[18px] border border-line bg-white p-3.5 text-left hover:bg-slate-50 active:scale-[0.98]">
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-brand-100"><Trophy className="h-5 w-5 text-brand-800" /></span>
          <span><span className="block text-sm font-bold text-ink">Kuis 10 soal</span><span className="block text-xs text-slate-500">Pilih ungkapan yang tepat</span></span>
        </button>
      </div>

      {/* Kategori */}
      <p className="m-0 mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-500">Ungkapan per situasi</p>
      <div className="grid grid-cols-2 auto-rows-fr gap-2.5 md:grid-cols-3">
        {KATEGORI_BAHASA.map((k) => {
          const Ikon = IKON[k.id] || BookOpen;
          const n = k.frasa.filter((f) => hafal.has(f.id)).length;
          const p = persen(n, k.frasa.length);
          return (
            <button key={k.id} type="button" onClick={() => buka({ jenis: 'kategori', id: k.id })}
              className="flex h-full min-w-0 flex-col items-start gap-2.5 rounded-[18px] border border-line bg-white p-3.5 text-left hover:bg-slate-50 active:scale-[0.98]">
              <span className="flex w-full items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-brand-100"><Ikon className="h-5 w-5 text-brand-800" /></span>
                {p === 100 && <Check className="h-5 w-5 text-emerald-600" aria-label="Semua hafal" />}
              </span>
              <span className="w-full min-w-0 flex-1">
                <span className="block text-sm font-bold leading-snug text-ink break-words line-clamp-2">{k.judul}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{n}/{k.frasa.length} hafal</span>
              </span>
              <span className="w-full"><Batang nilai={p} /></span>
            </button>
          );
        })}
      </div>

      {bahasa === 'ar' ? (
        <p className="m-0 mt-4 rounded-2xl bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-500 border border-line">
          Cara baca latin: sy = ش, sh = ص, dz = ذ, ts = ث, dh = ض, th = ط, zh = ظ, kh = خ, gh = غ, &rsquo; = ع atau hamzah. Huruf bergaris (ā, ī, ū) dibaca panjang.
          Pilih “Kelas putri” untuk sapaan kepada murid perempuan.
        </p>
      ) : (
        <p className="m-0 mt-4 rounded-2xl bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-500 border border-line">
          Pilih “Kelas putri” untuk sapaan kepada murid perempuan dan ustadzah, misalnya “Present, Ustadzah.” dan “She is sick.”
        </p>
      )}
    </>
  );
}

/* --------------------------------- Per kategori --------------------------------- */

type Bersama = { bahasa: Bahasa; putri: boolean; hafal: Set<string>; catat: (id: string, aksi: 'hafal' | 'lupa' | 'benar' | 'salah') => void; suara: Suara; kembali: () => void };

function LihatKategori({ id, bahasa, putri, hafal, catat, suara, kembali }: Bersama & { id: string }) {
  const k = KATEGORI_BAHASA.find((x) => x.id === id);
  if (!k) return null;
  const n = k.frasa.filter((f) => hafal.has(f.id)).length;
  return (
    <div>
      <Kembali onClick={kembali} />
      <div className="mb-3 rounded-[18px] border border-line bg-white p-3.5">
        <p className="m-0 text-base font-extrabold text-ink">{k.judul}</p>
        <p className="m-0 text-xs text-slate-500">{k.ket} · {n}/{k.frasa.length} hafal</p>
        <div className="mt-2"><Batang nilai={persen(n, k.frasa.length)} /></div>
      </div>
      <ul className="grid gap-2.5 md:grid-cols-2">
        {k.frasa.map((f) => {
          const sudah = hafal.has(f.id);
          return (
            <li key={f.id} className={cn('flex flex-col gap-2 rounded-[18px] border bg-white p-3.5', sudah ? 'border-emerald-200' : 'border-line')}>
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-[15px] font-bold leading-snug text-ink">{f.idn}</p>
                  {f.ket && <p className="m-0 text-[11px] font-semibold text-slate-500">{f.ket}</p>}
                </div>
                <TombolDengar id={f.id} teks={teksFrasa(f, bahasa, putri).utama} bahasa={bahasa} suara={suara} />
              </div>
              <div className="rounded-xl bg-sand px-3 py-2"><TeksSasaran f={f} bahasa={bahasa} putri={putri} /></div>
              <button type="button" onClick={() => catat(f.id, sudah ? 'lupa' : 'hafal')} aria-pressed={sudah}
                className={cn('inline-flex h-9 items-center justify-center gap-1.5 rounded-xl text-xs font-bold',
                  sudah ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200' : 'border border-line text-slate-600 hover:bg-slate-50')}>
                <Check className="h-4 w-4" /> {sudah ? 'Sudah hafal' : 'Tandai sudah hafal'}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3"><Kembali onClick={kembali} /></div>
    </div>
  );
}

/* --------------------------------- Kartu hafalan --------------------------------- */

function PilihSet({ set, setSet }: { set: string; setSet: (s: string) => void }) {
  return (
    <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      {[{ id: 'semua', judul: 'Semua' }, ...KATEGORI_BAHASA].map((k) => (
        <button key={k.id} type="button" onClick={() => setSet(k.id)} aria-pressed={set === k.id}
          className={cn('h-9 shrink-0 rounded-full border px-3.5 text-xs font-bold whitespace-nowrap', set === k.id ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink')}>
          {k.judul}
        </button>
      ))}
    </div>
  );
}

const frasaSet = (set: string) => (set === 'semua' ? SEMUA_FRASA : KATEGORI_BAHASA.find((k) => k.id === set)?.frasa || []);

function LatihanKartu({ bahasa, putri, hafal, catat, ulang, suara, kembali }: Bersama & { ulang: (kategori?: string) => Promise<void> }) {
  const [set, setSet] = useState('semua');
  const [lewati, setLewati] = useState<string[]>([]);
  const [lihat, setLihat] = useState(false);
  const pool = useMemo(() => acak(frasaSet(set)), [set]);
  const belum = pool.filter((f) => !hafal.has(f.id));
  const segar = belum.filter((f) => !lewati.includes(f.id));
  const kartu = segar[0] || belum[0];
  const nHafal = pool.length - belum.length;

  const lanjut = (sudah: boolean) => {
    if (!kartu) return;
    suara.henti();
    if (sudah) catat(kartu.id, 'hafal');
    else setLewati((s) => (segar.length <= 1 ? [] : [...s, kartu.id]));
    setLihat(false);
  };
  const gantiSet = (s: string) => { setSet(s); setLewati([]); setLihat(false); };

  return (
    <div>
      <Kembali onClick={kembali} label="Kembali" />
      <PilihSet set={set} setSet={gantiSet} />
      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Kartu hafalan · {LABEL_BAHASA[bahasa]}</span><span className="num">{nHafal}/{pool.length} hafal</span>
      </div>
      <div className="mb-3"><Batang nilai={persen(nHafal, pool.length)} /></div>

      {kartu ? (
        <div className="flex min-h-[300px] flex-col gap-3 rounded-[22px] border border-line bg-white p-5">
          <p className="m-0 text-xs font-bold text-slate-500">Bagaimana mengucapkan dalam {LABEL_BAHASA[bahasa]}:</p>
          <p className="m-0 text-xl font-extrabold leading-snug text-ink">{kartu.idn}</p>
          {kartu.ket && <p className="m-0 -mt-2 text-[11px] font-semibold text-slate-500">{kartu.ket}</p>}
          {lihat ? (
            <div className="flex items-start gap-2 rounded-2xl bg-brand-50 p-4">
              <div className="min-w-0 flex-1"><TeksSasaran f={kartu} bahasa={bahasa} putri={putri} besar /></div>
              <TombolDengar id={`kartu-${kartu.id}`} teks={teksFrasa(kartu, bahasa, putri).utama} bahasa={bahasa} suara={suara} />
            </div>
          ) : (
            <button type="button" onClick={() => setLihat(true)}
              className="mt-auto h-12 rounded-2xl border-2 border-dashed border-line text-sm font-extrabold text-brand-700">Lihat jawaban</button>
          )}
          {lihat && (
            <div className="mt-auto grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => lanjut(false)} className="flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-line bg-white text-sm font-extrabold text-ink">
                <RotateCcw className="h-4 w-4" /> Ulangi lagi
              </button>
              <button type="button" onClick={() => lanjut(true)} className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 text-sm font-extrabold text-white">
                <Check className="h-[18px] w-[18px]" /> Sudah hafal
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-7 w-7" /></span>
          <p className="m-0 text-[15px] font-extrabold text-ink">Semua ungkapan di set ini sudah hafal. Mā syā Allāh!</p>
        </div>
      )}
      {nHafal > 0 && (
        <button type="button" onClick={() => { if (window.confirm('Hapus tanda hafal di set ini dan mulai lagi dari awal?')) ulang(set === 'semua' ? undefined : set).then(() => { setLewati([]); setLihat(false); }); }}
          className="mt-3 flex w-full items-center justify-center gap-1.5 py-2 text-sm font-bold text-slate-500">
          <RotateCcw className="h-4 w-4" /> Ulangi dari awal
        </button>
      )}
    </div>
  );
}

/* -------------------------------------- Kuis -------------------------------------- */

type Soal = { f: Frasa; pilihan: Frasa[] };
const JUMLAH_SOAL = 10;

/** 10 soal: utamakan ungkapan yang belum hafal; pilihan jawaban dari situasi yang sama bila cukup. */
function buatSoal(set: string, hafal: Set<string>): Soal[] {
  const pool = frasaSet(set);
  const urut = [...acak(pool.filter((f) => !hafal.has(f.id))), ...acak(pool.filter((f) => hafal.has(f.id)))].slice(0, JUMLAH_SOAL);
  return acak(urut).map((f) => {
    const kat = KATEGORI_BAHASA.find((k) => k.frasa.some((x) => x.id === f.id))!;
    const dekat = acak(kat.frasa.filter((x) => x.id !== f.id));
    const jauh = acak(SEMUA_FRASA.filter((x) => x.id !== f.id && !dekat.includes(x)));
    return { f, pilihan: acak([f, ...[...dekat, ...jauh].slice(0, 3)]) };
  });
}

function Kuis({ bahasa, putri, hafal, catat, suara, kembali }: Bersama) {
  const [set, setSet] = useState('semua');
  const [soal, setSoal] = useState<Soal[]>([]);
  const [no, setNo] = useState(0);
  const [jawab, setJawab] = useState<string | null>(null);
  const [skor, setSkor] = useState(0);
  const hafalAwal = useRef(hafal);
  hafalAwal.current = hafal;

  const mulai = useCallback((s: string) => {
    setSet(s); setSoal(buatSoal(s, hafalAwal.current)); setNo(0); setJawab(null); setSkor(0);
  }, []);
  useEffect(() => { mulai('semua'); }, [mulai, bahasa]);

  const s = soal[no];
  const selesai = soal.length > 0 && no >= soal.length;
  const pilih = (f: Frasa) => {
    if (!s || jawab) return;
    setJawab(f.id);
    const benar = f.id === s.f.id;
    if (benar) setSkor((x) => x + 1);
    catat(s.f.id, benar ? 'benar' : 'salah');
  };

  return (
    <div>
      <Kembali onClick={kembali} label="Kembali" />
      <PilihSet set={set} setSet={mulai} />
      {selesai ? (
        <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-gold-deep"><Trophy className="h-7 w-7" /></span>
          <p className="m-0 text-3xl font-extrabold text-ink num">{skor}/{soal.length}</p>
          <p className="m-0 text-sm text-slate-600">
            {skor === soal.length ? 'Sempurna, bārakallāhu fīk!' : skor >= soal.length * 0.7 ? 'Bagus! Ungkapan yang dijawab benar otomatis ditandai hafal.' : 'Terus berlatih. Ungkapan yang dijawab benar otomatis ditandai hafal.'}
          </p>
          <button type="button" onClick={() => mulai(set)} className="mt-1 h-11 rounded-2xl bg-ink px-5 text-sm font-extrabold text-white">Kuis lagi</button>
        </div>
      ) : s ? (
        <div className="rounded-[22px] border border-line bg-white p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Soal {no + 1} dari {soal.length} · {LABEL_BAHASA[bahasa]}</span><span className="num">Benar {skor}</span>
          </div>
          <div className="mb-3"><Batang nilai={persen(no, soal.length)} /></div>
          <p className="m-0 text-xs font-bold text-slate-500">Pilih ungkapan yang artinya:</p>
          <p className="m-0 mb-3 text-lg font-extrabold leading-snug text-ink">{s.f.idn}</p>
          <div className="grid gap-2">
            {s.pilihan.map((p) => {
              const t = teksFrasa(p, bahasa, putri);
              const benar = p.id === s.f.id;
              const dipilih = jawab === p.id;
              return (
                <button key={p.id} type="button" onClick={() => pilih(p)} disabled={!!jawab}
                  className={cn('rounded-2xl border px-3.5 py-2.5 text-left transition-colors',
                    !jawab && 'border-line hover:bg-slate-50',
                    jawab && benar && 'border-emerald-300 bg-emerald-50',
                    jawab && dipilih && !benar && 'border-rose-300 bg-rose-50',
                    jawab && !benar && !dipilih && 'border-line opacity-60')}>
                  {bahasa === 'ar' ? (
                    <>
                      <span lang="ar" dir="rtl" className="block font-['Amiri',serif] text-[21px] leading-[1.8] text-ink">{t.utama}</span>
                      {jawab && <span className="block text-xs italic text-slate-500">{t.baca}</span>}
                    </>
                  ) : <span lang="en" className="block text-[15px] font-semibold text-ink">{t.utama}</span>}
                </button>
              );
            })}
          </div>
          {jawab && (
            <div className="mt-3 flex items-center gap-2">
              <p className={cn('m-0 flex-1 text-sm font-bold', jawab === s.f.id ? 'text-emerald-700' : 'text-rose-700')}>
                {jawab === s.f.id ? 'Benar! Ditandai hafal.' : 'Belum tepat. Jawaban yang benar ditandai hijau.'}
              </p>
              <TombolDengar id={`kuis-${s.f.id}`} teks={teksFrasa(s.f, bahasa, putri).utama} bahasa={bahasa} suara={suara} kecil />
              <button type="button" onClick={() => { suara.henti(); setJawab(null); setNo((n) => n + 1); }}
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-ink px-3.5 text-sm font-bold text-white">
                {no + 1 >= soal.length ? 'Lihat hasil' : 'Lanjut'} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      ) : <Card><Spinner label="Menyiapkan soal…" /></Card>}
    </div>
  );
}

/* ------------------------- Progres pegawai (Kepala Sekolah) ------------------------- */

type Rekap = { hafal: string[]; benar: number; salah: number; terakhir: string };
type RekapCefr = { unit: Record<string, number>; ujian: Record<string, number>; terakhir: string };
type PegawaiBahasa = { id: string; nama: string; jenis: string; bahasa: Record<Bahasa, Rekap> | null; cefr?: Record<Bahasa, RekapCefr> | null };
type InfoJenjang = { id: string; code: string; name: string; unit: number };
const NILAI_LULUS_JENJANG = 70;
/** Ringkasan jenjang satu pegawai: unit tuntas, total unit, dan jenjang tertinggi yang ujiannya lulus. */
function ringkasCefr(p: PegawaiBahasa, b: Bahasa, jenjang: InfoJenjang[]) {
  const r = p.cefr?.[b];
  const total = jenjang.reduce((a, l) => a + l.unit, 0);
  const tuntas = r ? jenjang.reduce((a, l) => a + (r.unit[l.id] || 0), 0) : 0;
  const lulus = r ? jenjang.filter((l) => (r.ujian[l.id] ?? -1) >= NILAI_LULUS_JENJANG).pop() : undefined;
  return { tuntas, total, lulus: lulus?.code || '' };
}
const tglWita = (t: string) => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' });

function ProgresBahasa() {
  const [data, setData] = useState<PegawaiBahasa[] | null>(null);
  const [jenjang, setJenjang] = useState<Record<Bahasa, InfoJenjang[]>>({ ar: [], en: [] });
  const [gagal, setGagal] = useState(false);
  const [cari, setCari] = useState('');
  const [urut, setUrut] = useState<'ar' | 'en' | 'nama' | 'terakhir'>('ar');
  const [detail, setDetail] = useState<PegawaiBahasa | null>(null);
  const total = SEMUA_FRASA.length;

  useEffect(() => { api<{ pegawai: PegawaiBahasa[]; jenjang?: Record<Bahasa, InfoJenjang[]> }>('/bahasa/progres').then((r) => { setData(r.pegawai); if (r.jenjang) setJenjang(r.jenjang); }).catch(() => setGagal(true)); }, []);

  const terakhir = (p: PegawaiBahasa) => [p.bahasa?.ar.terakhir, p.bahasa?.en.terakhir, p.cefr?.ar.terakhir, p.cefr?.en.terakhir].filter(Boolean).sort().pop() || '';
  const n = (p: PegawaiBahasa, b: Bahasa) => p.bahasa?.[b].hafal.length || 0;

  const baris = useMemo(() => {
    const q = cari.trim().toLowerCase();
    const b = (data || []).filter((p) => !q || p.nama.toLowerCase().includes(q));
    if (urut === 'nama') b.sort((x, y) => x.nama.localeCompare(y.nama, 'id'));
    else if (urut === 'terakhir') b.sort((x, y) => terakhir(y).localeCompare(terakhir(x)));
    else b.sort((x, y) => n(y, urut) - n(x, urut) || x.nama.localeCompare(y.nama, 'id'));
    return b;
  }, [data, cari, urut]);

  if (!data) return <Card>{gagal ? <Empty>Progres belajar belum bisa dimuat. Coba buka lagi sebentar lagi.</Empty> : <Spinner label="Memuat progres pegawai…" />}</Card>;

  const mulai = data.filter((p) => !!terakhir(p)).length;
  const rata = (b: Bahasa) => persen(data.reduce((a, p) => a + n(p, b), 0), total * Math.max(1, data.length));

  return (
    <div>
      <div className="mb-4 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gold" />
          <p className="m-0 text-sm font-bold">{mulai} dari {data.length} pegawai sudah mulai belajar</p>
        </div>
        <p className="m-0 mt-0.5 text-xs text-sub">{total} ungkapan di {KATEGORI_BAHASA.length} situasi sekolah</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          {(['ar', 'en'] as const).map((b) => (
            <div key={b} className="rounded-xl bg-white/5 px-2 py-2">
              <div className="text-lg font-extrabold num">{rata(b)}%</div>
              <div className="text-[11px] text-sub">Rata-rata hafal {LABEL_BAHASA[b]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-3 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari nama pegawai" className="pl-9" />
        </div>
        <Select value={urut} onChange={(e) => setUrut(e.target.value as typeof urut)} className="w-auto">
          <option value="ar">Terbanyak hafal Arab</option>
          <option value="en">Terbanyak hafal Inggris</option>
          <option value="terakhir">Terakhir belajar</option>
          <option value="nama">Nama A–Z</option>
        </Select>
      </div>

      {baris.length === 0 ? <Card><Empty>Tidak ada pegawai yang cocok.</Empty></Card> : (
        <ul className="grid gap-2 md:grid-cols-2">
          {baris.map((p) => {
            const t = terakhir(p);
            return (
              <li key={p.id}>
                <button type="button" onClick={() => setDetail(p)} className="w-full rounded-[18px] border border-line bg-white p-3 text-left hover:bg-slate-50 active:scale-[0.99]">
                  <div className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="m-0 truncate text-sm font-bold text-ink">{p.nama}</p>
                      <p className="m-0 text-[11px] text-slate-500">{p.jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru'}{t ? ` · terakhir ${tglWita(t)}` : ' · belum mulai belajar'}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {(['ar', 'en'] as const).map((b) => (
                      <div key={b}>
                        <div className="mb-1 flex justify-between text-[11px] text-slate-600"><span>{b === 'ar' ? 'Arab' : 'Inggris'}</span><b className="num">{persen(n(p, b), total)}%</b></div>
                        <Batang nilai={persen(n(p, b), total)} />
                        {(() => { const c = ringkasCefr(p, b, jenjang[b]); return c.tuntas > 0 || c.lulus ? <p className="m-0 mt-1 text-[11px] text-slate-500">A1–C2: {c.tuntas}/{c.total} unit{c.lulus ? ` · lulus ${c.lulus}` : ''}</p> : null; })()}
                      </div>
                    ))}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <Modal open={!!detail} onClose={() => setDetail(null)} wide title={detail ? `Progres belajar bahasa · ${detail.nama}` : ''}>
        {detail && (
          <div className="grid gap-4 md:grid-cols-2">
            {(['ar', 'en'] as const).map((b) => {
              const r = detail.bahasa?.[b];
              const set = new Set(r?.hafal || []);
              return (
                <div key={b}>
                  <p className="m-0 mb-1 text-sm font-extrabold text-ink">{LABEL_BAHASA[b]} · {set.size}/{total} hafal</p>
                  <p className="m-0 mb-2 text-[11px] text-slate-500">
                    {r && r.benar + r.salah > 0 ? `Kuis: ${r.benar} benar, ${r.salah} salah` : 'Belum mengerjakan kuis'}{r?.terakhir ? ` · ${tglWita(r.terakhir)}` : ''}
                  </p>
                  <p className="m-0 mb-1 text-xs font-bold text-slate-600">Percakapan sekolah</p>
                  <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                    {KATEGORI_BAHASA.map((k) => {
                      const x = k.frasa.filter((f) => set.has(f.id)).length;
                      return (
                        <li key={k.id} className="px-3 py-2">
                          <div className="mb-1 flex justify-between gap-2 text-xs"><span className="text-slate-700">{k.judul}</span><b className="num text-ink">{x}/{k.frasa.length}</b></div>
                          <Batang nilai={persen(x, k.frasa.length)} />
                        </li>
                      );
                    })}
                  </ul>
                  <p className="m-0 mb-1 mt-3 text-xs font-bold text-slate-600">
                    Level A1–C2{detail.cefr?.[b]?.terakhir ? ` · ${tglWita(detail.cefr[b].terakhir)}` : ''}
                  </p>
                  <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                    {jenjang[b].map((l) => {
                      const c = detail.cefr?.[b];
                      const x = c?.unit[l.id] || 0;
                      const u = c?.ujian[l.id];
                      return (
                        <li key={l.id} className="px-3 py-2">
                          <div className="mb-1 flex justify-between gap-2 text-xs">
                            <span className="text-slate-700">{l.code} {l.name}{u != null ? ` · ujian ${u}${u >= NILAI_LULUS_JENJANG ? ' (lulus)' : ''}` : ''}</span>
                            <b className="num text-ink">{x}/{l.unit}</b>
                          </div>
                          <Batang nilai={persen(x, l.unit)} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </Modal>
    </div>
  );
}
