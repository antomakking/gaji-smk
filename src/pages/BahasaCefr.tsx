import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  BookOpen, Check, CheckCircle2, ChevronRight, GraduationCap, Layers, Lock, RotateCcw, Target, Trophy, Eye, EyeOff, Award,
} from 'lucide-react';
import { cn } from '../components/ui';
import { LABEL_BAHASA, type Bahasa } from '../shared/bahasa';
import {
  JENJANG, NILAI_LULUS, cariJenjang, cariUnit, jenjangSebelum, jenjangTerbuka, levelExam, unitQuestions,
  type Level, type Question, type Unit, type Vocab,
} from '../shared/cefr';
import { Batang, Kembali, TombolDengar, acak, persen, type Suara } from './bahasaUi';

/** Progres jenjang satu bahasa, sama bentuknya dengan balasan server. */
export type CefrSaya = { u: Record<string, { m: boolean; q: number | null }>; x: Record<string, number>; c: Record<string, number[]> };
export type CatatCefr =
  | { jenis: 'materi'; unit: string }
  | { jenis: 'kuis'; unit: string; nilai: number }
  | { jenis: 'ujian'; jenjang: string; nilai: number }
  | { jenis: 'bisa'; jenjang: string; indeks: number; centang: boolean };

type Tampil =
  | { jenis: 'daftar' }
  | { jenis: 'jenjang'; id: string }
  | { jenis: 'unit'; jenjang: string; unit: string; tab: 'materi' | 'latihan' | 'kuis' }
  | { jenis: 'ujian'; id: string };

type Props = { bahasa: Bahasa; data: CefrSaya; catat: (c: CatatCefr) => void; ulang: (jenjang: string) => Promise<void>; suara: Suara };

const ADA_ARAB = /[؀-ۿ]/;
const unitLulus = (d: CefrSaya, u: Unit) => (d.u[u.id]?.q ?? -1) >= NILAI_LULUS;

/** Teks bahasa sasaran: Arab memakai huruf Amiri dan arah kanan-ke-kiri. */
function Tx({ t, besar, className }: { t: string; besar?: boolean; className?: string }) {
  if (ADA_ARAB.test(t)) {
    return <span lang="ar" dir="rtl" className={cn("font-['Amiri',serif] leading-[1.9]", besar ? 'text-[26px]' : 'text-[21px]', className)}>{t}</span>;
  }
  return <span lang="en" className={cn('font-semibold', besar && 'text-lg', className)}>{t}</span>;
}

/** Teks Indonesia dengan sisipan {…} berbahasa sasaran. */
function Kaya({ t }: { t: string }) {
  const bagian = t.split(/(\{[^}]*\})/g);
  return (
    <>
      {bagian.map((b, i) => (b.startsWith('{') && b.endsWith('}')
        ? ADA_ARAB.test(b)
          ? <bdi key={i} lang="ar" dir="rtl" className="font-['Amiri',serif] text-[1.25em] leading-[1.6] text-ink">{b.slice(1, -1)}</bdi>
          : <b key={i} lang="en" className="font-semibold text-brand-800">{b.slice(1, -1)}</b>
        : <Fragment key={i}>{b}</Fragment>))}
    </>
  );
}

/* ------------------------------------ Halaman ------------------------------------ */

/** Belajar berjenjang A1–C2 (CEFR): materi, latihan, kuis per unit, ujian jenjang, dan "Saya bisa…". */
export default function BahasaCefr(p: Props) {
  const [tampil, setTampil] = useState<Tampil>({ jenis: 'daftar' });
  useEffect(() => { setTampil({ jenis: 'daftar' }); }, [p.bahasa]);
  useEffect(() => { window.scrollTo({ top: 0 }); p.suara.henti(); }, [tampil]); // eslint-disable-line react-hooks/exhaustive-deps

  const terbuka = (id: string) => jenjangTerbuka(p.bahasa, id, p.data.x);
  if (tampil.jenis === 'jenjang' || tampil.jenis === 'ujian') {
    const l = cariJenjang(p.bahasa, tampil.id);
    if (l && terbuka(l.id)) {
      return tampil.jenis === 'ujian'
        ? <UjianJenjang {...p} level={l} kembali={() => setTampil({ jenis: 'jenjang', id: l.id })} />
        : <LihatJenjang {...p} level={l} buka={setTampil} kembali={() => setTampil({ jenis: 'daftar' })} />;
    }
  }
  if (tampil.jenis === 'unit') {
    const l = cariJenjang(p.bahasa, tampil.jenjang);
    const u = l && cariUnit(l, tampil.unit);
    if (l && u && terbuka(l.id)) {
      return <LihatUnit {...p} level={l} unit={u} tab={tampil.tab} setTab={(tab) => setTampil({ ...tampil, tab })}
        kembali={() => setTampil({ jenis: 'jenjang', id: l.id })} />;
    }
  }
  return <DaftarJenjang {...p} buka={setTampil} />;
}

