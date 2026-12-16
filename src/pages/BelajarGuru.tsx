import { Fragment, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Award, BarChart3, BookOpen, Check, CheckCircle2, ChevronRight, Clock, GraduationCap, Lightbulb, ListChecks, Lock,
  NotebookPen, Quote, Search, Target, Users, AlertTriangle, ClipboardCheck,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Card, Empty, Input, Modal, PageHeader, Select, Spinner, Textarea, cn, toast } from '../components/ui';
import {
  ALUR, MIN_JAWABAN, MODUL, NILAI_LULUS_PPG, SEMUA_SESI, SEMUA_TOPIK, cariTopik, modulDariTopik, sesiTerbuka, tesTerbuka,
  topikDariSesi, topikLulus, topikTerbuka, type Blok, type ProgresPpg, type Sesi, type Soal, type Topik,
} from '../shared/ppg';
import { Batang, Kembali, acak, persen } from './bahasaUi';

type Tampil = { jenis: 'beranda' } | { jenis: 'topik'; id: string } | { jenis: 'sesi'; id: string } | { jenis: 'tes'; id: string };

const KOSONG = (): ProgresPpg => ({ s: {}, t: {} });
const tglWita = (t: string) => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' });
const sesiTuntas = (d: ProgresPpg, t: Topik) => t.sesi.filter((s) => d.s[s.id]?.ok).length;

/** Teks dengan **tebal**. */
function Teks({ t }: { t: string }) {
  const bagian = t.split(/(\*\*[^*]+\*\*)/g);
  return <>{bagian.map((b, i) => (b.startsWith('**') && b.endsWith('**') ? <b key={i} className="font-bold text-ink">{b.slice(2, -2)}</b> : <Fragment key={i}>{b}</Fragment>))}</>;
}

/* ------------------------------------ Halaman ------------------------------------ */

/** Menu Belajar Guru: materi bermodel PPG per sesi, dengan progres tersimpan dan terbuka berjenjang. */
export default function BelajarGuruPage() {
  const { can } = useApp();
  const pantau = can('kajian.pantau');
  const [tab, setTab] = useState<'belajar' | 'progres'>('belajar');
  const [data, setData] = useState<ProgresPpg | null>(null);
  const [gagal, setGagal] = useState(false);
  const [tampil, setTampil] = useState<Tampil>({ jenis: 'beranda' });

  const load = useCallback(() => api<ProgresPpg>('/ppg').then((r) => { setData(r); setGagal(false); }).catch(() => setGagal(true)), []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [tampil]);

  /** Simpan jawaban tugas (dan tuntaskan sesi bila selesai = true). */
  const simpanSesi = useCallback(async (sesi: string, jawaban: string[], selesai: boolean) => {
    await api('/ppg/sesi', { body: { sesi, jawaban, selesai } });
    setData((d) => (d ? { ...d, s: { ...d.s, [sesi]: { ok: (d.s[sesi]?.ok ?? false) || selesai, j: jawaban, at: new Date().toISOString() } } } : d));
  }, []);

  const catatTes = useCallback((topik: string, nilai: number) => {
    setData((d) => (d ? { ...d, t: { ...d.t, [topik]: { n: Math.max(nilai, d.t[topik]?.n ?? 0), x: (d.t[topik]?.x ?? 0) + 1 } } } : d));
    api('/ppg/tes', { body: { topik, nilai } }).catch((e) => { toast.err(e.message || 'Nilai belum tersimpan.'); load(); });
  }, [load]);

  let isi: ReactNode;
  if (!data) isi = <Card>{gagal ? <Empty>Progres belajar belum bisa dimuat. Periksa koneksi lalu buka lagi menu ini.</Empty> : <Spinner label="Memuat materi…" />}</Card>;
  else if (tampil.jenis === 'sesi' && sesiTerbuka(data, tampil.id)) {
    const t = topikDariSesi(tampil.id)!;
    isi = <LihatSesi key={tampil.id} data={data} topik={t} sesi={t.sesi.find((s) => s.id === tampil.id)!} simpan={simpanSesi} buka={setTampil} />;
  } else if (tampil.jenis === 'tes' && cariTopik(tampil.id) && tesTerbuka(data, cariTopik(tampil.id)!)) {
    const t = cariTopik(tampil.id)!;
    isi = <TesTopik key={t.id} data={data} topik={t} catat={catatTes} buka={setTampil} />;
  } else if ((tampil.jenis === 'topik' || tampil.jenis === 'sesi' || tampil.jenis === 'tes') && (tampil.jenis === 'sesi' ? topikDariSesi(tampil.id) : cariTopik(tampil.id))) {
    const t = (tampil.jenis === 'sesi' ? topikDariSesi(tampil.id) : cariTopik(tampil.id))!;
    isi = topikTerbuka(data, t.id) ? <LihatTopik data={data} topik={t} buka={setTampil} /> : <Beranda data={data} buka={setTampil} />;
  } else isi = <Beranda data={data} buka={setTampil} />;

  return (
    <div>
      <PageHeader icon={GraduationCap} kicker="Lainnya" title="Belajar Guru"
        desc="Belajar mandiri model PPG: filosofi pendidikan, pembelajaran mendalam, asesmen, dan pembelajaran sosial emosional. Materi dibagi per sesi, langkah demi langkah, dan progres Anda tersimpan." />

      {pantau && (
        <div className="mb-4 flex rounded-2xl border border-line bg-white p-1 text-sm font-semibold">
          {([['belajar', 'Belajar', GraduationCap], ['progres', 'Progres guru', BarChart3]] as const).map(([v, l, Ikon]) => (
            <button key={v} type="button" onClick={() => setTab(v)} aria-pressed={tab === v}
              className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2', tab === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-50')}>
              <Ikon className="h-4 w-4" /> {l}
            </button>
          ))}
        </div>
      )}

      {pantau && tab === 'progres' ? <ProgresGuru /> : isi}
    </div>
  );
}

