import { useMemo, useState } from 'react';
import { ChevronDown, Pencil, Plus, Trash2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Field, Input, Modal, cn, fmtTanggal, run } from './ui';
import { HARI, dayOfWeek, eachDate, jamKerjaHari, keteranganLibur, nowWita, type JamKhusus, type Settings } from '../shared/model';

const jamTampil = (j: string) => j.replace(':', '.');
const namaBulan = (ym: string) => fmtTanggal(`${ym}-01`, { month: 'long', year: 'numeric' });
/** Rentang "sampai tanggal" paling panjang saat menambah beberapa tanggal sekaligus. */
const MAKS_HARI_RENTANG = 62;

type Form = { asal?: string; tanggal: string; sampai: string; masuk: string; pulang: string; keterangan: string; jamDiubah: boolean; fleksibel: boolean };

/** Kelompokkan daftar jam khusus per bulan (YYYY-MM), urutan mengikuti daftar masukan. */
function perBulan(list: JamKhusus[]) {
  const out: { bulan: string; isi: JamKhusus[] }[] = [];
  for (const x of list) {
    const b = x.tanggal.slice(0, 7);
    const g = out[out.length - 1];
    if (g && g.bulan === b) g.isi.push(x);
    else out.push({ bulan: b, isi: [x] });
  }
  return out;
}

/**
 * Tab "Jam kerja khusus" di Pengaturan: daftar jam masuk/pulang khusus per tanggal (mis. Sabtu pulang
 * lebih awal, hari ujian), dikelompokkan per bulan. Tanggal yang sudah lewat dipisah agar daftar tetap pendek.
 * Setiap tambah/ubah/hapus langsung tersimpan.
 */
