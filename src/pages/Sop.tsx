import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollText, Plus, Search, Pencil, Trash2, ExternalLink, ChevronRight, X, ThumbsUp, PenLine, Send } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { BAGIAN_SOP, BIDANG_SOP, LABEL_MASUKAN, labelBidang, type LangkahSop, type MasukanSop, type Sop } from '../shared/sop';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Spinner, Textarea, cn, fmtTanggal, run } from '../components/ui';

type Form = Omit<Sop, 'diubahOleh' | 'updatedAt'>;
const LANGKAH_KOSONG: LangkahSop = { kegiatan: '', pelaksana: '', waktu: '', output: '' };
const formBaru = (): Form => ({
  id: 'baru', nomor: '', judul: '', bidang: 'kurikulum', status: 'DRAF', tanggalTerbit: '', revisi: '00',
  isi: {}, langkah: [{ ...LANGKAH_KOSONG }], dokumenTerkait: '', url: '', urutan: 0,
});

/** Teks bebas: baris berawalan "-", "•", "*" atau "1." tampil sebagai daftar, sisanya paragraf. */
function TeksSop({ teks }: { teks: string }) {
  const blok: { jenis: 'p' | 'ul' | 'ol'; baris: string[] }[] = [];
  for (const raw of teks.split('\n')) {
    const t = raw.trim();
    if (!t) continue;
    const ul = /^[-•*]\s+/.test(t);
    const ol = /^\d+[.)]\s+/.test(t);
    const jenis = ul ? 'ul' : ol ? 'ol' : 'p';
    const isi = t.replace(/^([-•*]|\d+[.)])\s+/, '');
    const akhir = blok[blok.length - 1];
    if (jenis !== 'p' && akhir?.jenis === jenis) akhir.baris.push(isi);
    else blok.push({ jenis, baris: [isi] });
  }
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-700">
      {blok.map((b, i) =>
        b.jenis === 'p' ? <p key={i} className="m-0 break-words">{b.baris[0]}</p>
          : b.jenis === 'ul' ? <ul key={i} className="m-0 list-disc space-y-1 pl-5">{b.baris.map((x, j) => <li key={j} className="break-words">{x}</li>)}</ul>
            : <ol key={i} className="m-0 list-decimal space-y-1 pl-5">{b.baris.map((x, j) => <li key={j} className="break-words">{x}</li>)}</ol>,
      )}
    </div>
  );
}

