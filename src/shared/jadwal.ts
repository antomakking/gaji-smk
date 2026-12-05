/**
 * Jadwal mengajar: pembaca format Google Sheets "Jadwal SMK TP …" (sheet "New of ALL" & "Plan"),
 * serta pencarian jam kosong guru untuk penugasan guru pengganti (infal).
 */

export const HARI_SEKOLAH = ['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'] as const;

export interface SlotJadwal {
  hari: number; // 1 = Senin … 6 = Sabtu (sama dengan Date.getDay())
  urut: number; // urutan baris dalam hari
  jamKe: string; // "1".."9"; kosong untuk kegiatan (Upacara, Adab, Dzikir Pagi)
  jamMulai: string; // "07:40"
  jamSelesai: string; // "08:20"
  kelas: string; // "10-A"
  mapel: string;
  kode: string; // kode guru, mis. "KH"
  pegawaiId?: string | null;
}

export interface HasilImpor {
  slot: SlotJadwal[];
  kelas: string[];
  kodeGuru: Record<string, { nama: string; mapel: string[] }>;
  peringatan: string[];
  keterangan: string; // mis. "BERLAKU 20 JULI 2026 · SEMESTER GASAL …"
}

const cell = (r: unknown[], i: number) => String(r?.[i] ?? '').trim();
const RE_JAM = /^(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})/;
const pad = (s: string) => s.padStart(2, '0');

/** Baca sheet jadwal (larik baris → larik sel), format "New of ALL". */
export function parseJadwal(rows: unknown[][]): Omit<HasilImpor, 'kodeGuru'> {
  const peringatan: string[] = [];
  const hdr = rows.find((r) => cell(r, 0).toLowerCase() === 'waktu');
  if (!hdr) throw new Error('Baris judul "Waktu" tidak ditemukan. Pastikan memilih sheet jadwal (mis. "New of ALL").');
  // Kelas: label di kolom D, F, H, … (berpasangan: mapel, kode guru)
  const kelas: { nama: string; col: number }[] = [];
  for (let c = 3; c < hdr.length; c += 2) {
    const v = cell(hdr, c);
    if (!/^\d{1,2}\s*-?\s*[A-Z]$/i.test(v)) break;
    kelas.push({ nama: v.replace(/\s+/g, '').replace(/^(\d+)-?([A-Z])$/i, (_, a, b) => `${a}-${b.toUpperCase()}`), col: c });
  }
  if (!kelas.length) throw new Error('Kolom kelas (7-A, 10-A, …) tidak ditemukan pada baris "Waktu".');
  const baca = hdr.findIndex((v) => String(v ?? '').trim().toUpperCase() === 'BACA DI KELAS');

  const keterangan = rows.slice(0, 5).flatMap((r) => (r || []).map((v) => String(v ?? '').trim()))
    .filter((v) => /BERLAKU|SEMESTER|TAHUN PELAJARAN/i.test(v)).join(' · ');

  const slot: SlotJadwal[] = [];
  let hari = 0;
  let urut = 0;
  for (const r of rows) {
    const h = HARI_SEKOLAH.indexOf(cell(r, 0).toUpperCase() as any);
    if (h >= 0) { hari = h + 1; urut = 0; }
    const m = cell(r, 2).match(RE_JAM);
    if (!m || !hari) continue;
    urut++;
    const jamMulai = `${pad(m[1])}:${m[2]}`;
    const jamSelesai = `${pad(m[3])}:${m[4]}`;
    const jamKe = /^\d+$/.test(cell(r, 1)) ? cell(r, 1) : '';
    kelas.forEach((k, i) => {
      const kodeGrid = cell(r, k.col + 1).toUpperCase();
      const kodeBaca = baca >= 0 ? cell(r, baca + i).toUpperCase() : '';
      const kode = kodeBaca || kodeGrid;
      if (!kode) return;
      if (!/^[A-Z]{1,4}$/.test(kode)) {
        peringatan.push(`${HARI_SEKOLAH[hari - 1]} ${jamMulai} ${k.nama}: kode "${kode}" diabaikan`);
        return;
      }
      if (kodeGrid && kodeBaca && kodeGrid !== kodeBaca) peringatan.push(`${HARI_SEKOLAH[hari - 1]} ${jamMulai} ${k.nama}: kode berbeda (${kodeGrid} vs ${kodeBaca}), dipakai ${kodeBaca}`);
      slot.push({ hari, urut, jamKe, jamMulai, jamSelesai, kelas: k.nama, mapel: cell(r, k.col), kode });
    });
  }
  if (!slot.length) throw new Error('Tidak ada jam pelajaran yang terbaca dari sheet ini.');
  return { slot, kelas: kelas.map((k) => k.nama), peringatan, keterangan };
}

