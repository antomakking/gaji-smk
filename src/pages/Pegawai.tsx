import React, { useMemo, useState } from 'react';
import { Users, Plus, Search, Pencil, Trash2, Link2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Select, cn, run, toast } from '../components/ui';
import { DEFAULT_KOMPONEN, KOMPONEN_LABEL, formatRp, hitungGaji, mergeSettings, type Komponen } from '../shared/model';
import { Tab } from './Kehadiran';
import type { Pegawai } from '../lib/types';

const KOSONG: Pegawai = {
  id: 'baru', userId: null, nama: '', jenis: 'guru', jabatan: '', aktif: true, statusPegawai: 'GTY', statusInduk: 'Induk', tugasTambahan: '',
  pendidikan: 'S1', jurusan: '', tmt: '', niy: '', nip: '', nuptk: '', jenisKelamin: '', email: '', noHp: '', nik: '', tempatLahir: '',
  tanggalLahir: '', bank: 'Bank Syariah Indonesia (BSI)', noRekening: '', atasNamaRekening: '', npwp: '', komponen: { ...DEFAULT_KOMPONEN }, urutan: 0,
};

export default function PegawaiPage() {
  const { pegawai, can, reload } = useApp();
  const [q, setQ] = useState('');
  const [tampil, setTampil] = useState<'aktif' | 'semua'>('aktif');
  const [edit, setEdit] = useState<Pegawai | null>(null);
  const list = useMemo(() => pegawai.filter((p) => (tampil === 'semua' || p.aktif) && `${p.nama} ${p.jabatan} ${p.niy}`.toLowerCase().includes(q.toLowerCase())), [pegawai, q, tampil]);
  const bisaUbah = can('pegawai.edit');

  const hapus = async (p: Pegawai) => {
    if (!confirm(`Hapus ${p.nama}? Bila sudah memiliki riwayat kehadiran/gaji/kinerja, pegawai hanya dinonaktifkan.`)) return;
    const r = await run(() => api(`/pegawai/${p.id}`, { method: 'DELETE' }));
    if (r) { await reload(); toast.ok(r.nonaktif ? 'Pegawai dinonaktifkan (riwayat tetap tersimpan).' : 'Pegawai dihapus.'); }
  };

  return (
    <div>
      <PageHeader icon={Users} kicker="Administrasi" title="Data Pegawai"
        desc="Data guru & tenaga kependidikan beserta komponen gaji tetap. Tautkan ke akun login di menu Akun & Peran agar pegawai dapat absen mandiri dan melihat slipnya."
        actions={bisaUbah && <Button onClick={() => setEdit({ ...KOSONG, komponen: { ...DEFAULT_KOMPONEN } })}><Plus className="w-4 h-4" /> Tambah pegawai</Button>} />
      <div className="flex flex-wrap gap-2 mb-3">
        <div className="relative"><Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama, jabatan, NIY" className="pl-8 w-72" /></div>
        <Select value={tampil} onChange={(e) => setTampil(e.target.value as any)} className="w-40"><option value="aktif">Aktif saja</option><option value="semua">Semua</option></Select>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>{['Nama', 'Jabatan', 'Status', 'Pendidikan', 'Akun', bisaUbah ? 'Gaji pokok' : '', ''].map((h, i) => <th key={i} className="text-left font-medium px-4 py-2">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((p) => (
                <tr key={p.id} className={cn(!p.aktif && 'opacity-50')}>
                  <td className="px-4 py-2"><div className="font-medium">{p.nama}</div><div className="text-[11px] text-slate-500">{p.niy || '-'} · {p.jenis === 'tendik' ? 'Tendik' : 'Guru'}</div></td>
                  <td className="px-4 py-2">{p.jabatan}{p.tugasTambahan && <div className="text-[11px] text-slate-500">{p.tugasTambahan}</div>}</td>
                  <td className="px-4 py-2"><Badge color={p.statusPegawai.endsWith('Y') ? 'brand' : 'slate'}>{p.statusPegawai}</Badge>{p.statusInduk === 'Non Induk' && <Badge color="amber" className="ml-1">Non Induk</Badge>}</td>
                  <td className="px-4 py-2">{p.pendidikan}</td>
                  <td className="px-4 py-2">{p.userId ? <Badge color="green"><Link2 className="w-3 h-3" /> tertaut</Badge> : <Badge color="zinc">belum</Badge>}</td>
                  <td className="px-4 py-2 num">{bisaUbah && p.komponen ? formatRp(p.komponen.gajiPokok) : ''}</td>
                  <td className="px-4 py-2 text-right whitespace-nowrap">
                    <Button size="sm" variant="ghost" onClick={() => setEdit(p)} aria-label="Ubah"><Pencil className="w-4 h-4" /></Button>
                    {can('users.manage') && <Button size="sm" variant="ghost" onClick={() => hapus(p)} aria-label="Hapus"><Trash2 className="w-4 h-4" /></Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <Empty>Tidak ada pegawai.</Empty>}
        </div>
      </Card>
      {edit && <FormPegawai awal={edit} readOnly={!bisaUbah} onClose={() => setEdit(null)} onSaved={async () => { setEdit(null); await reload(); }} />}
    </div>
  );
}

function FormPegawai({ awal, readOnly, onClose, onSaved }: { awal: Pegawai; readOnly: boolean; onClose: () => void; onSaved: () => void }) {
  const { settings } = useApp();
  const [f, setF] = useState<Pegawai>({ ...KOSONG, ...awal, komponen: { ...DEFAULT_KOMPONEN, ...(awal.komponen || {}) } });
  const [tab, setTab] = useState<'identitas' | 'kepegawaian' | 'gaji'>('identitas');
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<Pegawai>) => setF({ ...f, ...patch });
  const setK = (k: keyof Komponen, v: any) => setF({ ...f, komponen: { ...f.komponen!, [k]: v } });
  const txt = (k: keyof Pegawai, label: string, type = 'text', hint?: string) => (
    <Field label={label} hint={hint}><Input type={type} disabled={readOnly} value={(f[k] as any) ?? ''} onChange={(e) => set({ [k]: e.target.value } as any)} /></Field>
  );
  const simulasi = hitungGaji({ pendidikan: f.pendidikan || '', statusInduk: f.statusInduk || 'Induk' }, f.komponen!, {
    hadir: 25, alpa: 0, hariKerja: 25, tidakMasuk: 0, menitTerlambat: 0, jpMengajar: 0, jamLembur: 0, jpMenggantikan: 0, jpDigantikan: 0,
  }, mergeSettings(settings));

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api(`/pegawai/${f.id}`, { method: 'PUT', body: f }), 'Data pegawai tersimpan.');
    setBusy(false);
    if (ok) onSaved();
  };

  return (
    <Modal open onClose={onClose} wide title={f.id === 'baru' ? 'Tambah pegawai' : f.nama}
      footer={!readOnly && <><Button variant="secondary" onClick={onClose}>Batal</Button><Button type="submit" form="form-pegawai" loading={busy}>Simpan</Button></>}>
      <div className="flex gap-1 mb-4 overflow-x-auto scroll-row shadow-[inset_0_-1px_0_var(--color-slate-200)]">
        <Tab on={tab === 'identitas'} onClick={() => setTab('identitas')}>Identitas</Tab>
        <Tab on={tab === 'kepegawaian'} onClick={() => setTab('kepegawaian')}>Kepegawaian & rekening</Tab>
        {f.komponen && !readOnly && <Tab on={tab === 'gaji'} onClick={() => setTab('gaji')}>Komponen gaji</Tab>}
      </div>
      <form id="form-pegawai" onSubmit={simpan}>
        {tab === 'identitas' && (
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Nama lengkap & gelar" className="sm:col-span-2"><Input required disabled={readOnly} value={f.nama} onChange={(e) => set({ nama: e.target.value })} /></Field>
            {txt('niy', 'NIY')}{txt('nuptk', 'NUPTK')}
            {!readOnly && <>{txt('nik', 'NIK')}{txt('nip', 'NIP (bila ada)')}</>}
            <Field label="Jenis kelamin"><Select disabled={readOnly} value={f.jenisKelamin || ''} onChange={(e) => set({ jenisKelamin: e.target.value })}><option value="">-</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></Select></Field>
            {!readOnly && <>{txt('tempatLahir', 'Tempat lahir')}{txt('tanggalLahir', 'Tanggal lahir', 'date')}</>}
            {txt('email', 'Email', 'email', 'Dipakai sebagai email login saat akun dibuat.')}{txt('noHp', 'No. HP / WhatsApp')}
          </div>
        )}
        {tab === 'kepegawaian' && (
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Jenis"><Select disabled={readOnly} value={f.jenis} onChange={(e) => set({ jenis: e.target.value as any })}><option value="guru">Guru</option><option value="tendik">Tenaga kependidikan</option></Select></Field>
            <Field label="Status kepegawaian"><Select disabled={readOnly} value={f.statusPegawai} onChange={(e) => set({ statusPegawai: e.target.value })}>
              <option value="GTY">GTY — Guru Tetap Yayasan</option><option value="GTT">GTT — Guru Tidak Tetap</option><option value="PTY">PTY — Pegawai Tetap Yayasan</option><option value="PTT">PTT — Pegawai Tidak Tetap</option></Select></Field>
            {txt('jabatan', 'Jabatan utama')}{txt('tugasTambahan', 'Tugas tambahan', 'text', 'Mis. Wali Kelas XII RPL, Pembina OSIS')}
            <Field label="Pendidikan terakhir"><Select disabled={readOnly} value={f.pendidikan} onChange={(e) => set({ pendidikan: e.target.value })}>{['SMA', 'D1', 'D2', 'D3', 'S1', 'S2', 'S3'].map((x) => <option key={x}>{x}</option>)}</Select></Field>
            {txt('jurusan', 'Jurusan')}{txt('tmt', 'TMT (mulai bertugas)', 'date')}
            <Field label="Status induk" hint="Non Induk hanya menerima honor JP & infal."><Select disabled={readOnly} value={f.statusInduk} onChange={(e) => set({ statusInduk: e.target.value })}><option>Induk</option><option>Non Induk</option></Select></Field>
            {!readOnly && <>{txt('bank', 'Bank')}{txt('noRekening', 'No. rekening')}{txt('atasNamaRekening', 'Atas nama rekening')}{txt('npwp', 'NPWP')}</>}
            <Field label="Status"><Select disabled={readOnly} value={f.aktif ? '1' : '0'} onChange={(e) => set({ aktif: e.target.value === '1' })}><option value="1">Aktif</option><option value="0">Nonaktif</option></Select></Field>
            <Field label="Urutan tampil"><Input type="number" disabled={readOnly} value={f.urutan ?? 0} onChange={(e) => set({ urutan: Number(e.target.value) })} /></Field>
          </div>
        )}
        {tab === 'gaji' && f.komponen && (
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-3">
              {(Object.keys(DEFAULT_KOMPONEN) as (keyof Komponen)[]).map((k) => k === 'linier' ? (
                <Field key={k} label={KOMPONEN_LABEL[k]}><Select value={f.komponen!.linier ? '1' : '0'} onChange={(e) => setK('linier', e.target.value === '1')}><option value="0">Tidak</option><option value="1">Ya (+{formatRp(settings.tarif.linier)})</option></Select></Field>
              ) : (
                <Field key={k} label={KOMPONEN_LABEL[k]} hint={k === 'tjIjazah' ? `Otomatis ${f.pendidikan}: ${formatRp(settings.tarif.ijazah[f.pendidikan || ''] ?? 0)}` : undefined}>
                  <Input type="number" min={0} value={(f.komponen as any)[k] ?? ''} onChange={(e) => setK(k, k === 'tjIjazah' && e.target.value === '' ? null : Number(e.target.value))} />
                </Field>
              ))}
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-sm self-start sticky top-0">
              <div className="text-xs font-semibold text-slate-500 mb-2">Simulasi (25 hari kerja, hadir penuh, tanpa JP)</div>
              {simulasi.penerimaan.map((x) => <div key={x.kode} className="flex justify-between gap-2 text-xs py-0.5"><span>{x.label}</span><span className="num">{formatRp(x.jumlah)}</span></div>)}
              {simulasi.potongan.map((x) => <div key={x.kode} className="flex justify-between gap-2 text-xs py-0.5 text-rose-700"><span>{x.label}</span><span className="num">−{formatRp(x.jumlah)}</span></div>)}
              <div className="flex justify-between border-t border-slate-200 mt-2 pt-2 font-semibold"><span>Bersih</span><span className="num">{formatRp(simulasi.gajiBersih)}</span></div>
            </div>
          </div>
        )}
      </form>
    </Modal>
  );
}
