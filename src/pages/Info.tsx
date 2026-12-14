import React, { useCallback, useEffect, useState } from 'react';
import {
  Newspaper, ExternalLink, Plus, RefreshCw, EyeOff, CheckCircle2, AlertTriangle, Megaphone, GraduationCap, Presentation, Sparkles, ArrowRight, X, Globe, Camera, School, LayoutGrid,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { KATEGORI_INFO, infoTerakhirDilihat, jenisSumber, kunciSumber, labelSumber, namaKunciSumber, tandaiInfoDilihat, urutSumber } from '../lib/info';
import { Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Spinner, Textarea, cn, fmtWaktu, run } from '../components/ui';

type Info = {
  id: string; sumber: string; akun: string; kategori: string; judul: string; ringkasan: string; url: string;
  terbitAt: string | null; dibuatOleh: string; createdAt: string;
};
type Sumber = { sumber: string; nama: string; ok: boolean; pesan: string; baru: number };
type Resp = { info: Info[]; diperbarui: string | null; sumber: Sumber[] };

/** Tampilan per kategori: ikon dan warna. */
const GAYA: Record<string, { icon: typeof Megaphone; kotak: string; teks: string }> = {
  pengumuman: { icon: Megaphone, kotak: 'bg-cream', teks: 'text-gold-deep' },
  berita: { icon: GraduationCap, kotak: 'bg-brand-100', teks: 'text-brand-800' },
  pelatihan: { icon: Presentation, kotak: 'bg-emerald-50', teks: 'text-emerald-700' },
  lainnya: { icon: Sparkles, kotak: 'bg-violet-50', teks: 'text-violet-700' },
};
const gaya = (k: string) => GAYA[k] || GAYA.lainnya;

/** Tampilan per jenis sumber: situs resmi (biru), Instagram (merah muda), tambahan sekolah (abu). */
const GAYA_SUMBER = {
  situs: { icon: Globe, pil: 'bg-brand-100 text-brand-800', titik: 'text-brand-700' },
  instagram: { icon: Camera, pil: 'bg-pink-50 text-pink-700', titik: 'text-pink-600' },
  sekolah: { icon: School, pil: 'bg-slate-100 text-slate-700', titik: 'text-slate-500' },
};
const gayaSumber = (sumber: string) => GAYA_SUMBER[jenisSumber(sumber)];
const kunciInfo = (i: Info) => kunciSumber(i.sumber, i.akun);

const WITA = 'Asia/Makassar';
const waktuInfo = (i: Info) => i.terbitAt || i.createdAt;
/** Tanggal terbit menurut WITA (data dari server dalam UTC). */
const tglWita = (t: string) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: WITA });
const bulanWita = (t: string) => new Date(t).toLocaleDateString('id-ID', { month: 'long', year: 'numeric', timeZone: WITA });

const KOSONG = { url: '', judul: '', ringkasan: '', kategori: 'pelatihan', sumberNama: '', tanggal: '' };

