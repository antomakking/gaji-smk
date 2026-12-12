import { useEffect, useMemo, useState } from 'react';
import { Search, Users, ChevronRight } from 'lucide-react';
import { api } from '../lib/api';
import { Badge, Card, Empty, Input, Modal, Select, Spinner, cn } from './ui';
import { LABEL_TONTON, type StatusTonton } from '../shared/kajian';

type Tonton = { status: StatusTonton; persen: number; dibuka: number; lompat: number; terakhir: string };
type Pegawai = { id: string; nama: string; jenis: string; tonton: Record<string, Tonton> };
type Kat = { id: string; judul: string; videos: { id: string; judul: string; detik: number | null }[] };
type Resp = { kategori: Kat[]; pegawai: Pegawai[] };
type Kunci = StatusTonton | 'belum';

const URUTAN: Kunci[] = ['full', 'skip', 'sebagian', 'buka', 'belum'];
export const WARNA_TONTON: Record<Kunci, { bar: string; badge: string; titik: string }> = {
  full: { bar: 'bg-emerald-500', badge: 'green', titik: 'bg-emerald-500' },
  skip: { bar: 'bg-amber-400', badge: 'amber', titik: 'bg-amber-400' },
  sebagian: { bar: 'bg-sky-400', badge: 'sky', titik: 'bg-sky-400' },
  buka: { bar: 'bg-slate-400', badge: 'slate', titik: 'bg-slate-400' },
  belum: { bar: 'bg-slate-100', badge: 'zinc', titik: 'bg-slate-200' },
};
const tglWita = (t: string) => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' });

function hitung(p: Pegawai, videoIds: string[]) {
  const n: Record<Kunci, number> = { full: 0, skip: 0, sebagian: 0, buka: 0, belum: 0 };
  let terakhir = '';
  for (const id of videoIds) {
    const t = p.tonton[id];
    if (!t) { n.belum++; continue; }
    n[t.status]++;
    if (t.terakhir > terakhir) terakhir = t.terakhir;
  }
  return { n, terakhir };
}