/* ------------------------------------ Beranda ------------------------------------ */

/** Sesi berikutnya yang perlu dikerjakan (untuk tombol "Lanjutkan belajar"). */
function langkahBerikut(d: ProgresPpg): Tampil | null {
  for (const t of SEMUA_TOPIK) {
    if (!topikTerbuka(d, t.id)) return null;
    if (topikLulus(d, t.id)) continue;
    const s = t.sesi.find((x) => !d.s[x.id]?.ok);
    return s ? { jenis: 'sesi', id: s.id } : { jenis: 'tes', id: t.id };
  }
  return null;
}

function Beranda({ data, buka }: { data: ProgresPpg; buka: (t: Tampil) => void }) {
  const tuntas = SEMUA_SESI.filter((s) => data.s[s.id]?.ok).length;
  const lulus = SEMUA_TOPIK.filter((t) => topikLulus(data, t.id)).length;
  const lanjut = langkahBerikut(data);
  const labelLanjut = lanjut?.jenis === 'sesi'
    ? (() => { const t = topikDariSesi(lanjut.id)!; const i = t.sesi.findIndex((s) => s.id === lanjut.id); return `${t.judul} · Sesi ${i + 1}`; })()
    : lanjut?.jenis === 'tes' ? `Tes akhir: ${cariTopik(lanjut.id)!.judul}` : '';

  return (
    <>
      <div className="mb-3 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="m-0 text-xs text-sub">Progres belajar Anda</p>
            <p className="m-0 text-3xl font-extrabold num">{persen(tuntas, SEMUA_SESI.length)}%</p>
          </div>
          <p className="m-0 text-right text-xs text-sub">{tuntas} dari {SEMUA_SESI.length} sesi tuntas<br />{lulus} dari {SEMUA_TOPIK.length} topik lulus</p>
        </div>
        <div className="mt-3"><Batang nilai={persen(tuntas, SEMUA_SESI.length)} gelap /></div>
        {lanjut ? (
          <button type="button" onClick={() => buka(lanjut)} className="mt-3 flex w-full items-center gap-2 rounded-2xl bg-gold px-3.5 py-2.5 text-left text-ink active:scale-[0.99]">
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold">{tuntas === 0 ? 'Mulai belajar' : 'Lanjutkan belajar'}</span>
              <span className="block truncate text-[13px]">{labelLanjut}</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0" />
          </button>
        ) : lulus === SEMUA_TOPIK.length ? (
          <p className="m-0 mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3.5 py-2.5 text-sm font-bold"><Award className="h-5 w-5 text-gold" /> Semua modul tuntas, bārakallāhu fīk!</p>
        ) : null}
      </div>

      <div className="mb-4 rounded-2xl border border-line bg-white p-3.5 text-[13px] leading-relaxed text-slate-600">
        <p className="m-0 mb-1.5 font-bold text-ink">Cara belajar</p>
        Setiap topik berisi 7 sesi mengikuti alur PPG: {Object.values(ALUR).map((a) => a.nama).join(' → ')}. Sesi tuntas setelah Anda membaca materi, mengisi tugas, dan menjawab cek pemahaman dengan benar. Sesudah 7 sesi, kerjakan tes akhir topik. Topik berikutnya terbuka bila nilai tes {NILAI_LULUS_PPG} ke atas.
      </div>

      <div className="grid gap-4">
        {MODUL.map((m) => {
          const n = m.topik.filter((t) => topikLulus(data, t.id)).length;
          return (
            <section key={m.id}>
              <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
                <div className="min-w-0">
                  <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-brand-500">{m.kode}</p>
                  <h2 className="m-0 text-base font-extrabold leading-snug text-ink">{m.judul}</h2>
                </div>
                <span className={cn('shrink-0 text-xs font-bold', n === m.topik.length ? 'text-emerald-700' : 'text-slate-500')}>{n}/{m.topik.length} topik</span>
              </div>
              <p className="m-0 mb-2 px-1 text-xs leading-snug text-slate-500">{m.ringkas}</p>
              <ul className="grid gap-2 md:grid-cols-2">
                {m.topik.map((t) => <li key={t.id}><KartuTopik data={data} topik={t} buka={buka} /></li>)}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

function KartuTopik({ data, topik, buka }: { data: ProgresPpg; topik: Topik; buka: (t: Tampil) => void }) {
  const no = SEMUA_TOPIK.indexOf(topik) + 1;
  const n = sesiTuntas(data, topik);
  const ok = topikLulus(data, topik.id);
  const tes = data.t[topik.id];
  if (!topikTerbuka(data, topik.id)) {
    return (
      <div aria-disabled="true" className="flex h-full w-full items-center gap-3 rounded-[18px] border border-line bg-slate-50 p-3.5 opacity-70">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-slate-200 text-sm font-extrabold text-slate-500 num">{no}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-snug text-slate-600">{topik.judul}</span>
          <span className="mt-0.5 block text-xs text-slate-500">Terkunci. Lulus tes topik sebelumnya dulu.</span>
        </span>
        <Lock className="h-5 w-5 shrink-0 text-slate-400" aria-label="Terkunci" />
      </div>
    );
  }
  return (
    <button type="button" onClick={() => buka({ jenis: 'topik', id: topik.id })}
      className={cn('flex h-full w-full items-center gap-3 rounded-[18px] border bg-white p-3.5 text-left hover:bg-slate-50 active:scale-[0.99]', ok ? 'border-emerald-200' : 'border-line')}>
      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-sm font-extrabold num', ok ? 'bg-emerald-600 text-white' : 'bg-brand-100 text-brand-800')}>{ok ? <Check className="h-5 w-5" /> : no}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-snug text-ink">{topik.judul}</span>
        <span className="mt-0.5 block text-xs text-slate-500">{n}/7 sesi tuntas{tes?.x ? ` · tes ${tes.n}` : ''}</span>
        <span className="mt-1.5 block"><Batang nilai={persen(n, 7)} /></span>
      </span>
      {ok ? <Award className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Lulus" /> : <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />}
    </button>
  );
}

/* ------------------------------------- Topik ------------------------------------- */

function LihatTopik({ data, topik, buka }: { data: ProgresPpg; topik: Topik; buka: (t: Tampil) => void }) {
  const m = modulDariTopik(topik.id)!;
  const n = sesiTuntas(data, topik);
  const tes = data.t[topik.id];
  const bisaTes = tesTerbuka(data, topik);
  const ok = topikLulus(data, topik.id);
  return (
    <>
      <Kembali onClick={() => buka({ jenis: 'beranda' })} label="Kembali ke daftar modul" />
      <div className="mb-3 rounded-[22px] border border-line bg-white p-4">
        <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-brand-500">{m.kode} · Topik {m.topik.indexOf(topik) + 1}</p>
        <h2 className="m-0 mt-0.5 text-lg font-extrabold leading-snug text-ink">{topik.judul}</h2>
        <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-slate-600">{topik.ringkas}</p>
        <p className="m-0 mb-1 mt-3 text-xs font-bold text-slate-600">Setelah topik ini, Anda mampu:</p>
        <ul className="m-0 grid gap-1 pl-0">
          {topik.tujuan.map((x) => <li key={x} className="flex gap-2 text-[13px] leading-snug text-slate-700"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />{x}</li>)}
        </ul>
        <div className="mt-3"><Batang nilai={persen(n, 7)} /></div>
        <p className="m-0 mt-1 text-[11px] text-slate-500">{n} dari 7 sesi tuntas</p>
      </div>

      <ol className="m-0 grid gap-2 pl-0">
        {topik.sesi.map((s, i) => {
          const selesai = !!data.s[s.id]?.ok;
          const terbuka = sesiTerbuka(data, s.id);
          return (
            <li key={s.id} className="list-none">
              <button type="button" disabled={!terbuka} onClick={() => buka({ jenis: 'sesi', id: s.id })}
                className={cn('flex w-full items-center gap-3 rounded-[18px] border p-3 text-left',
                  !terbuka ? 'border-line bg-slate-50 opacity-70' : selesai ? 'border-emerald-200 bg-white hover:bg-slate-50' : 'border-brand-300 bg-white hover:bg-slate-50')}>
                <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold num',
                  selesai ? 'bg-emerald-600 text-white' : terbuka ? 'bg-ink text-white' : 'bg-slate-200 text-slate-500')}>
                  {selesai ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wide text-brand-500">{ALUR[s.alur].nama}</span>
                  <span className="block text-sm font-bold leading-snug text-ink">{s.judul}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500"><Clock className="h-3 w-3" /> ±{s.menit} menit{selesai ? ' · tuntas' : !terbuka ? ' · tuntaskan sesi sebelumnya' : ''}</span>
                </span>
                {terbuka ? <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" /> : <Lock className="h-4 w-4 shrink-0 text-slate-400" />}
              </button>
            </li>
          );
        })}
      </ol>

      <button type="button" disabled={!bisaTes} onClick={() => buka({ jenis: 'tes', id: topik.id })}
        className={cn('mt-3 flex w-full items-center gap-3 rounded-[18px] border p-3.5 text-left',
          !bisaTes ? 'border-line bg-slate-50 opacity-70' : ok ? 'border-emerald-200 bg-emerald-50' : 'border-gold bg-cream')}>
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]', ok ? 'bg-emerald-600 text-white' : 'bg-ink text-gold')}>
          {ok ? <Award className="h-5 w-5" /> : <ClipboardCheck className="h-5 w-5" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold text-ink">Tes akhir topik</span>
          <span className="block text-xs text-slate-600">
            {!bisaTes ? 'Terbuka setelah ketujuh sesi tuntas.' : tes?.x ? `Nilai terbaik ${tes.n} · ${tes.x} kali mencoba${ok ? ' · lulus' : ` · perlu ${NILAI_LULUS_PPG}`}` : `${topik.tes.length} soal · lulus bila nilai ${NILAI_LULUS_PPG} ke atas`}
          </span>
        </span>
        {bisaTes ? <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" /> : <Lock className="h-4 w-4 shrink-0 text-slate-400" />}
      </button>
    </>
  );
}

/* ------------------------------------- Sesi ------------------------------------- */

function Judul({ ikon: Ikon, children }: { ikon: typeof BookOpen; children: ReactNode }) {
  return <h3 className="m-0 mb-2 mt-5 flex items-center gap-1.5 text-sm font-extrabold text-ink"><Ikon className="h-4 w-4 text-brand-600" />{children}</h3>;
}

function BlokView({ b }: { b: Blok }) {
  if (b.t === 'p') return <p className="m-0 mb-3 text-[15px] leading-relaxed text-slate-700"><Teks t={b.isi} /></p>;
  if (b.t === 'daftar') {
    const Tag = b.nomor ? 'ol' : 'ul';
    return (
      <div className="mb-3">
        {b.judul && <p className="m-0 mb-1.5 text-sm font-bold text-ink"><Teks t={b.judul} /></p>}
        <Tag className={cn('m-0 grid gap-1.5 pl-5 text-[15px] leading-relaxed text-slate-700', b.nomor ? 'list-decimal' : 'list-disc')}>
          {b.isi.map((x, i) => <li key={i}><Teks t={x} /></li>)}
        </Tag>
      </div>
    );
  }
  if (b.t === 'tabel') {
    return (
      <div className="mb-3">
        {b.judul && <p className="m-0 mb-1.5 text-sm font-bold text-ink"><Teks t={b.judul} /></p>}
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-left text-[13px] leading-snug">
            <thead className="bg-brand-50">
              <tr>{b.head.map((h, i) => <th key={i} className="border-b border-line px-2.5 py-2 font-bold text-ink">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="align-top odd:bg-white even:bg-slate-50/60">
                  {r.map((c, j) => <td key={j} className={cn('border-b border-slate-100 px-2.5 py-2 text-slate-700', j === 0 && 'font-semibold text-ink')}><Teks t={c} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  const gaya = {
    contoh: { cls: 'border-sky-200 bg-sky-50', ikon: Lightbulb, label: 'Contoh' },
    kasus: { cls: 'border-amber-200 bg-amber-50', ikon: AlertTriangle, label: 'Kasus' },
    kutipan: { cls: 'border-brand-200 bg-brand-50', ikon: Quote, label: 'Kutipan' },
    penting: { cls: 'border-gold bg-cream', ikon: Lightbulb, label: 'Penting' },
  }[b.jenis];
  const Ikon = gaya.ikon;
  return (
    <div className={cn('mb-3 rounded-2xl border p-3.5', gaya.cls)}>
      <p className="m-0 mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-ink"><Ikon className="h-3.5 w-3.5" />{b.judul || gaya.label}</p>
      <p className={cn('m-0 text-[14px] leading-relaxed text-slate-700', b.jenis === 'kutipan' && 'italic')}><Teks t={b.isi} /></p>
    </div>
  );
}

function LihatSesi({ data, topik, sesi, simpan, buka }: {
  data: ProgresPpg; topik: Topik; sesi: Sesi; simpan: (sesi: string, jawaban: string[], selesai: boolean) => Promise<void>; buka: (t: Tampil) => void;
}) {
  const i = topik.sesi.indexOf(sesi);
  const sudah = !!data.s[sesi.id]?.ok;
  const isian = sesi.tugas?.isian || [];
  const [jawab, setJawab] = useState<string[]>(() => isian.map((_, k) => data.s[sesi.id]?.j[k] || ''));
  const [tersimpan, setTersimpan] = useState<string[]>(jawab);
  const [cekBenar, setCekBenar] = useState<Set<number>>(() => new Set(sudah ? sesi.cek.map((_, k) => k) : []));
  const [kirim, setKirim] = useState(false);

  const berubah = jawab.some((j, k) => j !== tersimpan[k]);
  const tugasLengkap = jawab.every((j) => j.trim().length >= MIN_JAWABAN);
  const cekLengkap = cekBenar.size === sesi.cek.length;
  const berikut = topik.sesi[i + 1];

  const simpanDraf = async () => {
    if (!berubah) return;
    try { await simpan(sesi.id, jawab, false); setTersimpan(jawab); } catch (e) { toast.err((e as Error).message || 'Jawaban belum tersimpan.'); }
  };
  const tuntaskan = async () => {
    setKirim(true);
    try {
      await simpan(sesi.id, jawab, true);
      setTersimpan(jawab);
      toast.ok(berikut ? 'Sesi tuntas. Sesi berikutnya terbuka.' : 'Sesi tuntas. Tes akhir topik sudah terbuka.');
    } catch (e) { toast.err((e as Error).message || 'Sesi belum tersimpan.'); } finally { setKirim(false); }
  };

  return (
    <>
      <Kembali onClick={() => buka({ jenis: 'topik', id: topik.id })} label="Kembali ke daftar sesi" />
      <article className="rounded-[22px] border border-line bg-white p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white num">Sesi {i + 1}/7</span>
          <span className="rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-bold text-brand-800">{ALUR[sesi.alur].nama}</span>
          <span className="ml-auto flex items-center gap-1 text-[11px] text-slate-500"><Clock className="h-3 w-3" />±{sesi.menit} menit</span>
        </div>
        <h2 className="m-0 text-lg font-extrabold leading-snug text-ink">{sesi.judul}</h2>
        <p className="m-0 mt-1 text-xs text-slate-500">{ALUR[sesi.alur].arti}</p>

        <div className="mt-3 rounded-2xl bg-sand p-3">
          <p className="m-0 mb-1 text-xs font-bold text-slate-600">Tujuan sesi</p>
          <ul className="m-0 grid gap-1 pl-0">
            {sesi.tujuan.map((x) => <li key={x} className="flex gap-2 text-[13px] leading-snug text-slate-700"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" /><Teks t={x} /></li>)}
          </ul>
          {sesi.pemantik?.length ? (
            <>
              <p className="m-0 mb-1 mt-2.5 text-xs font-bold text-slate-600">Pertanyaan pemantik</p>
              <ul className="m-0 grid gap-1 pl-4 text-[13px] italic leading-snug text-slate-700">{sesi.pemantik.map((x) => <li key={x}><Teks t={x} /></li>)}</ul>
            </>
          ) : null}
        </div>

        <Judul ikon={BookOpen}>Materi</Judul>
        {sesi.bacaan.map((b, k) => <BlokView key={k} b={b} />)}

        <Judul ikon={ListChecks}>Poin kunci</Judul>
        <ul className="m-0 grid gap-1.5 pl-0">
          {sesi.poin.map((x) => <li key={x} className="flex gap-2 text-[14px] leading-snug text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><Teks t={x} /></li>)}
        </ul>

        {sesi.tugas && (
          <>
            <Judul ikon={NotebookPen}>Tugas Anda</Judul>
            <p className="m-0 mb-3 text-[14px] leading-relaxed text-slate-700"><Teks t={sesi.tugas.petunjuk} /></p>
            <div className="grid gap-3">
              {isian.map((q, k) => (
                <label key={k} className="block">
                  <span className="mb-1 block text-[13px] font-bold leading-snug text-ink">{k + 1}. <Teks t={q} /></span>
                  <Textarea rows={4} value={jawab[k]} onBlur={simpanDraf} placeholder="Tulis jawaban Anda…"
                    onChange={(e) => { const v = e.target.value; setJawab((a) => a.map((x, j) => (j === k ? v : x))); }} />
                  {jawab[k].trim().length < MIN_JAWABAN && <span className="mt-0.5 block text-[11px] text-slate-500">Minimal {MIN_JAWABAN} huruf.</span>}
                </label>
              ))}
            </div>
            <p className="m-0 mt-2 text-[11px] text-slate-500">{berubah ? 'Ada perubahan yang belum tersimpan. Jawaban tersimpan otomatis saat Anda pindah kotak.' : 'Jawaban tersimpan.'}</p>
          </>
        )}

        <Judul ikon={ClipboardCheck}>Cek pemahaman</Judul>
        <div className="grid gap-3">
          {sesi.cek.map((s, k) => (
            <SoalCek key={k} no={k + 1} soal={s} sudahBenar={cekBenar.has(k)} benar={() => setCekBenar((x) => new Set(x).add(k))} />
          ))}
        </div>

        <p className="m-0 mt-5 text-[11px] leading-snug text-slate-400">Sumber: {sesi.sumber}</p>
      </article>

      <div className="mt-3 rounded-[22px] border border-line bg-white p-4">
        {sudah ? (
          <p className="m-0 mb-3 flex items-center gap-2 text-sm font-bold text-emerald-700"><CheckCircle2 className="h-5 w-5" /> Sesi ini sudah tuntas.</p>
        ) : (
          <>
            <ul className="m-0 mb-3 grid gap-1 pl-0 text-[13px]">
              {sesi.tugas && <Syarat ok={tugasLengkap}>Semua jawaban tugas terisi</Syarat>}
              <Syarat ok={cekLengkap}>Cek pemahaman dijawab benar ({cekBenar.size}/{sesi.cek.length})</Syarat>
            </ul>
            <button type="button" onClick={tuntaskan} disabled={kirim || !tugasLengkap || !cekLengkap}
              className="mb-2 h-12 w-full rounded-2xl bg-ink text-sm font-extrabold text-white disabled:opacity-40">
              {kirim ? 'Menyimpan…' : 'Tuntaskan sesi ini'}
            </button>
          </>
        )}
        {(sudah || data.s[sesi.id]?.ok) && (
          berikut ? (
            <button type="button" onClick={() => buka({ jenis: 'sesi', id: berikut.id })} className="flex h-12 w-full items-center justify-center gap-1 rounded-2xl bg-gold text-sm font-extrabold text-ink">
              Lanjut ke Sesi {i + 2}: {ALUR[berikut.alur].nama} <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" onClick={() => buka({ jenis: 'tes', id: topik.id })} className="flex h-12 w-full items-center justify-center gap-1 rounded-2xl bg-gold text-sm font-extrabold text-ink">
              Kerjakan tes akhir topik <ChevronRight className="h-4 w-4" />
            </button>
          )
        )}
      </div>
    </>
  );
}

function Syarat({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className={cn('flex items-center gap-2', ok ? 'text-emerald-700' : 'text-slate-500')}>
      {ok ? <CheckCircle2 className="h-4 w-4" /> : <span className="h-4 w-4 rounded-full border-2 border-slate-300" />} {children}
    </li>
  );
}

/** Satu soal cek pemahaman: pilih jawaban, lihat penjelasan; bila salah bisa dicoba lagi. */
function SoalCek({ no, soal, sudahBenar, benar }: { no: number; soal: Soal; sudahBenar: boolean; benar: () => void }) {
  const [putaran, setPutaran] = useState(0);
  const pilihan = useMemo(() => acak(soal.opts), [soal, putaran]); // eslint-disable-line react-hooks/exhaustive-deps
  const [jawab, setJawab] = useState<string | null>(sudahBenar ? soal.opts[0] : null);
  const pilih = (o: string) => { if (jawab) return; setJawab(o); if (o === soal.opts[0]) benar(); };
  const ok = jawab === soal.opts[0];
  return (
    <div className="rounded-2xl border border-line p-3">
      <p className="m-0 mb-2 text-[14px] font-bold leading-snug text-ink">{no}. <Teks t={soal.q} /></p>
      <div className="grid gap-1.5">
        {pilihan.map((o) => {
          const kunci = o === soal.opts[0];
          return (
            <button key={o} type="button" onClick={() => pilih(o)} disabled={!!jawab}
              className={cn('rounded-xl border px-3 py-2 text-left text-[14px] leading-snug text-ink',
                !jawab && 'border-line hover:bg-slate-50',
                jawab && kunci && ok && 'border-emerald-300 bg-emerald-50',
                jawab && o === jawab && !ok && 'border-rose-300 bg-rose-50',
                jawab && !(o === jawab) && !(kunci && ok) && 'border-line opacity-60')}>
              <Teks t={o} />
            </button>
          );
        })}
      </div>
      {jawab && (ok ? (
        <p className="m-0 mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-[13px] leading-relaxed text-emerald-800"><b>Benar.</b> {soal.why && <Teks t={soal.why} />}</p>
      ) : (
        <div className="mt-2 flex items-center gap-2">
          <p className="m-0 flex-1 text-[13px] font-semibold text-rose-700">Belum tepat. Baca lagi materinya, lalu coba lagi.</p>
          <button type="button" onClick={() => { setJawab(null); setPutaran((x) => x + 1); }} className="h-9 shrink-0 rounded-xl bg-ink px-3 text-sm font-bold text-white">Coba lagi</button>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------- Tes ------------------------------------- */

function TesTopik({ data, topik, catat, buka }: { data: ProgresPpg; topik: Topik; catat: (topik: string, nilai: number) => void; buka: (t: Tampil) => void }) {
  const [putaran, setPutaran] = useState(0);
  const daftar = useMemo(() => acak(topik.tes).map((s) => ({ ...s, pilihan: acak(s.opts), benar: s.opts[0] })), [topik, putaran]); // eslint-disable-line react-hooks/exhaustive-deps
  const [no, setNo] = useState(0);
  const [jawab, setJawab] = useState<string | null>(null);
  const [skor, setSkor] = useState(0);
  const terbaik = data.t[topik.id]?.x ? data.t[topik.id].n : null;
  const s = daftar[no];
  const habis = no >= daftar.length;
  const nilai = persen(skor, daftar.length);
  const idx = SEMUA_TOPIK.indexOf(topik);
  const topikBerikut = SEMUA_TOPIK[idx + 1];

  const pilih = (o: string) => { if (!s || jawab) return; setJawab(o); if (o === s.benar) setSkor((x) => x + 1); };
  const lanjut = () => {
    setJawab(null);
    if (no + 1 >= daftar.length) catat(topik.id, persen(skor, daftar.length));
    setNo((n) => n + 1);
    window.scrollTo({ top: 0 });
  };
  const ulangi = () => { setPutaran((x) => x + 1); setNo(0); setSkor(0); setJawab(null); };

  if (habis) {
    const lulus = nilai >= NILAI_LULUS_PPG;
    return (
      <>
        <Kembali onClick={() => buka({ jenis: 'topik', id: topik.id })} label="Kembali ke daftar sesi" />
        <div className="flex flex-col items-center gap-3 rounded-[22px] border border-line bg-white p-6 text-center">
          <span className={cn('flex h-14 w-14 items-center justify-center rounded-full', lulus ? 'bg-emerald-50 text-emerald-600' : 'bg-cream text-gold-deep')}>
            {lulus ? <Award className="h-7 w-7" /> : <BookOpen className="h-7 w-7" />}
          </span>
          <p className="m-0 text-3xl font-extrabold text-ink num">{nilai}</p>
          <p className="m-0 text-sm text-slate-600">{skor} dari {daftar.length} benar. {lulus
            ? (topikBerikut ? 'Topik ini lulus dan topik berikutnya sudah terbuka, bārakallāhu fīk!' : 'Seluruh modul tuntas, bārakallāhu fīk!')
            : `Belum mencapai ${NILAI_LULUS_PPG}. Baca lagi poin kunci tiap sesi lalu coba sekali lagi.`}</p>
          <p className="m-0 text-xs text-slate-500">Nilai terbaik: {Math.max(nilai, terbaik ?? 0)}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={ulangi} className="h-11 rounded-2xl border border-line px-4 text-sm font-extrabold text-ink">Coba lagi</button>
            {lulus && topikBerikut ? (
              <button type="button" onClick={() => buka({ jenis: 'topik', id: topikBerikut.id })} className="h-11 rounded-2xl bg-ink px-4 text-sm font-extrabold text-white">Ke topik berikutnya</button>
            ) : (
              <button type="button" onClick={() => buka({ jenis: lulus ? 'beranda' : 'topik', id: topik.id } as Tampil)} className="h-11 rounded-2xl bg-ink px-4 text-sm font-extrabold text-white">{lulus ? 'Ke daftar modul' : 'Ke daftar sesi'}</button>
            )}
          </div>
        </div>
      </>
    );
  }

  const benar = jawab === s.benar;
  return (
    <>
      <Kembali onClick={() => buka({ jenis: 'topik', id: topik.id })} label="Keluar dari tes" />
      <div className="rounded-[22px] border border-line bg-white p-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span className="truncate">Tes akhir · {topik.judul}</span><span className="shrink-0 num">{no + 1}/{daftar.length}{terbaik != null ? ` · terbaik ${terbaik}` : ''}</span>
        </div>
        <div className="mb-3"><Batang nilai={persen(no, daftar.length)} /></div>
        <p className="m-0 mb-3 text-[16px] font-extrabold leading-snug text-ink"><Teks t={s.q} /></p>
        <div className="grid gap-2">
          {s.pilihan.map((o) => {
            const ok = o === s.benar;
            const dipilih = jawab === o;
            return (
              <button key={o} type="button" onClick={() => pilih(o)} disabled={!!jawab}
                className={cn('rounded-2xl border px-3.5 py-2.5 text-left text-[15px] leading-snug text-ink transition-colors',
                  !jawab && 'border-line hover:bg-slate-50',
                  jawab && ok && 'border-emerald-300 bg-emerald-50',
                  jawab && dipilih && !ok && 'border-rose-300 bg-rose-50',
                  jawab && !ok && !dipilih && 'border-line opacity-60')}>
                <Teks t={o} />
              </button>
            );
          })}
        </div>
        {jawab && (
          <div className="mt-3">
            {s.why && <p className="m-0 mb-2 rounded-xl bg-sand px-3 py-2 text-[13px] leading-relaxed text-slate-700"><Teks t={s.why} /></p>}
            <div className="flex items-center gap-2">
              <p className={cn('m-0 flex-1 text-sm font-bold', benar ? 'text-emerald-700' : 'text-rose-700')}>{benar ? 'Benar!' : 'Belum tepat. Jawaban benar ditandai hijau.'}</p>
              <button type="button" onClick={lanjut} className="inline-flex h-9 items-center gap-1 rounded-xl bg-ink px-3.5 text-sm font-bold text-white">
                {no + 1 >= daftar.length ? 'Lihat hasil' : 'Lanjut'} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* --------------------------------- Progres guru --------------------------------- */

type PegawaiPpg = { id: string; nama: string; jenis: string; terakhir: string; sesi: string[]; tes: Record<string, { n: number; x: number }> };

function ProgresGuru() {
  const [data, setData] = useState<PegawaiPpg[] | null>(null);
  const [gagal, setGagal] = useState(false);
  const [cari, setCari] = useState('');
  const [urut, setUrut] = useState<'progres' | 'terakhir' | 'nama'>('progres');
  const [detail, setDetail] = useState<PegawaiPpg | null>(null);

  useEffect(() => { api<{ pegawai: PegawaiPpg[] }>('/ppg/progres').then((r) => setData(r.pegawai)).catch(() => setGagal(true)); }, []);

  const lulus = (p: PegawaiPpg) => SEMUA_TOPIK.filter((t) => (p.tes[t.id]?.n ?? -1) >= NILAI_LULUS_PPG && (p.tes[t.id]?.x ?? 0) > 0).length;
  const baris = useMemo(() => {
    const q = cari.trim().toLowerCase();
    const b = (data || []).filter((p) => !q || p.nama.toLowerCase().includes(q));
    if (urut === 'nama') b.sort((x, y) => x.nama.localeCompare(y.nama, 'id'));
    else if (urut === 'terakhir') b.sort((x, y) => y.terakhir.localeCompare(x.terakhir));
    else b.sort((x, y) => y.sesi.length - x.sesi.length || x.nama.localeCompare(y.nama, 'id'));
    return b;
  }, [data, cari, urut]);

  if (!data) return <Card>{gagal ? <Empty>Progres belum bisa dimuat. Coba buka lagi sebentar lagi.</Empty> : <Spinner label="Memuat progres guru…" />}</Card>;

  const mulai = data.filter((p) => p.terakhir).length;
  const rata = persen(data.reduce((a, p) => a + p.sesi.length, 0), SEMUA_SESI.length * Math.max(1, data.length));
  /** Posisi belajar saat ini: topik pertama yang belum lulus. */
  const posisi = (p: PegawaiPpg) => {
    if (!p.terakhir) return 'Belum mulai';
    const t = SEMUA_TOPIK.find((x) => !((p.tes[x.id]?.n ?? -1) >= NILAI_LULUS_PPG && (p.tes[x.id]?.x ?? 0) > 0));
    return t ? `Topik ${SEMUA_TOPIK.indexOf(t) + 1}: ${t.judul}` : 'Semua modul tuntas';
  };

  return (
    <div>
      <div className="mb-4 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gold" />
          <p className="m-0 text-sm font-bold">{mulai} dari {data.length} pegawai sudah mulai belajar</p>
        </div>
        <p className="m-0 mt-0.5 text-xs text-sub">{MODUL.length} modul, {SEMUA_TOPIK.length} topik, {SEMUA_SESI.length} sesi</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-white/5 px-2 py-2"><div className="text-lg font-extrabold num">{rata}%</div><div className="text-[11px] text-sub">Rata-rata sesi tuntas</div></div>
          <div className="rounded-xl bg-white/5 px-2 py-2"><div className="text-lg font-extrabold num">{data.filter((p) => lulus(p) > 0).length}</div><div className="text-[11px] text-sub">Pegawai lulus ≥1 topik</div></div>
        </div>
      </div>

      <div className="mb-3 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari nama pegawai" className="pl-9" />
        </div>
        <Select value={urut} onChange={(e) => setUrut(e.target.value as typeof urut)} className="w-auto">
          <option value="progres">Progres terbanyak</option>
          <option value="terakhir">Terakhir belajar</option>
          <option value="nama">Nama A–Z</option>
        </Select>
      </div>

      {baris.length === 0 ? <Card><Empty>Tidak ada pegawai yang cocok.</Empty></Card> : (
        <ul className="grid gap-2 md:grid-cols-2">
          {baris.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => setDetail(p)} className="w-full rounded-[18px] border border-line bg-white p-3 text-left hover:bg-slate-50 active:scale-[0.99]">
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-sm font-bold text-ink">{p.nama}</p>
                    <p className="m-0 text-[11px] text-slate-500">{p.jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru'}{p.terakhir ? ` · terakhir ${tglWita(p.terakhir)}` : ' · belum mulai belajar'}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                </div>
                <div className="mb-1 mt-2 flex justify-between text-[11px] text-slate-600"><span className="truncate pr-2">{posisi(p)}</span><b className="shrink-0 num">{p.sesi.length}/{SEMUA_SESI.length} sesi · {lulus(p)} topik</b></div>
                <Batang nilai={persen(p.sesi.length, SEMUA_SESI.length)} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!detail} onClose={() => setDetail(null)} wide title={detail ? `Progres Belajar Guru · ${detail.nama}` : ''}>
        {detail && <DetailPegawai p={detail} />}
      </Modal>
    </div>
  );
}

/** Rincian satu pegawai: progres per topik dan jawaban tugasnya. */
function DetailPegawai({ p }: { p: PegawaiPpg }) {
  const [d, setD] = useState<ProgresPpg | null>(null);
  const [gagal, setGagal] = useState(false);
  const [buka, setBuka] = useState<string | null>(null);
  useEffect(() => { api<ProgresPpg>(`/ppg/progres/${encodeURIComponent(p.id)}`).then(setD).catch(() => { setGagal(true); setD(KOSONG()); }); }, [p.id]);
  if (!d) return <Spinner label="Memuat rincian…" />;
  return (
    <div className="grid gap-4">
      {gagal && <p className="m-0 text-xs text-rose-700">Jawaban tugas belum bisa dimuat.</p>}
      {MODUL.map((m) => (
        <div key={m.id}>
          <p className="m-0 mb-1 text-sm font-extrabold text-ink">{m.kode}: {m.judul}</p>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
            {m.topik.map((t) => {
              const n = sesiTuntas(d, t);
              const tes = d.t[t.id];
              const adaJawaban = t.sesi.some((s) => d.s[s.id]?.j.some((j) => j.trim()));
              return (
                <li key={t.id} className="px-3 py-2">
                  <button type="button" disabled={!adaJawaban} onClick={() => setBuka(buka === t.id ? null : t.id)} className="w-full text-left">
                    <div className="mb-1 flex justify-between gap-2 text-xs">
                      <span className="text-slate-700">{t.judul}{tes?.x ? ` · tes ${tes.n}${tes.n >= NILAI_LULUS_PPG ? ' (lulus)' : ''}` : ''}</span>
                      <b className="shrink-0 num text-ink">{n}/7</b>
                    </div>
                    <Batang nilai={persen(n, 7)} />
                    {adaJawaban && <span className="mt-1 block text-[11px] font-bold text-brand-700">{buka === t.id ? 'Tutup jawaban tugas' : 'Lihat jawaban tugas'}</span>}
                  </button>
                  {buka === t.id && (
                    <div className="mt-2 grid gap-3">
                      {t.sesi.filter((s) => d.s[s.id]?.j.some((j) => j.trim())).map((s) => (
                        <div key={s.id} className="rounded-xl bg-sand p-2.5">
                          <p className="m-0 text-[11px] font-bold uppercase tracking-wide text-brand-500">Sesi {t.sesi.indexOf(s) + 1} · {ALUR[s.alur].nama}{d.s[s.id]?.at ? ` · ${tglWita(d.s[s.id].at!)}` : ''}</p>
                          <p className="m-0 mb-1.5 text-xs font-bold text-ink">{s.judul}</p>
                          {s.tugas?.isian.map((q, k) => (
                            <div key={k} className="mb-1.5">
                              <p className="m-0 text-[11px] font-semibold text-slate-600">{k + 1}. {q.replace(/\*\*/g, '')}</p>
                              <p className="m-0 whitespace-pre-wrap text-[13px] leading-snug text-ink">{d.s[s.id]?.j[k]?.trim() || '—'}</p>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
