import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  MonitorPlay, Play, ExternalLink, RefreshCw, CheckCircle2, AlertTriangle, BookOpenText, HeartHandshake, ChevronLeft, ChevronRight, ListVideo, Check,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Button, Card, Empty, Modal, PageHeader, Spinner, cn, fmtWaktu } from '../components/ui';

type Video = { id: string; judul: string; detik: number | null; terbit: string | null; ditonton: number | null };
type Kategori = { id: string; judul: string; kitab: string; pemateri: string; deskripsi: string; playlistId: string; videos: Video[] };
type Sumber = { kategori: string; ok: boolean; pesan: string };
type Resp = { kategori: Kategori[]; diperbarui: string | null; sumber: Sumber[] };
/** Video dengan nomor bagian: bagian 1 = video paling awal di playlist. */
type Item = Video & { bagian: number };

const GAYA: Record<string, { icon: typeof BookOpenText; kotak: string; teks: string }> = {
  'tarbiyatul-aulad': { icon: HeartHandshake, kotak: 'bg-cream', teks: 'text-gold-deep' },
  'manhaj-salaf': { icon: BookOpenText, kotak: 'bg-brand-100', teks: 'text-brand-800' },
};
const gaya = (id: string) => GAYA[id] || GAYA['manhaj-salaf'];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const tontonUrl = (id: string, playlistId?: string) => `https://www.youtube.com/watch?v=${id}${playlistId ? `&list=${playlistId}` : ''}`;
const tglWita = (t: string) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' });

/** 4124 → "1 j 8 mnt", 3000 → "50 mnt", 26 → "26 dtk". */
function durasi(detik: number | null) {
  if (detik == null) return '';
  if (detik < 60) return `${detik} dtk`;
  const j = Math.floor(detik / 3600);
  const m = Math.round((detik % 3600) / 60);
  return j ? `${j} j${m ? ` ${m} mnt` : ''}` : `${m} mnt`;
}
function totalJam(videos: Video[]) {
  const s = videos.reduce((a, v) => a + (v.detik || 0), 0);
  return s >= 3600 ? `±${Math.round(s / 3600)} jam` : `±${Math.round(s / 60)} mnt`;
}

/* Tanda "sudah ditonton" disimpan di perangkat ini saja (tanpa tabel baru). */
const kunciTonton = (userId: string) => `sdm_kajian_ditonton_${userId}`;
function bacaTonton(userId: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(kunciTonton(userId)) || '[]')); } catch { return new Set(); }
}

