import { useCallback, useEffect, useState } from 'react';
import {
  Clapperboard, Play, RefreshCw, CheckCircle2, AlertTriangle, Wrench, Landmark, GraduationCap, Sparkles, ChevronLeft, ChevronRight, ListVideo, Check, BarChart3,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Modal, PageHeader, Spinner, cn, fmtWaktu } from '../components/ui';
import PemutarKajian from '../components/PemutarKajian';
import ProgresKajian, { WARNA_TONTON } from '../components/ProgresKajian';
import { LABEL_TONTON, type StatusTonton } from '../shared/kajian';

type Video = { id: string; judul: string; detik: number | null; terbit: string | null; ditonton: number | null };
type Kanal = { id: string; judul: string; lembaga: string; deskripsi: string; videos: Video[] };
type Sumber = { kategori: string; ok: boolean; pesan: string };
type Resp = { kategori: Kanal[]; diperbarui: string | null; sumber: Sumber[]; saya?: Record<string, { status: StatusTonton; persen: number }> };

const GAYA: Record<string, { icon: typeof Wrench; kotak: string; teks: string }> = {
  'resmi-dit-smk': { icon: Wrench, kotak: 'bg-brand-100', teks: 'text-brand-800' },
  'resmi-kemendikdasmen': { icon: Landmark, kotak: 'bg-cream', teks: 'text-gold-deep' },
  'resmi-gtk': { icon: GraduationCap, kotak: 'bg-sky-100', teks: 'text-sky-800' },
  'resmi-cerdas-berkarakter': { icon: Sparkles, kotak: 'bg-emerald-100', teks: 'text-emerald-800' },
};
const gaya = (id: string) => GAYA[id] || GAYA['resmi-kemendikdasmen'];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const tglWita = (t: string) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' });
function durasi(detik: number | null) {
  if (detik == null) return '';
  if (detik < 60) return `${detik} dtk`;
  const j = Math.floor(detik / 3600);
  const m = Math.round((detik % 3600) / 60);
  return j ? `${j} j${m ? ` ${m} mnt` : ''}` : `${m} mnt`;
}