/** Menu SOP Sekolah: semua Standar Operasional Prosedur SMK IT Ibnul Qayyim, dikelompokkan per bidang. */
export default function SopPage() {
  const { can } = useApp();
  const kelola = can('sop.manage');
  const [list, setList] = useState<Sop[] | null>(null);
  const [q, setQ] = useState('');
  const [bidang, setBidang] = useState('semua');
  const [buka, setBuka] = useState<Sop | null>(null);
  const [form, setForm] = useState<Form | null>(null);

  const load = useCallback(() => {
    api<{ sop: Sop[] }>('/sop').then((r) => setList(r.sop)).catch(() => setList((l) => l || []));
  }, []);
  useEffect(load, [load]);

  const cocok = useMemo(() => {
    const kata = q.trim().toLowerCase();
    return (list || []).filter((s) => !kata || `${s.judul} ${s.nomor} ${labelBidang(s.bidang)}`.toLowerCase().includes(kata));
  }, [list, q]);
  const tampil = cocok.filter((s) => bidang === 'semua' || s.bidang === bidang);
  const hitung = (b: string) => cocok.filter((s) => s.bidang === b).length;
  const kelompok = BIDANG_SOP.map((b) => ({ ...b, items: tampil.filter((s) => s.bidang === b.v) })).filter((g) => g.items.length);

  const hapus = async (s: Sop) => {
    if (!confirm(`Hapus SOP "${s.judul}"? SOP ini hilang dari semua pegawai.`)) return;
    if (await run(() => api(`/sop/${s.id}/hapus`, { body: {} }), 'SOP dihapus.')) { setBuka(null); load(); }
  };
  const ubah = (s: Sop) => {
    setBuka(null);
    setForm({ ...s, langkah: s.langkah.length ? s.langkah : [{ ...LANGKAH_KOSONG }] });
  };

  return (
    <div>
      <PageHeader icon={ScrollText} kicker="Lainnya" title="SOP Sekolah"
        desc="Standar Operasional Prosedur SMK IT Ibnul Qayyim Makassar. Ketuk SOP untuk membaca tujuan, alur kerja, dan pelaksananya."
        actions={kelola ? <Button onClick={() => setForm(formBaru())}><Plus className="w-4 h-4" /> Tambah SOP</Button> : undefined} />

      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul atau nomor SOP" className="pl-9" />
      </div>

      {list && list.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {[{ v: 'semua', label: 'Semua' }, ...BIDANG_SOP.filter((b) => hitung(b.v))].map((b) => {
            const aktif = bidang === b.v;
            const n = b.v === 'semua' ? cocok.length : hitung(b.v);
            return (
              <button key={b.v} type="button" onClick={() => setBidang(aktif && b.v !== 'semua' ? 'semua' : b.v)} aria-pressed={aktif}
                className={cn('rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                  aktif ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                {b.label} <span className={aktif ? 'text-gold' : 'text-slate-400'}>{n}</span>
              </button>
            );
          })}
        </div>
      )}

      {!list ? <Card><Spinner /></Card> : tampil.length === 0 ? (
        <Card>
          <Empty>
            {list.length ? 'Tidak ada SOP yang cocok dengan pencarian.'
              : kelola ? 'Belum ada SOP. Tekan "Tambah SOP" untuk memasukkan SOP pertama; simpan sebagai Draf agar guru dan pegawai bisa menanggapinya sebelum disahkan.'
                : 'Belum ada SOP yang diterbitkan.'}
          </Empty>
        </Card>
      ) : kelompok.map((g) => (
        <section key={g.v} className="mb-5">
          <p className="m-0 mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{g.label} · {g.items.length}</p>
          <ul className="grid gap-2.5 md:grid-cols-2">
            {g.items.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => setBuka(s)}
                  className="flex w-full items-center gap-3 rounded-[18px] border border-line bg-white p-3.5 text-left transition-colors hover:bg-slate-50 active:scale-[0.99]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-brand-100">
                    <ScrollText className="h-5 w-5 text-brand-800" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[13px] font-bold leading-snug text-ink">{s.judul}</span>
                      {s.status === 'DRAF' && <Badge color="amber">Draf</Badge>}
                      {!kelola && s.status === 'DRAF' && (s.tanggapanSaya
                        ? <Badge color="green">Anda: {LABEL_MASUKAN[s.tanggapanSaya]}</Badge>
                        : <Badge color="sky">Minta tanggapan</Badge>)}
                      {kelola && !!s.masukan?.baru && <Badge color="rose">{s.masukan.baru} baru</Badge>}
                    </span>
                    {kelola && s.masukan && (s.status === 'DRAF' ? s.masukan.setuju + s.masukan.perbaikan > 0 : s.masukan.revisi > 0) && (
                      <span className="mt-0.5 block text-xs font-medium text-brand-800">
                        {s.status === 'DRAF' ? `${s.masukan.setuju} setuju · ${s.masukan.perbaikan} perlu perbaikan` : `${s.masukan.revisi} usulan revisi`}
                      </span>
                    )}
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {[s.nomor, s.tanggalTerbit && `Terbit ${fmtTanggal(s.tanggalTerbit)}`, s.revisi && `Rev. ${s.revisi}`].filter(Boolean).join(' · ') || labelBidang(s.bidang)}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {buka && <DetailSop s={buka} kelola={kelola} onClose={() => setBuka(null)} onUbah={() => ubah(buka)} onHapus={() => hapus(buka)} onMasukan={load} />}
      {form && <FormSop awal={form} onClose={() => setForm(null)} onSaved={() => { setForm(null); load(); }} />}
    </div>
  );
}

function DetailSop({ s, kelola, onClose, onUbah, onHapus, onMasukan }: {
  s: Sop; kelola: boolean; onClose: () => void; onUbah: () => void; onHapus: () => void; onMasukan: () => void;
}) {
  const bagian = BAGIAN_SOP.filter((b) => s.isi[b.k]);
  let no = 0;
  return (
    <Modal open wide onClose={onClose} title="SOP Sekolah"
      footer={(kelola || s.url) ? (
        <>
          {kelola && <Button variant="secondary" onClick={onHapus}><Trash2 className="w-4 h-4" /> Hapus</Button>}
          {kelola && <Button variant="secondary" onClick={onUbah}><Pencil className="w-4 h-4" /> Ubah</Button>}
          {s.url && (
            <a href={s.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-3.5 text-sm font-medium text-white shadow-sm hover:bg-brand-800">
              <ExternalLink className="w-4 h-4" /> Dokumen asli
            </a>
          )}
        </>
      ) : undefined}>
      <div className="mb-4 rounded-[18px] bg-ink p-4 text-white">
        <p className="m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Standar Operasional Prosedur · {labelBidang(s.bidang)}</p>
        <p className="m-0 mt-1.5 text-[17px] font-bold leading-snug">{s.judul}</p>
        <dl className="m-0 mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-ink-line pt-3 text-xs sm:grid-cols-4">
          <div><dt className="text-sub">No. dokumen</dt><dd className="m-0 font-semibold break-words">{s.nomor || '-'}</dd></div>
          <div><dt className="text-sub">Terbit / efektif</dt><dd className="m-0 font-semibold">{s.tanggalTerbit ? fmtTanggal(s.tanggalTerbit) : '-'}</dd></div>
          <div><dt className="text-sub">No. revisi</dt><dd className="m-0 font-semibold">{s.revisi || '-'}</dd></div>
          <div><dt className="text-sub">Status</dt><dd className="m-0 font-semibold">{s.status === 'BERLAKU' ? 'Berlaku' : 'Draf, minta tanggapan'}</dd></div>
        </dl>
      </div>

      {bagian.map((b) => (
        <section key={b.k} className="mb-4">
          <h3 className="m-0 mb-1.5 text-sm font-bold text-ink">{++no}. {b.label}</h3>
          <TeksSop teks={s.isi[b.k] || ''} />
        </section>
      ))}

      {s.langkah.length > 0 && (
        <section className="mb-4">
          <h3 className="m-0 mb-2 text-sm font-bold text-ink">{++no}. Alur prosedur kerja</h3>
          <ol className="m-0 list-none space-y-2 p-0">
            {s.langkah.map((l, i) => (
              <li key={i} className="flex gap-3 rounded-[14px] border border-line p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="m-0 text-sm font-semibold text-slate-800 break-words">{l.kegiatan}</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500">
                    {l.pelaksana && <span><span className="font-medium text-slate-600">Pelaksana:</span> {l.pelaksana}</span>}
                    {l.waktu && <span><span className="font-medium text-slate-600">Waktu:</span> {l.waktu}</span>}
                    {l.output && <span><span className="font-medium text-slate-600">Output:</span> {l.output}</span>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {s.dokumenTerkait && (
        <section className="mb-2">
          <h3 className="m-0 mb-1.5 text-sm font-bold text-ink">{++no}. Dokumen terkait</h3>
          <TeksSop teks={s.dokumenTerkait} />
        </section>
      )}

      {!bagian.length && !s.langkah.length && !s.dokumenTerkait && (
        <p className="text-sm text-slate-500">{s.url ? 'Isi SOP ada di dokumen asli.' : 'Isi SOP belum ditulis.'}</p>
      )}

      {kelola ? <DaftarMasukan s={s} onDibaca={onMasukan} /> : <KirimMasukan s={s} onTerkirim={onMasukan} />}
    </Modal>
  );
}

const fmtWaktu = (t: string) => (t
  ? new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' })
  : '-');

/** Kepala Sekolah: semua tanggapan pegawai atas SOP ini (draf: setuju/perlu perbaikan; berlaku: usulan revisi). */
function DaftarMasukan({ s, onDibaca }: { s: Sop; onDibaca: () => void }) {
  const [list, setList] = useState<MasukanSop[] | null>(null);
  useEffect(() => {
    api<{ masukan: MasukanSop[] }>(`/sop/${s.id}/masukan`).then((r) => {
      setList(r.masukan);
      if (r.masukan.some((m) => m.status === 'BARU')) onDibaca();
    }).catch(() => setList([]));
  }, [s.id, onDibaca]);
  const draf = s.status === 'DRAF';
  const relevan = (list || []).filter((m) => (draf ? m.jenis !== 'REVISI' : m.jenis === 'REVISI'));
  const lama = (list || []).filter((m) => !relevan.includes(m));
  const setuju = relevan.filter((m) => m.jenis === 'SETUJU').length;
  const perbaikan = relevan.filter((m) => m.jenis === 'PERBAIKAN').length;
  return (
    <section className="mt-5 border-t border-line pt-4">
      <h3 className="m-0 text-sm font-bold text-ink">{draf ? 'Tanggapan guru dan pegawai' : 'Usulan revisi dari guru dan pegawai'}</h3>
      <p className="m-0 mt-0.5 text-xs text-slate-500">
        {draf ? `${setuju} setuju · ${perbaikan} perlu perbaikan` : `${relevan.length} usulan revisi`}
      </p>
      {!list ? <Spinner /> : relevan.length === 0 ? (
        <p className="m-0 mt-2 text-sm text-slate-500">{draf ? 'Belum ada tanggapan.' : 'Belum ada usulan revisi.'}</p>
      ) : (
        <ul className="m-0 mt-2 list-none space-y-2 p-0">{relevan.map((m) => <ItemMasukan key={m.id} m={m} />)}</ul>
      )}
      {lama.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-semibold text-slate-500">
            {draf ? `Usulan revisi sebelumnya (${lama.length})` : `Tanggapan saat masih draf (${lama.length})`}
          </summary>
          <ul className="m-0 mt-2 list-none space-y-2 p-0">{lama.map((m) => <ItemMasukan key={m.id} m={m} />)}</ul>
        </details>
      )}
    </section>
  );
}

function ItemMasukan({ m }: { m: MasukanSop }) {
  return (
    <li className="rounded-[14px] border border-line p-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[13px] font-semibold text-ink">{m.nama}</span>
        {m.peran && <span className="text-xs text-slate-500">· {m.peran}</span>}
        <Badge color={m.jenis === 'SETUJU' ? 'green' : m.jenis === 'PERBAIKAN' ? 'amber' : 'violet'}>{LABEL_MASUKAN[m.jenis]}</Badge>
        {m.status === 'BARU' && <Badge color="rose">Baru</Badge>}
      </div>
      {m.isi && <p className="m-0 mt-1 whitespace-pre-line break-words text-sm text-slate-700">{m.isi}</p>}
      <p className="m-0 mt-1 text-[11px] text-slate-400">{fmtWaktu(m.createdAt)}</p>
    </li>
  );
}

/** Guru/pegawai: tanggapi SOP draf (setuju/perlu perbaikan) atau ajukan revisi SOP yang berlaku. */
function KirimMasukan({ s, onTerkirim }: { s: Sop; onTerkirim: () => void }) {
  const draf = s.status === 'DRAF';
  const [punyaSaya, setPunyaSaya] = useState<MasukanSop[] | null>(null);
  const [jenis, setJenis] = useState<'SETUJU' | 'PERBAIKAN'>('SETUJU');
  const [isi, setIsi] = useState('');
  const [busy, setBusy] = useState(false);
  const [ubah, setUbah] = useState(false);

  const muat = useCallback(() => {
    api<{ masukan: MasukanSop[] }>(`/sop/${s.id}/masukan`).then((r) => setPunyaSaya(r.masukan)).catch(() => setPunyaSaya([]));
  }, [s.id]);
  useEffect(muat, [muat]);

  const tanggapan = (punyaSaya || []).find((m) => m.jenis !== 'REVISI');
  const revisiSaya = (punyaSaya || []).filter((m) => m.jenis === 'REVISI');

  const kirim = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api(`/sop/${s.id}/masukan`, { body: draf ? { jenis, isi } : { isi } }),
      draf ? 'Tanggapan terkirim.' : 'Usulan revisi terkirim.');
    setBusy(false);
    if (ok) { setIsi(''); setUbah(false); muat(); onTerkirim(); }
  };
  const mulaiUbah = () => {
    if (tanggapan) { setJenis(tanggapan.jenis === 'PERBAIKAN' ? 'PERBAIKAN' : 'SETUJU'); setIsi(tanggapan.isi); }
    setUbah(true);
  };

  if (!punyaSaya) return <section className="mt-5 border-t border-line pt-4"><Spinner /></section>;

  if (draf && tanggapan && !ubah) {
    return (
      <section className="mt-5 border-t border-line pt-4">
        <h3 className="m-0 text-sm font-bold text-ink">Tanggapan Anda</h3>
        <div className="mt-2 rounded-[14px] border border-line p-3">
          <Badge color={tanggapan.jenis === 'SETUJU' ? 'green' : 'amber'}>{LABEL_MASUKAN[tanggapan.jenis]}</Badge>
          {tanggapan.isi && <p className="m-0 mt-1 whitespace-pre-line break-words text-sm text-slate-700">{tanggapan.isi}</p>}
          <p className="m-0 mt-1 text-[11px] text-slate-400">Terkirim {fmtWaktu(tanggapan.createdAt)}</p>
        </div>
        <Button variant="secondary" size="sm" className="mt-2" onClick={mulaiUbah}><Pencil className="w-4 h-4" /> Ubah tanggapan</Button>
      </section>
    );
  }

  return (
    <section className="mt-5 border-t border-line pt-4">
      <h3 className="m-0 text-sm font-bold text-ink">{draf ? 'Tanggapan Anda atas draf SOP ini' : 'Ajukan revisi'}</h3>
      <p className="m-0 mt-0.5 text-xs text-slate-500">
        {draf ? 'SOP ini masih draf. Nyatakan setuju, atau tuliskan bagian yang perlu diperbaiki sebelum disahkan.'
          : 'Bila ada bagian SOP yang perlu diubah, tuliskan usulan revisi beserta alasannya.'}
      </p>
      <form onSubmit={kirim} className="mt-2 space-y-2">
        {draf && (
          <div className="grid grid-cols-2 gap-2">
            {(['SETUJU', 'PERBAIKAN'] as const).map((j) => (
              <button key={j} type="button" onClick={() => setJenis(j)} aria-pressed={jenis === j}
                className={cn('flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors',
                  jenis === j ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-slate-50')}>
                {j === 'SETUJU' ? <ThumbsUp className="h-4 w-4" /> : <PenLine className="h-4 w-4" />} {LABEL_MASUKAN[j]}
              </button>
            ))}
          </div>
        )}
        <Textarea rows={3} maxLength={2000} value={isi} onChange={(e) => setIsi(e.target.value)}
          required={!draf || jenis === 'PERBAIKAN'} minLength={!draf || jenis === 'PERBAIKAN' ? 5 : undefined}
          placeholder={draf ? (jenis === 'SETUJU' ? 'Catatan tambahan (opsional)' : 'Bagian mana yang perlu diperbaiki, dan usulan perbaikannya')
            : 'Contoh: Langkah 12, batas pengisian jurnal sebaiknya pukul 20.00 karena ...'} />
        <div className="flex flex-wrap gap-2">
          {ubah && <Button type="button" variant="secondary" size="sm" onClick={() => { setUbah(false); setIsi(''); }}>Batal</Button>}
          <Button type="submit" size="sm" loading={busy}><Send className="w-4 h-4" /> {draf ? 'Kirim tanggapan' : 'Kirim usulan revisi'}</Button>
        </div>
      </form>
      {!draf && revisiSaya.length > 0 && (
        <div className="mt-3">
          <p className="m-0 text-xs font-semibold text-slate-500">Usulan revisi yang sudah Anda kirim</p>
          <ul className="m-0 mt-1.5 list-none space-y-2 p-0">
            {revisiSaya.map((m) => (
              <li key={m.id} className="rounded-[14px] border border-line p-3">
                <p className="m-0 whitespace-pre-line break-words text-sm text-slate-700">{m.isi}</p>
                <p className="m-0 mt-1 text-[11px] text-slate-400">{fmtWaktu(m.createdAt)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function FormSop({ awal, onClose, onSaved }: { awal: Form; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Form>(awal);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: k === 'urutan' ? Number(e.target.value) : e.target.value }));
  const setIsi = (k: string, v: string) => setF((x) => ({ ...x, isi: { ...x.isi, [k]: v } }));
  const setLangkah = (i: number, k: keyof LangkahSop, v: string) =>
    setF((x) => ({ ...x, langkah: x.langkah.map((l, j) => (j === i ? { ...l, [k]: v } : l)) }));

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api(`/sop/${f.id}`, { body: f }), f.id === 'baru' ? 'SOP ditambahkan.' : 'SOP disimpan.');
    setBusy(false);
    if (ok) onSaved();
  };

  return (
    <Modal open wide onClose={onClose} title={f.id === 'baru' ? 'Tambah SOP' : 'Ubah SOP'}
      footer={<><Button variant="secondary" onClick={onClose}>Batal</Button><Button type="submit" form="form-sop" loading={busy}>Simpan</Button></>}>
      <form id="form-sop" onSubmit={simpan} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Judul SOP" className="sm:col-span-2"><Input required minLength={5} maxLength={200} value={f.judul} onChange={set('judul')} placeholder="Contoh: Program Remedial" /></Field>
          <Field label="Bidang">
            <Select value={f.bidang} onChange={set('bidang')}>{BIDANG_SOP.map((b) => <option key={b.v} value={b.v}>{b.label}</option>)}</Select>
          </Field>
          <Field label="Status" hint="Draf: guru dan pegawai dapat menyatakan setuju atau perlu perbaikan. Berlaku: SOP sudah disahkan; pegawai dapat mengajukan revisi.">
            <Select value={f.status} onChange={set('status')}><option value="DRAF">Draf</option><option value="BERLAKU">Berlaku</option></Select>
          </Field>
          <Field label="No. dokumen"><Input maxLength={80} value={f.nomor} onChange={set('nomor')} placeholder="001/SOP/SMKIT-IQM/X/2026" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tanggal terbit"><Input type="date" value={f.tanggalTerbit} onChange={set('tanggalTerbit')} /></Field>
            <Field label="No. revisi"><Input maxLength={10} value={f.revisi} onChange={set('revisi')} /></Field>
          </div>
        </div>

        {BAGIAN_SOP.map((b) => (
          <Field key={b.k} label={b.label} hint={b.k === 'peran' ? 'Satu baris per peran, boleh diawali "-". Contoh: - Guru Mapel: menyusun soal remedial.' : undefined}>
            <Textarea rows={b.k === 'tujuan' || b.k === 'definisi' ? 2 : 3} maxLength={5000} value={f.isi[b.k] || ''} onChange={(e) => setIsi(b.k, e.target.value)} />
          </Field>
        ))}

        <div>
          <span className="mb-1 block text-xs font-medium text-slate-600">Alur prosedur kerja</span>
          <div className="space-y-2">
            {f.langkah.map((l, i) => (
              <div key={i} className="rounded-[14px] border border-line p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">Langkah {i + 1}</span>
                  {f.langkah.length > 1 && (
                    <button type="button" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label={`Hapus langkah ${i + 1}`}
                      onClick={() => setF((x) => ({ ...x, langkah: x.langkah.filter((_, j) => j !== i) }))}><X className="h-4 w-4" /></button>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <Input className="sm:col-span-3" placeholder="Kegiatan" maxLength={500} value={l.kegiatan} onChange={(e) => setLangkah(i, 'kegiatan', e.target.value)} />
                  <Input placeholder="Pelaksana" maxLength={200} value={l.pelaksana} onChange={(e) => setLangkah(i, 'pelaksana', e.target.value)} />
                  <Input placeholder="Waktu" maxLength={100} value={l.waktu} onChange={(e) => setLangkah(i, 'waktu', e.target.value)} />
                  <Input placeholder="Output" maxLength={200} value={l.output} onChange={(e) => setLangkah(i, 'output', e.target.value)} />
                </div>
              </div>
            ))}
          </div>
          <Button type="button" variant="secondary" size="sm" className="mt-2" disabled={f.langkah.length >= 50}
            onClick={() => setF((x) => ({ ...x, langkah: [...x.langkah, { ...LANGKAH_KOSONG }] }))}><Plus className="w-4 h-4" /> Tambah langkah</Button>
        </div>

        <Field label="Dokumen terkait" hint="Satu dokumen per baris, misalnya formulir atau berita acara.">
          <Textarea rows={3} maxLength={3000} value={f.dokumenTerkait} onChange={set('dokumenTerkait')} />
        </Field>
        <div className="grid gap-3 sm:grid-cols-[1fr_8rem]">
          <Field label="Tautan dokumen asli (opsional)" hint="Google Drive atau PDF yang sudah ditandatangani. Pastikan guru punya akses untuk membukanya.">
            <Input type="url" maxLength={500} placeholder="https://" value={f.url} onChange={set('url')} />
          </Field>
          <Field label="Urutan" hint="Kecil tampil dulu."><Input type="number" value={f.urutan} onChange={set('urutan')} /></Field>
        </div>
      </form>
    </Modal>
  );
}
