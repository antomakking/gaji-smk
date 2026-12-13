import React, { useCallback, useEffect, useState } from 'react';
import { ClipboardList, Plus, Check, Ban, Trash2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Progres, Select, Spinner, Textarea, fmtTanggal, fmtWaktuDetik, run } from '../components/ui';
import type { Izin } from '../lib/types';
import { tambahHari } from '../shared/model';

const JENIS: Record<string, string> = { S: 'Sakit', I: 'Izin', C: 'Cuti', DL: 'Dinas luar / tugas' };
const STATUS_COLOR: Record<string, string> = { DIAJUKAN: 'amber', DISETUJUI: 'green', DITOLAK: 'rose' };

export default function IzinPage() {
  const { can, user, namaPegawai, pegawai, now, settings } = useApp();
  const batasCuti = can('izin.approve') ? 0 : settings.batasCutiHari;
  const minCuti = tambahHari(now.tanggal, batasCuti);
  const [list, setList] = useState<Izin[] | null>(null);
  const [form, setForm] = useState(false);
  const [putus, setPutus] = useState<{ iz: Izin; status: 'DISETUJUI' | 'DITOLAK' } | null>(null);
  const [catatan, setCatatan] = useState('');
  const [f, setF] = useState({ pegawaiId: user.pegawaiId || '', jenis: 'S', tanggalMulai: now.tanggal, tanggalSelesai: now.tanggal, alasan: '' });
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState(can('izin.approve') ? 'DIAJUKAN' : 'SEMUA');

  const load = useCallback(() => {
    api<{ izin: Izin[] }>('/izin').then((r) => setList(r.izin)).catch(() => setList([]));
  }, []);
  useEffect(load, [load]);

  const ajukan = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api('/izin', { body: f }), 'Pengajuan terkirim ke Kepala Sekolah.');
    setBusy(false);
    if (ok) { setForm(false); setF({ ...f, alasan: '' }); load(); }
  };
  const putuskan = async () => {
    if (!putus) return;
    setBusy(true);
    const ok = await run(() => api(`/izin/${putus.iz.id}/putuskan`, { body: { status: putus.status, catatan } }),
      putus.status === 'DISETUJUI' ? 'Disetujui. Kehadiran pada tanggal tersebut diperbarui otomatis.' : 'Pengajuan ditolak.');
    setBusy(false);
    if (ok) { setPutus(null); setCatatan(''); load(); }
  };
  const batalkan = async (iz: Izin) => {
    if (!confirm('Batalkan pengajuan ini?')) return;
    if (await run(() => api(`/izin/${iz.id}`, { method: 'DELETE' }), 'Pengajuan dibatalkan.')) load();
  };

  const tampil = (list || []).filter((x) => filter === 'SEMUA' || x.status === filter);
  const bisaAjukanUntukLain = can('hadir.manage');

  return (
    <div>
      <PageHeader icon={ClipboardList} kicker="Guru & Tendik" title="Izin & Cuti"
        desc="Ajukan izin, sakit, cuti, atau dinas luar. Setelah disetujui Kepala Sekolah, kehadiran pada hari tersebut tercatat otomatis sehingga tidak dihitung alpa."
        actions={(user.pegawaiId || bisaAjukanUntukLain) && <Button onClick={() => setForm(true)}><Plus className="w-4 h-4" /> Ajukan</Button>} />
      <div className="flex gap-2 mb-3">
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-48">
          <option value="DIAJUKAN">Menunggu keputusan</option>
          <option value="DISETUJUI">Disetujui</option>
          <option value="DITOLAK">Ditolak</option>
          <option value="SEMUA">Semua</option>
        </Select>
      </div>
      <Card>
        {!list ? <Spinner /> : tampil.length === 0 ? <Empty>Tidak ada pengajuan.</Empty> : (
          <ul className="divide-y divide-slate-100">
            {tampil.map((iz) => (
              <li key={iz.id} className="p-4 flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{namaPegawai(iz.pegawaiId)}</span>
                    <Badge color="brand">{JENIS[iz.jenis]}</Badge>
                    <Badge color={STATUS_COLOR[iz.status]}>{iz.status === 'DIAJUKAN' ? 'Menunggu' : iz.status === 'DISETUJUI' ? 'Disetujui' : 'Ditolak'}</Badge>
                  </div>
                  <div className="text-sm text-slate-600 mt-1">{fmtTanggal(iz.tanggalMulai)}{iz.tanggalSelesai !== iz.tanggalMulai ? ` – ${fmtTanggal(iz.tanggalSelesai)}` : ''} · {iz.alasan}</div>
                  <Progres status={iz.status === 'DIAJUKAN' ? 'MENUNGGU' : iz.status === 'DISETUJUI' ? 'SETUJU' : 'TOLAK'}
                    diajukan={iz.createdAt ? fmtWaktuDetik(iz.createdAt) : undefined} oleh={iz.diputuskanOleh} catatan={iz.catatan} />
                </div>
                <div className="flex gap-2">
                  {iz.status === 'DIAJUKAN' && can('izin.approve') && (
                    <>
                      <Button size="sm" variant="success" onClick={() => setPutus({ iz, status: 'DISETUJUI' })}><Check className="w-4 h-4" /> Setujui</Button>
                      <Button size="sm" variant="secondary" onClick={() => setPutus({ iz, status: 'DITOLAK' })}><Ban className="w-4 h-4" /> Tolak</Button>
                    </>
                  )}
                  {iz.status === 'DIAJUKAN' && (iz.pegawaiId === user.pegawaiId || can('izin.approve')) && (
                    <Button size="sm" variant="ghost" onClick={() => batalkan(iz)} aria-label="Batalkan"><Trash2 className="w-4 h-4" /></Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal open={form} onClose={() => setForm(false)} title="Ajukan izin / cuti">
        <form onSubmit={ajukan} className="space-y-3">
          {bisaAjukanUntukLain && (
            <Field label="Pegawai">
              <Select required value={f.pegawaiId} onChange={(e) => setF({ ...f, pegawaiId: e.target.value })}>
                <option value="">— pilih —</option>
                {pegawai.filter((p) => p.aktif).map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
              </Select>
            </Field>
          )}
          <Field label="Jenis">
            <Select value={f.jenis} onChange={(e) => {
              const jenis = e.target.value;
              const mulai = jenis === 'C' && batasCuti > 0 && f.tanggalMulai < minCuti ? minCuti : f.tanggalMulai;
              setF({ ...f, jenis, tanggalMulai: mulai, tanggalSelesai: f.tanggalSelesai < mulai ? mulai : f.tanggalSelesai });
            }}>
              {Object.entries(JENIS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </Field>
          {f.jenis === 'C' && batasCuti > 0 && (
            <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2">Cuti diajukan paling lambat H-{batasCuti}: tanggal mulai paling cepat {fmtTanggal(minCuti, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.</p>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Mulai"><Input type="date" required min={f.jenis === 'C' && batasCuti > 0 ? minCuti : undefined} value={f.tanggalMulai} onChange={(e) => setF({ ...f, tanggalMulai: e.target.value, tanggalSelesai: e.target.value > f.tanggalSelesai ? e.target.value : f.tanggalSelesai })} /></Field>
            <Field label="Selesai"><Input type="date" required min={f.tanggalMulai} value={f.tanggalSelesai} onChange={(e) => setF({ ...f, tanggalSelesai: e.target.value })} /></Field>
          </div>
          <Field label="Alasan / keterangan" hint="Untuk sakit lebih dari 2 hari, sertakan keterangan dokter kepada Tata Usaha."><Textarea required value={f.alasan} onChange={(e) => setF({ ...f, alasan: e.target.value })} /></Field>
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="secondary" onClick={() => setForm(false)}>Batal</Button>
            <Button type="submit" loading={busy}>Kirim pengajuan</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!putus} onClose={() => setPutus(null)} title={putus?.status === 'DISETUJUI' ? 'Setujui pengajuan' : 'Tolak pengajuan'}
        footer={<><Button variant="secondary" onClick={() => setPutus(null)}>Batal</Button><Button variant={putus?.status === 'DISETUJUI' ? 'success' : 'danger'} loading={busy} onClick={putuskan}>{putus?.status === 'DISETUJUI' ? 'Setujui' : 'Tolak'}</Button></>}>
        {putus && <p className="text-sm text-slate-600 mb-3">{namaPegawai(putus.iz.pegawaiId)} — {JENIS[putus.iz.jenis]}, {fmtTanggal(putus.iz.tanggalMulai)} s.d. {fmtTanggal(putus.iz.tanggalSelesai)}.{putus.iz.createdAt && <span className="block text-xs text-slate-500 mt-1">Diajukan {fmtWaktuDetik(putus.iz.createdAt)}</span>}</p>}
        <Field label="Catatan (opsional)"><Textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} /></Field>
      </Modal>
    </div>
  );
}