/** Menu Video Resmi: video terbaru dari kanal YouTube resmi Kemendikdasmen, satu kategori per kanal. */
export default function VideoResmiPage() {
  const { can } = useApp();
  const kelola = can('info.manage');
  const pantau = can('kajian.pantau');
  const [tab, setTab] = useState<'video' | 'progres'>('video');
  const [data, setData] = useState<Resp | null>(null);
  const [gagal, setGagal] = useState(false);
  const [aktif, setAktif] = useState('');
  const [putar, setPutar] = useState<{ kanal: Kanal; idx: number } | null>(null);
  const [segar, setSegar] = useState(false);

  const load = useCallback((paksa = false) => api<Resp>(`/video-resmi${paksa ? '?segar=1' : ''}`)
    .then((r) => { setData(r); setGagal(false); setAktif((a) => a || r.kategori[0]?.id || ''); })
    .catch(() => setGagal(true)), []);
  useEffect(() => { load(); }, [load]);

  const kanal = data?.kategori.find((k) => k.id === aktif) || data?.kategori[0];
  const videos = kanal?.videos || [];
  const tutup = useCallback(() => { setPutar(null); setTimeout(() => load(), 800); }, [load]);
  const perbarui = async () => { setSegar(true); await load(true); setSegar(false); };
  const sedang = putar ? putar.kanal.videos[putar.idx] : null;

  return (
    <div>
      <PageHeader icon={Clapperboard} kicker="Lainnya" title="Video Resmi"
        desc="Video terbaru dari kanal YouTube resmi Kemendikdasmen. Pilih kanal, lalu ketuk video untuk menonton."
        actions={kelola && tab === 'video' ? <Button variant="secondary" loading={segar} onClick={perbarui}><RefreshCw className="w-4 h-4" /> Perbarui</Button> : undefined} />

      {pantau && (
        <div className="mb-4 flex rounded-2xl border border-line bg-white p-1 text-sm font-semibold">
          {([['video', 'Video resmi', Clapperboard], ['progres', 'Progres pegawai', BarChart3]] as const).map(([v, l, Ikon]) => (
            <button key={v} type="button" onClick={() => setTab(v)} aria-pressed={tab === v}
              className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2', tab === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-50')}>
              <Ikon className="h-4 w-4" /> {l}
            </button>
          ))}
        </div>
      )}

      {pantau && tab === 'progres' ? <ProgresKajian menu="resmi" /> : !data ? (
        <Card>{gagal ? <Empty>Daftar video belum bisa dimuat. Periksa koneksi lalu buka lagi menu ini.</Empty> : <Spinner label="Memuat video resmi…" />}</Card>
      ) : (
        <>
          {/* Kanal */}
          <div className="grid grid-cols-2 auto-rows-fr gap-2.5 mb-4 lg:grid-cols-4">
            {data.kategori.map((k) => {
              const g = gaya(k.id);
              const on = kanal?.id === k.id;
              return (
                <button key={k.id} type="button" onClick={() => setAktif(k.id)} aria-pressed={on}
                  className={cn('flex h-full min-w-0 flex-col items-start gap-2.5 rounded-[18px] border p-3.5 text-left transition-colors active:scale-[0.98]',
                    on ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                  <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px]', on ? 'bg-white/10' : g.kotak)}>
                    <g.icon className={cn('h-5 w-5', on ? 'text-gold' : g.teks)} />
                  </span>
                  <span className="w-full min-w-0">
                    <span className="block text-sm font-bold leading-snug break-words line-clamp-2">{k.judul}</span>
                    <span className={cn('mt-0.5 block text-xs', on ? 'text-sub' : 'text-slate-500')}>{k.videos.length} video terbaru</span>
                  </span>
                </button>
              );
            })}
          </div>

          {kanal && (
            <>
              {/* Sampul kanal */}
              <div className="relative mb-4 overflow-hidden rounded-[22px] bg-ink p-5 text-white">
                <Clapperboard aria-hidden className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 text-white opacity-[0.06]" />
                <p className="relative m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Kanal resmi</p>
                <h2 className="relative m-0 mt-1.5 text-xl font-extrabold leading-snug">{kanal.judul}</h2>
                <p className="relative m-0 mt-0.5 text-xs font-semibold text-sub">{kanal.lembaga}</p>
                <p className="relative m-0 mt-2 text-sm text-sub">{kanal.deskripsi}</p>
                {videos.length > 0 && (
                  <div className="relative mt-4 border-t border-ink-line pt-3">
                    <button type="button" onClick={() => setPutar({ kanal, idx: 0 })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gold px-3 py-2 text-xs font-extrabold text-ink active:scale-[0.98]">
                      <Play className="h-3.5 w-3.5 fill-current" /> Putar video terbaru
                    </button>
                  </div>
                )}
              </div>

              <p className="m-0 mb-3 flex items-center gap-1.5 px-1 text-sm font-semibold text-ink"><ListVideo className="h-4 w-4 text-brand-700" /> Video terbaru ({videos.length})</p>

              {videos.length === 0 ? <Card><Empty>Daftar video kanal ini belum bisa dibaca. Coba buka lagi nanti.</Empty></Card> : (
                <ul className="grid gap-2.5 md:grid-cols-2">
                  {videos.map((v, i) => (
                    <li key={v.id}>
                      <button type="button" onClick={() => setPutar({ kanal, idx: i })}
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
                          <span className="block text-[13px] font-bold leading-snug text-ink line-clamp-2 break-words">{v.judul}</span>
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            {i === 0 && <span className="rounded-md bg-gold px-1.5 py-0.5 text-[10px] font-extrabold text-ink">Terbaru</span>}
                            {data.saya?.[v.id] && (
                              <Badge color={WARNA_TONTON[data.saya[v.id].status].badge} className="text-[10px]">
                                {data.saya[v.id].status === 'full' && <Check className="h-3 w-3" />}
                                {LABEL_TONTON[data.saya[v.id].status]} · {data.saya[v.id].persen}%
                              </Badge>
                            )}
                          </span>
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

      <Modal open={!!putar} onClose={tutup} wide
        title={putar ? putar.kanal.judul : ''}
        footer={putar && (
          <>
            <Button variant="secondary" disabled={putar.idx >= putar.kanal.videos.length - 1} onClick={() => setPutar({ ...putar, idx: putar.idx + 1 })}><ChevronLeft className="w-4 h-4" /> Lebih lama</Button>
            <Button variant="secondary" disabled={putar.idx <= 0} onClick={() => setPutar({ ...putar, idx: putar.idx - 1 })}>Lebih baru <ChevronRight className="w-4 h-4" /></Button>
          </>
        )}>
        {putar && sedang && (
          <div>
            <PemutarKajian key={sedang.id} videoId={sedang.id} judul={sedang.judul} />
            <p className="m-0 text-sm font-semibold text-slate-800 break-words">{sedang.judul}</p>
            <p className="m-0 mt-1 text-xs text-slate-500">
              {[putar.kanal.lembaga, sedang.terbit && tglWita(sedang.terbit), durasi(sedang.detik)].filter(Boolean).join(' · ')}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
