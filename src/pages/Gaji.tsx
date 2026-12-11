import { useCallback, useEffect, useMemo, useState } from 'react';
import { Wallet, Calculator, Check, Ban, CircleDollarSign, Download, FileText, Save, Plus, Trash2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Input, Modal, PageHeader, Spinner, Textarea, cn, fmtWaktu, run, toast } from '../components/ui';
import { PENYESUAIAN_LABEL, STATUS_SLIP, formatRp, periodeDariTanggal, periodeInfo, tahapTransfer } from '../shared/model';
import { unduhSlip } from '../lib/slipPdf';
import type { Slip } from '../lib/types';

const STATUS_COLOR: Record<string, string> = { DRAF: 'zinc', DIAJUKAN: 'amber', DISETUJUI_KEPSEK: 'sky', DISETUJUI: 'brand', DITRANSFER: 'green', DITOLAK: 'rose' };

export default function GajiPage() {
  const { can } = useApp();
  return can('gaji.view') ? <Kelola /> : <SlipSaya />;
}

function SlipSaya() {
  const { settings, user } = useApp();
  const [list, setList] = useState<Slip[] | null>(null);
  useEffect(() => {
    api<{ slip: Slip[] }>('/gaji').then((r) => setList(r.slip)).catch(() => setList([]));
  }, []);
  return (
    <div>
      <PageHeader icon={Wallet} kicker="Guru & Tendik" title="Slip gaji saya" desc="Slip muncul setelah penggajian disetujui Kepala Sekolah. Rincian menunjukkan dasar perhitungan dari kehadiran, JP mengajar, infal, dan kinerja." />
      <Card>
        {!user.pegawaiId ? <Empty>Akun Ustadz/Ustadzah belum ditautkan ke data pegawai.</Empty> : !list ? <Spinner /> : list.length === 0 ? <Empty>Belum ada slip gaji yang disetujui.</Empty> : (
          <ul className="divide-y divide-slate-100">
            {list.map((s) => (
              <li key={s.id} className="p-4 flex flex-wrap items-center gap-3">
                <div className="flex-1">
                  <div className="font-medium">{s.rincian?.periode?.label}</div>
                  <div className="text-xs text-slate-500">Penerimaan {formatRp(s.totalPenerimaan)} · potongan {formatRp(s.totalPotongan)}</div>
                </div>
                <div className="text-lg font-bold num">{formatRp(s.gajiBersih)}</div>
                <Badge color={STATUS_COLOR[s.status]}>{STATUS_SLIP[s.status as keyof typeof STATUS_SLIP]}</Badge>
                <Button size="sm" variant="secondary" onClick={() => unduhSlip([s], settings, `slip-gaji-${s.periode}.pdf`)}><FileText className="w-4 h-4" /> PDF</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function Kelola() {
  const { can, now, settings, namaPegawai } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [list, setList] = useState<Slip[] | null>(null);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [detail, setDetail] = useState<Slip | null>(null);
  const [aksi, setAksi] = useState<{ aksi: string; label: string; perluCatatan?: boolean; perluRef?: boolean } | null>(null);
  const [catatan, setCatatan] = useState('');
  const [busy, setBusy] = useState(false);
  const [tampil, setTampil] = useState<'rincian' | 'transfer'>('rincian');

  const load = useCallback(() => {
    setList(null);
    setSel(new Set());
    api<{ slip: Slip[] }>(`/gaji?periode=${periode}`).then((r) => setList(r.slip)).catch(() => setList([]));
  }, [periode]);
  useEffect(load, [load]);

  const sorted = useMemo(() => [...(list || [])].sort((a, b) => namaPegawai(a.pegawaiId).localeCompare(namaPegawai(b.pegawaiId))), [list, namaPegawai]);
  const pilih = sorted.filter((s) => sel.has(s.id));
  const sum = (arr: Slip[], k: 'totalPenerimaan' | 'totalPotongan' | 'gajiBersih') => arr.reduce((a, s) => a + Number(s[k]), 0);

  const hitung = async () => {
    if (list?.length && !confirm('Hitung ulang gaji periode ini dari data kehadiran, infal, dan kinerja terbaru? Slip yang sudah diajukan/disetujui tidak diubah.')) return;
    setBusy(true);
    const r = await run(() => api('/gaji/hitung', { body: { periode } }));
    setBusy(false);
    if (r) {
      toast.ok(`${r.dihitung} slip dihitung${r.dilewati ? `, ${r.dilewati} dilewati (sudah diajukan/disetujui)` : ''}.`);
      load();
    }
  };

  const jalankan = async () => {
    if (!aksi) return;
    setBusy(true);
    const r = await run(() => api('/gaji/aksi', { body: { aksi: aksi.aksi, ids: [...sel], catatan: aksi.perluRef ? '' : catatan, ref: aksi.perluRef ? catatan : '' } }));
    setBusy(false);
    if (r) {
      toast.ok(`${r.diubah} slip diperbarui${r.dilewati ? `, ${r.dilewati} dilewati karena statusnya tidak sesuai` : ''}.`);
      setAksi(null);
      setCatatan('');
      load();
    }
  };

  const unduhRekap = () => {
    const rows = sorted.map((s) => {
      const p = s.rincian.pegawai;
      const t = tahapTransfer(s.rincian.penerimaan, s.gajiBersih);
      return [p.nama, p.jabatan, p.bank, p.noRekening, p.atasNama, s.totalPenerimaan, s.totalPotongan, t.tahap1, t.tahap2, s.gajiBersih, STATUS_SLIP[s.status as keyof typeof STATUS_SLIP]];
    });
    const csv = [['Nama', 'Jabatan', 'Bank', 'No. rekening', 'Atas nama', 'Penerimaan', 'Potongan', 'Transfer tahap 1', 'Transfer tahap 2', 'Take home pay', 'Status'], ...rows]
      .map((l) => l.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `rekap-gaji-${periode}.csv`;
    a.click();
  };

  const tombol = [
    can('gaji.approve1') && { aksi: 'setujui1', label: 'Setujui', icon: Check, variant: 'success' },
    can('gaji.approve1') && { aksi: 'tolak', label: 'Kembalikan ke draf', icon: Ban, variant: 'secondary', perluCatatan: true },
    can('gaji.transfer') && { aksi: 'transfer', label: 'Tandai ditransfer', icon: CircleDollarSign, variant: 'secondary', perluRef: true },
  ].filter(Boolean) as { aksi: string; label: string; icon: any; variant?: any; perluCatatan?: boolean; perluRef?: boolean }[];

  return (
    <div>
      <PageHeader icon={Wallet} kicker="Penggajian" title={`Penggajian ${info.label}`}
        desc={`Dihitung dari kehadiran ${info.labelCutoff}, infal, dan kinerja final terakhir. Dibayarkan mulai ${new Date(`${info.bayar}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}. Alur: Hitung (draf) → Disetujui Kepala Sekolah → Ditransfer.`}
        actions={<>
          <Input type="month" value={periode} onChange={(e) => e.target.value && setPeriode(e.target.value)} className="w-44" />
          {can('gaji.manage') && <Button onClick={hitung} loading={busy}><Calculator className="w-4 h-4" /> {list?.length ? 'Hitung ulang' : 'Hitung gaji'}</Button>}
        </>} />

      {list && list.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <Card className="p-4"><div className="text-xs text-slate-500">Jumlah slip</div><div className="text-xl font-bold num">{list.length}</div></Card>
          <Card className="p-4"><div className="text-xs text-slate-500">Total penerimaan</div><div className="text-xl font-bold num">{formatRp(sum(list, 'totalPenerimaan'))}</div></Card>
          <Card className="p-4"><div className="text-xs text-slate-500">Total potongan</div><div className="text-xl font-bold num text-rose-700">{formatRp(sum(list, 'totalPotongan'))}</div></Card>
          <Card className="p-4"><div className="text-xs text-slate-500">Total dibayarkan</div><div className="text-xl font-bold num text-emerald-700">{formatRp(sum(list, 'gajiBersih'))}</div></Card>
        </div>
      )}

      <Card>
        <div className="flex flex-wrap items-center gap-2 p-3 border-b border-slate-100">
          <span className="text-sm text-slate-600 mr-1">{sel.size ? `${sel.size} dipilih` : 'Pilih slip untuk diproses'}</span>
          {tombol.map((t) => (
            <Button key={t.aksi} size="sm" variant={t.variant || 'primary'} disabled={!sel.size} onClick={() => setAksi(t)}><t.icon className="w-3.5 h-3.5" /> {t.label}</Button>
          ))}
          <div className="flex-1" />
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs">
            {(['rincian', 'transfer'] as const).map((v) => (
              <button key={v} type="button" onClick={() => setTampil(v)} className={cn('px-2.5 py-1 rounded-md', tampil === v ? 'bg-brand-600 text-white' : 'text-slate-600')}>{v === 'rincian' ? 'Rincian' : 'Transfer'}</button>
            ))}
          </div>
          <Button size="sm" variant="secondary" disabled={!pilih.length} onClick={() => unduhSlip(pilih, settings, `slip-gaji-${periode}.pdf`)}><FileText className="w-3.5 h-3.5" /> PDF slip</Button>
          <Button size="sm" variant="secondary" disabled={!list?.length} onClick={unduhRekap}><Download className="w-3.5 h-3.5" /> Rekap transfer</Button>
        </div>
        {!list ? <Spinner /> : list.length === 0 ? (
          <Empty>Gaji periode ini belum dihitung.{can('gaji.manage') ? ' Klik "Hitung gaji" setelah data kehadiran periode lengkap.' : ''}</Empty>
        ) : tampil === 'transfer' ? <TabelTransfer list={sorted} /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-3 py-2 w-8"><input type="checkbox" checked={sel.size === sorted.length} onChange={(e) => setSel(e.target.checked ? new Set(sorted.map((s) => s.id)) : new Set())} /></th>
                  <th className="text-left font-medium px-3 py-2">Pegawai</th>
                  <th className="text-right font-medium px-3 py-2">Hadir</th>
                  <th className="text-right font-medium px-3 py-2">JP</th>
                  <th className="text-left font-medium px-3 py-2">Kinerja</th>
                  <th className="text-right font-medium px-3 py-2">Penerimaan</th>
                  <th className="text-right font-medium px-3 py-2">Potongan</th>
                  <th className="text-right font-medium px-3 py-2">Gaji bersih</th>
                  <th className="text-left font-medium px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sorted.map((s) => {
                  const r = s.rincian;
                  return (
                    <tr key={s.id} className={cn('hover:bg-slate-50 cursor-pointer', sel.has(s.id) && 'bg-brand-50/50')} onClick={() => setDetail(s)}>
                      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={sel.has(s.id)} onChange={(e) => { const n = new Set(sel); if (e.target.checked) n.add(s.id); else n.delete(s.id); setSel(n); }} />
                      </td>
                      <td className="px-3 py-2"><div className="font-medium">{r.pegawai.nama}</div><div className="text-[11px] text-slate-500">{r.pegawai.jabatan}{r.pegawai.statusInduk === 'Non Induk' ? ' · Non Induk' : ''}</div></td>
                      <td className="px-3 py-2 text-right">{r.rekap?.hadir ?? 0}</td>
                      <td className="px-3 py-2 text-right">{r.rekap?.jpMengajar ?? 0}</td>
                      <td className="px-3 py-2 text-xs">{r.kinerja ? `${r.kinerja.predikat}${r.faktorKinerja < 1 ? ` (${Math.round(r.faktorKinerja * 100)}%)` : ''}` : <span className="text-slate-400">—</span>}</td>
                      <td className="px-3 py-2 text-right">{formatRp(s.totalPenerimaan)}</td>
                      <td className="px-3 py-2 text-right text-rose-700">{formatRp(s.totalPotongan)}</td>
                      <td className="px-3 py-2 text-right font-semibold">{formatRp(s.gajiBersih)}</td>
                      <td className="px-3 py-2"><Badge color={STATUS_COLOR[s.status]}>{STATUS_SLIP[s.status as keyof typeof STATUS_SLIP]}</Badge></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {detail && <DetailSlip slip={detail} onClose={() => setDetail(null)} onSaved={(s) => { setDetail(s); load(); }} />}

      <Modal open={!!aksi} onClose={() => setAksi(null)} title={aksi?.label || ''}
        footer={<><Button variant="secondary" onClick={() => setAksi(null)}>Batal</Button><Button onClick={jalankan} loading={busy}>Proses {sel.size} slip</Button></>}>
        <p className="text-sm text-slate-600">Total gaji bersih slip terpilih: <b>{formatRp(sum(pilih, 'gajiBersih'))}</b>. Slip yang statusnya tidak sesuai tahap ini akan dilewati.</p>
        {(aksi?.perluCatatan || aksi?.perluRef) && (
          <Field className="mt-3" label={aksi.perluRef ? 'Nomor referensi / bukti transfer' : 'Alasan pengembalian (wajib)'}>
            <Textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} />
          </Field>
        )}
      </Modal>
    </div>
  );
}

function DetailSlip({ slip, onClose, onSaved }: { slip: Slip; onClose: () => void; onSaved: (s: Slip) => void }) {
  const { can, settings } = useApp();
  const r = slip.rincian;
  const bisaUbah = can('gaji.manage') && ['DRAF', 'DITOLAK'].includes(slip.status);
  const [adj, setAdj] = useState<Record<string, any>>({ ...slip.penyesuaian });
  const [busy, setBusy] = useState(false);
  const simpan = async () => {
    setBusy(true);
    const res = await run(() => api<{ slip: Slip }>(`/gaji/${slip.id}/penyesuaian`, { method: 'PUT', body: adj }), 'Penyesuaian disimpan & gaji dihitung ulang.');
    setBusy(false);
    if (res) onSaved(res.slip);
  };
  return (
    <Modal open onClose={onClose} wide title={`${r.pegawai.nama} — ${r.periode.label}`}
      footer={<>
        <Button variant="secondary" onClick={() => unduhSlip([slip], settings, `slip-${r.pegawai.nama.split(',')[0].replace(/\W+/g, '-')}-${slip.periode}.pdf`)}><FileText className="w-4 h-4" /> Unduh PDF</Button>
        {bisaUbah && <Button onClick={simpan} loading={busy}><Save className="w-4 h-4" /> Simpan penyesuaian</Button>}
      </>}>
      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        <Badge color={STATUS_COLOR[slip.status]}>{STATUS_SLIP[slip.status as keyof typeof STATUS_SLIP]}</Badge>
        <Badge>Hadir {r.rekap?.hadir}/{r.rekap?.hariKerja}</Badge>
        <Badge>Terlambat {r.rekap?.menitTerlambat} mnt{r.rekap?.menitTerlambatDipotong !== undefined && r.rekap.menitTerlambatDipotong !== r.rekap.menitTerlambat ? ` (dipotong ${r.rekap.menitTerlambatDipotong}, udzur ${r.rekap.udzurDiterima}×)` : ''}</Badge>
        <Badge>{r.rekap?.jpMengajar} JP</Badge>
        <Badge color={r.kinerja ? 'brand' : 'zinc'}>{r.kinerja ? `Kinerja ${r.kinerja.nilai} · ${r.kinerja.predikat}` : 'Belum ada kinerja final'}</Badge>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Rincian judul="Penerimaan" rows={r.penerimaan} total={slip.totalPenerimaan} />
        <Rincian judul="Potongan" rows={r.potongan} total={slip.totalPotongan} merah />
      </div>
      <div className="mt-4 rounded-xl bg-brand-50 p-4 flex justify-between items-center">
        <span className="font-semibold">Gaji bersih</span><span className="text-xl font-bold num">{formatRp(slip.gajiBersih)}</span>
      </div>
      {bisaUbah && (
        <div className="mt-5">
          <h4 className="text-sm font-semibold mb-2">Penyesuaian periode ini</h4>
          <div className="grid sm:grid-cols-3 gap-3">
            {Object.entries(PENYESUAIAN_LABEL).map(([k, label]) => (
              <Field key={k} label={label}><Input type="number" value={adj[k] ?? ''} onChange={(e) => setAdj({ ...adj, [k]: e.target.value })} placeholder="0" /></Field>
            ))}
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-600">Tambahan insidentil / tidak tetap (mis. LDK, TKA, Tambahan lainnya)</span>
              <Button size="sm" variant="ghost" onClick={() => setAdj({ ...adj, tambahan: [...(adj.tambahan || []), { label: '', jumlah: '' }] })}><Plus className="w-3.5 h-3.5" /> Tambah</Button>
            </div>
            <div className="space-y-1.5">
              {(adj.tambahan || []).map((x: any, i: number) => {
                const ubah = (v: any) => setAdj({ ...adj, tambahan: adj.tambahan.map((y: any, j: number) => (j === i ? { ...y, ...v } : y)) });
                return (
                  <div key={i} className="flex gap-2">
                    <Input className="flex-1" placeholder="Keterangan, mis. LDK" value={x.label} onChange={(e) => ubah({ label: e.target.value })} />
                    <Input className="w-40" type="number" placeholder="0" value={x.jumlah} onChange={(e) => ubah({ jumlah: e.target.value })} />
                    <Button size="sm" variant="ghost" onClick={() => setAdj({ ...adj, tambahan: adj.tambahan.filter((_: any, j: number) => j !== i) })}><Trash2 className="w-3.5 h-3.5" /></Button>
                  </div>
                );
              })}
            </div>
          </div>
          <Field className="mt-3" label="Catatan"><Input value={adj.catatan ?? ''} onChange={(e) => setAdj({ ...adj, catatan: e.target.value })} /></Field>
        </div>
      )}
      {slip.riwayat?.length > 0 && (
        <div className="mt-5">
          <h4 className="text-sm font-semibold mb-2">Riwayat</h4>
          <ul className="text-xs text-slate-600 space-y-1">
            {[...slip.riwayat].reverse().map((h, i) => <li key={i}>{fmtWaktu(h.at)} — <b>{h.aksi}</b> oleh {h.by}{h.catatan ? ` · "${h.catatan}"` : ''}{h.ref ? ` · ref ${h.ref}` : ''}</li>)}
          </ul>
        </div>
      )}
    </Modal>
  );
}

function Rincian({ judul, rows, total, merah }: { judul: string; rows: any[]; total: number; merah?: boolean }) {
  return (
    <div className="rounded-xl border border-slate-200">
      <div className={cn('px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-t-xl', merah ? 'bg-rose-50 text-rose-700' : 'bg-slate-50 text-slate-600')}>{judul}</div>
      <ul className="divide-y divide-slate-100 text-sm">
        {rows.length === 0 && <li className="px-3 py-2 text-slate-400">—</li>}
        {rows.map((x) => (
          <li key={x.kode} className="px-3 py-1.5 flex justify-between gap-3">
            <span>{x.label}{x.ket && <span className="block text-[11px] text-slate-500">{x.ket}</span>}</span>
            <span className="num shrink-0">{formatRp(x.jumlah)}</span>
          </li>
        ))}
      </ul>
      <div className="px-3 py-2 border-t border-slate-200 flex justify-between font-semibold text-sm"><span>Total</span><span className="num">{formatRp(total)}</span></div>
    </div>
  );
}

function TabelTransfer({ list }: { list: Slip[] }) {
  const baris = list.map((s) => ({ s, ...tahapTransfer(s.rincian.penerimaan, s.gajiBersih) }));
  const jml = (k: 'tahap1' | 'tahap2') => baris.reduce((a, b) => a + b[k], 0);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs text-slate-500">
          <tr>
            <th className="text-left font-medium px-3 py-2">No</th>
            <th className="text-left font-medium px-3 py-2">Nama</th>
            <th className="text-right font-medium px-3 py-2">Tahap 1<div className="font-normal text-[10px]">gaji pokok + tunj. jabatan</div></th>
            <th className="text-right font-medium px-3 py-2">Tahap 2<div className="font-normal text-[10px]">sisanya</div></th>
            <th className="text-right font-medium px-3 py-2">Total</th>
            <th className="text-left font-medium px-3 py-2">Bank</th>
            <th className="text-left font-medium px-3 py-2">Nomor</th>
            <th className="text-left font-medium px-3 py-2">Atas nama</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {baris.map(({ s, tahap1, tahap2 }, i) => (
            <tr key={s.id}>
              <td className="px-3 py-2 text-slate-500">{i + 1}</td>
              <td className="px-3 py-2 font-medium">{s.rincian.pegawai.nama}</td>
              <td className="px-3 py-2 text-right num">{formatRp(tahap1)}</td>
              <td className="px-3 py-2 text-right num">{formatRp(tahap2)}</td>
              <td className="px-3 py-2 text-right num font-semibold">{formatRp(s.gajiBersih)}</td>
              <td className="px-3 py-2 text-xs">{s.rincian.pegawai.bank}</td>
              <td className="px-3 py-2 num text-xs">{s.rincian.pegawai.noRekening}</td>
              <td className="px-3 py-2 text-xs">{s.rincian.pegawai.atasNama}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-slate-50 font-semibold">
          <tr>
            <td className="px-3 py-2" colSpan={2}>Total</td>
            <td className="px-3 py-2 text-right num">{formatRp(jml('tahap1'))}</td>
            <td className="px-3 py-2 text-right num">{formatRp(jml('tahap2'))}</td>
            <td className="px-3 py-2 text-right num">{formatRp(jml('tahap1') + jml('tahap2'))}</td>
            <td colSpan={3} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
