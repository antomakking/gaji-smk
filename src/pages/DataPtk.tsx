import { useEffect, useMemo, useState } from 'react';
import {
  IdCard, Lock, LockOpen, FileDown, FileText, Plus, Trash2, Camera, Save, ArrowLeft, Search, CheckCircle2, AlertTriangle, Info as InfoIcon, ChevronDown,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Input, PageHeader, Select, Spinner, Textarea, cn, fmtWaktu, run, toast } from '../components/ui';
import { Tab } from './Kehadiran';
import {
  BAGIAN_PTK, indikatorPtk, isianUntuk, kelengkapan, masaKerja, namaBergelar, periksaIsian, riwayatUntuk, usia,
  type DataPtk, type Isian, type KolomRiwayat, type PtkLengkap, type Riwayat,
} from '../shared/ptk';
import { unduhCvPtk, unduhRingkasanPtk } from '../lib/ptkPdf';

type Ringkas = {
  pegawaiId: string; nama: string; jenis: string; jabatan: string; tertaut: boolean; persen: number; kurang: string[];
  terkunci: boolean; diubahOleh: string; updatedAt: string | null;
};

/**
 * Data PTK: data lengkap pendidik & tenaga kependidikan (mengacu Dapodik dan Info GTK).
 * Pegawai memperbarui datanya sendiri; Kepala Sekolah dapat mengunci per pegawai atau semuanya,
 * dan mengunduh PDF bergaya daftar riwayat hidup serta ringkasan Info GTK.
 */
export default function DataPtkPage() {
  const { user, can } = useApp();
  const pimpinan = can('pegawai.view');
  const [tab, setTab] = useState<'saya' | 'semua'>(pimpinan && !user.pegawaiId ? 'semua' : 'saya');
  const [pilih, setPilih] = useState<string | null>(null);

  return (
    <div>
      <PageHeader icon={IdCard} kicker="Guru & Tendik" title="Data PTK"
        desc="Data lengkap pendidik dan tenaga kependidikan, mengacu isian Dapodik dan Info GTK. Perbarui sendiri, lalu unduh sebagai PDF daftar riwayat hidup atau ringkasan Info GTK." />
      {pimpinan && !pilih && (
        <div className="flex gap-1 border-b border-slate-200 mb-4 overflow-x-auto">
          {user.pegawaiId && <Tab on={tab === 'saya'} onClick={() => setTab('saya')}>Data saya</Tab>}
          <Tab on={tab === 'semua'} onClick={() => setTab('semua')}>Semua pegawai</Tab>
        </div>
      )}
      {pilih ? (
        <PtkEditor pegawaiId={pilih} onBack={() => setPilih(null)} />
      ) : tab === 'semua' && pimpinan ? (
        <DaftarPtk onPilih={setPilih} />
      ) : user.pegawaiId ? (
        <PtkEditor pegawaiId={user.pegawaiId} />
      ) : (
        <Card className="p-5 text-sm text-slate-600">Akun ini belum tertaut ke data pegawai. Minta admin menautkannya di menu Akun & Peran.</Card>
      )}
    </div>
  );
}

/* ------------------------------ Daftar (Kepala Sekolah) ------------------------------ */

