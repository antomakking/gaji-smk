/**
 * Kalender pendidikan (kaldik) SMK IT Ibnul Qayyim → aturan hari kerja SIM Pegawai.
 *
 * Sumber: berkas `kaldik-sinkron.json` yang dibangun situs Kalender Pendidikan
 * (repo kalender-pendidikan-v1, https://kaldik.smk.iqis.sch.id/kaldik-sinkron.json),
 * berkas yang sama yang dibaca SIMPEL IQIS. Aturannya mengikuti SIMPEL:
 * - kategori Libur (`holiday`) atau libur nasional untuk SEMUA kelas (X, XI, XII) → libur guru (bukan hari kerja);
 *   libur nasional resmi selalu libur guru;
 * - libur yang hanya untuk sebagian kelas → kelas itu tidak belajar, guru tetap masuk;
 * - kategori Asesmen (`assessment`), ujian/sumatif/UKK, PKL, MPLS, Pesantren Ramadhan, Class Meeting
 *   → KBM kelas sasarannya tidak berjalan, guru tetap masuk.
 *
 * Modul ini tanpa dependensi (dipakai server & browser).
 */

export type Tingkat = 'X' | 'XI' | 'XII';
export const SEMUA_TINGKAT: Tingkat[] = ['X', 'XI', 'XII'];

export const FORMAT_KALDIK = 'simpel-iqis/kaldik-sinkron';
export const VERSI_KALDIK = 1;

export interface KegiatanKaldik {
  id: string;
  judul: string;
  kategori: string;
  tahunAjaran: string;
  kelas: Tingkat[];
  liburResmi: boolean;
  tanggalAktif: string[];
}

/** Ringkasan satu tanggal menurut kaldik. */
export interface HariKaldik {
  /** Keterangan bila hari ini libur guru (tidak dihitung hari kerja) */
  liburGuru: string;
  /** Tingkat yang libur (libur sebagian kelas) — tidak ada KBM, guru tetap masuk */
  liburTingkat: Tingkat[];
  /** Tingkat yang sedang ujian/PKL/MPLS dsb. — KBM reguler tidak berjalan, guru tetap masuk */
  kegiatanTingkat: Tingkat[];
  /** Judul kegiatan yang memengaruhi hari ini (untuk ditampilkan) */
  keterangan: string[];
}

/** Peta tanggal (YYYY-MM-DD) → ringkasan; hanya tanggal yang punya kegiatan berpengaruh. */
export type KalenderKaldik = Record<string, HariKaldik>;

/** Judul kegiatan non-asesmen yang tetap meniadakan KBM reguler (mengikuti aturan SIMPEL). */
export const RE_TANPA_KBM =
  /sumatif|ujian sekolah|\bukk\b|uji kompetensi|tes kompetensi|asesmen|assess?men|\bpkl\b|praktik kerja lapangan|\bmpls\b|class meeting|pesantren ramadhan/i;

const isTanggal = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isTingkat = (v: unknown): v is Tingkat => v === 'X' || v === 'XI' || v === 'XII';

/**
 * Periksa & rapikan isi `kaldik-sinkron.json`. Melempar Error bila bentuknya tidak dikenal
 * (supaya data lama yang tersimpan tetap dipakai, bukan kalender kosong).
 */
export function bacaKaldik(raw: unknown): { kegiatan: KegiatanKaldik[]; commit: string | null; tahunAjaran: string[] } {
  const d = raw as Record<string, unknown> | null;
  if (!d || typeof d !== 'object') throw new Error('Berkas kaldik kosong atau bukan JSON.');
  if (d.format !== FORMAT_KALDIK) throw new Error(`Format kaldik tidak dikenal (${String(d.format)}).`);
  if (Number(d.versi) !== VERSI_KALDIK) throw new Error(`Versi kaldik ${String(d.versi)} belum didukung.`);
  if (!Array.isArray(d.kegiatan)) throw new Error('Daftar kegiatan kaldik tidak ada.');
  const kegiatan: KegiatanKaldik[] = [];
  for (const k of d.kegiatan as Record<string, unknown>[]) {
    if (!k || typeof k !== 'object') continue;
    const tanggalAktif = Array.isArray(k.tanggalAktif) ? (k.tanggalAktif as unknown[]).filter(isTanggal).slice(0, 400) : [];
    if (!tanggalAktif.length) continue;
    const kelas = Array.isArray(k.kelas) ? (k.kelas as unknown[]).filter(isTingkat) : [];
    kegiatan.push({
      id: String(k.id ?? '').slice(0, 80),
      judul: String(k.judul ?? '').trim().slice(0, 150),
      kategori: String(k.kategori ?? '').slice(0, 30),
      tahunAjaran: String(k.tahunAjaran ?? '').slice(0, 20),
      kelas: kelas.length ? [...new Set(kelas)] : [...SEMUA_TINGKAT],
      liburResmi: k.liburResmi === true,
      tanggalAktif,
    });
  }
  const tahunAjaran = Array.isArray(d.tahunAjaran) ? (d.tahunAjaran as unknown[]).map(String).slice(0, 10) : [];
  return { kegiatan, commit: typeof d.commit === 'string' ? d.commit.slice(0, 64) : null, tahunAjaran };
}

