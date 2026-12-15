import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Settings as Gear, Save, Plus, Trash2, CalendarDays, RefreshCw, CalendarClock } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Field, Input, PageHeader, Select, cn, fmtTanggal, run } from '../components/ui';
import { JamKhususRingkas } from '../components/JamKhusus';
import { JamKhususKelola } from '../components/JamKhususKelola';
import { PengesahanSlip } from '../components/PengesahanSlip';
import type { HariKaldik } from '../shared/kaldik';
import { HARI, type Settings, type Predikat } from '../shared/model';

export default function PengaturanPage() {
  const { settings, setSettings, reload } = useApp();
  const [s, setS] = useState<Settings>(structuredClone(settings));
  const [busy, setBusy] = useState(false);
  const [param, setParam] = useSearchParams();
  const tab: 'umum' | 'jam-khusus' = param.get('tab') === 'jam-khusus' ? 'jam-khusus' : 'umum';
  const pilihTab = (t: typeof tab) => setParam(t === 'umum' ? {} : { tab: t }, { replace: true });
  const sek = (k: keyof Settings['sekolah'], v: string) => setS({ ...s, sekolah: { ...s.sekolah, [k]: v } });
  const tarif = (k: keyof Omit<Settings['tarif'], 'ijazah'>, v: string) => setS({ ...s, tarif: { ...s.tarif, [k]: Number(v) || 0 } });

  const simpan = async () => {
    setBusy(true);
    const r = await run(() => api<{ settings: Settings }>('/settings', { method: 'PUT', body: { ...s, jamKhusus: settings.jamKhusus } }), 'Pengaturan tersimpan.');
    setBusy(false);
    if (r) {
      setSettings(r.settings);
      setS(structuredClone(r.settings));
      reload();
    }
  };

  return (
    <div>
      <PageHeader icon={Gear} kicker="Administrasi" title="Pengaturan" desc="Aturan jam kerja, tarif, dan kebijakan kinerja. Perubahan tarif berlaku saat gaji dihitung (ulang); slip yang sudah diajukan tidak berubah."
        actions={tab === 'umum' ? <Button onClick={simpan} loading={busy}><Save className="w-4 h-4" /> Simpan</Button> : undefined} />
      <div className="mb-4 flex max-w-md rounded-2xl border border-line bg-white p-1 text-sm font-semibold no-print" role="tablist">
        {([['umum', 'Umum', Gear], ['jam-khusus', 'Jam kerja khusus', CalendarClock]] as const).map(([v, l, Ikon]) => (
          <button key={v} type="button" role="tab" onClick={() => pilihTab(v)} aria-selected={tab === v}
            className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2', tab === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-50')}>
            <Ikon className="h-4 w-4" /> {l}
          </button>
        ))}
      </div>
      {tab === 'jam-khusus' ? <JamKhususKelola /> : (
      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Identitas & penandatangan" className="pb-4">
          <div className="px-4 grid sm:grid-cols-2 gap-3">
            <Field label="Nama sekolah" className="sm:col-span-2"><Input value={s.sekolah.nama} onChange={(e) => sek('nama', e.target.value)} /></Field>
            <Field label="Alamat" className="sm:col-span-2"><Input value={s.sekolah.alamat} onChange={(e) => sek('alamat', e.target.value)} /></Field>
            <Field label="Kontak di kop surat" className="sm:col-span-2" hint="Tampil di bawah alamat pada kop slip gaji."><Input value={s.sekolah.kontak} onChange={(e) => sek('kontak', e.target.value)} /></Field>
            <Field label="Kota (tempat tanda tangan)"><Input value={s.sekolah.kota} onChange={(e) => sek('kota', e.target.value)} /></Field>
            <Field label="Ketua Yayasan"><Input value={s.sekolah.ketuaYayasan} onChange={(e) => sek('ketuaYayasan', e.target.value)} /></Field>
            <Field label="Kepala Sekolah"><Input value={s.sekolah.kepsek} onChange={(e) => sek('kepsek', e.target.value)} /></Field>
            <Field label="NIY Kepala Sekolah"><Input value={s.sekolah.kepsekNiy} onChange={(e) => sek('kepsekNiy', e.target.value)} /></Field>
            <Field label="Bendahara"><Input value={s.sekolah.bendahara} onChange={(e) => sek('bendahara', e.target.value)} /></Field>
            <Field label="NIY Bendahara"><Input value={s.sekolah.bendaharaNiy} onChange={(e) => sek('bendaharaNiy', e.target.value)} /></Field>
            <Field label="Alamat SIM Sarpras" className="sm:col-span-2" hint="Tautan di menu samping."><Input value={s.sekolah.linkSarpras} onChange={(e) => sek('linkSarpras', e.target.value)} /></Field>
          </div>
        </Card>

        <PengesahanSlip />

        <Card title="Jam kerja & kehadiran" className="pb-4">
          <div className="px-4 grid sm:grid-cols-3 gap-3">
            <div className="sm:col-span-3">
              <div className="text-xs font-medium text-slate-600 mb-1">Hari & jam kerja</div>
              <div className="rounded-lg border border-slate-200 divide-y divide-slate-100">
                {[1, 2, 3, 4, 5, 6, 0].map((i) => {
                  const aktif = s.hariKerja.includes(i);
                  const j = s.jamKerja[String(i)] || { masuk: s.jamMasuk, pulang: s.jamPulang };
                  const setJ = (patch: Partial<typeof j>) => setS({ ...s, jamKerja: { ...s.jamKerja, [String(i)]: { ...j, ...patch } } });
                  return (
                    <div key={i} className={cn('grid grid-cols-[84px_1fr_1fr] sm:grid-cols-[110px_1fr_1fr] items-center gap-2 px-3 py-2', !aktif && 'bg-slate-50')}>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={aktif} onChange={(e) => setS({ ...s, hariKerja: e.target.checked ? [...s.hariKerja, i].sort() : s.hariKerja.filter((d) => d !== i), jamKerja: { ...s.jamKerja, [String(i)]: j } })} />
                        {HARI[i]}
                      </label>
                      {aktif ? (
                        <>
                          <label className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:gap-2 text-xs text-slate-500">Masuk <Input type="time" value={j.masuk} onChange={(e) => setJ({ masuk: e.target.value })} className="h-8" /></label>
                          <label className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:gap-2 text-xs text-slate-500">Pulang <Input type="time" value={j.pulang} onChange={(e) => setJ({ pulang: e.target.value })} className="h-8" /></label>
                        </>
                      ) : <span className="col-span-2 text-xs text-slate-400">Libur</span>}
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Keterlambatan dihitung dari jam masuk hari tersebut. Absen mandiri ditutup setelah jam pulang.</p>
            </div>
            <JamKhususRingkas onKelola={() => pilihTab('jam-khusus')} />
            <Field label="Toleransi keterlambatan (menit)" hint="0 = terlambat sejak menit pertama"><Input type="number" min={0} value={s.toleransiMenit} onChange={(e) => setS({ ...s, toleransiMenit: Number(e.target.value) || 0 })} /></Field>
            <Field label="Absen mandiri oleh guru" className="sm:col-span-2"><Select value={s.absenMandiri ? '1' : '0'} onChange={(e) => setS({ ...s, absenMandiri: e.target.value === '1' })}><option value="1">Aktif — guru absen sendiri dari HP/laptop</option><option value="0">Nonaktif — hanya Kepala Sekolah yang mencatat</option></Select></Field>
            <div className="sm:col-span-3 rounded-lg border border-slate-200 p-3">
              <div className="text-xs font-medium text-slate-600 mb-2">Lokasi absen mandiri (dari HP)</div>
              <div className="grid sm:grid-cols-4 gap-3">
                <Field label="Batasi lokasi"><Select value={s.lokasiAbsen.aktif ? '1' : '0'} onChange={(e) => setS({ ...s, lokasiAbsen: { ...s.lokasiAbsen, aktif: e.target.value === '1' } })}><option value="1">Aktif — hanya di sekitar sekolah</option><option value="0">Nonaktif — dari mana saja</option></Select></Field>
                <Field label="Lintang (latitude)"><Input type="number" step="any" value={s.lokasiAbsen.lat} onChange={(e) => setS({ ...s, lokasiAbsen: { ...s.lokasiAbsen, lat: Number(e.target.value) } })} /></Field>
                <Field label="Bujur (longitude)"><Input type="number" step="any" value={s.lokasiAbsen.lng} onChange={(e) => setS({ ...s, lokasiAbsen: { ...s.lokasiAbsen, lng: Number(e.target.value) } })} /></Field>
                <Field label="Radius (meter)"><Input type="number" min={5} value={s.lokasiAbsen.radiusMeter} onChange={(e) => setS({ ...s, lokasiAbsen: { ...s.lokasiAbsen, radiusMeter: Number(e.target.value) || 0 } })} /></Field>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Titik sekolah dapat dicek di <a className="text-brand-600 underline" href={`https://www.google.com/maps?q=${s.lokasiAbsen.lat},${s.lokasiAbsen.lng}`} target="_blank" rel="noreferrer">Google Maps</a>.
                Untuk mengubahnya, buka lokasi di Google Maps, klik kanan/tahan titiknya, lalu salin angka koordinatnya ke sini.
                Karena GPS HP tidak selalu tepat, server memberi kelonggaran sebesar akurasi GPS, paling banyak sebesar radius.
              </p>
            </div>
            <Field label="Batas pengajuan cuti (H-minus hari)" hint="Guru/tendik mengajukan cuti paling lambat sekian hari sebelum tanggal mulai. 0 = tanpa batas."><Input type="number" min={0} max={60} value={s.batasCutiHari} onChange={(e) => setS({ ...s, batasCutiHari: Number(e.target.value) || 0 })} /></Field>
            <div className="sm:col-span-3">
              <div className="flex items-center justify-between mb-1"><span className="text-xs font-medium text-slate-600">Hari libur (tidak dihitung hari kerja)</span>
                <Button size="sm" variant="ghost" onClick={() => setS({ ...s, hariLibur: [...s.hariLibur, { tanggal: '', keterangan: '' }] })}><Plus className="w-3.5 h-3.5" /> Tambah</Button></div>
              <div className="space-y-1.5">{s.hariLibur.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <Input type="date" className="w-40" value={h.tanggal} onChange={(e) => setS({ ...s, hariLibur: s.hariLibur.map((x, j) => (j === i ? { ...x, tanggal: e.target.value } : x)) })} />
                  <Input placeholder="Keterangan" value={h.keterangan} onChange={(e) => setS({ ...s, hariLibur: s.hariLibur.map((x, j) => (j === i ? { ...x, keterangan: e.target.value } : x)) })} />
                  <Button variant="ghost" size="sm" onClick={() => setS({ ...s, hariLibur: s.hariLibur.filter((_, j) => j !== i) })}><Trash2 className="w-4 h-4" /></Button>
                </div>
              ))}</div>
            </div>
          </div>
        </Card>

        <KaldikCard s={s} setS={setS} />

        <Card title="Tarif & potongan" className="pb-4">
          <div className="px-4 grid sm:grid-cols-2 gap-3">
            <Field label="Potongan terlambat tanpa udzur syar'i (per menit)"><Input type="number" value={s.tarif.potonganTerlambatPerMenit} onChange={(e) => tarif('potonganTerlambatPerMenit', e.target.value)} /></Field>
            <Field label="Potongan tambahan alpa per hari" hint="Di luar uang kehadiran yang sudah hilang. 0 = seperti sheet gaji."><Input type="number" value={s.tarif.potonganAlpaPerHari} onChange={(e) => tarif('potonganAlpaPerHari', e.target.value)} /></Field>
            <Field label="Honor/potongan infal per JP"><Input type="number" value={s.tarif.infalPerJp} onChange={(e) => tarif('infalPerJp', e.target.value)} /></Field>
            <Field label="Tunjangan kompetensi linier"><Input type="number" value={s.tarif.linier} onChange={(e) => tarif('linier', e.target.value)} /></Field>
            <Field label="Tunjangan per tahun pengalaman"><Input type="number" value={s.tarif.perTahunPengalaman} onChange={(e) => tarif('perTahunPengalaman', e.target.value)} /></Field>
            <Field label="Tunjangan per tahun masa kerja"><Input type="number" value={s.tarif.perTahunMasaKerja} onChange={(e) => tarif('perTahunMasaKerja', e.target.value)} /></Field>
            <div className="sm:col-span-2">
              <div className="text-xs font-medium text-slate-600 mb-1">Tunjangan ijazah per jenjang</div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{Object.keys(s.tarif.ijazah).map((j) => (
                <Field key={j} label={j}><Input type="number" value={s.tarif.ijazah[j]} onChange={(e) => setS({ ...s, tarif: { ...s.tarif, ijazah: { ...s.tarif.ijazah, [j]: Number(e.target.value) || 0 } } })} /></Field>
              ))}</div>
            </div>
          </div>
        </Card>

        <Card title="Kebijakan kinerja" className="pb-4">
          <div className="px-4 grid sm:grid-cols-2 gap-3">
            <Field label="Periode penilaian aktif" hint='Format: "2026/2027 Ganjil" atau "2026/2027 Genap"'><Input value={s.kinerja.periodeAktif} onChange={(e) => setS({ ...s, kinerja: { ...s.kinerja, periodeAktif: e.target.value } })} /></Field>
            <Field label="Bobot penilaian atasan (%)" hint="Sisanya dari penilaian diri."><Input type="number" min={50} max={100} value={s.kinerja.bobotAtasan} onChange={(e) => setS({ ...s, kinerja: { ...s.kinerja, bobotAtasan: Number(e.target.value) || 80 } })} /></Field>
            <Field label="Kaitkan tunjangan kinerja dengan predikat" className="sm:col-span-2">
              <Select value={s.kinerja.kaitkanTunjangan ? '1' : '0'} onChange={(e) => setS({ ...s, kinerja: { ...s.kinerja, kaitkanTunjangan: e.target.value === '1' } })}>
                <option value="1">Ya — tunjangan kinerja dibayar sesuai persentase predikat</option><option value="0">Tidak — tunjangan kinerja dibayar penuh</option>
              </Select>
            </Field>
            {s.kinerja.kaitkanTunjangan && (Object.keys(s.kinerja.faktorTunjangan) as Predikat[]).map((p) => (
              <Field key={p} label={`${p} (%)`}><Input type="number" min={0} max={150} value={s.kinerja.faktorTunjangan[p]} onChange={(e) => setS({ ...s, kinerja: { ...s.kinerja, faktorTunjangan: { ...s.kinerja.faktorTunjangan, [p]: Number(e.target.value) || 0 } } })} /></Field>
            ))}
            <p className="sm:col-span-2 text-[11px] text-slate-500">Pegawai yang belum memiliki penilaian final tetap menerima tunjangan kinerja 100%. Predikat: Amat Baik ≥ 91, Baik 76–90, Cukup 61–75, Kurang 51–60, Sangat Kurang ≤ 50.</p>
          </div>
        </Card>
      </div>
      )}
    </div>
  );
}