function DaftarPtk({ onPilih }: { onPilih: (id: string) => void }) {
  const { can } = useApp();
  const [data, setData] = useState<{ kunciSemua: boolean; daftar: Ringkas[] } | null>(null);
  const [q, setQ] = useState('');
  const [saring, setSaring] = useState<'semua' | 'kurang' | 'terkunci' | 'terbuka'>('semua');
  const [busy, setBusy] = useState('');
  const muat = () => api<{ kunciSemua: boolean; daftar: Ringkas[] }>('/ptk').then(setData).catch((e) => toast.err(e.message));
  useEffect(() => { muat(); }, []);
  const bisaKunci = can('pegawai.edit');

  const list = useMemo(() => (data?.daftar || []).filter((r) => {
    if (!`${r.nama} ${r.jabatan}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (saring === 'kurang') return r.persen < 100;
    if (saring === 'terkunci') return r.terkunci || data!.kunciSemua;
    if (saring === 'terbuka') return !r.terkunci && !data!.kunciSemua;
    return true;
  }), [data, q, saring]);

  if (!data) return <Spinner />;
  const lengkap = data.daftar.filter((r) => r.persen === 100).length;

  const kunciSemua = async (kunci: boolean) => {
    if (!confirm(kunci ? 'Kunci Data PTK semua pegawai? Pegawai hanya bisa melihat dan mengunduh datanya.' : 'Buka kunci Data PTK semua pegawai? Pegawai yang tidak dikunci satu per satu bisa memperbarui datanya lagi.')) return;
    setBusy('semua');
    const r = await run(() => api('/ptk/kunci-semua', { body: { kunci } }), kunci ? 'Data PTK semua pegawai dikunci.' : 'Kunci semua dibuka.');
    setBusy('');
    if (r) muat();
  };
  const kunciSatu = async (r: Ringkas) => {
    setBusy(r.pegawaiId);
    const ok = await run(() => api(`/ptk/${r.pegawaiId}/kunci`, { body: { kunci: !r.terkunci } }), r.terkunci ? `Kunci ${r.nama} dibuka.` : `Data ${r.nama} dikunci.`);
    setBusy('');
    if (ok) muat();
  };

  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">{lengkap} dari {data.daftar.length} pegawai sudah lengkap</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {data.kunciSemua ? 'Semua Data PTK sedang dikunci: pegawai hanya bisa melihat dan mengunduh.' : 'Pegawai bisa memperbarui datanya, kecuali yang dikunci satu per satu.'}
            </p>
          </div>
          {bisaKunci && (
            data.kunciSemua
              ? <Button variant="secondary" loading={busy === 'semua'} onClick={() => kunciSemua(false)}><LockOpen className="w-4 h-4" /> Buka kunci semua</Button>
              : <Button loading={busy === 'semua'} onClick={() => kunciSemua(true)}><Lock className="w-4 h-4" /> Kunci semua</Button>
          )}
        </div>
      </Card>
      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-48"><Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau jabatan" className="pl-8" /></div>
        <Select value={saring} onChange={(e) => setSaring(e.target.value as any)} className="w-44">
          <option value="semua">Semua</option><option value="kurang">Belum lengkap</option><option value="terkunci">Terkunci</option><option value="terbuka">Bisa diubah</option>
        </Select>
      </div>
      <Card>
        <ul className="divide-y divide-slate-100">
          {list.map((r) => {
            const kunci = r.terkunci || data.kunciSemua;
            return (
              <li key={r.pegawaiId} className="flex items-center gap-3 px-4 py-3">
                <button onClick={() => onPilih(r.pegawaiId)} className="min-w-0 flex-1 text-left">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm text-slate-800">{r.nama}</span>
                    {kunci ? <Badge color="slate"><Lock className="w-3 h-3" /> {r.terkunci ? 'terkunci' : 'terkunci (semua)'}</Badge> : <Badge color="sky">bisa diubah</Badge>}
                    {!r.tertaut && <Badge color="zinc">akun belum tertaut</Badge>}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">{r.jabatan || (r.jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru')}{r.updatedAt ? ` · diperbarui ${fmtWaktu(r.updatedAt)}` : ' · belum pernah diisi'}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 max-w-48 rounded-full bg-slate-100 overflow-hidden">
                      <div className={cn('h-full rounded-full', r.persen === 100 ? 'bg-emerald-500' : r.persen >= 60 ? 'bg-amber-400' : 'bg-rose-400')} style={{ width: `${r.persen}%` }} />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 num">{r.persen}%</span>
                  </div>
                </button>
                {bisaKunci && (
                  <Button size="sm" variant="ghost" disabled={data.kunciSemua} loading={busy === r.pegawaiId} onClick={() => kunciSatu(r)}
                    aria-label={r.terkunci ? 'Buka kunci' : 'Kunci'} title={data.kunciSemua ? 'Semua sedang dikunci' : r.terkunci ? 'Buka kunci' : 'Kunci'}>
                    {r.terkunci ? <LockOpen className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        {list.length === 0 && <Empty>Tidak ada pegawai.</Empty>}
      </Card>
    </div>
  );
}

/* ----------------------------------- Editor ----------------------------------- */

type TabEditor = 'ringkasan' | 'riwayat' | string;

function PtkEditor({ pegawaiId, onBack }: { pegawaiId: string; onBack?: () => void }) {
  const { can, now, settings } = useApp();
  const [p, setP] = useState<PtkLengkap | null>(null);
  const [d, setD] = useState<DataPtk | null>(null);
  const [foto, setFoto] = useState<string | undefined>(undefined);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<'' | 'simpan' | 'kunci' | 'cv' | 'gtk'>('');
  const [tab, setTab] = useState<TabEditor>('ringkasan');
  const [tampilSensitif, setTampilSensitif] = useState(false);

  const terima = (x: PtkLengkap) => { setP(x); setD(x.data); setFoto(undefined); setDirty(false); };
  useEffect(() => {
    setP(null);
    api<PtkLengkap>(`/ptk/${pegawaiId}`).then(terima).catch((e) => toast.err(e.message));
  }, [pegawaiId]);

  // Peringatan bila meninggalkan halaman dengan perubahan belum disimpan
  useEffect(() => {
    if (!dirty) return;
    const fn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', fn);
    return () => window.removeEventListener('beforeunload', fn);
  }, [dirty]);

  if (!p || !d) return <Spinner />;
  const ro = !p.bolehUbah;
  const jenis = p.inti.jenis;
  const fotoKini = foto !== undefined ? foto : p.foto;
  const lengkap = kelengkapan(d, jenis, !!fotoKini);
  const pimpinan = can('pegawai.edit');
  const kunci = p.terkunci || p.kunciSemua;
  const kini = { ...p, data: d, foto: fotoKini };

  const setIsian = (k: string, v: string) => { setD({ ...d, isian: { ...d.isian, [k]: v } }); setDirty(true); };
  const setRiwayat = (k: string, rows: Record<string, string>[]) => { setD({ ...d, riwayat: { ...d.riwayat, [k]: rows } }); setDirty(true); };

  const simpan = async () => {
    const salah = periksaIsian(d);
    if (salah.length) return toast.err(salah.join(' '));
    setBusy('simpan');
    const r = await run(() => api<PtkLengkap>(`/ptk/${pegawaiId}`, { method: 'PUT', body: { data: d, ...(foto !== undefined ? { foto } : {}) } }), 'Data PTK tersimpan.');
    setBusy('');
    if (r) terima(r);
  };
  const ubahKunci = async () => {
    if (dirty && !confirm('Ada perubahan yang belum disimpan. Lanjutkan tanpa menyimpan?')) return;
    setBusy('kunci');
    const r = await run(() => api<PtkLengkap>(`/ptk/${pegawaiId}/kunci`, { body: { kunci: !p.terkunci } }), p.terkunci ? 'Kunci dibuka. Pegawai bisa memperbarui datanya.' : 'Data dikunci. Pegawai hanya bisa melihat.');
    setBusy('');
    if (r) terima(r);
  };
  const unduh = async (jenisPdf: 'cv' | 'gtk') => {
    if (dirty) toast.info('PDF dibuat dari isian di layar, termasuk yang belum disimpan.');
    setBusy(jenisPdf);
    try {
      if (jenisPdf === 'cv') await unduhCvPtk(kini, settings, now.tanggal, tampilSensitif);
      else await unduhRingkasanPtk(kini, settings, now.tanggal, tampilSensitif);
    } catch (e: any) {
      toast.err(e?.message || 'PDF gagal dibuat.');
    }
    setBusy('');
  };
  const pilihFoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      setFoto(await kecilkanFoto(file));
      setDirty(true);
    } catch {
      toast.err('Gambar tidak bisa dibaca. Pilih berkas JPG atau PNG.');
    }
  };

  const tabs: { key: TabEditor; label: string }[] = [
    { key: 'ringkasan', label: 'Ringkasan' },
    ...BAGIAN_PTK.map((b) => ({ key: b.key, label: b.label.replace(/^./, (c) => c.toUpperCase()) })),
    { key: 'riwayat', label: 'Riwayat' },
  ];

  return (
    <div className="space-y-4 pb-20">
      {onBack && <Button variant="ghost" size="sm" onClick={() => { if (!dirty || confirm('Perubahan belum disimpan. Kembali ke daftar?')) onBack(); }}><ArrowLeft className="w-4 h-4" /> Semua pegawai</Button>}

      {/* Kartu identitas */}
      <Card className="p-4">
        <div className="flex gap-4">
          <div className="shrink-0">
            <div className="relative w-[84px] h-[112px] rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
              {fotoKini ? <img src={fotoKini} alt="Pas foto" className="w-full h-full object-cover" /> : <Camera className="w-6 h-6 text-slate-300" />}
            </div>
            {!ro && (
              <div className="mt-1.5 flex flex-col gap-1">
                <label className="text-[11px] font-semibold text-brand-700 cursor-pointer text-center">
                  {fotoKini ? 'Ganti foto' : 'Unggah foto'}
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => { pilihFoto(e.target.files?.[0]); e.target.value = ''; }} />
                </label>
                {fotoKini && <button className="text-[11px] text-rose-600" onClick={() => { setFoto(''); setDirty(true); }}>Hapus foto</button>}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold text-slate-900 leading-snug">{namaBergelar(p.inti.nama, d)}</p>
            <p className="text-xs text-slate-500 mt-0.5">{p.inti.jabatan || (jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru')}{p.inti.niy ? ` · NIY ${p.inti.niy}` : ''}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge color="brand">{p.inti.statusPegawai}</Badge>
              {kunci ? <Badge color="slate"><Lock className="w-3 h-3" /> Terkunci{p.terkunci && p.dikunciOleh ? ` oleh ${p.dikunciOleh}` : ''}</Badge> : <Badge color="sky">Bisa diperbarui</Badge>}
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1"><span>Kelengkapan</span><span className="font-semibold text-slate-700 num">{lengkap.persen}%</span></div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className={cn('h-full rounded-full', lengkap.persen === 100 ? 'bg-emerald-500' : lengkap.persen >= 60 ? 'bg-amber-400' : 'bg-rose-400')} style={{ width: `${lengkap.persen}%` }} />
              </div>
              {lengkap.kurang.length > 0 && <p className="text-[11px] text-slate-500 mt-1.5">Belum diisi: {lengkap.kurang.slice(0, 6).join(', ')}{lengkap.kurang.length > 6 ? `, dan ${lengkap.kurang.length - 6} lainnya` : ''}.</p>}
            </div>
          </div>
        </div>
        {ro && <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600"><Lock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />Data ini sedang dikunci Kepala Sekolah. Isian hanya bisa dilihat dan diunduh.</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" loading={busy === 'cv'} onClick={() => unduh('cv')}><FileDown className="w-4 h-4" /> PDF riwayat hidup</Button>
          <Button variant="secondary" size="sm" loading={busy === 'gtk'} onClick={() => unduh('gtk')}><FileText className="w-4 h-4" /> PDF ringkasan Info GTK</Button>
          {pimpinan && (
            <Button variant={p.terkunci ? 'secondary' : 'primary'} size="sm" disabled={p.kunciSemua} loading={busy === 'kunci'} onClick={ubahKunci}
              title={p.kunciSemua ? 'Semua Data PTK sedang dikunci dari daftar pegawai' : undefined}>
              {p.terkunci ? <><LockOpen className="w-4 h-4" /> Buka kunci</> : <><Lock className="w-4 h-4" /> Kunci data ini</>}
            </Button>
          )}
        </div>
        <label className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
          <input type="checkbox" checked={tampilSensitif} onChange={(e) => setTampilSensitif(e.target.checked)} />
          Tampilkan NIK, nomor KK, NPWP, dan BPJS secara utuh di PDF (bawaan: disamarkan)
        </label>
      </Card>

      <div className="flex gap-1 border-b border-slate-200 overflow-x-auto scroll-row">
        {tabs.map((t) => <Tab key={t.key} on={tab === t.key} onClick={() => setTab(t.key)}>{t.label}</Tab>)}
      </div>

      {tab === 'ringkasan' && <RingkasanPtk p={kini} acuan={now.tanggal} />}
      {BAGIAN_PTK.filter((b) => b.key === tab).map((b) => (
        <Card key={b.key} className="p-4">
          {b.key === 'kepegawaian' && <IntiPegawai p={p} />}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {isianUntuk(jenis, b).map((i) => <IsianInput key={i.key} i={i} v={d.isian[i.key] || ''} ro={ro} onChange={(v) => setIsian(i.key, v)} />)}
          </div>
        </Card>
      ))}
      {tab === 'riwayat' && (
        <div className="space-y-3">
          {riwayatUntuk(jenis).map((r) => <RiwayatEditor key={r.key} r={r} rows={d.riwayat[r.key] || []} ro={ro} onChange={(rows) => setRiwayat(r.key, rows)} />)}
        </div>
      )}

      {p.updatedAt && <p className="text-[11px] text-slate-400">Terakhir diperbarui {fmtWaktu(p.updatedAt)}{p.diubahOleh ? ` oleh ${p.diubahOleh}` : ''}.</p>}

      {!ro && dirty && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-[calc(6.5rem+env(safe-area-inset-bottom))] lg:bottom-6 z-40 no-print">
          <Button loading={busy === 'simpan'} onClick={simpan} className="shadow-lg h-11 px-5"><Save className="w-4 h-4" /> Simpan perubahan</Button>
        </div>
      )}
    </div>
  );
}

/** Data dari Data Pegawai (diubah admin), ditampilkan di tab Kepegawaian. */
function IntiPegawai({ p }: { p: PtkLengkap }) {
  const i = p.inti;
  const rek = i.noRekening ? `${i.bank} ••••${i.noRekening.slice(-4)}` : '-';
  const baris: [string, string][] = [
    ['Nama (Data Pegawai)', i.nama], ['NIY', i.niy || '-'], ['Status kepegawaian', `${i.statusPegawai}${i.statusInduk ? ` · ${i.statusInduk}` : ''}`],
    ['Jabatan', i.jabatan || '-'], ['Tugas tambahan', i.tugasTambahan || '-'], ['TMT di sekolah', i.tmt || '-'], ['Email akun', i.email || '-'], ['Rekening gaji', rek],
  ];
  return (
    <div className="mb-4 rounded-lg bg-slate-50 p-3">
      <p className="text-xs font-semibold text-slate-700">Dari Data Pegawai</p>
      <p className="text-[11px] text-slate-500 mb-2">Bagian ini diubah Kepala Sekolah/admin di menu Data Pegawai karena dipakai untuk penggajian.</p>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
        {baris.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="text-slate-500 w-36 shrink-0">{k}</dt><dd className="text-slate-800 min-w-0 break-words">{v}</dd></div>)}
      </dl>
    </div>
  );
}

function IsianInput({ i, v, ro, onChange }: { i: Isian; v: string; ro: boolean; onChange: (v: string) => void }) {
  const salah = !!v && !!i.digit && !new RegExp(`^\\d{${i.digit}}$`).test(v.replace(/\s+/g, ''));
  const label = `${i.label}${i.wajib ? ' *' : ''}`;
  return (
    <Field label={label} hint={salah ? `Harus ${i.digit} digit angka (sekarang ${v.replace(/\D/g, '').length}).` : i.hint} className={cn(i.lebar === 'penuh' && 'sm:col-span-2')}>
      {i.jenis === 'select' ? (
        <Select disabled={ro} value={v} onChange={(e) => onChange(e.target.value)}>
          <option value="">— pilih —</option>
          {i.pilihan!.map((o) => <option key={o} value={o}>{i.key === 'jenisKelamin' ? (o === 'L' ? 'Laki-laki' : 'Perempuan') : o}</option>)}
        </Select>
      ) : i.jenis === 'textarea' ? (
        <Textarea disabled={ro} value={v} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input disabled={ro} type={i.jenis === 'date' ? 'date' : 'text'} inputMode={i.digit || i.jenis === 'angka' ? 'numeric' : undefined}
          value={v} onChange={(e) => onChange(e.target.value)} className={cn(salah && 'border-rose-300 focus:ring-rose-200')} />
      )}
    </Field>
  );
}

function RiwayatEditor({ r, rows, ro, onChange }: { r: Riwayat; rows: Record<string, string>[]; ro: boolean; onChange: (rows: Record<string, string>[]) => void }) {
  const [buka, setBuka] = useState(r.key === 'pendidikan' || rows.length > 0);
  const ubah = (i: number, k: string, v: string) => onChange(rows.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <Card>
      <button className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left" onClick={() => setBuka(!buka)}>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-800">{r.label} <span className="font-normal text-slate-400">({rows.length})</span></p>
          <p className="text-[11px] text-slate-500">{r.desc}</p>
        </div>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 shrink-0 transition-transform', buka && 'rotate-180')} />
      </button>
      {buka && (
        <div className="px-4 pb-4 space-y-3">
          {rows.length === 0 && <p className="text-xs text-slate-400">Belum ada data.</p>}
          {rows.map((row, i) => (
            <div key={i} className="rounded-lg border border-slate-200 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-slate-500">#{i + 1}</span>
                {!ro && <button onClick={() => onChange(rows.filter((_, j) => j !== i))} className="text-rose-600 p-1" aria-label="Hapus baris"><Trash2 className="w-4 h-4" /></button>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {r.kolom.map((k) => <KolomInput key={k.key} k={k} v={row[k.key] || ''} ro={ro} onChange={(v) => ubah(i, k.key, v)} />)}
              </div>
            </div>
          ))}
          {!ro && rows.length < 40 && <Button size="sm" variant="secondary" onClick={() => onChange([...rows, {}])}><Plus className="w-4 h-4" /> Tambah</Button>}
        </div>
      )}
    </Card>
  );
}

function KolomInput({ k, v, ro, onChange }: { k: KolomRiwayat; v: string; ro: boolean; onChange: (v: string) => void }) {
  return (
    <Field label={k.label}>
      {k.jenis === 'select' ? (
        <Select disabled={ro} value={v} onChange={(e) => onChange(e.target.value)}>
          <option value="">— pilih —</option>
          {k.pilihan!.map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      ) : (
        <Input disabled={ro} type={k.jenis === 'date' ? 'date' : 'text'} inputMode={k.jenis === 'angka' ? 'numeric' : undefined} value={v} onChange={(e) => onChange(e.target.value)} />
      )}
    </Field>
  );
}

/* ------------------------------- Ringkasan Info GTK ------------------------------- */

function RingkasanPtk({ p, acuan }: { p: PtkLengkap; acuan: string }) {
  const d = p.data;
  const ind = indikatorPtk(p, acuan);
  const u = usia(d.isian.tanggalLahir, acuan);
  const mk = masaKerja(d.isian.tmtPengangkatan || p.inti.tmt, acuan);
  const totalJp = p.pembelajaran.reduce((a, b) => a + b.jp, 0);
  const serdik = (d.riwayat.sertifikasi || []).find((s) => s.jenis === 'Sertifikat Pendidik');
  const baris: [string, string][] = [
    ['NUPTK', d.isian.nuptk || '-'], ['NRG', d.isian.nrg || '-'], ['Jenis PTK', d.isian.jenisPtk || '-'],
    ['Tempat, tanggal lahir', [d.isian.tempatLahir, d.isian.tanggalLahir].filter(Boolean).join(', ') || '-'], ['Usia', u !== null ? `${u} tahun` : '-'],
    ['Masa kerja', mk || '-'], ['Pangkat/golongan', d.isian.pangkatGolongan || '-'],
    ['Sertifikat pendidik', serdik ? `${serdik.bidang || '-'}${serdik.tahun ? ` (${serdik.tahun})` : ''}` : p.inti.jenis === 'guru' ? 'Belum' : '-'],
  ];
  const ikon = { sesuai: <CheckCircle2 className="w-4 h-4 text-emerald-600" />, perlu: <AlertTriangle className="w-4 h-4 text-amber-500" />, info: <InfoIcon className="w-4 h-4 text-sky-500" /> };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Data utama" className="pb-3">
        <dl className="px-4 grid gap-1.5 text-sm">
          {baris.map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-40 shrink-0 text-slate-500 text-xs pt-0.5">{k}</dt><dd className="text-slate-800 min-w-0 break-words">{v}</dd></div>)}
        </dl>
      </Card>
      <Card title="Indikator kelengkapan" className="pb-3">
        <ul className="px-4 space-y-2">
          {ind.map((x) => (
            <li key={x.label} className="flex items-start gap-2 text-sm">
              <span className="mt-0.5">{ikon[x.status]}</span>
              <span className="min-w-0"><span className="font-medium text-slate-800">{x.label}</span><span className="block text-xs text-slate-500">{x.ket}</span></span>
            </li>
          ))}
        </ul>
        <p className="px-4 mt-3 text-[11px] text-slate-400">Pemeriksaan kelengkapan di SIM Pegawai, bukan hasil validasi resmi Info GTK.</p>
      </Card>
      {p.inti.jenis === 'guru' && (
        <Card title={`Pembelajaran (${totalJp} JP per minggu)`} className="pb-3 lg:col-span-2">
          {p.pembelajaran.length ? (
            <div className="overflow-x-auto px-4">
              <table className="w-full text-sm">
                <thead className="text-xs text-slate-500"><tr><th className="text-left font-medium py-1.5">Mata pelajaran</th><th className="text-left font-medium py-1.5">Kelas</th><th className="text-right font-medium py-1.5">JP/minggu</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {p.pembelajaran.map((m) => <tr key={m.mapel}><td className="py-1.5">{m.mapel}</td><td className="py-1.5 text-slate-600">{m.kelas.join(', ')}</td><td className="py-1.5 text-right num">{m.jp}</td></tr>)}
                </tbody>
              </table>
              <p className="mt-2 text-[11px] text-slate-400">Diambil otomatis dari Jadwal Mengajar sekolah.</p>
            </div>
          ) : <p className="px-4 text-xs text-slate-500">Belum ada jadwal mengajar yang tertaut.</p>}
        </Card>
      )}
    </div>
  );
}

/** Perkecil pas foto ke 300×400 (3:4, dipotong di tengah), JPEG. */
async function kecilkanFoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((ok, no) => {
      const im = new Image();
      im.onload = () => ok(im);
      im.onerror = no;
      im.src = url;
    });
    const W = 300, H = 400;
    const skala = Math.max(W / img.width, H / img.height);
    const sw = W / skala, sh = H / skala;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, W, H);
    return c.toDataURL('image/jpeg', 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}
