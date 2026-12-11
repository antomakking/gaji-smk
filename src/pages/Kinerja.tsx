import { useCallback, useEffect, useMemo, useState } from 'react';
import { Award, Pencil, Eye, Download, Target, Info } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Modal, PageHeader, Select, Spinner, Textarea, cn, fmtWaktu, run } from '../components/ui';
import { RUBRIK, hitungNilai, instrumenUntuk, nilaiAkhir, predikat } from '../shared/model';
import type { Pegawai, Penilaian } from '../lib/types';

const PRED_COLOR: Record<string, string> = { 'Amat Baik': 'green', Baik: 'sky', Cukup: 'amber', Kurang: 'rose', 'Sangat Kurang': 'rose' };

function daftarPeriode(aktif: string) {
  const m = aktif.match(/(\d{4})\/(\d{4})/);
  const y = m ? Number(m[1]) : new Date().getFullYear();
  const out: string[] = [];
  for (let t = y + 1; t >= y - 2; t--) out.push(`${t}/${t + 1} Genap`, `${t}/${t + 1} Ganjil`);
  return Array.from(new Set([aktif, ...out]));
}

export default function KinerjaPage() {
  const { can, user, settings, pegawai, pegawaiById } = useApp();
  const [periode, setPeriode] = useState(settings.kinerja.periodeAktif);
  const [list, setList] = useState<Penilaian[] | null>(null);
  const [edit, setEdit] = useState<{ peg: Pegawai; jenis: 'mandiri' | 'atasan'; readOnly?: boolean } | null>(null);

  const load = useCallback(() => {
    setList(null);
    api<{ penilaian: Penilaian[] }>(`/penilaian?periode=${encodeURIComponent(periode)}`).then((r) => setList(r.penilaian)).catch(() => setList([]));
  }, [periode]);
  useEffect(load, [load]);

  const byKey = useMemo(() => new Map((list || []).map((n) => [`${n.pegawaiId}|${n.jenis}`, n])), [list]);
  const saya = user.pegawaiId ? pegawaiById.get(user.pegawaiId) : undefined;
  const nDiri = saya ? byKey.get(`${saya.id}|mandiri`) : undefined;
  const nAtasan = saya ? byKey.get(`${saya.id}|atasan`) : undefined;
  const lihatSemua = can('kinerja.view');

  const unduh = () => {
    const rows = pegawai.filter((p) => p.aktif).map((p) => {
      const d = byKey.get(`${p.id}|mandiri`);
      const a = byKey.get(`${p.id}|atasan`);
      const akhir = a?.status === 'FINAL' ? nilaiAkhir(a.nilai, d?.nilai, settings.kinerja.bobotAtasan) : undefined;
      return [p.nama, p.jabatan, d?.nilai ?? '', a?.nilai ?? '', a?.status ?? '', akhir ?? '', akhir ? predikat(akhir) : '', a?.rencanaTindakLanjut ?? ''];
    });
    const csv = [['Nama', 'Jabatan', 'Nilai diri', 'Nilai atasan', 'Status', 'Nilai akhir', 'Predikat', 'Rencana tindak lanjut'], ...rows]
      .map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `rekap-kinerja-${periode.replace(/\W+/g, '-')}.csv`;
    a.click();
  };

  return (
    <div>
      <PageHeader icon={Award} kicker="Guru & Tendik" title="Kinerja"
        desc={`Penilaian per semester: penilaian diri oleh guru/staf dan penilaian atasan. Nilai akhir = ${settings.kinerja.bobotAtasan}% atasan + ${100 - settings.kinerja.bobotAtasan}% penilaian diri. Skor kedisiplinan diisi otomatis dari data kehadiran.`}
        actions={lihatSemua && <Button variant="secondary" onClick={unduh} disabled={!list}><Download className="w-4 h-4" /> Unduh rekap</Button>} />
      <div className="flex items-center gap-2 mb-4">
        <Select value={periode} onChange={(e) => setPeriode(e.target.value)} className="w-56">
          {daftarPeriode(settings.kinerja.periodeAktif).map((p) => <option key={p} value={p}>{p}{p === settings.kinerja.periodeAktif ? ' (aktif)' : ''}</option>)}
        </Select>
      </div>

      {!list ? <Spinner /> : (
        <div className="space-y-5">
          {saya && (
            <Card className="p-5">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="text-sm font-semibold">Kinerja saya — {periode}</div>
                  <div className="text-sm text-slate-600 mt-1">
                    Penilaian diri: {nDiri ? <><b>{nDiri.nilai}</b> <Badge color={nDiri.status === 'FINAL' ? 'green' : 'amber'}>{nDiri.status === 'FINAL' ? 'terkirim' : 'draf'}</Badge></> : <span className="text-slate-400">belum diisi</span>}
                  </div>
                  <div className="text-sm text-slate-600 mt-1">
                    Penilaian atasan: {nAtasan ? (() => {
                      const akhir = nilaiAkhir(nAtasan.nilai, nDiri?.nilai, settings.kinerja.bobotAtasan)!;
                      return <>nilai akhir <b>{akhir}</b> <Badge color={PRED_COLOR[predikat(akhir)]}>{predikat(akhir)}</Badge> <span className="text-xs text-slate-500">oleh {nAtasan.penilaiNama}</span></>;
                    })() : <span className="text-slate-400">belum final</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setEdit({ peg: saya, jenis: 'mandiri' })} variant={nDiri?.status === 'FINAL' ? 'secondary' : 'primary'}>
                    <Pencil className="w-4 h-4" /> {nDiri ? 'Buka penilaian diri' : 'Isi penilaian diri'}
                  </Button>
                  {nAtasan && <Button variant="secondary" onClick={() => setEdit({ peg: saya, jenis: 'atasan', readOnly: true })}><Eye className="w-4 h-4" /> Hasil atasan</Button>}
                </div>
              </div>
              {nAtasan?.rencanaTindakLanjut && (
                <div className="mt-4 text-sm bg-brand-50 rounded-lg p-3"><div className="text-[11px] font-semibold text-brand-700 flex items-center gap-1"><Target className="w-3 h-3" /> Rencana tindak lanjut dari atasan</div><p className="mt-1 whitespace-pre-line">{nAtasan.rencanaTindakLanjut}</p></div>
              )}
            </Card>
          )}

          {lihatSemua && (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>{['Pegawai', 'Penilaian diri', 'Penilaian atasan', 'Nilai akhir', ''].map((h) => <th key={h} className="text-left font-medium px-4 py-2">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pegawai.filter((p) => p.aktif).map((p) => {
                      const d = byKey.get(`${p.id}|mandiri`);
                      const a = byKey.get(`${p.id}|atasan`);
                      const akhir = a?.status === 'FINAL' ? nilaiAkhir(a.nilai, d?.nilai, settings.kinerja.bobotAtasan) : undefined;
                      return (
                        <tr key={p.id}>
                          <td className="px-4 py-2"><div className="font-medium">{p.nama}</div><div className="text-[11px] text-slate-500">{p.jabatan} · {p.jenis === 'tendik' ? 'Tendik' : 'Guru'}</div></td>
                          <td className="px-4 py-2">{d ? <>{d.nilai} <Badge color={d.status === 'FINAL' ? 'green' : 'zinc'}>{d.status === 'FINAL' ? 'terkirim' : 'draf'}</Badge></> : <span className="text-slate-400">—</span>}</td>
                          <td className="px-4 py-2">{a ? <>{a.nilai} <Badge color={a.status === 'FINAL' ? 'green' : 'amber'}>{a.status === 'FINAL' ? 'final' : 'draf'}</Badge><div className="text-[11px] text-slate-500">{a.penilaiNama}</div></> : <span className="text-slate-400">—</span>}</td>
                          <td className="px-4 py-2">{akhir !== undefined ? <><b className="num">{akhir}</b> <Badge color={PRED_COLOR[predikat(akhir)]}>{predikat(akhir)}</Badge></> : <span className="text-slate-400">—</span>}</td>
                          <td className="px-4 py-2 text-right">
                            {can('kinerja.nilai') && p.id !== user.pegawaiId
                              ? <Button size="sm" variant={a ? 'secondary' : 'primary'} onClick={() => setEdit({ peg: p, jenis: 'atasan' })}><Pencil className="w-3.5 h-3.5" /> {a ? 'Buka' : 'Nilai'}</Button>
                              : a && <Button size="sm" variant="secondary" onClick={() => setEdit({ peg: p, jenis: 'atasan', readOnly: true })}><Eye className="w-3.5 h-3.5" /> Lihat</Button>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {pegawai.length === 0 && <Empty>Belum ada data pegawai.</Empty>}
              </div>
            </Card>
          )}
          {!saya && !lihatSemua && <Card className="p-5 text-sm text-slate-600">Akun Ustadz/Ustadzah belum ditautkan ke data pegawai.</Card>}
        </div>
      )}

      {edit && (
        <FormPenilaian
          key={`${edit.peg.id}|${edit.jenis}`}
          peg={edit.peg} jenis={edit.jenis} periode={periode} readOnly={edit.readOnly}
          awal={byKey.get(`${edit.peg.id}|${edit.jenis}`)}
          diri={edit.jenis === 'atasan' ? byKey.get(`${edit.peg.id}|mandiri`) : undefined}
          onClose={() => setEdit(null)} onSaved={() => { setEdit(null); load(); }}
        />
      )}
    </div>
  );
}

function FormPenilaian({ peg, jenis, periode, awal, diri, readOnly, onClose, onSaved }: {
  peg: Pegawai; jenis: 'mandiri' | 'atasan'; periode: string; awal?: Penilaian; diri?: Penilaian; readOnly?: boolean; onClose: () => void; onSaved: () => void;
}) {
  const { can } = useApp();
  const instrumen = instrumenUntuk(peg.jenis);
  const [skor, setSkor] = useState<Record<string, number>>(awal?.skor || {});
  const [teks, setTeks] = useState({ kekuatan: awal?.kekuatan || '', pengembangan: awal?.pengembangan || '', rencanaTindakLanjut: awal?.rencanaTindakLanjut || '' });
  const [auto, setAuto] = useState<{ skor: number; rekap: any } | null>(null);
  const [busy, setBusy] = useState(false);
  const autoKey = instrumen.flatMap((a) => a.indikator).find((i) => i.auto)?.key;
  const final = awal?.status === 'FINAL';
  const terkunci = readOnly || (final && !(jenis === 'atasan' && can('kinerja.final')));

  useEffect(() => {
    api(`/penilaian/skor-kehadiran?pegawaiId=${peg.id}&periode=${encodeURIComponent(periode)}`).then((r) => {
      setAuto(r);
      if (autoKey && r.skor && !awal?.skor?.[autoKey]) setSkor((s) => ({ ...s, [autoKey]: r.skor }));
    }).catch(() => undefined);
  }, [peg.id, periode]);

  const nilai = hitungNilai(instrumen, skor);
  const total = instrumen.reduce((a, x) => a + x.indikator.length, 0);
  const terisi = Object.values(skor).filter(Boolean).length;

  const simpan = async (status: 'DRAF' | 'FINAL') => {
    if (status === 'FINAL' && terisi < total) return run(async () => { throw new Error(`Masih ada ${total - terisi} indikator yang belum diisi.`); });
    if (status === 'FINAL' && jenis === 'atasan' && !teks.rencanaTindakLanjut.trim()) return run(async () => { throw new Error('Isi rencana tindak lanjut sebelum memfinalkan.'); });
    setBusy(true);
    const ok = await run(() => api('/penilaian', { method: 'PUT', body: { pegawaiId: peg.id, periode, jenis, skor, ...teks, status } }),
      status === 'FINAL' ? (jenis === 'atasan' ? 'Penilaian difinalkan.' : 'Penilaian diri terkirim.') : 'Draf tersimpan.');
    setBusy(false);
    if (ok) onSaved();
  };

  return (
    <Modal open onClose={onClose} wide="xl"
      title={`${jenis === 'mandiri' ? 'Penilaian diri' : 'Penilaian atasan'} — ${peg.nama}`}
      footer={terkunci ? <Button variant="secondary" onClick={onClose}>Tutup</Button> : (
        <>
          <span className="mr-auto text-sm text-slate-600 self-center">Nilai sementara: <b className="num">{nilai}</b> ({predikat(nilai)}) · {terisi}/{total} indikator</span>
          <Button variant="secondary" onClick={() => simpan('DRAF')} loading={busy}>Simpan draf</Button>
          {(jenis === 'mandiri' || can('kinerja.final')) && <Button onClick={() => simpan('FINAL')} loading={busy}>{jenis === 'mandiri' ? 'Kirim ke atasan' : 'Finalkan'}</Button>}
        </>
      )}>
      <div className="text-xs text-slate-500 mb-4 flex flex-wrap gap-x-4 gap-y-1">
        <span>Periode {periode}</span><span>{peg.jabatan}</span>
        {awal && <span>Terakhir diubah {fmtWaktu(awal.updatedAt)} oleh {awal.penilaiNama}</span>}
        {final && <Badge color="green">Final</Badge>}
      </div>
      <div className="mb-4 grid sm:grid-cols-4 gap-2 text-[11px]">
        {[1, 2, 3, 4].map((n) => <div key={n} className="rounded-lg bg-slate-50 px-2.5 py-1.5"><b>{n}</b> — {RUBRIK[n]}</div>)}
      </div>
      <div className="space-y-5">
        {instrumen.map((a) => (
          <div key={a.key}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-slate-800">{a.label}</h4>
              <span className="text-[11px] text-slate-500">bobot {a.bobot}%</span>
            </div>
            <div className="space-y-2">
              {a.indikator.map((i) => (
                <div key={i.key} className="flex flex-col md:flex-row md:items-center gap-2 rounded-lg border border-slate-100 p-2.5">
                  <div className="flex-1">
                    <div className="text-sm">{i.label}</div>
                    <div className="text-[11px] text-slate-500">Bukti: {i.bukti}
                      {diri?.skor?.[i.key] ? <span className="ml-2 text-brand-600">· nilai diri: {diri.skor[i.key]}</span> : null}
                      {i.auto && auto?.rekap && <span className="ml-2 text-brand-600">· data: hadir {auto.rekap.persenHadir}%, tepat waktu {auto.rekap.persenTepatWaktu}% → saran {auto.skor || '-'}</span>}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((n) => (
                      <button key={n} type="button" disabled={terkunci} onClick={() => setSkor({ ...skor, [i.key]: n })} title={RUBRIK[n]}
                        className={cn('w-9 h-9 rounded-lg text-sm font-semibold border transition-colors disabled:cursor-default',
                          skor[i.key] === n ? 'bg-brand-700 text-white border-brand-700' : 'bg-white text-slate-600 border-slate-200 hover:border-brand-400')}>{n}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-3 mt-5">
        <Field label={jenis === 'mandiri' ? 'Capaian/kekuatan saya' : 'Kekuatan'}><Textarea disabled={terkunci} value={teks.kekuatan} onChange={(e) => setTeks({ ...teks, kekuatan: e.target.value })} /></Field>
        <Field label={jenis === 'mandiri' ? 'Yang ingin saya tingkatkan' : 'Area pengembangan'}><Textarea disabled={terkunci} value={teks.pengembangan} onChange={(e) => setTeks({ ...teks, pengembangan: e.target.value })} /></Field>
        <Field label={jenis === 'mandiri' ? 'Dukungan yang saya butuhkan' : 'Rencana tindak lanjut (coaching/pelatihan, target, tenggat)'}><Textarea disabled={terkunci} value={teks.rencanaTindakLanjut} onChange={(e) => setTeks({ ...teks, rencanaTindakLanjut: e.target.value })} /></Field>
      </div>
      {jenis === 'atasan' && diri && (diri.kekuatan || diri.pengembangan || diri.rencanaTindakLanjut) && (
        <div className="mt-4 text-sm bg-slate-50 rounded-lg p-3 space-y-1">
          <div className="text-[11px] font-semibold text-slate-600 flex items-center gap-1"><Info className="w-3 h-3" /> Catatan dari penilaian diri ({diri.nilai})</div>
          {diri.kekuatan && <p><b>Capaian:</b> {diri.kekuatan}</p>}
          {diri.pengembangan && <p><b>Ingin ditingkatkan:</b> {diri.pengembangan}</p>}
          {diri.rencanaTindakLanjut && <p><b>Dukungan yang dibutuhkan:</b> {diri.rencanaTindakLanjut}</p>}
        </div>
      )}
      {jenis === 'atasan' && !can('kinerja.final') && !terkunci && <p className="mt-3 text-xs text-slate-500">Simpan sebagai draf; Kepala Sekolah yang memfinalkan penilaian.</p>}
    </Modal>
  );
}