/** Baca sheet "Plan": No, Nama Guru, Kode, Mapel yang diampu … */
export function parseKodeGuru(rows: unknown[][]) {
  const out: Record<string, { nama: string; mapel: string[] }> = {};
  let last = '';
  for (const r of rows) {
    const nama = cell(r, 1);
    const kode = cell(r, 2).toUpperCase();
    const mapel = cell(r, 3);
    if (nama && /^[A-Z]{1,4}$/.test(kode) && kode !== 'KODE' && !/^nama/i.test(nama)) {
      last = kode;
      out[kode] = { nama, mapel: mapel ? [mapel] : [] };
    } else if (!nama && !kode && mapel && last && out[last]) {
      out[last].mapel.push(mapel);
    }
  }
  return out;
}

/**
 * Lengkapi daftar kode: kode yang dipakai di jadwal tetapi tidak ada di sheet Plan
 * (mis. "TS" vs "TA") dicocokkan lewat mapel yang diajarkan.
 */
export function lengkapiKode(slot: SlotJadwal[], plan: Record<string, { nama: string; mapel: string[] }>) {
  const out = { ...plan };
  const dipakai = new Set(slot.map((s) => s.kode));
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z]/g, '');
  for (const kode of dipakai) {
    if (out[kode]) continue;
    const mapelKode = new Set(slot.filter((s) => s.kode === kode && s.mapel).map((s) => norm(s.mapel)));
    const kandidat = Object.entries(plan).filter(([k, v]) => !dipakai.has(k) && v.mapel.some((m) => mapelKode.has(norm(m))));
    if (kandidat.length === 1) out[kode] = { ...kandidat[0][1], mapel: [...kandidat[0][1].mapel] };
  }
  return out;
}

/** Kata kunci nama (tanpa gelar) untuk mencocokkan nama di jadwal dengan data pegawai. */
const GELAR = new Set(['gr', 'mcf', 'spd', 'spdi', 'spdgr', 'mpd', 'skom', 'mta', 'sh', 'mh', 'cma', 'ss', 'mhum', 'amd', 'amdt', 'amdak', 'spsi', 'sei', 'me', 'st', 'mz', 'm', 'ust', 'ustadz', 'ustadzah']);
export function kataNama(n: string) {
  return n.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !GELAR.has(w));
}

/** Pilih pegawai yang paling cocok untuk sebuah nama (null bila tidak yakin). */
export function cocokkanPegawai(nama: string, pegawai: { id: string; nama: string }[]) {
  const target = kataNama(nama);
  if (!target.length) return null;
  let best: { id: string; skor: number } | null = null;
  for (const p of pegawai) {
    const k = kataNama(p.nama);
    const sama = target.filter((w) => k.includes(w) || k.some((x) => x.length > 4 && (x.startsWith(w) || w.startsWith(x)))).length;
    const skor = sama / Math.max(target.length, 1) + (k[0] === target[0] ? 0.5 : 0);
    if (sama && (!best || skor > best.skor)) best = { id: p.id, skor };
  }
  return best && best.skor >= 0.5 ? best.id : null;
}

/* ------------------------------ Jam kosong & infal ------------------------------ */

export interface SesiJadwal {
  /** Kunci waktu, mis. "1|07:40" */
  key: string;
  hari: number;
  jamMulai: string;
  jamSelesai: string;
  jamKe: string;
}

/** Seluruh jam pelajaran (berurutan) pada hari tertentu, dari jadwal semua kelas. */
export function sesiHari(slot: SlotJadwal[], hari: number): SesiJadwal[] {
  const m = new Map<string, SesiJadwal>();
  for (const s of slot) {
    if (s.hari !== hari) continue;
    const key = `${s.hari}|${s.jamMulai}`;
    if (!m.has(key)) m.set(key, { key, hari, jamMulai: s.jamMulai, jamSelesai: s.jamSelesai, jamKe: s.jamKe });
    else if (s.jamKe && !m.get(key)!.jamKe) m.get(key)!.jamKe = s.jamKe;
  }
  return [...m.values()].sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));
}

/** Pegawai yang mengajar/bertugas pada sesi tertentu. */
export function sibukPada(slot: SlotJadwal[], hari: number, jamMulai: string) {
  const out = new Set<string>();
  for (const s of slot) if (s.hari === hari && s.jamMulai === jamMulai && s.pegawaiId) out.add(s.pegawaiId);
  return out;
}

/** Jumlah JP (jam pelajaran ber-"jam ke") seorang pegawai pada hari tertentu. */
export function jpHari(slot: SlotJadwal[], pegawaiId: string, hari: number) {
  const keys = new Set(slot.filter((s) => s.pegawaiId === pegawaiId && s.hari === hari && s.jamKe).map((s) => s.jamMulai));
  return keys.size;
}

export const fmtJam = (s: { jamMulai: string; jamSelesai: string }) => `${s.jamMulai}–${s.jamSelesai}`;
