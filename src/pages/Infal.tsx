import React, { useCallback, useEffect, useState } from 'react';
import { Repeat, Plus, Trash2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Button, Card, Empty, Field, Input, Modal, PageHeader, Select, Spinner, fmtTanggal, run } from '../components/ui';
import { formatRp, periodeDariTanggal, periodeInfo } from '../shared/model';
import type { Infal } from '../lib/types';

export default function InfalPage() {
  const { can, pegawai, namaPegawai, now, settings, user } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [list, setList] = useState<Infal[] | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ tanggal: now.tanggal, guruAbsenId: '', guruPenggantiId: '', kelas: '', mapel: '', jumlahJp: '2', alasan: '' });
  const guru = pegawai.filter((p) => p.aktif && p.jenis === 'guru');

  const load = useCallback(() => {
    setList(null);
    api<{ infal: Infal[] }>(`/infal?mulai=${info.mulai}&selesai=${info.selesai}`).then((r) => setList(r.infal)).catch(() => setList([]));
  }, [info.mulai, info.selesai]);
  useEffect(load, [load]);

  const simpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api('/infal', { body: { ...f, jumlahJp: Number(f.jumlahJp) } }), 'Guru pengganti tercatat.');
    setBusy(false);
    if (ok) { setOpen(false); setF({ ...f, kelas: '', mapel: '', alasan: '' }); load(); }
  };
  const hapus = async (x: Infal) => {
    if (!confirm('Hapus catatan ini?')) return;
    if (await run(() => api(`/infal/${x.id}`, { method: 'DELETE' }), 'Dihapus.')) load();
  };
  const total = (list || []).reduce((a, x) => a + Number(x.jumlahJp), 0);

  return (
    <div>
      <PageHeader icon={Repeat} kicker="Guru & Staf" title="Guru Pengganti (Infal)"
        desc={`Guru yang menggantikan menerima ${formatRp(settings.tarif.infalPerJp)}/JP; guru yang digantikan dipotong dengan nilai yang sama pada gaji periode berjalan.`}
        actions={can('infal.manage') && <Button onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Catat infal</Button>} />
      <div className="flex items-center gap-2 mb-3">
        <Input type="month" value={periode} onChange={(e) => e.target.value && setPeriode(e.target.value)} className="w-44" />
        <span className="text-xs text-slate-500">Periode gaji {info.label}: {info.labelCutoff} · total {total} JP</span>
      </div>
      <Card>
        {!list ? <Spinner /> : list.length === 0 ? <Empty>Belum ada catatan guru pengganti pada periode ini.</Empty> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>{['Tanggal', 'Berhalangan', 'Pengganti', 'Kelas / Mapel', 'JP', 'Alasan', ''].map((h) => <th key={h} className="text-left font-medium px-4 py-2">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((x) => (
                  <tr key={x.id} className={x.guruPenggantiId === user.pegawaiId || x.guruAbsenId === user.pegawaiId ? 'bg-brand-50/40' : ''}>
                    <td className="px-4 py-2 whitespace-nowrap">{fmtTanggal(x.tanggal)}</td>
                    <td className="px-4 py-2">{namaPegawai(x.guruAbsenId)}</td>
                    <td className="px-4 py-2 font-medium">{namaPegawai(x.guruPenggantiId)}</td>
                    <td className="px-4 py-2">{[x.kelas, x.mapel].filter(Boolean).join(' · ') || '-'}</td>
                    <td className="px-4 py-2">{x.jumlahJp}</td>
                    <td className="px-4 py-2 text-slate-500">{x.alasan || '-'}</td>
                    <td className="px-4 py-2 text-right">{can('infal.manage') && <Button size="sm" variant="ghost" onClick={() => hapus(x)} aria-label="Hapus"><Trash2 className="w-4 h-4" /></Button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Catat guru pengganti">
        <form onSubmit={simpan} className="space-y-3">
          <Field label="Tanggal"><Input type="date" required value={f.tanggal} onChange={(e) => setF({ ...f, tanggal: e.target.value })} /></Field>
          <Field label="Guru yang berhalangan">
            <Select required value={f.guruAbsenId} onChange={(e) => setF({ ...f, guruAbsenId: e.target.value })}>
              <option value="">— pilih —</option>{guru.map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
            </Select>
          </Field>
          <Field label="Guru pengganti">
            <Select required value={f.guruPenggantiId} onChange={(e) => setF({ ...f, guruPenggantiId: e.target.value })}>
              <option value="">— pilih —</option>{guru.filter((p) => p.id !== f.guruAbsenId).map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
            </Select>
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Kelas"><Input value={f.kelas} onChange={(e) => setF({ ...f, kelas: e.target.value })} placeholder="X RPL 1" /></Field>
            <Field label="Mapel" className="col-span-1"><Input value={f.mapel} onChange={(e) => setF({ ...f, mapel: e.target.value })} /></Field>
            <Field label="Jumlah JP"><Input type="number" min={1} max={12} required value={f.jumlahJp} onChange={(e) => setF({ ...f, jumlahJp: e.target.value })} /></Field>
          </div>
          <Field label="Alasan berhalangan"><Input value={f.alasan} onChange={(e) => setF({ ...f, alasan: e.target.value })} placeholder="Sakit, dinas luar, …" /></Field>
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" loading={busy}>Simpan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
