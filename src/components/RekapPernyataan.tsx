import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Select, Spinner, cn, fmtTanggal } from './ui';
import { periodeDariTanggal, periodeInfo, type Kehadiran } from '../shared/model';

const shiftPeriode = (p: string, n: number) => {
  const [y, m] = p.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};

/** 1 lembar mushaf = 2 halaman. */
export const halamanTadarus = (k: Pick<Kehadiran, 'tadarus' | 'tadarusJumlah' | 'tadarusSatuan'>) =>
  k.tadarus === 'YA' ? (Number(k.tadarusJumlah) || 0) * (k.tadarusSatuan === 'LEMBAR' ? 2 : 1) : 0;

type Baris = {
  id: string; nama: string; jabatan: string;
  absenPulang: number; tadarusHari: number; belumTadarus: number; halaman: number;
  absenMasuk: number; pakaianYa: number; pakaianTidak: number; areaYa: number; areaTidak: number;
};

function unduhCsv(nama: string, head: string[], rows: (string | number)[][]) {
  const csv = [head, ...rows].map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = nama;
  a.click();
}

const Jawab = ({ v, ya, tidak, alasan }: { v?: string; ya: string; tidak: string; alasan?: string }) =>
  v === 'YA' ? <span className="text-emerald-700">{ya}</span>
    : v === 'TIDAK' ? <span className="text-rose-700">{tidak}{alasan ? <span className="text-slate-600">: {alasan}</span> : null}</span>
      : <span className="text-slate-400">tidak diisi</span>;

