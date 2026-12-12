import React, { useCallback, useEffect, useState } from 'react';
import { Newspaper, ExternalLink, Plus, RefreshCw, EyeOff, CheckCircle2, AlertTriangle } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { KATEGORI_INFO, infoTerakhirDilihat, labelSumber, tandaiInfoDilihat } from '../lib/info';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Spinner, Textarea, cn, fmtWaktu, run } from '../components/ui';

type Info = {
  id: string; sumber: string; akun: string; kategori: string; judul: string; ringkasan: string; url: string;
  terbitAt: string | null; dibuatOleh: string; createdAt: string;
};
type Sumber = { sumber: string; nama: string; ok: boolean; pesan: string; baru: number };
type Resp = { info: Info[]; diperbarui: string | null; sumber: Sumber[] };

/** Tanggal terbit menurut WITA (data dari server dalam UTC). */
const tglWita = (t: string) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' });

const KOSONG = { url: '', judul: '', ringkasan: '', kategori: 'pelatihan', sumberNama: '', tanggal: '' };

/** Menu Info Kemendikdasmen: info resmi untuk guru, dikelompokkan per kategori, selalu menautkan ke sumber aslinya. */
export default function InfoPage() {
  const { user, can } = useApp();
  const kelola = can('info.manage');
  const [data, setData] = useState<Resp | null>(null);
  const [kategori, setKategori] = useState('semua');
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

  const list = data?.info || [];
  const tampil = list.filter((i) => kategori === 'semua' || i.kategori === kategori);
  const hitung = (k: string) => list.filter((i) => k === 'semua' || i.kategori === k).length;
  const set = (k: keyof typeof KOSONG) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div>
      <PageHeader icon={Newspaper} kicker="Lainnya" title="Info Kemendikdasmen"
        desc="Pengumuman, berita guru & SMK, serta webinar dan pelatihan dari sumber resmi Kemendikdasmen, Direktorat SMK, dan BPPMPV KPTK. Buka tautan untuk membaca di sumber aslinya."
        actions={kelola ? (
          <>
            <Button variant="secondary" loading={segar} onClick={perbarui}><RefreshCw className="w-4 h-4" /> Perbarui</Button>
            <Button onClick={() => setTambah(true)}><Plus className="w-4 h-4" /> Tambah info</Button>
          </>
        ) : undefined} />

      {kelola && data && data.sumber.length > 0 && (
        <Card className="mb-4" title="Sumber otomatis">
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

      <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1 min-w-0">
        {[{ v: 'semua', label: 'Semua', color: 'slate' }, ...KATEGORI_INFO].map((k) => (
          <button key={k.v} type="button" onClick={() => setKategori(k.v)}
            className={cn('shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
              kategori === k.v ? 'border-brand-700 bg-brand-700 text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50')}>
            {k.label}{data ? ` (${hitung(k.v)})` : ''}
          </button>
        ))}
      </div>

      <Card>
        {!data ? <Spinner label="Membaca info terbaru…" /> : tampil.length === 0 ? (
          <Empty>{list.length ? 'Belum ada info di kategori ini.' : 'Belum ada info. Coba buka lagi beberapa saat lagi.'}</Empty>
        ) : (
          <ul className="divide-y divide-slate-100">
            {tampil.map((i) => {
              const kat = KATEGORI_INFO.find((k) => k.v === i.kategori);
              const baru = batasBaru > 0 && new Date(i.createdAt).getTime() > batasBaru;
              return (
                <li key={i.id} className="p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {baru && <Badge color="rose">Baru</Badge>}
                    <Badge color={kat?.color}>{kat?.label || i.kategori}</Badge>
                    <Badge color="zinc">{labelSumber(i.sumber, i.akun)}</Badge>
                    {i.terbitAt && <span className="text-xs text-slate-500">{tglWita(i.terbitAt)}</span>}
                  </div>
                  <a href={i.url} target="_blank" rel="noopener noreferrer" className="mt-1.5 block font-semibold text-slate-900 hover:text-brand-700 break-words">
                    {i.judul}
                  </a>
                  {i.ringkasan && <p className="mt-1 text-sm text-slate-600 whitespace-pre-line break-words line-clamp-4">{i.ringkasan}</p>}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <a href={i.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline">
                      <ExternalLink className="w-3.5 h-3.5" /> Buka di sumber resmi
                    </a>
                    {kelola && (
                      <Button size="sm" variant="ghost" className="ml-auto" onClick={() => sembunyikan(i)}><EyeOff className="w-4 h-4" /> Sembunyikan</Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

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