interface StatusKaldik {
  aktif: boolean;
  url: string;
  galat: string;
  dariSalinan: boolean;
  diperiksa: string;
  berubah: string | null;
  jumlahKegiatan: number;
  tahunAjaran: string[];
  hari: (HariKaldik & { tanggal: string })[];
}

/** Kalender pendidikan: sumber kaldik, aturan JP saat ujian, dan hari yang terpengaruh. */
function KaldikCard({ s, setS }: { s: Settings; setS: (s: Settings) => void }) {
  const { now } = useApp();
  const [st, setSt] = useState<StatusKaldik | null>(null);
  const [busy, setBusy] = useState(false);
  const k = s.kaldik;
  const setK = (patch: Partial<Settings['kaldik']>) => setS({ ...s, kaldik: { ...k, ...patch } });
  const muat = useCallback(async (ulang = false) => {
    setBusy(true);
    const r = await run(() => api<StatusKaldik>(ulang ? '/kaldik/muat-ulang' : '/kaldik', ulang ? { method: 'POST' } : undefined), ulang ? 'Kalender pendidikan dibaca ulang.' : undefined);
    setBusy(false);
    if (r) setSt(r);
  }, []);
  useEffect(() => { muat(); }, [muat]);
  const mendatang = (st?.hari || []).filter((h) => h.tanggal >= now.tanggal).slice(0, 12);

  return (
    <Card title={<span className="flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Kalender pendidikan (kaldik)</span>} className="pb-4 lg:col-span-2"
      action={<Button size="sm" variant="ghost" onClick={() => muat(true)} loading={busy} disabled={!st?.aktif}><RefreshCw className="w-3.5 h-3.5" /> Baca ulang</Button>}>
      <div className="px-4 grid sm:grid-cols-3 gap-3">
        <Field label="Ikuti kalender pendidikan"><Select value={k.aktif ? '1' : '0'} onChange={(e) => setK({ aktif: e.target.value === '1' })}><option value="1">Aktif — libur & ujian dibaca otomatis</option><option value="0">Nonaktif — hanya hari libur manual</option></Select></Field>
        <Field label="Alamat data kaldik" className="sm:col-span-2" hint="Berkas kaldik-sinkron.json dari situs Kalender Pendidikan (yang juga dibaca SIMPEL)."><Input value={k.url} onChange={(e) => setK({ url: e.target.value })} /></Field>
        <Field label="JP mengajar saat kelas ujian/PKL/MPLS" className="sm:col-span-3"
          hint="Saat kelas sedang ujian atau tidak ada KBM reguler, guru tetap wajib hadir. Pilihan ini menentukan apakah jam pelajaran kelas itu tetap masuk honor JP.">
          <Select value={k.hitungJpSaatUjian ? '1' : '0'} onChange={(e) => setK({ hitungJpSaatUjian: e.target.value === '1' })}>
            <option value="1">Tetap dihitung — JP sesuai jadwal walau kelas sedang ujian (bawaan)</option>
            <option value="0">Tidak dihitung — hanya JP kelas yang benar-benar belajar</option>
          </Select>
        </Field>
        <div className="sm:col-span-3 text-[11px] text-slate-500 space-y-1">
          <p>Aturan: libur untuk semua kelas (atau libur nasional) = bukan hari kerja, tidak dihitung alpa/terlambat, absen mandiri ditutup, dan uang kehadiran mengikuti jumlah hari kerja.
            Libur sebagian kelas atau ujian = guru tetap masuk, JP kelas itu mengikuti pilihan di atas, dan tidak perlu guru pengganti. Guru Non Induk hanya wajib hadir pada hari yang ada JP mengajarnya.</p>
          {st && st.aktif && (
            <p>
              {st.jumlahKegiatan} kegiatan terbaca{st.tahunAjaran.length ? ` (TA ${st.tahunAjaran.join(', ')})` : ''}{st.berubah ? `, data terakhir berubah ${fmtTanggal(st.berubah.slice(0, 10))}` : ''}.
              {st.galat && <span className="text-rose-600"> Situs kaldik tidak terbaca ({st.galat}){st.dariSalinan ? ', memakai salinan terakhir.' : ', belum ada salinan — kaldik belum dipakai.'}</span>}
            </p>
          )}
        </div>
        {st?.aktif && (
          <div className="sm:col-span-3">
            <div className="text-xs font-medium text-slate-600 mb-1">Hari mendatang yang terpengaruh</div>
            {mendatang.length ? (
              <div className="rounded-lg border border-slate-200 divide-y divide-slate-100 text-sm">
                {mendatang.map((h) => (
                  <div key={h.tanggal} className="flex flex-wrap items-center gap-2 px-3 py-1.5">
                    <span className="w-32 text-slate-600">{fmtTanggal(h.tanggal)}</span>
                    {h.liburGuru ? <Badge color="amber">Libur guru</Badge> : <Badge color="sky">Guru masuk</Badge>}
                    <span className="flex-1 text-xs text-slate-600">{h.keterangan.join(' · ')}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-xs text-slate-400">Tidak ada.</p>}
          </div>
        )}
      </div>
    </Card>
  );
}