/** Rekap tadarus dan seluruh jawaban pertanyaan absen masuk/pulang per periode (khusus Kepala Sekolah). */
export function RekapPernyataan() {
  const { pegawai, now, namaPegawai } = useApp();
  const [periode, setPeriode] = useState(periodeDariTanggal(now.tanggal));
  const info = periodeInfo(periode);
  const [data, setData] = useState<Kehadiran[] | null>(null);
  const [pilih, setPilih] = useState('');
  useEffect(() => {
    setData(null);
    api<{ kehadiran: Kehadiran[] }>(`/kehadiran?mulai=${info.mulai}&selesai=${info.selesai}`)
      .then((r) => setData(r.kehadiran)).catch(() => setData([]));
  }, [info.mulai, info.selesai]);

  const baris = useMemo<Baris[]>(() => {
    const m = new Map<string, Baris>();
    for (const p of pegawai.filter((x) => x.aktif)) {
      m.set(p.id, { id: p.id, nama: p.nama, jabatan: p.jabatan, absenPulang: 0, tadarusHari: 0, belumTadarus: 0, halaman: 0, absenMasuk: 0, pakaianYa: 0, pakaianTidak: 0, areaYa: 0, areaTidak: 0 });
    }
    for (const k of data || []) {
      const b = m.get(k.pegawaiId);
      if (!b) continue;
      if (k.pakaianRapi) { b.absenMasuk++; if (k.pakaianRapi === 'YA') b.pakaianYa++; else b.pakaianTidak++; }
      if (k.tadarus) {
        b.absenPulang++;
        if (k.tadarus === 'YA') { b.tadarusHari++; b.halaman += halamanTadarus(k); } else b.belumTadarus++;
      }
      if (k.areaRapi === 'YA') b.areaYa++; else if (k.areaRapi === 'TIDAK') b.areaTidak++;
    }
    return [...m.values()].sort((a, b) => b.halaman - a.halaman || a.nama.localeCompare(b.nama));
  }, [data, pegawai]);

  const jawaban = useMemo(() => (data || [])
    .filter((k) => (k.pakaianRapi || k.tadarus || k.areaRapi) && (!pilih || k.pegawaiId === pilih))
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal) || namaPegawai(a.pegawaiId).localeCompare(namaPegawai(b.pegawaiId))), [data, pilih, namaPegawai]);

  const totalHalaman = baris.reduce((a, b) => a + b.halaman, 0);
  const pernahTadarus = baris.filter((b) => b.tadarusHari > 0).length;

  const unduhRekap = () => unduhCsv(`rekap-tadarus-${periode}.csv`,
    ['Nama', 'Jabatan', 'Absen pulang terisi', 'Hari tadarus', 'Belum tadarus', 'Total halaman', 'Rata-rata halaman/hari tadarus', 'Absen masuk terisi', 'Seragam/ID/sepatu sesuai', 'Seragam/ID/sepatu tidak sesuai', 'Area kerja rapi', 'Area kerja belum rapi'],
    baris.map((b) => [b.nama, b.jabatan, b.absenPulang, b.tadarusHari, b.belumTadarus, b.halaman, b.tadarusHari ? Math.round((b.halaman / b.tadarusHari) * 10) / 10 : 0, b.absenMasuk, b.pakaianYa, b.pakaianTidak, b.areaYa, b.areaTidak]));
  const unduhJawaban = () => unduhCsv(`jawaban-absen-${periode}.csv`,
    ['Tanggal', 'Nama', 'Jam masuk', 'Seragam rapi, ID pegawai & sepatu', 'Alasan', 'Jam pulang', 'Tadarus', 'Jumlah', 'Satuan', 'Alasan belum tadarus', 'Area kerja rapi', 'Alasan'],
    jawaban.map((k) => [k.tanggal, namaPegawai(k.pegawaiId), k.jamMasuk, k.pakaianRapi || '-', k.alasanPakaian || '', k.jamPulang, k.tadarus || '-', k.tadarusJumlah || '', (k.tadarusSatuan || '').toLowerCase(), k.alasanTadarus || '', k.areaRapi || '-', k.alasanArea || '']));

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
          <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, -1))} aria-label="Periode sebelumnya"><ChevronLeft className="w-4 h-4" /></Button>
          <div className="text-sm font-semibold w-40 text-center">{info.label}</div>
          <Button variant="secondary" size="sm" onClick={() => setPeriode(shiftPeriode(periode, 1))} aria-label="Periode berikutnya"><ChevronRight className="w-4 h-4" /></Button>
          <span className="text-xs text-slate-500">{info.labelCutoff}</span>
          <div className="flex-1" />
          <Button variant="secondary" size="sm" onClick={unduhRekap} disabled={!data}><Download className="w-4 h-4" /> Unduh rekap (CSV)</Button>
        </div>
        {!data ? <Spinner /> : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4">
              <div className="rounded-xl bg-emerald-50 px-3 py-2.5"><div className="text-[11px] text-emerald-700">Total tadarus</div><div className="text-lg font-bold text-emerald-800">{totalHalaman} halaman</div></div>
              <div className="rounded-xl bg-slate-50 px-3 py-2.5"><div className="text-[11px] text-slate-500">Pegawai yang tadarus</div><div className="text-lg font-bold text-slate-800">{pernahTadarus} / {baris.length}</div></div>
              <div className="rounded-xl bg-slate-50 px-3 py-2.5 col-span-2 sm:col-span-1"><div className="text-[11px] text-slate-500">Catatan</div><div className="text-xs text-slate-600 mt-0.5">1 lembar dihitung 2 halaman. Hanya absen mandiri yang berisi jawaban.</div></div>
            </div>
            <ul className="sm:hidden divide-y divide-slate-100 border-t border-slate-100">
              {baris.map((b) => (
                <li key={b.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0"><div className="font-medium text-sm truncate">{b.nama}</div><div className="text-[11px] text-slate-500">{b.absenPulang} absen pulang terisi</div></div>
                    <div className="text-right shrink-0"><div className="text-base font-bold text-emerald-700">{b.halaman}</div><div className="text-[11px] text-slate-500">halaman</div></div>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-slate-600">
                    <span>Tadarus {b.tadarusHari} hari</span>
                    <span className={b.belumTadarus ? 'text-rose-600 font-semibold' : ''}>Belum {b.belumTadarus}</span>
                    <span className={b.pakaianTidak ? 'text-rose-600' : ''}>Seragam/ID/sepatu {b.pakaianYa}/{b.absenMasuk}</span>
                    <span className={b.areaTidak ? 'text-rose-600' : ''}>Area rapi {b.areaYa}/{b.areaYa + b.areaTidak}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="text-left font-medium px-4 py-2">Pegawai</th>
                    {['Hari tadarus', 'Belum', 'Halaman', 'Rata²/hari', 'Seragam/ID/sepatu', 'Area kerja'].map((h) => <th key={h} className="text-right font-medium px-3 py-2 whitespace-nowrap">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {baris.map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-2"><div className="font-medium">{b.nama}</div><div className="text-[11px] text-slate-500">{b.absenPulang} absen pulang terisi</div></td>
                      <td className="px-3 py-2 text-right">{b.tadarusHari}</td>
                      <td className={cn('px-3 py-2 text-right', b.belumTadarus ? 'text-rose-600 font-semibold' : '')}>{b.belumTadarus}</td>
                      <td className="px-3 py-2 text-right font-semibold">{b.halaman}</td>
                      <td className="px-3 py-2 text-right">{b.tadarusHari ? Math.round((b.halaman / b.tadarusHari) * 10) / 10 : '-'}</td>
                      <td className={cn('px-3 py-2 text-right whitespace-nowrap', b.pakaianTidak ? 'text-rose-600' : '')}>{b.pakaianYa}/{b.absenMasuk}</td>
                      <td className={cn('px-3 py-2 text-right whitespace-nowrap', b.areaTidak ? 'text-rose-600' : '')}>{b.areaYa}/{b.areaYa + b.areaTidak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Card>

      <Card>
        <div className="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
          <BookOpen className="w-4 h-4 text-brand-500" />
          <h2 className="text-sm font-semibold mr-auto">Semua jawaban absen masuk & pulang</h2>
          <Select value={pilih} onChange={(e) => setPilih(e.target.value)} className="w-full sm:w-56">
            <option value="">Semua pegawai</option>
            {pegawai.filter((p) => p.aktif).map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
          </Select>
          <Button variant="secondary" size="sm" onClick={unduhJawaban} disabled={!jawaban.length}><Download className="w-4 h-4" /> Unduh (CSV)</Button>
        </div>
        {!data ? <Spinner /> : jawaban.length === 0 ? <Empty>Belum ada jawaban absen mandiri pada periode ini.</Empty> : (
          <ul className="divide-y divide-slate-100">
            {jawaban.slice(0, 300).map((k) => (
              <li key={k.id} className="p-4 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{namaPegawai(k.pegawaiId)}</span>
                  <Badge color="slate">{fmtTanggal(k.tanggal)}</Badge>
                  {k.tadarus === 'YA' && <Badge color="green">{halamanTadarus(k)} halaman</Badge>}
                </div>
                <div className="mt-1.5 grid gap-1 text-[13px]">
                  <div><span className="text-slate-500">Masuk {k.jamMasuk || '-'}, seragam/ID/sepatu: </span><Jawab v={k.pakaianRapi} ya="sesuai" tidak="tidak sesuai" alasan={k.alasanPakaian} /></div>
                  {k.jamPulang || k.tadarus ? (
                    <>
                      <div><span className="text-slate-500">Pulang {k.jamPulang || '-'}, tadarus: </span><Jawab v={k.tadarus} ya={`${k.tadarusJumlah} ${k.tadarusSatuan === 'LEMBAR' ? 'lembar' : 'halaman'}`} tidak="belum" alasan={k.alasanTadarus} /></div>
                      <div><span className="text-slate-500">Area kerja: </span><Jawab v={k.areaRapi} ya="rapi" tidak="belum rapi" alasan={k.alasanArea} /></div>
                    </>
                  ) : <div className="text-slate-400">Belum absen pulang</div>}
                </div>
              </li>
            ))}
          </ul>
        )}
        {jawaban.length > 300 && <p className="px-4 pb-4 text-xs text-slate-500">Menampilkan 300 jawaban terbaru. Unduh CSV untuk semua {jawaban.length} jawaban.</p>}
      </Card>
    </div>
  );
}