/** Menu Kajian: video kajian IQIS TV per kategori (playlist), diputar langsung di aplikasi. */
export default function KajianPage() {
  const { user, can } = useApp();
  const kelola = can('info.manage');
  const [data, setData] = useState<Resp | null>(null);
  const [gagal, setGagal] = useState(false);
  const [aktif, setAktif] = useState('');
  const [urut, setUrut] = useState<'awal' | 'terbaru'>('awal');
  const [putar, setPutar] = useState<{ kat: Kategori; item: Item } | null>(null);
  const [tonton, setTonton] = useState(() => bacaTonton(user.id));
  const [segar, setSegar] = useState(false);

  const load = useCallback((paksa = false) => api<Resp>(`/kajian${paksa ? '?segar=1' : ''}`)
    .then((r) => { setData(r); setGagal(false); setAktif((a) => a || r.kategori[0]?.id || ''); })
    .catch(() => setGagal(true)), []);
  useEffect(() => { load(); }, [load]);

  const kat = data?.kategori.find((k) => k.id === aktif) || data?.kategori[0];
  /** Server mengirim urutan playlist (terbaru di atas); bagian 1 = paling awal. */
  const items: Item[] = useMemo(() => {
    const v = kat?.videos || [];
    const bernomor = v.map((x, i) => ({ ...x, bagian: v.length - i }));
    return urut === 'awal' ? [...bernomor].reverse() : bernomor;
  }, [kat, urut]);
  const terbaru = items.reduce<Item | undefined>((a, b) => (!a || b.bagian > a.bagian ? b : a), undefined);
  const pertama = items.find((i) => i.bagian === 1);

  const buka = (item: Item) => {
    if (!kat) return;
    setPutar({ kat, item });
    const s = new Set(tonton); s.add(item.id);
    setTonton(s);
    try { localStorage.setItem(kunciTonton(user.id), JSON.stringify([...s])); } catch { /* penyimpanan penuh/dimatikan */ }
  };
  const geser = (arah: 1 | -1) => {
    if (!putar) return;
    const n = putar.item.bagian + arah;
    const v = putar.kat.videos;
    const idx = v.length - n;
    if (idx >= 0 && idx < v.length) buka({ ...v[idx], bagian: n });
  };
  const perbarui = async () => { setSegar(true); await load(true); setSegar(false); };

  return (
    <div>
      <PageHeader icon={MonitorPlay} kicker="Lainnya" title="Kajian IQIS TV"
        desc="Kajian ilmiah dari kanal YouTube resmi sekolah, IQIS TV. Pilih kategori, lalu ketuk video untuk menonton."
        actions={kelola ? <Button variant="secondary" loading={segar} onClick={perbarui}><RefreshCw className="w-4 h-4" /> Perbarui</Button> : undefined} />

      {!data ? (
        <Card>{gagal ? <Empty>Daftar kajian belum bisa dimuat. Periksa koneksi lalu buka lagi menu ini.</Empty> : <Spinner label="Memuat daftar kajian…" />}</Card>
      ) : (
        <>
          {/* Kategori */}
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            {data.kategori.map((k) => {
              const g = gaya(k.id);
              const on = kat?.id === k.id;
              return (
                <button key={k.id} type="button" onClick={() => setAktif(k.id)} aria-pressed={on}
                  className={cn('flex min-w-0 items-center gap-2.5 rounded-[18px] border p-3 text-left transition-colors active:scale-[0.98]',
                    on ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                  <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px]', on ? 'bg-white/10' : g.kotak)}>
                    <g.icon className={cn('h-5 w-5', on ? 'text-gold' : g.teks)} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-bold leading-tight">{k.judul}</span>
                    <span className={cn('block text-xs', on ? 'text-sub' : 'text-slate-500')}>{k.videos.length} video · {totalJam(k.videos)}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {kat && (
            <>
              {/* Sampul kategori */}
              <div className="relative mb-4 overflow-hidden rounded-[22px] bg-ink p-5 text-white">
                <MonitorPlay aria-hidden className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 text-white opacity-[0.06]" />
                <p className="relative m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Kategori kajian</p>
                <h2 className="relative m-0 mt-1.5 text-xl font-extrabold leading-snug">{kat.judul}</h2>
                <p className="relative m-0 mt-1 text-sm text-sub">{kat.deskripsi}</p>
                <dl className="relative mt-3 grid gap-1 text-xs">
                  <div className="flex gap-2"><dt className="w-16 shrink-0 text-sub">Kitab</dt><dd className="m-0 min-w-0 font-semibold">{kat.kitab}</dd></div>
                  <div className="flex gap-2"><dt className="w-16 shrink-0 text-sub">Pemateri</dt><dd className="m-0 min-w-0 font-semibold">{kat.pemateri}</dd></div>
                </dl>
                <div className="relative mt-4 flex flex-wrap gap-2 border-t border-ink-line pt-3">
                  {terbaru && (
                    <button type="button" onClick={() => buka(terbaru)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gold px-3 py-2 text-xs font-extrabold text-ink active:scale-[0.98]">
                      <Play className="h-3.5 w-3.5 fill-current" /> Putar terbaru (bagian {terbaru.bagian})
                    </button>
                  )}
                  {pertama && items.length > 1 && (
                    <button type="button" onClick={() => buka(pertama)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-ink-edge px-3 py-2 text-xs font-bold text-white active:scale-[0.98]">
                      Mulai dari bagian 1
                    </button>
                  )}
                  <a href={`https://www.youtube.com/playlist?list=${kat.playlistId}`} target="_blank" rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 self-center text-xs font-bold text-gold">
                    Playlist di YouTube <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Urutan */}
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <p className="m-0 flex items-center gap-1.5 text-sm font-semibold text-ink"><ListVideo className="h-4 w-4 text-brand-700" /> Semua video ({items.length})</p>
                <div className="flex rounded-xl border border-line bg-white p-0.5 text-xs font-semibold">
                  {([['awal', 'Dari awal'], ['terbaru', 'Terbaru']] as const).map(([v, l]) => (
                    <button key={v} type="button" onClick={() => setUrut(v)} aria-pressed={urut === v}
                      className={cn('rounded-[10px] px-2.5 py-1', urut === v ? 'bg-ink text-white' : 'text-slate-600')}>{l}</button>
                  ))}
                </div>
              </div>

              {items.length === 0 ? <Card><Empty>Belum ada video di kategori ini.</Empty></Card> : (
                <ul className="grid gap-2.5 md:grid-cols-2">
                  {items.map((v) => (
                    <li key={v.id}>
                      <button type="button" onClick={() => buka(v)}
                        className="flex w-full min-w-0 gap-3 rounded-[18px] border border-line bg-white p-2.5 text-left transition-colors hover:bg-slate-50 active:scale-[0.99]">
                        <span className="relative block w-32 shrink-0 overflow-hidden rounded-xl bg-slate-200 aspect-video sm:w-40">
                          <img src={thumb(v.id)} alt="" loading="lazy" className="h-full w-full object-cover" />
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/70"><Play className="h-4 w-4 fill-white text-white" /></span>
                          </span>
                          {v.detik != null && (
                            <span className="absolute bottom-1 right-1 rounded-md bg-ink/85 px-1.5 py-0.5 text-[10px] font-bold text-white">{durasi(v.detik)}</span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1 py-0.5">
                          <span className="flex items-center gap-1.5">
                            <span className="text-[13px] font-extrabold text-ink">Bagian {v.bagian}</span>
                            {v.bagian === terbaru?.bagian && <span className="rounded-md bg-gold px-1.5 py-0.5 text-[10px] font-extrabold text-ink">Terbaru</span>}
                            {tonton.has(v.id) && <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700"><Check className="h-3 w-3" /> Ditonton</span>}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-slate-600 line-clamp-2 break-words">{v.judul}</span>
                          <span className="mt-1 block text-[11px] text-slate-500">
                            {[v.terbit && tglWita(v.terbit), v.ditonton != null && `${v.ditonton.toLocaleString('id-ID')} kali ditonton`].filter(Boolean).join(' · ')}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {kelola && data.sumber.length > 0 && (
            <Card className="mt-5" title="Sumber video (hanya terlihat Kepala Sekolah)">
              <ul className="divide-y divide-slate-100 text-sm">
                {data.sumber.map((s) => (
                  <li key={s.kategori} className="flex items-start gap-2 px-4 py-2.5">
                    {s.ok ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />}
                    <div className="min-w-0"><span className="font-medium">{s.kategori}</span><span className="text-slate-500">: {s.pesan}</span></div>
                  </li>
                ))}
              </ul>
              {data.diperbarui && <p className="px-4 pb-3 text-xs text-slate-500">Terakhir dibaca {fmtWaktu(data.diperbarui)}. Daftar dibaca ulang dari YouTube paling sering sekali per jam.</p>}
            </Card>
          )}
        </>
      )}

      <Modal open={!!putar} onClose={() => setPutar(null)} wide
        title={putar ? `${putar.kat.judul} · Bagian ${putar.item.bagian}` : ''}
        footer={putar && (
          <>
            <Button variant="secondary" disabled={putar.item.bagian <= 1} onClick={() => geser(-1)}><ChevronLeft className="w-4 h-4" /> Sebelumnya</Button>
            <Button variant="secondary" disabled={putar.item.bagian >= putar.kat.videos.length} onClick={() => geser(1)}>Berikutnya <ChevronRight className="w-4 h-4" /></Button>
            <a href={tontonUrl(putar.item.id, putar.kat.playlistId)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-800">
              <ExternalLink className="w-4 h-4" /> Buka di YouTube
            </a>
          </>
        )}>
        {putar && (
          <div>
            <div className="relative -mx-5 -mt-5 mb-3 aspect-video bg-black sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-xl">
              <iframe key={putar.item.id} className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${putar.item.id}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
                title={putar.item.judul} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
            <p className="m-0 text-sm font-semibold text-slate-800 break-words">{putar.item.judul}</p>
            <p className="m-0 mt-1 text-xs text-slate-500">
              {[putar.kat.pemateri, putar.item.terbit && tglWita(putar.item.terbit), durasi(putar.item.detik)].filter(Boolean).join(' · ')}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