export function JamKhususKelola() {
  const { settings, setSettings, reload, kaldik } = useApp();
  const hariIni = nowWita().tanggal;
  const [tab, setTab] = useState<'datang' | 'lewat'>('datang');
  const [form, setForm] = useState<Form | null>(null);
  const [busy, setBusy] = useState(false);

  const semua = useMemo(() => [...(settings.jamKhusus || [])].sort((a, b) => a.tanggal.localeCompare(b.tanggal)), [settings.jamKhusus]);
  const datang = semua.filter((x) => x.tanggal >= hariIni);
  const lewat = semua.filter((x) => x.tanggal < hariIni).reverse();
  const grup = perBulan(tab === 'datang' ? datang : lewat);

  const biasaPada = (t: string) => jamKerjaHari({ ...settings, jamKhusus: [] }, t);

  const simpanDaftar = async (jamKhusus: JamKhusus[], pesan: string) => {
    setBusy(true);
    const r = await run(() => api<{ settings: Settings }>('/settings', { method: 'PUT', body: { ...settings, jamKhusus } }), pesan);
    setBusy(false);
    if (r) { setSettings(r.settings); reload(); }
    return !!r;
  };

  const bukaTambah = () => {
    // Usulan awal: hari kerja terdekat mulai besok yang belum punya jam khusus, dengan jam biasanya.
    let t = hariIni;
    for (let i = 1; i <= 60; i++) {
      const d = new Date(`${hariIni}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + i);
      const c = d.toISOString().slice(0, 10);
      if (biasaPada(c).hariKerja && !keteranganLibur(settings, c, kaldik) && !semua.some((x) => x.tanggal === c)) { t = c; break; }
    }
    const b = biasaPada(t);
    setForm({ tanggal: t, sampai: '', masuk: b.masuk, pulang: b.pulang, keterangan: '', jamDiubah: false, fleksibel: false });
  };
  const bukaUbah = (x: JamKhusus) =>
    setForm({ asal: x.tanggal, tanggal: x.tanggal, sampai: '', masuk: x.masuk, pulang: x.pulang, keterangan: x.keterangan, jamDiubah: !x.fleksibel, fleksibel: !!x.fleksibel });

  const hapus = async (x: JamKhusus) => {
    if (!confirm(`Hapus jam khusus ${HARI[dayOfWeek(x.tanggal)]}, ${fmtTanggal(x.tanggal, { day: 'numeric', month: 'long', year: 'numeric' })}? Tanggal itu kembali memakai jam kerja biasa.`)) return;
    await simpanDaftar(semua.filter((j) => j.tanggal !== x.tanggal), 'Jam khusus dihapus.');
  };

  return (
    <div>
      <div className="max-w-3xl">
        <p className="mb-3 text-xs text-slate-500">
          Jam masuk dan pulang khusus pada tanggal tertentu, misalnya Sabtu pulang lebih awal atau hari ujian. Pada tanggal itu keterlambatan
          dihitung dari jam masuknya, dan absen masuk ditutup pada jam pulangnya. Pilih <b>Jam fleksibel</b> bila hari itu tidak terikat jam:
          guru tetap absen masuk dan pulang, tanpa status terlambat. Setiap perubahan di sini langsung tersimpan.
        </p>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex flex-1 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            {([['datang', 'Akan datang', datang.length], ['lewat', 'Sudah lewat', lewat.length]] as const).map(([v, l, n]) => (
              <button key={v} type="button" onClick={() => setTab(v)} aria-pressed={tab === v}
                className={cn('flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5', tab === v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500')}>
                {l} <span className="rounded-full bg-slate-200/70 px-1.5 text-[10px]">{n}</span>
              </button>
            ))}
          </div>
          <Button onClick={bukaTambah}><Plus className="w-4 h-4" /> Tambah</Button>
        </div>

        {grup.length === 0 ? (
          <Card>
            <Empty>
              {tab === 'datang'
                ? <>Belum ada jam khusus yang akan datang.<br />Ketuk <b>Tambah</b> bila suatu hari pulang lebih awal, masuk lebih siang, atau berjam fleksibel.</>
                : 'Belum ada jam khusus yang sudah lewat.'}
            </Empty>
          </Card>
        ) : (
          <div className="space-y-3">
            {grup.map((g, gi) => (
              <details key={g.bulan} open={tab === 'datang' || gi === 0} className="group overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm font-semibold text-slate-800">{namaBulan(g.bulan)}</span>
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    {g.isi.length} tanggal <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {g.isi.map((x) => (
                    <Baris key={x.tanggal} x={x} hariIni={hariIni} biasa={biasaPada(x.tanggal)} libur={keteranganLibur(settings, x.tanggal, kaldik)}
                      busy={busy} onUbah={() => bukaUbah(x)} onHapus={() => hapus(x)} />
                  ))}
                </ul>
              </details>
            ))}
          </div>
        )}
        <p className="mt-3 text-[11px] text-slate-500">
          Bila sebuah tanggal libur penuh, catat di tab Umum &gt; Hari libur, atau lewat tombol "Ubah jam hari ini" di Kehadiran.
        </p>
      </div>

      {form && (
        <FormJamKhusus form={form} setForm={setForm} semua={semua} busy={busy} onTutup={() => setForm(null)}
          onSimpan={async (jamKhusus, pesan) => { if (await simpanDaftar(jamKhusus, pesan)) setForm(null); }} />
      )}
    </div>
  );
}

function Baris({ x, hariIni, biasa, libur, busy, onUbah, onHapus }: {
  x: JamKhusus; hariIni: string; biasa: ReturnType<typeof jamKerjaHari>; libur: string; busy: boolean; onUbah: () => void; onHapus: () => void;
}) {
  const beda = !x.fleksibel && biasa.hariKerja && (biasa.biasa.masuk !== x.masuk || biasa.biasa.pulang !== x.pulang);
  const lewat = x.tanggal < hariIni;
  return (
    <li className={cn('flex items-center gap-3 px-4 py-3', lewat && 'opacity-70')}>
      <div className={cn('flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl', x.tanggal === hariIni ? 'bg-ink text-white' : 'bg-brand-50 text-brand-900')}>
        <span className="text-lg font-bold leading-none num">{Number(x.tanggal.slice(8, 10))}</span>
        <span className={cn('mt-0.5 text-[10px] font-semibold uppercase', x.tanggal === hariIni ? 'text-gold' : 'text-brand-600')}>{HARI[dayOfWeek(x.tanggal)].slice(0, 3)}</span>
      </div>
      <button type="button" onClick={onUbah} className="min-w-0 flex-1 text-left">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {x.fleksibel
            ? <Badge color="green">Jam fleksibel</Badge>
            : <span className="text-sm font-semibold text-slate-800 num">{jamTampil(x.masuk)}–{jamTampil(x.pulang)}</span>}
          {x.tanggal === hariIni && <Badge color="amber">Hari ini</Badge>}
          {libur && <Badge color="rose">Libur</Badge>}
        </div>
        <div className="truncate text-xs text-slate-600">{x.fleksibel ? (x.keterangan && x.keterangan !== 'Jam fleksibel' ? x.keterangan : 'Absen masuk & pulang dicatat, tanpa terlambat') : x.keterangan || 'Jam khusus'}</div>
        {beda && <div className="text-[11px] text-slate-400">Biasanya {jamTampil(biasa.biasa.masuk)}–{jamTampil(biasa.biasa.pulang)}</div>}
      </button>
      <div className="flex shrink-0 items-center">
        <Button variant="ghost" size="sm" aria-label="Ubah" onClick={onUbah} disabled={busy}><Pencil className="w-4 h-4" /></Button>
        <Button variant="ghost" size="sm" aria-label="Hapus" onClick={onHapus} disabled={busy} className="hover:text-rose-600"><Trash2 className="w-4 h-4" /></Button>
      </div>
    </li>
  );
}

function FormJamKhusus({ form, setForm, semua, busy, onTutup, onSimpan }: {
  form: Form; setForm: (f: Form) => void; semua: JamKhusus[]; busy: boolean; onTutup: () => void;
  onSimpan: (jamKhusus: JamKhusus[], pesan: string) => void;
}) {
  const { settings, kaldik } = useApp();
  const ubah = !!form.asal;
  const biasa = (t: string) => jamKerjaHari({ ...settings, jamKhusus: [] }, t);
  const b = form.tanggal ? biasa(form.tanggal) : null;

  // Tanggal yang akan diberi jam khusus: satu tanggal, atau semua hari kerja dalam rentang (lewati libur).
  const rentang = !ubah && form.sampai && form.tanggal && form.sampai > form.tanggal;
  const tanggal = !form.tanggal ? [] : rentang
    ? eachDate(form.tanggal, form.sampai).filter((t) => biasa(t).hariKerja && !keteranganLibur(settings, t, kaldik))
    : [form.tanggal];
  const terlaluPanjang = rentang && eachDate(form.tanggal, form.sampai).length > MAKS_HARI_RENTANG;
  const sudahAda = tanggal.filter((t) => t !== form.asal && semua.some((x) => x.tanggal === t));
  const liburManual = settings.hariLibur.some((h) => h.tanggal === form.tanggal);
  const ketLibur = form.tanggal ? keteranganLibur(settings, form.tanggal, kaldik) : '';

  const salah = !form.tanggal ? 'Pilih tanggalnya.'
    : form.sampai && form.sampai < form.tanggal && !ubah ? '"Sampai tanggal" harus sesudah tanggal mulai.'
    : terlaluPanjang ? `Rentang paling panjang ${MAKS_HARI_RENTANG} hari.`
    : tanggal.length === 0 ? 'Tidak ada hari kerja dalam rentang itu.'
    : !form.fleksibel && form.pulang <= form.masuk ? 'Jam pulang harus setelah jam masuk.'
    : !rentang && liburManual ? 'Tanggal ini tercatat sebagai hari libur di Pengaturan, jadi jam khusus tidak bisa dipasang.'
    : '';

  const gantiTanggal = (t: string) => {
    const jb = t ? biasa(t) : null;
    setForm({ ...form, tanggal: t, ...(!form.jamDiubah && jb ? { masuk: jb.masuk, pulang: jb.pulang } : {}) });
  };
  const simpan = () => {
    if (salah) return;
    const ganti = new Set([...tanggal, ...(form.asal ? [form.asal] : [])]);
    const keterangan = form.keterangan.trim() || (form.fleksibel ? 'Jam fleksibel' : 'Pulang lebih awal');
    // Jam fleksibel: jam masuk/pulang tidak dipakai; disimpan sebagai jam biasa tanggal itu.
    const baru: JamKhusus[] = tanggal.map((t) => form.fleksibel
      ? { tanggal: t, masuk: biasa(t).masuk, pulang: biasa(t).pulang, keterangan, fleksibel: true }
      : { tanggal: t, masuk: form.masuk, pulang: form.pulang, keterangan });
    const daftar = [...semua.filter((x) => !ganti.has(x.tanggal)), ...baru].sort((a, c) => a.tanggal.localeCompare(c.tanggal));
    onSimpan(daftar, ubah ? 'Jam khusus diperbarui.' : tanggal.length > 1 ? `Jam khusus untuk ${tanggal.length} tanggal tersimpan.` : 'Jam khusus tersimpan.');
  };

  return (
    <Modal open onClose={onTutup} title={ubah ? 'Ubah jam khusus' : 'Tambah jam khusus'}
      footer={<><Button variant="secondary" onClick={onTutup}>Batal</Button><Button onClick={simpan} loading={busy} disabled={!!salah}>Simpan</Button></>}>
      <div className="grid grid-cols-2 gap-3">
        <Field label={ubah ? 'Tanggal' : 'Tanggal (mulai)'} className={ubah ? 'col-span-2' : ''}>
          <Input type="date" value={form.tanggal} onChange={(e) => gantiTanggal(e.target.value)} />
        </Field>
        {!ubah && (
          <Field label="Sampai tanggal (opsional)">
            <Input type="date" value={form.sampai} min={form.tanggal || undefined} onChange={(e) => setForm({ ...form, sampai: e.target.value })} />
          </Field>
        )}
        <p className="col-span-2 -mt-1 text-[11px] text-slate-500">
          {!form.tanggal ? 'Pilih tanggal.'
            : rentang ? `${tanggal.length} hari kerja dari ${fmtTanggal(form.tanggal)} sampai ${fmtTanggal(form.sampai)}. Hari libur dan hari bukan hari kerja dilewati.`
            : ketLibur ? `${HARI[dayOfWeek(form.tanggal)]}: libur (${ketLibur}).`
            : b && b.hariKerja ? `${HARI[dayOfWeek(form.tanggal)]}: jam biasa ${jamTampil(b.masuk)}–${jamTampil(b.pulang)}.`
            : `${HARI[dayOfWeek(form.tanggal)]} bukan hari kerja.`}
        </p>
        <div className="col-span-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Jenis jam">
          {([[false, 'Jam tertentu', 'Atur jam masuk & pulang'], [true, 'Jam fleksibel', 'Cukup absen masuk & pulang']] as const).map(([v, judul, sub]) => (
            <button key={judul} type="button" role="radio" aria-checked={form.fleksibel === v} onClick={() => setForm({ ...form, fleksibel: v })}
              className={cn('rounded-xl border p-2.5 text-left transition-colors', form.fleksibel === v ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-slate-200 hover:border-slate-300')}>
              <div className="text-sm font-semibold text-slate-800">{judul}</div>
              <div className="text-[11px] text-slate-500">{sub}</div>
            </button>
          ))}
        </div>
        {form.fleksibel ? (
          <p className="col-span-2 rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-800">
            Pada tanggal ini guru tetap absen masuk dan pulang di titik sekolah, tetapi tidak terikat jam kerja: tidak ada status terlambat,
            tidak ada potongan keterlambatan, dan absen masuk tidak ditutup oleh jam. Tanggal ini tetap dihitung hari kerja.
          </p>
        ) : (
          <>
            <Field label="Jam masuk"><Input type="time" value={form.masuk} onChange={(e) => setForm({ ...form, masuk: e.target.value, jamDiubah: true })} /></Field>
            <Field label="Jam pulang"><Input type="time" value={form.pulang} onChange={(e) => setForm({ ...form, pulang: e.target.value, jamDiubah: true })} /></Field>
          </>
        )}
        <Field label="Keterangan" className="col-span-2">
          <Input placeholder={form.fleksibel ? 'mis. Classmeeting, kegiatan luar kelas, rapat kerja' : 'mis. Pulang lebih awal, rapat guru, persiapan ujian'} value={form.keterangan} maxLength={120} onChange={(e) => setForm({ ...form, keterangan: e.target.value })} />
        </Field>
      </div>
      {sudahAda.length > 0 && !salah && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800">
          {sudahAda.length === 1 ? `${fmtTanggal(sudahAda[0])} sudah punya jam khusus` : `${sudahAda.length} tanggal sudah punya jam khusus`}; jam lamanya akan diganti.
        </p>
      )}
      {salah && form.tanggal && <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-700">{salah}</p>}
    </Modal>
  );
}