/* ---------------------------------- Daftar jenjang ---------------------------------- */

function DaftarJenjang({ bahasa, data, buka }: Props & { buka: (t: Tampil) => void }) {
  const jenjang = JENJANG[bahasa];
  const semua = jenjang.flatMap((l) => l.units);
  const tuntas = semua.filter((u) => unitLulus(data, u)).length;
  const lulus = jenjang.filter((l) => (data.x[l.id] ?? -1) >= NILAI_LULUS);
  const tertinggi = lulus[lulus.length - 1];

  return (
    <>
      <div className="mb-3 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-xs text-sub">Jenjang {LABEL_BAHASA[bahasa]} A1–C2</p>
            <p className="m-0 text-3xl font-extrabold num">{persen(tuntas, semua.length)}%</p>
          </div>
          <p className="m-0 text-right text-xs text-sub">{tuntas} dari {semua.length} unit tuntas<br />{tertinggi ? `Lulus ujian sampai ${tertinggi.code}` : 'Belum ada ujian jenjang yang lulus'}</p>
        </div>
        <div className="mt-3"><Batang nilai={persen(tuntas, semua.length)} gelap /></div>
        <p className="m-0 mt-2 text-[11px] text-sub">Mulai dari A1. Unit tuntas bila nilai kuisnya {NILAI_LULUS} ke atas. Jenjang berikutnya terbuka setelah ujian jenjang ini lulus dengan nilai {NILAI_LULUS} ke atas.</p>
      </div>

      <ul className="grid gap-2.5 md:grid-cols-2">
        {jenjang.map((l) => {
          const n = l.units.filter((u) => unitLulus(data, u)).length;
          const ujian = data.x[l.id];
          const ok = (ujian ?? -1) >= NILAI_LULUS;
          const buka_ = jenjangTerbuka(bahasa, l.id, data.x);
          const sebelum = jenjangSebelum(bahasa, l.id);
          if (!buka_) {
            return (
              <li key={l.id}>
                <div aria-disabled="true" className="flex w-full items-center gap-3 rounded-[18px] border border-line bg-slate-50 p-3.5 text-left opacity-70">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-slate-200 text-base font-extrabold text-slate-500">{l.code}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-slate-600">{l.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">Terkunci. Lulus ujian {sebelum?.code} dulu (nilai {NILAI_LULUS} ke atas).</span>
                  </span>
                  <Lock className="h-5 w-5 shrink-0 text-slate-400" aria-label="Terkunci" />
                </div>
              </li>
            );
          }
          return (
            <li key={l.id}>
              <button type="button" onClick={() => buka({ jenis: 'jenjang', id: l.id })}
                className={cn('flex w-full items-center gap-3 rounded-[18px] border bg-white p-3.5 text-left hover:bg-slate-50 active:scale-[0.99]', ok ? 'border-emerald-200' : 'border-line')}>
                <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] text-base font-extrabold', ok ? 'bg-emerald-600 text-white' : 'bg-brand-100 text-brand-800')}>{l.code}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-bold text-ink">{l.name}</span>
                    <Tx t={l.nameTx} className={cn('shrink-0 text-slate-500', ADA_ARAB.test(l.nameTx) ? 'text-[15px]' : 'text-xs font-normal')} />
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">{n}/{l.units.length} unit tuntas{ujian != null ? ` · ujian ${ujian}` : ''}</span>
                  <span className="mt-1.5 block"><Batang nilai={persen(n, l.units.length)} /></span>
                </span>
                {ok ? <Award className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Lulus" /> : <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />}
              </button>
            </li>
          );
        })}
      </ul>

      <p className="m-0 mt-4 rounded-2xl border border-line bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-500">
        Jenjang mengikuti skala CEFR (A1 pemula sampai C2 sangat mahir), dengan padanan perkiraan ACTFL.
        {bahasa === 'ar' ? ' Materi bahasa Arab fusha disusun dari kurikulum Belajar Fusha Haramain Life.' : ''}
      </p>
    </>
  );
}

/* ---------------------------------- Satu jenjang ---------------------------------- */

function LihatJenjang({ bahasa, data, catat, ulang, level, buka, kembali }: Props & { level: Level; buka: (t: Tampil) => void; kembali: () => void }) {
  const n = level.units.filter((u) => unitLulus(data, u)).length;
  const ujian = data.x[level.id];
  const bisa = new Set(data.c[level.id] || []);
  const adaProgres = level.units.some((u) => data.u[u.id]) || ujian != null || bisa.size > 0;

  return (
    <div>
      <Kembali onClick={kembali} label="Kembali ke daftar jenjang" />
      <div className="mb-3 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gold text-base font-extrabold text-ink">{level.code}</span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-lg font-extrabold">{level.name}</p>
            <p className="m-0 text-[11px] text-sub">ACTFL: {level.actfl}</p>
          </div>
          <Tx t={level.nameTx} className={ADA_ARAB.test(level.nameTx) ? 'text-[18px] text-white' : 'text-xs text-sub'} />
        </div>
        <p className="m-0 mt-3 text-xs leading-relaxed text-sub">{level.summary}</p>
        <div className="mt-3 flex items-center gap-2 text-xs text-sub"><span className="flex-1"><Batang nilai={persen(n, level.units.length)} gelap /></span><span className="num">{n}/{level.units.length} unit</span></div>
      </div>

      <p className="m-0 mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-500">Unit</p>
      <ul className="mb-4 grid gap-2">
        {level.units.map((u, i) => {
          const s = data.u[u.id];
          const ok = unitLulus(data, u);
          return (
            <li key={u.id}>
              <button type="button" onClick={() => buka({ jenis: 'unit', jenjang: level.id, unit: u.id, tab: 'materi' })}
                className="flex w-full items-center gap-3 rounded-[18px] border border-line bg-white p-3 text-left hover:bg-slate-50 active:scale-[0.99]">
                <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold', ok ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600')}>
                  {ok ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">{u.title}</span>
                  <span className="block text-[11px] text-slate-500">
                    {s?.q != null ? `Kuis terbaik ${s.q}` : 'Kuis belum dikerjakan'}{s?.m ? ' · materi sudah dibaca' : ''}
                  </span>
                </span>
                <Tx t={u.titleTx} className={cn('max-w-[45%] shrink-0 truncate text-right text-slate-600', ADA_ARAB.test(u.titleTx) ? 'text-[17px]' : 'text-xs font-normal')} />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Ujian jenjang */}
      <div className={cn('mb-4 rounded-[22px] border p-4', (ujian ?? -1) >= NILAI_LULUS ? 'border-emerald-200 bg-emerald-50' : 'border-line bg-white')}>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-cream"><GraduationCap className="h-5 w-5 text-gold-deep" /></span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-sm font-extrabold text-ink">Ujian jenjang {level.code}</p>
            <p className="m-0 text-xs text-slate-600">20 soal dari semua unit. Lulus bila nilai {NILAI_LULUS} ke atas.{ujian != null ? ` Nilai terbaik: ${ujian}.` : ''}</p>
            {n < level.units.length && <p className="m-0 mt-1 text-[11px] text-slate-500">Disarankan tuntaskan semua unit dulu ({n}/{level.units.length}), tapi ujian tetap bisa dicoba.</p>}
          </div>
        </div>
        <button type="button" onClick={() => buka({ jenis: 'ujian', id: level.id })}
          className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl bg-ink text-sm font-extrabold text-white">
          <Trophy className="h-4 w-4" /> {ujian != null ? 'Ulangi ujian' : 'Mulai ujian'}
        </button>
      </div>

      {/* Saya bisa… */}
      <p className="m-0 mb-2 px-1 text-xs font-bold uppercase tracking-wide text-slate-500">Saya bisa… ({bisa.size}/{level.canDo.length})</p>
      <ul className="mb-4 grid gap-2">
        {level.canDo.map((t, i) => {
          const on = bisa.has(i);
          return (
            <li key={i}>
              <button type="button" aria-pressed={on} onClick={() => catat({ jenis: 'bisa', jenjang: level.id, indeks: i, centang: !on })}
                className={cn('flex w-full items-start gap-2.5 rounded-2xl border bg-white px-3.5 py-2.5 text-left text-sm', on ? 'border-emerald-200 text-ink' : 'border-line text-slate-700')}>
                <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border', on ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300')}>
                  {on && <Check className="h-3.5 w-3.5" />}
                </span>
                <span>{t.replace(/^Saya bisa /, '')}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {adaProgres && (
        <button type="button" onClick={() => {
          const lanjut = (ujian ?? -1) >= NILAI_LULUS && level.id !== 'c2' ? ' Jenjang sesudahnya akan terkunci lagi sampai ujian ini lulus kembali.' : '';
          if (window.confirm(`Hapus semua progres jenjang ${level.code} (materi, nilai kuis, ujian, centang) dan mulai dari awal?${lanjut}`)) ulang(level.id);
        }}
          className="flex w-full items-center justify-center gap-1.5 py-2 text-sm font-bold text-slate-500">
          <RotateCcw className="h-4 w-4" /> Ulangi jenjang ini dari awal
        </button>
      )}
    </div>
  );
}

/* ------------------------------------ Satu unit ------------------------------------ */

type UnitProps = Props & { level: Level; unit: Unit; tab: 'materi' | 'latihan' | 'kuis'; setTab: (t: 'materi' | 'latihan' | 'kuis') => void; kembali: () => void };

function LihatUnit(p: UnitProps) {
  const { level, unit, tab, setTab, kembali, data } = p;
  const idx = level.units.findIndex((u) => u.id === unit.id);
  const s = data.u[unit.id];
  return (
    <div>
      <Kembali onClick={kembali} label={`Kembali ke jenjang ${level.code}`} />
      <div className="mb-3 rounded-[18px] border border-line bg-white p-3.5">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[11px] font-bold uppercase tracking-wide text-slate-500">{level.code} · Unit {idx + 1}</p>
            <p className="m-0 text-base font-extrabold text-ink">{unit.title}</p>
          </div>
          <Tx t={unit.titleTx} className={ADA_ARAB.test(unit.titleTx) ? 'text-[20px] text-ink' : 'text-sm text-slate-600'} />
        </div>
        <p className="m-0 mt-1 text-[11px] text-slate-500">
          {s?.m ? 'Materi sudah dibaca' : 'Materi belum dibaca'} · {s?.q != null ? `kuis terbaik ${s.q}${s.q >= NILAI_LULUS ? ' (tuntas)' : ''}` : 'kuis belum dikerjakan'}
        </p>
      </div>
      <div className="mb-3 flex rounded-2xl border border-line bg-white p-1 text-sm font-semibold">
        {([['materi', 'Materi', BookOpen], ['latihan', 'Latihan', Layers], ['kuis', 'Kuis', Target]] as const).map(([v, l, Ikon]) => (
          <button key={v} type="button" onClick={() => setTab(v)} aria-pressed={tab === v}
            className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2', tab === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-50')}>
            <Ikon className="h-4 w-4" /> {l}
          </button>
        ))}
      </div>
      {tab === 'materi' ? <Materi {...p} /> : tab === 'latihan' ? <Latihan {...p} /> : <KuisUnit {...p} />}
    </div>
  );
}

function Judul({ children }: { children: ReactNode }) {
  return <p className="m-0 mb-2 mt-4 px-1 text-xs font-bold uppercase tracking-wide text-slate-500">{children}</p>;
}

function Materi({ bahasa, unit, data, catat, setTab, suara }: UnitProps) {
  const [terjemah, setTerjemah] = useState(true);
  const sudah = !!data.u[unit.id]?.m;
  return (
    <div>
      <div className="rounded-[18px] border border-line bg-white p-3.5">
        <p className="m-0 mb-1.5 text-xs font-bold text-slate-500">Tujuan unit</p>
        <ul className="m-0 grid gap-1 pl-0">
          {unit.goals.map((g) => <li key={g} className="flex gap-2 text-sm text-ink"><Target className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" /> {g}</li>)}
        </ul>
      </div>

      <Judul>Kosakata ({unit.vocab.length})</Judul>
      <ul className="grid gap-2 md:grid-cols-2">
        {unit.vocab.map((w, i) => (
          <li key={i} className="flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2">
            <div className="min-w-0 flex-1">
              <Tx t={w.tx} className="block text-ink" />
              {w.lat && <span className="block text-[12px] italic text-slate-500">{w.lat}</span>}
              <span className="block text-[13px] text-slate-600">{w.id}</span>
            </div>
            <TombolDengar id={`v-${unit.id}-${i}`} teks={w.tx} bahasa={bahasa} suara={suara} kecil />
          </li>
        ))}
      </ul>

      <Judul>Tata bahasa</Judul>
      <div className="grid gap-2.5">
        {unit.grammar.map((g, gi) => (
          <div key={gi} className="rounded-[18px] border border-line bg-white p-3.5">
            <p className="m-0 mb-1.5 text-sm font-extrabold text-ink">{g.title}</p>
            {g.body.map((b, i) => <p key={i} className="m-0 mb-2 text-sm leading-relaxed text-slate-700"><Kaya t={b} /></p>)}
            {g.table && (
              <div className="mb-2 overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-sm">
                  <thead className="bg-sand text-xs text-slate-600"><tr>{g.table.head.map((h) => <th key={h} className="px-3 py-1.5 text-left font-bold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {g.table.rows.map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => <td key={ci} className="px-3 py-1.5 align-middle">{ADA_ARAB.test(c) ? <Tx t={c} className="text-[19px] text-ink" /> : <span className="text-slate-700">{c}</span>}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {g.examples && g.examples.length > 0 && (
              <ul className="m-0 grid gap-1.5 pl-0">
                {g.examples.map((e, i) => (
                  <li key={i} className="flex items-center gap-2 rounded-xl bg-sand px-3 py-2">
                    <div className="min-w-0 flex-1"><Tx t={e.tx} className="block text-ink" /><span className="block text-[13px] text-slate-600">{e.id}</span></div>
                    <TombolDengar id={`g-${unit.id}-${gi}-${i}`} teks={e.tx} bahasa={bahasa} suara={suara} kecil />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {unit.reading && (
        <>
          <div className="mb-2 mt-4 flex items-center justify-between px-1">
            <p className="m-0 text-xs font-bold uppercase tracking-wide text-slate-500">Bacaan</p>
            <button type="button" onClick={() => setTerjemah((t) => !t)} className="inline-flex items-center gap-1 text-xs font-bold text-brand-700">
              {terjemah ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />} {terjemah ? 'Sembunyikan arti' : 'Tampilkan arti'}
            </button>
          </div>
          <div className="rounded-[18px] border border-line bg-white p-3.5">
            <p className="m-0 mb-2 text-sm font-extrabold text-ink">{unit.reading.title}</p>
            <ol className="m-0 grid gap-2 pl-0">
              {unit.reading.tx.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <Tx t={t} className="block text-ink" />
                    {terjemah && <span className="block text-[13px] text-slate-600">{unit.reading!.id[i]}</span>}
                  </div>
                  <TombolDengar id={`r-${unit.id}-${i}`} teks={t} bahasa={bahasa} suara={suara} kecil />
                </li>
              ))}
            </ol>
            {unit.reading.note && <p className="m-0 mt-2 text-[11px] italic text-slate-500">{unit.reading.note}</p>}
          </div>
        </>
      )}

      {unit.dialog && (
        <>
          <Judul>Dialog: {unit.dialog.title}</Judul>
          <div className="grid gap-2 rounded-[18px] border border-line bg-white p-3.5">
            {unit.dialog.lines.map((d, i) => (
              <div key={i} className={cn('flex max-w-[92%] items-start gap-2 rounded-2xl px-3 py-2', d.who === 0 ? 'mr-auto bg-brand-50' : 'ml-auto bg-cream')}>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold text-slate-500">{unit.dialog!.people[d.who]}</span>
                  <Tx t={d.tx} className="block text-ink" />
                  {terjemah && <span className="block text-[13px] text-slate-600">{d.id}</span>}
                </div>
                <TombolDengar id={`d-${unit.id}-${i}`} teks={d.tx} bahasa={bahasa} suara={suara} kecil />
              </div>
            ))}
          </div>
        </>
      )}

      <button type="button" onClick={() => { if (!sudah) catat({ jenis: 'materi', unit: unit.id }); setTab('latihan'); }}
        className="mt-4 flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl bg-ink text-sm font-extrabold text-white">
        {sudah ? <CheckCircle2 className="h-4 w-4 text-gold" /> : <Check className="h-4 w-4" />} {sudah ? 'Lanjut latihan' : 'Selesai membaca, lanjut latihan'}
      </button>
    </div>
  );
}

/** Kartu hafalan kosakata unit, dua arah. Tanda "hafal" di sini hanya untuk sesi latihan ini. */
function Latihan({ bahasa, unit, setTab, suara }: UnitProps) {
  const [arah, setArah] = useState<'arti' | 'kata'>('arti');
  const [kata, setKata] = useState<Vocab[]>(() => acak(unit.vocab));
  const [antre, setAntre] = useState<number[]>(() => unit.vocab.map((_, i) => i));
  const [lihat, setLihat] = useState(false);
  const kini = antre.length ? { w: kata[antre[0]], i: antre[0] } : null;
  const nHafal = kata.length - antre.length;

  const lanjut = (sudah: boolean) => {
    if (!kini) return;
    suara.henti();
    setLihat(false);
    setAntre((a) => (sudah ? a.slice(1) : [...a.slice(1), a[0]]));
  };
  const mulaiLagi = () => { setKata(acak(unit.vocab)); setAntre(unit.vocab.map((_, i) => i)); setLihat(false); };

  return (
    <div>
      <div className="mb-3 grid grid-cols-2 gap-2">
        {([['arti', `Arti → ${bahasa === 'ar' ? 'Arab' : 'Inggris'}`], ['kata', `${bahasa === 'ar' ? 'Arab' : 'Inggris'} → Arti`]] as const).map(([v, l]) => (
          <button key={v} type="button" onClick={() => { setArah(v); setLihat(false); }} aria-pressed={arah === v}
            className={cn('h-9 rounded-full border text-xs font-bold', arah === v ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink')}>{l}</button>
        ))}
      </div>
      <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500"><span>Kartu kosakata</span><span className="num">{nHafal}/{kata.length} hafal</span></div>
      <div className="mb-3"><Batang nilai={persen(nHafal, kata.length)} /></div>
      {kini ? (
        <div className="flex min-h-[260px] flex-col gap-3 rounded-[22px] border border-line bg-white p-5">
          <p className="m-0 text-xs font-bold text-slate-500">{arah === 'arti' ? `Apa bahasa ${bahasa === 'ar' ? 'Arab' : 'Inggris'}-nya?` : 'Apa artinya?'}</p>
          {arah === 'arti'
            ? <p className="m-0 text-xl font-extrabold leading-snug text-ink">{kini.w.id}</p>
            : <div className="flex items-center gap-2"><Tx t={kini.w.tx} besar className="flex-1 text-ink" /><TombolDengar id={`l-${kini.w.tx}`} teks={kini.w.tx} bahasa={bahasa} suara={suara} /></div>}
          {lihat ? (
            <div className="flex items-start gap-2 rounded-2xl bg-brand-50 p-4">
              <div className="min-w-0 flex-1">
                {arah === 'arti' ? <><Tx t={kini.w.tx} besar className="block text-ink" />{kini.w.lat && <span className="block text-[13px] italic text-slate-500">{kini.w.lat}</span>}</>
                  : <p className="m-0 text-lg font-extrabold text-ink">{kini.w.id}</p>}
              </div>
              {arah === 'arti' && <TombolDengar id={`la-${kini.w.tx}`} teks={kini.w.tx} bahasa={bahasa} suara={suara} />}
            </div>
          ) : (
            <button type="button" onClick={() => setLihat(true)} className="mt-auto h-12 rounded-2xl border-2 border-dashed border-line text-sm font-extrabold text-brand-700">Lihat jawaban</button>
          )}
          {lihat && (
            <div className="mt-auto grid grid-cols-2 gap-2.5">
              <button type="button" onClick={() => lanjut(false)} className="flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-line bg-white text-sm font-extrabold text-ink"><RotateCcw className="h-4 w-4" /> Ulangi</button>
              <button type="button" onClick={() => lanjut(true)} className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 text-sm font-extrabold text-white"><Check className="h-[18px] w-[18px]" /> Sudah hafal</button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-7 w-7" /></span>
          <p className="m-0 text-[15px] font-extrabold text-ink">Semua kosakata unit ini sudah dilatih.</p>
          <div className="flex gap-2">
            <button type="button" onClick={mulaiLagi} className="h-11 rounded-2xl border border-line px-4 text-sm font-extrabold text-ink">Latihan lagi</button>
            <button type="button" onClick={() => setTab('kuis')} className="h-11 rounded-2xl bg-ink px-4 text-sm font-extrabold text-white">Lanjut kuis</button>
          </div>
        </div>
      )}
    </div>
  );
}

function KuisUnit({ bahasa, unit, data, catat, suara, kembali }: UnitProps) {
  const [kunci, setKunci] = useState(0);
  const soal = useMemo(() => unitQuestions(bahasa, unit), [bahasa, unit, kunci]); // eslint-disable-line react-hooks/exhaustive-deps
  const terbaik = data.u[unit.id]?.q;
  return (
    <KuisSoal key={kunci} soal={soal} bahasa={bahasa} suara={suara} judul={`Kuis unit · ${soal.length} soal`} terbaik={terbaik}
      selesai={(nilai) => catat({ jenis: 'kuis', unit: unit.id, nilai })}
      ulangi={() => setKunci((k) => k + 1)} kembali={kembali} labelKembali="Kembali ke daftar unit" />
  );
}

function UjianJenjang({ bahasa, data, catat, suara, level, kembali }: Props & { level: Level; kembali: () => void }) {
  const [kunci, setKunci] = useState(0);
  const soal = useMemo(() => levelExam(bahasa, level), [bahasa, level, kunci]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      <Kembali onClick={kembali} label={`Kembali ke jenjang ${level.code}`} />
      <KuisSoal key={kunci} soal={soal} bahasa={bahasa} suara={suara} judul={`Ujian jenjang ${level.code} · ${soal.length} soal`} terbaik={data.x[level.id]}
        selesai={(nilai) => catat({ jenis: 'ujian', jenjang: level.id, nilai })}
        ulangi={() => setKunci((k) => k + 1)} kembali={kembali} labelKembali={`Kembali ke jenjang ${level.code}`} ujian
        pesanLulus={(() => { const i = JENJANG[bahasa].findIndex((l) => l.id === level.id); const n = JENJANG[bahasa][i + 1];
          return n ? `Lulus jenjang ${level.code}, bārakallāhu fīk! Jenjang ${n.code} sudah terbuka.` : `Lulus jenjang ${level.code}, jenjang tertinggi. Bārakallāhu fīk!`; })()} />
    </div>
  );
}

/* -------------------------------------- Kuis -------------------------------------- */

function KuisSoal({ soal, bahasa, suara, judul, terbaik, selesai, ulangi, kembali, labelKembali, ujian, pesanLulus }: {
  soal: Question[]; bahasa: Bahasa; suara: Suara; judul: string; terbaik?: number | null;
  selesai: (nilai: number) => void; ulangi: () => void; kembali: () => void; labelKembali: string; ujian?: boolean; pesanLulus?: string;
}) {
  const daftar = useMemo(() => soal.map((s) => ({ ...s, pilihan: acak(s.opts), benar: s.opts[0] })), [soal]);
  const [no, setNo] = useState(0);
  const [jawab, setJawab] = useState<string | null>(null);
  const [skor, setSkor] = useState(0);
  const s = daftar[no];
  const habis = no >= daftar.length;
  const nilai = persen(skor, daftar.length);

  const pilih = (o: string) => { if (!s || jawab) return; setJawab(o); if (o === s.benar) setSkor((x) => x + 1); };
  const lanjut = () => {
    suara.henti();
    setJawab(null);
    if (no + 1 >= daftar.length) selesai(persen(skor, daftar.length));
    setNo((n) => n + 1);
  };

  if (daftar.length === 0) return <p className="text-sm text-slate-500">Belum ada soal.</p>;

  if (habis) {
    const lulus = nilai >= NILAI_LULUS;
    return (
      <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-6 text-center">
        <span className={cn('flex h-14 w-14 items-center justify-center rounded-full', lulus ? 'bg-emerald-50 text-emerald-600' : 'bg-cream text-gold-deep')}>
          {lulus ? <Award className="h-7 w-7" /> : <Lock className="h-7 w-7" />}
        </span>
        <p className="m-0 text-3xl font-extrabold text-ink num">{nilai}</p>
        <p className="m-0 text-sm text-slate-600">{skor} dari {daftar.length} benar. {lulus
          ? (ujian ? (pesanLulus || 'Lulus jenjang ini, bārakallāhu fīk!') : 'Unit tuntas, bārakallāhu fīk!')
          : `Belum mencapai ${NILAI_LULUS}. Baca lagi materinya lalu coba sekali lagi.`}</p>
        <p className="m-0 text-xs text-slate-500">Nilai terbaik: {Math.max(nilai, terbaik ?? 0)}</p>
        <div className="flex gap-2">
          <button type="button" onClick={ulangi} className="h-11 rounded-2xl border border-line px-4 text-sm font-extrabold text-ink">Coba lagi</button>
          <button type="button" onClick={kembali} className="h-11 rounded-2xl bg-ink px-4 text-sm font-extrabold text-white">{labelKembali.replace(/^Kembali ke /, 'Ke ')}</button>
        </div>
      </div>
    );
  }

  const benar = jawab === s.benar;
  return (
    <div className="rounded-[22px] border border-line bg-white p-4">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>{judul}</span><span className="num">{no + 1}/{daftar.length}{terbaik != null ? ` · terbaik ${terbaik}` : ''}</span>
      </div>
      <div className="mb-3"><Batang nilai={persen(no, daftar.length)} /></div>
      <p className="m-0 mb-3 text-[17px] font-extrabold leading-snug text-ink"><Kaya t={s.q} /></p>
      <div className="grid gap-2">
        {s.pilihan.map((o) => {
          const ok = o === s.benar;
          const dipilih = jawab === o;
          return (
            <button key={o} type="button" onClick={() => pilih(o)} disabled={!!jawab}
              className={cn('rounded-2xl border px-3.5 py-2.5 text-left transition-colors',
                !jawab && 'border-line hover:bg-slate-50',
                jawab && ok && 'border-emerald-300 bg-emerald-50',
                jawab && dipilih && !ok && 'border-rose-300 bg-rose-50',
                jawab && !ok && !dipilih && 'border-line opacity-60')}>
              {ADA_ARAB.test(o) ? <Tx t={o} className="block text-ink" /> : <span className="block text-[15px] text-ink">{o}</span>}
            </button>
          );
        })}
      </div>
      {jawab && (
        <div className="mt-3">
          {s.why && <p className="m-0 mb-2 rounded-xl bg-sand px-3 py-2 text-[13px] leading-relaxed text-slate-700"><Kaya t={s.why} /></p>}
          <div className="flex items-center gap-2">
            <p className={cn('m-0 flex-1 text-sm font-bold', benar ? 'text-emerald-700' : 'text-rose-700')}>{benar ? 'Benar!' : 'Belum tepat. Jawaban benar ditandai hijau.'}</p>
            {(bahasa === 'ar' ? ADA_ARAB.test(s.benar) : s.q.startsWith('Kata Inggris')) && <TombolDengar id={`k-${no}`} teks={s.benar} bahasa={bahasa} suara={suara} kecil />}
            <button type="button" onClick={lanjut} className="inline-flex h-9 items-center gap-1 rounded-xl bg-ink px-3.5 text-sm font-bold text-white">
              {no + 1 >= daftar.length ? 'Lihat hasil' : 'Lanjut'} <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