/** Rekap progres menonton kajian per pegawai (khusus Kepala Sekolah). */
export default function ProgresKajian({ menu = 'kajian' }: { menu?: 'kajian' | 'resmi' }) {
  const nama = menu === 'resmi' ? 'video resmi' : 'kajian';
  const [data, setData] = useState<Resp | null>(null);
  const [gagal, setGagal] = useState(false);
  const [kat, setKat] = useState('semua');
  const [cari, setCari] = useState('');
  const [urut, setUrut] = useState<'full' | 'nama' | 'terakhir'>('full');
  const [detail, setDetail] = useState<Pegawai | null>(null);

  useEffect(() => { api<Resp>(`/kajian/progres${menu === 'resmi' ? '?menu=resmi' : ''}`).then(setData).catch(() => setGagal(true)); }, [menu]);

  const daftarKat = useMemo(() => (data?.kategori || []).filter((k) => kat === 'semua' || k.id === kat), [data, kat]);
  const videoIds = useMemo(() => daftarKat.flatMap((k) => k.videos.map((v) => v.id)), [daftarKat]);

  const baris = useMemo(() => {
    const q = cari.trim().toLowerCase();
    const b = (data?.pegawai || []).filter((p) => !q || p.nama.toLowerCase().includes(q)).map((p) => ({ p, ...hitung(p, videoIds) }));
    if (urut === 'nama') b.sort((x, y) => x.p.nama.localeCompare(y.p.nama, 'id'));
    else if (urut === 'terakhir') b.sort((x, y) => y.terakhir.localeCompare(x.terakhir));
    else b.sort((x, y) => y.n.full - x.n.full || (y.n.skip + y.n.sebagian) - (x.n.skip + x.n.sebagian) || x.p.nama.localeCompare(y.p.nama, 'id'));
    return b;
  }, [data, videoIds, cari, urut]);

  if (!data) return <Card>{gagal ? <Empty>Progres menonton belum bisa dimuat. Coba buka lagi sebentar lagi.</Empty> : <Spinner label="Memuat progres pegawai…" />}</Card>;

  const semua = (data.pegawai || []).map((p) => hitung(p, videoIds));
  const pernah = semua.filter((x) => x.n.belum < videoIds.length).length;
  const total = semua.reduce((a, x) => { URUTAN.forEach((k) => (a[k] += x.n[k])); return a; }, { full: 0, skip: 0, sebagian: 0, buka: 0, belum: 0 } as Record<Kunci, number>);

  return (
    <div>
      {/* Pilihan kategori */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {[{ id: 'semua', judul: menu === 'resmi' ? 'Semua kanal' : 'Semua kategori' }, ...data.kategori].map((k) => (
          <button key={k.id} type="button" onClick={() => setKat(k.id)} aria-pressed={kat === k.id}
            className={cn('rounded-full border px-3 py-1.5 text-xs font-semibold', kat === k.id ? 'border-ink bg-ink text-white' : 'border-line bg-white text-slate-600 hover:bg-slate-50')}>
            {k.judul}
          </button>
        ))}
      </div>

      {/* Ringkasan */}
      <div className="mb-4 rounded-[22px] bg-ink p-4 text-white">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gold" />
          <p className="m-0 text-sm font-bold">{pernah} dari {data.pegawai.length} pegawai sudah membuka {nama}</p>
        </div>
        <p className="m-0 mt-0.5 text-xs text-sub">{videoIds.length} video {kat === 'semua' ? 'di semua kategori' : `di ${daftarKat[0]?.judul}`}</p>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {(['full', 'skip', 'sebagian', 'buka'] as const).map((k) => (
            <div key={k} className="rounded-xl bg-white/5 px-1 py-2">
              <div className="text-lg font-extrabold num">{total[k]}</div>
              <div className="flex items-center justify-center gap-1 text-[10px] text-sub"><span className={cn('h-1.5 w-1.5 rounded-full', WARNA_TONTON[k].titik)} />{LABEL_TONTON[k]}</div>
            </div>
          ))}
        </div>
        <p className="m-0 mt-2 text-[11px] text-sub">Angka = jumlah video. Lihat full: diputar 90% atau lebih. Diskip: ada lompatan maju. Sekadar buka: diputar kurang dari 10%.</p>
      </div>

      {/* Cari & urutkan */}
      <div className="mb-3 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari nama pegawai" className="pl-9" />
        </div>
        <Select value={urut} onChange={(e) => setUrut(e.target.value as typeof urut)} className="w-auto">
          <option value="full">Paling banyak full</option>
          <option value="terakhir">Terakhir menonton</option>
          <option value="nama">Nama A–Z</option>
        </Select>
      </div>

      {baris.length === 0 ? <Card><Empty>Tidak ada pegawai yang cocok.</Empty></Card> : (
        <ul className="grid gap-2 md:grid-cols-2">
          {baris.map(({ p, n, terakhir }) => (
            <li key={p.id}>
              <button type="button" onClick={() => setDetail(p)}
                className="w-full rounded-[18px] border border-line bg-white p-3 text-left transition-colors hover:bg-slate-50 active:scale-[0.99]">
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-sm font-bold text-ink">{p.nama}</p>
                    <p className="m-0 text-[11px] text-slate-500">{p.jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru'}{terakhir ? ` · terakhir ${tglWita(terakhir)}` : ' · belum pernah membuka'}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                </div>
                <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                  {URUTAN.map((k) => n[k] > 0 && <span key={k} className={WARNA_TONTON[k].bar} style={{ width: `${(n[k] / Math.max(1, videoIds.length)) * 100}%` }} />)}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-600">
                  {URUTAN.map((k) => (k !== 'belum' || n.belum < videoIds.length) && (
                    <span key={k} className="inline-flex items-center gap-1"><span className={cn('h-1.5 w-1.5 rounded-full', WARNA_TONTON[k].titik)} />{LABEL_TONTON[k]} <b className="num">{n[k]}</b></span>
                  ))}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!detail} onClose={() => setDetail(null)} wide title={detail ? `Progres ${nama} · ${detail.nama}` : ''}>
        {detail && daftarKat.map((k) => (
          <div key={k.id} className="mb-4 last:mb-0">
            <p className="m-0 mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">{k.judul}</p>
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100">
              {[...k.videos].reverse().map((v, i) => {
                const t = detail.tonton[v.id];
                const kunci: Kunci = t ? t.status : 'belum';
                return (
                  <li key={v.id} className="flex items-start gap-3 px-3 py-2.5">
                    <span className="mt-0.5 w-14 shrink-0 text-xs font-extrabold text-ink">Bagian {i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-xs leading-snug text-slate-700 line-clamp-2 break-words">{v.judul}</p>
                      {t && (
                        <>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className={cn('h-full', WARNA_TONTON[kunci].bar)} style={{ width: `${t.persen}%` }} /></div>
                          <p className="m-0 mt-0.5 text-[11px] text-slate-500">
                            Diputar {t.persen}% · dibuka {t.dibuka}×{t.lompat ? ` · melompat ${t.lompat}×` : ''} · {tglWita(t.terakhir)}
                          </p>
                        </>
                      )}
                    </div>
                    <Badge color={WARNA_TONTON[kunci].badge} className="shrink-0">{LABEL_TONTON[kunci]}</Badge>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </Modal>
    </div>
  );
}