/** Jenis pengaruh sebuah kegiatan terhadap hari kerja guru. */
export function jenisKegiatan(k: Pick<KegiatanKaldik, 'kategori' | 'judul' | 'kelas' | 'liburResmi'>): 'libur-guru' | 'libur-kelas' | 'tanpa-kbm' | null {
  if (k.kategori === 'holiday' || k.liburResmi) {
    const semua = SEMUA_TINGKAT.every((t) => k.kelas.includes(t));
    return k.liburResmi || semua ? 'libur-guru' : 'libur-kelas';
  }
  if (k.kategori === 'assessment' || RE_TANPA_KBM.test(k.judul)) return 'tanpa-kbm';
  return null;
}

/** Bangun peta tanggal → pengaruh kaldik. */
export function bangunKalender(kegiatan: KegiatanKaldik[]): KalenderKaldik {
  const out: KalenderKaldik = {};
  for (const k of kegiatan) {
    const jenis = jenisKegiatan(k);
    if (!jenis) continue;
    for (const t of k.tanggalAktif) {
      const h = (out[t] ||= { liburGuru: '', liburTingkat: [], kegiatanTingkat: [], keterangan: [] });
      if (jenis === 'libur-guru') h.liburGuru = h.liburGuru ? `${h.liburGuru}; ${k.judul}` : k.judul;
      const daftar = jenis === 'libur-kelas' || jenis === 'libur-guru' ? h.liburTingkat : h.kegiatanTingkat;
      for (const x of k.kelas) if (!daftar.includes(x)) daftar.push(x);
      const label = jenis === 'libur-guru' ? k.judul : `${k.judul} (kelas ${k.kelas.join(', ')})`;
      if (!h.keterangan.includes(label)) h.keterangan.push(label);
    }
  }
  return out;
}

/** Tingkat SMK dari nama kelas jadwal ("10-A" → X). Kelas di luar SMK (7–9) → null (tidak diatur kaldik SMK). */
export function tingkatKelas(kelas: string): Tingkat | null {
  const s = String(kelas || '').trim().toUpperCase();
  const n = s.match(/^(\d{1,2})(?!\d)/);
  if (n) return n[1] === '10' ? 'X' : n[1] === '11' ? 'XI' : n[1] === '12' ? 'XII' : null;
  const r = s.match(/^(XII|XI|X)(?![IVX])/);
  return r ? (r[1] as Tingkat) : null;
}

/**
 * Apakah KBM kelas ini berjalan pada hari itu?
 * `hitungJpSaatUjian` = true → kelas yang sedang ujian/PKL/MPLS tetap dianggap berjalan (JP tetap dihitung).
 */
export function kelasBelajar(h: HariKaldik | undefined, kelas: string, hitungJpSaatUjian = false) {
  if (!h) return true;
  if (h.liburGuru) return false;
  const t = tingkatKelas(kelas);
  if (!t) return true;
  if (h.liburTingkat.includes(t)) return false;
  if (h.kegiatanTingkat.includes(t) && !hitungJpSaatUjian) return false;
  return true;
}

/** JP mengajar efektif dari slot jadwal seorang guru pada satu tanggal (jam pelajaran unik ber-"jam ke"). */
export function jpEfektif(
  slot: { jamKe: string; jamMulai: string; kelas: string }[],
  h: HariKaldik | undefined,
  hitungJpSaatUjian = false,
) {
  const keys = new Set<string>();
  for (const s of slot) if (s.jamKe && kelasBelajar(h, s.kelas, hitungJpSaatUjian)) keys.add(s.jamMulai);
  return keys.size;
}
