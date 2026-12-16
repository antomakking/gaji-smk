import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Fingerprint, Repeat } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { HARI, labelFleksibel } from '../shared/model';
import { AbsenKartu } from '../components/Absen';
import { useTampilan } from '../lib/tampilan';
import { Card, PageHeader, Spinner, cn, fmtTanggal } from '../components/ui';

/** Halaman absen cepat (tombol tengah navigasi bawah di tampilan app). */
export default function AbsenPage() {
  const { user, can, namaPegawai } = useApp();
  const { mode } = useTampilan();
  const [d, setD] = useState<any>(null);
  const load = useCallback(() => {
    api('/dashboard').then(setD).catch(() => setD({}));
  }, []);
  useEffect(load, [load]);
  if (!d) return <Spinner />;
  const s = d.saya;
  const hariStr = d.tanggal ? `${HARI[new Date(`${d.tanggal}T00:00:00`).getDay()]}, ${fmtTanggal(d.tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}` : '';

  return (
    <div>
      <PageHeader icon={Fingerprint} kicker={hariStr} title="Absen"
        desc={d.hariKerjaHariIni ? (d.jamKerja?.fleksibel ? `Hari ini: ${labelFleksibel(d.jamKerja.khusus)}. Absen masuk dan pulang tetap dicatat, tanpa terikat jam kerja.` : `Jam kerja hari ini ${d.jamKerja?.masuk}–${d.jamKerja?.pulang} WITA${d.jamKerja?.khusus ? ` (${d.jamKerja.khusus})` : ""}.`) : d.liburHariIni ? `Hari ini libur: ${d.liburHariIni}.` : 'Hari ini bukan hari kerja.'} />
      {!s ? (
        <Card className="p-5 text-sm text-slate-600">
          Akun ini belum ditautkan ke data pegawai, jadi tidak bisa absen.
          {can('hadir.view') && <> Kehadiran pegawai bisa diisi di <Link to="/kehadiran" className="text-brand-700 font-semibold underline">lembar kehadiran</Link>.</>}
        </Card>
      ) : (
        <div className="space-y-4">
          <AbsenKartu d={d} reload={load} variant={mode === 'app' ? 'app' : 'card'} />
          {s.tugasInfal?.some((t: any) => t.guruPenggantiId === user.pegawaiId) && (
            <Card className="p-4 border-amber-200 bg-amber-50 text-sm">
              <div className="font-semibold text-amber-800 flex items-center gap-2"><Repeat className="w-4 h-4" /> Tugas menggantikan (infal) hari ini</div>
              {s.tugasInfal.filter((t: any) => t.guruPenggantiId === user.pegawaiId).map((t: any) => (
                <div key={t.id} className="text-amber-900 mt-1">{t.jam ? t.jam.replace('-', '–') : ''} · <b>{t.kelas}</b> {t.mapel}, menggantikan {namaPegawai(t.guruAbsenId).split(',')[0]}</div>
              ))}
            </Card>
          )}
          {(user.role !== 'Tenaga Kependidikan' || s.jadwal?.length > 0) && (
            <Card className="p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarClock className="w-4 h-4 text-brand-500" /> Jadwal saya hari ini</div>
              {s.jadwal?.length ? (
                <ul className="mt-2 divide-y divide-slate-100">
                  {s.jadwal.map((j: any) => (
                    <li key={j.id} className="py-2 flex items-center justify-between gap-3 text-sm">
                      <span className="min-w-0"><span className={cn('font-semibold', j.jamKe ? 'text-slate-800' : 'text-slate-500')}>{j.kelas}</span> <span className="text-slate-500">· {j.mapel || 'Pendampingan'}</span></span>
                      <span className="text-xs text-slate-500 num shrink-0">{j.jamKe ? `Jam ke-${j.jamKe} · ` : ''}{j.jamMulai}–{j.jamSelesai}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="mt-2 text-sm text-slate-500">Tidak ada jadwal mengajar hari ini.</p>}
              <p className="mt-2 text-[11px] text-slate-400">JP efektif hari ini: <b className="num">{s.jpJadwal || 0} JP</b>, dihitung otomatis saat absen pulang.</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