/** Menu Info Kemendikdasmen: info resmi untuk guru, dikelompokkan per kategori, selalu menautkan ke sumber aslinya. */
export default function InfoPage() {
  const { user, can } = useApp();
  const kelola = can('info.manage');
  const [data, setData] = useState<Resp | null>(null);
  const [kategori, setKategori] = useState('semua');
  const [sumber, setSumber] = useState('semua');
  const [batasBaru] = useState(() => infoTerakhirDilihat(user.id));
  const [segar, setSegar] = useState(false);
  const [tambah, setTambah] = useState(false);
  const [form, setForm] = useState(KOSONG);
  const [busy, setBusy] = useState(false);

  const load = useCallback((paksa = false) => {
    return api<Resp>(`/info${paksa ? '?segar=1' : ''}`)
      .then((r) => { setData(r); tandaiInfoDilihat(user.id); })
      .catch(() => setData((d) => d || { info: [], diperbarui: null, sumber: [] }));
  }, [user.id]);
  useEffect(() => { load(); }, [load]);

  const perbarui = async () => { setSegar(true); await load(true); setSegar(false); };
  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api('/info', { body: form }), 'Info ditambahkan.');
    setBusy(false);
    if (ok) { setTambah(false); setForm(KOSONG); load(); }
  };
  const sembunyikan = async (i: Info) => {
    if (!confirm(`Sembunyikan info "${i.judul}" dari semua guru?`)) return;
    if (await run(() => api(`/info/${i.id}/sembunyikan`, { body: {} }), 'Info disembunyikan.')) load();
  };

  const semua = data?.info || [];
  // Daftar sumber yang ada isinya, dengan jumlahnya. Penyaring sumber dipakai bersama penyaring kategori.
  const perSumber = new Map<string, number>();
  for (const i of semua) perSumber.set(kunciInfo(i), (perSumber.get(kunciInfo(i)) || 0) + 1);
  const daftarSumber = [...perSumber.keys()].sort(urutSumber);
  const sumberAktif = sumber !== 'semua' && perSumber.has(sumber) ? sumber : 'semua';
  const list = sumberAktif === 'semua' ? semua : semua.filter((i) => kunciInfo(i) === sumberAktif);
  const hitung = (k: string) => list.filter((i) => i.kategori === k).length;
  const baru = (i: Info) => batasBaru > 0 && new Date(i.createdAt).getTime() > batasBaru;
  // Saat menampilkan semua, pengumuman terbaru ditonjolkan di atas.
  const sorotan = kategori === 'semua' ? list.find((i) => i.kategori === 'pengumuman') : undefined;
  const tampil = list.filter((i) => (kategori === 'semua' || i.kategori === kategori) && i.id !== sorotan?.id);
  const kelompok: { bulan: string; items: Info[] }[] = [];
  for (const i of tampil) {
    const b = bulanWita(waktuInfo(i));
    const g = kelompok[kelompok.length - 1];
    if (g && g.bulan === b) g.items.push(i);
    else kelompok.push({ bulan: b, items: [i] });
  }
  const katAktif = KATEGORI_INFO.find((k) => k.v === kategori);
  const set = (k: keyof typeof KOSONG) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <PageHeader icon={Newspaper} kicker="Lainnya" title="Info Kemendikdasmen"
        desc="Pengumuman, berita guru & SMK, serta webinar dan pelatihan dari sumber resmi. Ketuk info untuk membaca di sumber aslinya."
        actions={kelola ? (
          <>
            <Button variant="secondary" loading={segar} onClick={perbarui}><RefreshCw className="w-4 h-4" /> Perbarui</Button>
            <Button onClick={() => setTambah(true)}><Plus className="w-4 h-4" /> Tambah info</Button>
          </>
        ) : undefined} />

      {/* Kategori: kotak 2 kolom di HP, 4 kolom di layar lebar. Ketuk lagi untuk kembali ke semua. */}
      <div className="grid grid-cols-2 auto-rows-fr lg:grid-cols-4 gap-2.5 mb-4">
        {KATEGORI_INFO.map((k) => {
          const g = gaya(k.v);
          const aktif = kategori === k.v;
          return (
            <button key={k.v} type="button" onClick={() => setKategori(aktif ? 'semua' : k.v)} aria-pressed={aktif}
              className={cn('flex h-full min-w-0 flex-col items-start gap-2.5 rounded-[18px] border p-3.5 text-left transition-colors active:scale-[0.98]',
                aktif ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
              <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px]', aktif ? 'bg-white/10' : g.kotak)}>
                <g.icon className={cn('h-5 w-5', aktif ? 'text-gold' : g.teks)} />
              </span>
              <span className="w-full min-w-0">
                <span className="block text-sm font-bold leading-snug break-words line-clamp-2">{k.label}</span>
                <span className={cn('mt-0.5 block text-xs', aktif ? 'text-sub' : 'text-slate-500')}>{data ? `${hitung(k.v)} info` : '…'}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Sumber: kotak 2 kolom di HP (Semua sumber selebar layar), 5 kolom di layar lebar. Semua tampil utuh, tanpa geser. */}
      {daftarSumber.length > 1 && (
        <section className="mb-5" aria-label="Pilih sumber">
          <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Sumber</p>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
            {['semua', ...daftarSumber].map((k) => {
              const aktif = sumberAktif === k;
              const G = k === 'semua' ? { icon: LayoutGrid, pil: 'bg-slate-100 text-slate-700' } : gayaSumber(k.split(':')[0]);
              const jumlah = k === 'semua' ? semua.length : perSumber.get(k) || 0;
              return (
                <button key={k} type="button" onClick={() => setSumber(k)} aria-pressed={aktif}
                  className={cn('flex min-w-0 items-center gap-2.5 rounded-[14px] border px-3 py-2.5 text-left transition-colors active:scale-[0.98]',
                    k === 'semua' && 'col-span-2 lg:col-span-1',
                    aktif ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                  <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]', aktif ? 'bg-white/10 text-gold' : G.pil)}>
                    <G.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1 text-[13px] font-semibold leading-tight break-words">
                    {k === 'semua' ? 'Semua sumber' : namaKunciSumber(k)}
                  </span>
                  <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums',
                    aktif ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-600')}>{jumlah}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {katAktif && (
        <div className="mb-3 flex items-center justify-between gap-2 px-1">
          <p className="m-0 text-sm font-semibold text-ink">{katAktif.label}</p>
          <button type="button" onClick={() => setKategori('semua')} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
            <X className="h-3.5 w-3.5" /> Tampilkan semua
          </button>
        </div>
      )}

      {!data ? <Card><Spinner label="Membaca info terbaru…" /></Card> : (
        <>
          {sorotan && (
            <a href={sorotan.url} target="_blank" rel="noopener noreferrer"
              className="relative mb-5 block overflow-hidden rounded-[22px] bg-ink p-5 text-white active:scale-[0.99] transition-transform">
              <Megaphone aria-hidden className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-white opacity-[0.06]" />
              <p className="relative m-0 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">
                Pengumuman terbaru {baru(sorotan) && <span className="rounded-md bg-gold px-1.5 py-0.5 text-[10px] text-ink">Baru</span>}
              </p>
              <p className="relative m-0 mt-2 text-[17px] font-bold leading-snug line-clamp-3">{sorotan.judul}</p>
              {sorotan.ringkasan && <p className="relative m-0 mt-1.5 text-sm text-sub line-clamp-2">{sorotan.ringkasan}</p>}
              <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-ink-line pt-3">
                <span className="text-xs text-sub">{labelSumber(sorotan.sumber, sorotan.akun)} · {tglWita(waktuInfo(sorotan))}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-gold">Baca <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </a>
          )}

          {tampil.length === 0 && !sorotan ? (
            <Card><Empty>{list.length ? 'Belum ada info di kategori ini.' : semua.length ? 'Belum ada info dari sumber ini.' : 'Belum ada info. Coba buka lagi beberapa saat lagi.'}</Empty></Card>
          ) : kelompok.map((g) => (
            <section key={g.bulan} className="mb-5">
              <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{g.bulan}</p>
              <ul className="grid gap-2.5 md:grid-cols-2">
                {g.items.map((i) => <KartuInfo key={i.id} i={i} baru={baru(i)} kelola={kelola} onSembunyikan={() => sembunyikan(i)} />)}
              </ul>
            </section>
          ))}
        </>
      )}

      {kelola && data && data.sumber.length > 0 && (
        <Card className="mt-2" title="Sumber otomatis (hanya terlihat Kepala Sekolah)">
          <ul className="divide-y divide-slate-100 text-sm">
            {data.sumber.map((s) => (
              <li key={s.sumber} className="flex items-start gap-2 px-4 py-2.5">
                {s.ok ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />}
                <div className="min-w-0">
                  <span className="font-medium">{s.nama}</span>
                  <span className="text-slate-500">{s.ok ? `: terbaca${s.baru ? `, ${s.baru} info baru` : ''}` : `: ${s.pesan}`}</span>
                </div>
              </li>
            ))}
          </ul>
          {data.diperbarui && <p className="px-4 pb-3 text-xs text-slate-500">Terakhir dibaca {fmtWaktu(data.diperbarui)}. Sumber dibaca ulang paling sering sekali per jam.</p>}
        </Card>
      )}

      <Modal open={tambah} onClose={() => setTambah(false)} title="Tambah info"
        footer={<><Button variant="secondary" onClick={() => setTambah(false)}>Batal</Button><Button type="submit" form="form-info" loading={busy}>Simpan</Button></>}>
        <form id="form-info" onSubmit={simpan} className="space-y-3">
          <Field label="Tautan sumber resmi" hint="Contoh: tautan postingan Instagram atau halaman situs resmi.">
            <Input required type="url" placeholder="https://" value={form.url} onChange={set('url')} />
          </Field>
          <Field label="Judul"><Input required minLength={5} maxLength={300} value={form.judul} onChange={set('judul')} /></Field>
          <Field label="Ringkasan (opsional)"><Textarea rows={3} maxLength={1000} value={form.ringkasan} onChange={set('ringkasan')} /></Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Kategori">
              <Select value={form.kategori} onChange={set('kategori')}>
                {KATEGORI_INFO.map((k) => <option key={k.v} value={k.v}>{k.label}</option>)}
              </Select>
            </Field>
            <Field label="Tanggal (opsional)"><Input type="date" value={form.tanggal} onChange={set('tanggal')} /></Field>
          </div>
          <Field label="Nama sumber (opsional)" hint="Contoh: BPPMPV KPTK, Direktorat SMK."><Input maxLength={100} value={form.sumberNama} onChange={set('sumberNama')} /></Field>
        </form>
      </Modal>
    </div>
  );
}

/** Satu info: ikon kategori, sumber & tanggal, judul, ringkasan pendek, dan tautan ke sumber asli. */
function KartuInfo({ i, baru, kelola, onSembunyikan }: { i: Info; baru: boolean; kelola: boolean; onSembunyikan: () => void }) {
  const g = gaya(i.kategori);
  const gs = gayaSumber(i.sumber);
  return (
    <li className="flex min-w-0 gap-3 rounded-[18px] border border-line bg-white p-3.5">
      <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px]', g.kotak)}>
        <g.icon className={cn('h-5 w-5', g.teks)} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="m-0 flex flex-wrap items-center gap-x-1.5 text-[11px] font-semibold text-slate-500">
          {baru && <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">Baru</span>}
          <span className={cn('inline-flex min-w-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold', gs.pil)}>
            <gs.icon className="h-3 w-3 shrink-0" /><span className="truncate">{labelSumber(i.sumber, i.akun)}</span>
          </span>
          <span aria-hidden>·</span>
          <span>{tglWita(waktuInfo(i))}</span>
        </p>
        <a href={i.url} target="_blank" rel="noopener noreferrer"
          className="mt-1 block text-[14px] font-bold leading-snug text-ink hover:text-brand-700 break-words line-clamp-3">
          {i.judul}
        </a>
        {i.ringkasan && <p className="m-0 mt-1 text-[13px] leading-snug text-slate-600 break-words line-clamp-2">{i.ringkasan}</p>}
        <div className="mt-2 flex items-center gap-3">
          <a href={i.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-brand-700">
            Buka sumber <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {kelola && (
            <button type="button" onClick={onSembunyikan} className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-rose-600">
              <EyeOff className="h-3.5 w-3.5" /> Sembunyikan
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
