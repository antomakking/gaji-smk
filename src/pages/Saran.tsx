import React, { useCallback, useEffect, useState } from 'react';
import { MessageSquarePlus, Send, Eye, CheckCheck } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Modal, PageHeader, Select, Spinner, Textarea, fmtTanggal, run } from '../components/ui';

type Saran = {
  id: string; userId: string; nama: string; peran: string; kategori: string; isi: string;
  status: 'BARU' | 'DIBACA' | 'DITINDAKLANJUTI'; tanggapan: string; ditanggapiOleh: string; ditanggapiAt: string | null; createdAt: string;
};

const KATEGORI: Record<string, string> = { saran: 'Saran fitur', masalah: 'Kendala / error', lainnya: 'Lainnya' };
const STATUS: Record<string, { label: string; color: string }> = {
  BARU: { label: 'Baru', color: 'amber' },
  DIBACA: { label: 'Sudah dibaca', color: 'brand' },
  DITINDAKLANJUTI: { label: 'Ditindaklanjuti', color: 'green' },
};

export default function SaranPage() {
  const { can } = useApp();
  const kepsek = can('saran.view');
  const [list, setList] = useState<Saran[] | null>(null);
  const [kategori, setKategori] = useState('saran');
  const [isi, setIsi] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState(kepsek ? 'BARU' : 'SEMUA');
  const [tanggapi, setTanggapi] = useState<{ s: Saran; status: 'DIBACA' | 'DITINDAKLANJUTI' } | null>(null);
  const [tanggapan, setTanggapan] = useState('');

  const load = useCallback(() => {
    api<{ saran: Saran[] }>('/saran').then((r) => setList(r.saran)).catch(() => setList([]));
  }, []);
  useEffect(load, [load]);

  const kirim = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await run(() => api('/saran', { body: { kategori, isi } }), 'Terima kasih, saran terkirim ke Kepala Sekolah.');
    setBusy(false);
    if (ok) { setIsi(''); load(); }
  };
  const simpanTanggapan = async () => {
    if (!tanggapi) return;
    setBusy(true);
    const ok = await run(() => api(`/saran/${tanggapi.s.id}/tanggapi`, { body: { status: tanggapi.status, tanggapan } }), 'Tanggapan tersimpan.');
    setBusy(false);
    if (ok) { setTanggapi(null); setTanggapan(''); load(); }
  };
  const bukaTanggapi = (s: Saran, status: 'DIBACA' | 'DITINDAKLANJUTI') => { setTanggapan(s.tanggapan); setTanggapi({ s, status }); };

  const tampil = (list || []).filter((x) => filter === 'SEMUA' || x.status === filter);
  const jumlahBaru = (list || []).filter((x) => x.status === 'BARU').length;

  return (
    <div>
      <PageHeader icon={MessageSquarePlus} kicker="Lainnya" title="Saran & Masukan"
        desc={kepsek
          ? 'Saran dan masukan pengembangan aplikasi dari guru dan tendik. Hanya Kepala Sekolah yang dapat membaca semua saran.'
          : 'Sampaikan saran atau kendala untuk pengembangan SIM Pegawai. Saran langsung dibaca Kepala Sekolah.'} />

      <Card className="mb-4" title="Kirim saran">
        <form onSubmit={kirim} className="p-4 space-y-3">
          <Field label="Jenis">
            <Select value={kategori} onChange={(e) => setKategori(e.target.value)}>
              {Object.entries(KATEGORI).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </Field>
          <Field label="Saran atau masukan" hint="Contoh: tambahkan pengingat absen pulang, tombol izin sulit ditemukan di HP.">
            <Textarea required minLength={5} maxLength={2000} rows={4} value={isi} onChange={(e) => setIsi(e.target.value)} />
          </Field>
          <div className="flex justify-end">
            <Button type="submit" loading={busy} disabled={isi.trim().length < 5}><Send className="w-4 h-4" /> Kirim ke Kepala Sekolah</Button>
          </div>
        </form>
      </Card>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <h2 className="text-sm font-semibold text-slate-700 mr-auto">{kepsek ? `Saran masuk${jumlahBaru ? ` (${jumlahBaru} baru)` : ''}` : 'Saran saya'}</h2>
        <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-48">
          <option value="BARU">Baru</option>
          <option value="DIBACA">Sudah dibaca</option>
          <option value="DITINDAKLANJUTI">Ditindaklanjuti</option>
          <option value="SEMUA">Semua</option>
        </Select>
      </div>
      <Card>
        {!list ? <Spinner /> : tampil.length === 0 ? <Empty>{kepsek ? 'Belum ada saran.' : 'Belum ada saran yang dikirim.'}</Empty> : (
          <ul className="divide-y divide-slate-100">
            {tampil.map((s) => (
              <li key={s.id} className="p-4 flex flex-col md:flex-row md:items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {kepsek && <span className="font-medium">{s.nama}</span>}
                    <Badge color="slate">{KATEGORI[s.kategori] || s.kategori}</Badge>
                    <Badge color={STATUS[s.status]?.color}>{STATUS[s.status]?.label || s.status}</Badge>
                    <span className="text-xs text-slate-500">{fmtTanggal(String(s.createdAt).slice(0, 10))}</span>
                  </div>
                  <p className="text-sm text-slate-700 mt-1.5 whitespace-pre-line break-words">{s.isi}</p>
                  {s.tanggapan && (
                    <p className="mt-2 text-sm rounded-lg bg-emerald-50 text-emerald-800 px-3 py-2 whitespace-pre-line break-words">
                      <span className="font-semibold">Tanggapan {s.ditanggapiOleh}:</span> {s.tanggapan}
                    </p>
                  )}
                </div>
                {kepsek && (
                  <div className="flex gap-2 shrink-0">
                    {s.status === 'BARU' && <Button size="sm" variant="secondary" onClick={() => bukaTanggapi(s, 'DIBACA')}><Eye className="w-4 h-4" /> Dibaca</Button>}
                    {s.status !== 'DITINDAKLANJUTI' && <Button size="sm" variant="success" onClick={() => bukaTanggapi(s, 'DITINDAKLANJUTI')}><CheckCheck className="w-4 h-4" /> Tindak lanjut</Button>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal open={!!tanggapi} onClose={() => setTanggapi(null)} title={tanggapi?.status === 'DIBACA' ? 'Tandai sudah dibaca' : 'Tandai ditindaklanjuti'}
        footer={<><Button variant="secondary" onClick={() => setTanggapi(null)}>Batal</Button><Button loading={busy} onClick={simpanTanggapan}>Simpan</Button></>}>
        {tanggapi && <p className="text-sm text-slate-600 mb-3 whitespace-pre-line break-words">{tanggapi.s.nama}: {tanggapi.s.isi}</p>}
        <Field label="Tanggapan untuk pengirim (opsional)"><Textarea value={tanggapan} maxLength={1000} onChange={(e) => setTanggapan(e.target.value)} /></Field>
      </Modal>
    </div>
  );
}
