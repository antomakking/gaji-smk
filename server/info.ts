/**
 * Info resmi untuk guru: Pengumuman & berita guru dari situs Kemendikdasmen, berita situs Direktorat SMK,
 * dan postingan Instagram resmi Direktorat SMK & BPPMPV KPTK lewat Instagram Graph API (Business Discovery).
 *
 * Tidak ada RSS/API publik di situs kementerian, jadi server membaca halaman resminya (dirender server)
 * paling sering sekali per jam, saat menu Info dibuka. Setiap info selalu menautkan ke halaman aslinya.
 *
 * Instagram hanya dibaca lewat API resmi Meta. Butuh variabel lingkungan:
 * - IG_USER_ID       : ID akun Instagram profesional milik sekolah (bukan akun yang dibaca)
 * - IG_ACCESS_TOKEN  : token akses dengan izin instagram_basic (sebaiknya token system user yang tidak kedaluwarsa)
 * - IG_AKUN          : (opsional) akun yang dibaca, dipisah koma. Bawaan: direktoratsmk,bppmpv.kptk
 * - IG_GRAPH_VERSION : (opsional) versi Graph API. Bawaan: v23.0
 */
import crypto from 'node:crypto';
import type { Db } from './db';

export type KategoriInfo = 'pengumuman' | 'berita' | 'pelatihan' | 'lainnya';
export const KATEGORI_INFO: KategoriInfo[] = ['pengumuman', 'berita', 'pelatihan', 'lainnya'];

export type ItemBaru = {
  sumber: string; // kemendikdasmen | ditsmk | instagram | manual
  akun: string;
  kategori: KategoriInfo;
  judul: string;
  ringkasan: string;
  url: string;
  terbitAt: string | null;
  tampil: boolean;
};

export type StatusSumber = { sumber: string; nama: string; ok: boolean; pesan: string; baru: number };

const KEMEN = 'https://www.kemendikdasmen.go.id';
const DITSMK = 'https://smk.kemendikdasmen.go.id';
/** Titik awal bila belum ada data (dibaca 12 Des 2026). */
const BENIH = { pengumuman: 16595, berita: 16657 };

const UA = 'Mozilla/5.0 (compatible; SIM-Pegawai-SMK-IQIS/1.0; +https://ptk.smk.iqis.sch.id)';

/**
 * Topik yang tidak diambil sama sekali (permintaan Kepala Sekolah, 14 Des 2026): berita/postingan tentang CPNS.
 * Info otomatis bertopik ini disimpan tersembunyi (agar tidak dibaca ulang) dan tidak pernah tampil.
 * Info yang ditambahkan Kepala Sekolah sendiri tidak disaring.
 */
export const KATA_DIKECUALIKAN = /cpns|calon pegawai negeri sipil/i; // termasuk tagar seperti #CPNS2026
export const dikecualikan = (it: { judul: string; ringkasan: string }) => KATA_DIKECUALIKAN.test(`${it.judul} ${it.ringkasan}`);
/** Saringan SQL yang sama untuk info yang sudah tersimpan sebelum aturan ini ada. */
export const SQL_TANPA_DIKECUALIKAN =
  `not (sumber <> 'manual' and (judul || ' ' || ringkasan) ~* '(cpns|calon pegawai negeri sipil)')`;

const KATA_PELATIHAN = /\b(webinar|pelatihan|bimtek|bimbingan teknis|diklat|workshop|lokakarya|seminar|talkshow|coaching|training|kelas daring|zoom|live streaming|pendaftaran|daftar sekarang|registrasi|sertifikat)\b/i;
const KATA_GURU = /\b(guru|pendidik|tendik|tenaga kependidikan|gtk|smk|vokasi|kejuruan|ppg|sertifikasi|tunjangan|tpg|kurikulum|pembelajaran|tka|asesmen|pppk|asn|kepala sekolah|hari guru|hgn|merdeka belajar|pelatihan|webinar|bimtek|diklat|beasiswa|dikmen|sekolah menengah)\b/i;

/* --------------------------------- Pembantu --------------------------------- */

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
export function teks(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

function meta(html: string, nama: string): string[] {
  const out: string[] = [];
  const re = new RegExp(`<meta\\b[^>]*(?:property|name)\\s*=\\s*["']${nama.replace(/[.:]/g, '\\$&')}["'][^>]*>`, 'gi');
  for (const m of html.match(re) || []) {
    const c = m.match(/content\s*=\s*"([^"]*)"/i) || m.match(/content\s*=\s*'([^']*)'/i);
    if (c) out.push(teks(c[1]));
  }
  return out;
}

const potong = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

const BULAN: Record<string, number> = {
  jan: 1, januari: 1, january: 1, feb: 2, februari: 2, february: 2, mar: 3, maret: 3, march: 3, apr: 4, april: 4,
  mei: 5, may: 5, jun: 6, juni: 6, june: 6, jul: 7, juli: 7, july: 7, agu: 8, agt: 8, agustus: 8, aug: 8, august: 8,
  sep: 9, sept: 9, september: 9, okt: 10, oktober: 10, oct: 10, october: 10, nov: 11, november: 11, des: 12, desember: 12, dec: 12, december: 12,
};

/** Tanggal dari teks seperti "30 November, 2026" atau "09 Dec 2026" → ISO (tengah hari WITA). */
export function tanggalTeks(s: string): string | null {
  const m = s.match(/\b(\d{1,2})\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})\b/);
  if (!m) return null;
  const bln = BULAN[m[2].toLowerCase()];
  if (!bln) return null;
  return `${m[3]}-${String(bln).padStart(2, '0')}-${m[1].padStart(2, '0')}T12:00:00+08:00`;
}

async function ambil(url: string, ms = 6000): Promise<{ html: string; url: string }> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' }, redirect: 'follow', signal: ctl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return { html: await r.text(), url: r.url || url };
  } finally {
    clearTimeout(t);
  }
}

async function paralel<T, R>(list: T[], n: number, fn: (x: T) => Promise<R>): Promise<PromiseSettledResult<R>[]> {
  const out: PromiseSettledResult<R>[] = new Array(list.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => {
    while (i < list.length) {
      const k = i++;
      try { out[k] = { status: 'fulfilled', value: await fn(list[k]) }; } catch (e) { out[k] = { status: 'rejected', reason: e }; }
    }
  }));
  return out;
}

export function kategoriDari(teksnya: string, asal: KategoriInfo): KategoriInfo {
  return KATA_PELATIHAN.test(teksnya) ? 'pelatihan' : asal;
}

/* ------------------------------- Kemendikdasmen ------------------------------ */

type Jenis = 'pengumuman' | 'berita' | 'siaran-pers';
type Tautan = { jenis: Jenis; id: number; url: string };

/** Semua tautan /pengumuman|berita|siaran-pers/{id}-{slug} di sebuah halaman. */
export function tautanKemen(html: string, asal = KEMEN): Tautan[] {
  const map = new Map<string, Tautan>();
  const re = /href\s*=\s*["']((?:https?:\/\/(?:www\.)?kemendikdasmen\.go\.id)?\/(pengumuman|berita|siaran-pers)\/(\d+)(?:-[a-z0-9-]*)?)\/?["']/gi;
  for (const m of html.matchAll(re)) {
    const jenis = m[2].toLowerCase() as Jenis;
    const id = Number(m[3]);
    const url = new URL(m[1], asal).toString().replace(/^http:/, 'https:');
    const key = `${jenis}/${id}`;
    if (!map.has(key) || url.length > map.get(key)!.url.length) map.set(key, { jenis, id, url });
  }
  return [...map.values()];
}

/** Isi halaman detail kementerian: judul, ringkasan, tanggal terbit, tag. */
export function detailKemen(html: string) {
  let judul = meta(html, 'og:title')[0] || teks(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '') || teks(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  judul = judul.replace(/\s*[|–-]\s*Kementerian Pendidikan Dasar dan Menengah.*$/i, '').replace(/\s*\|\s*Kemendikdasmen.*$/i, '').trim();
  const ringkasan = meta(html, 'og:description')[0] || meta(html, 'description')[0] || '';
  const tag = meta(html, 'article:tag');
  let terbit: string | null = meta(html, 'article:published_time')[0] || null;
  if (!terbit) {
    const m = html.match(/Diterbitkan pada\s*:?\s*(?:<[^>]+>\s*)*([^<]{6,40})/i);
    terbit = m ? tanggalTeks(m[1]) : null;
  }
  if (!terbit) {
    const m = html.match(/\b(20\d{2}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})\b/);
    if (m) terbit = `${m[1]}T${m[2]}+07:00`;
  }
  return { judul, ringkasan, tag, terbit };
}

async function segarKemen(dikenal: Set<string>): Promise<{ items: ItemBaru[]; pesan: string }> {
  const maks: Record<string, number> = { pengumuman: BENIH.pengumuman, berita: BENIH.berita };
  const kunci = new Set<string>();
  for (const u of dikenal) {
    const m = u.match(/kemendikdasmen\.go\.id\/(pengumuman|berita|siaran-pers)\/(\d+)/);
    if (!m) continue;
    kunci.add(`${m[1]}/${m[2]}`);
    if (m[1] !== 'siaran-pers' && Number(m[2]) > maks[m[1]]) maks[m[1]] = Number(m[2]);
  }
  const halaman = [`${KEMEN}/`, `${KEMEN}/pengumuman/${maks.pengumuman}`, `${KEMEN}/berita/${maks.berita}`];
  const hasil = await paralel(halaman, 3, (u) => ambil(u));
  const tautan = new Map<string, Tautan>();
  let terbaca = 0;
  for (const r of hasil) {
    if (r.status !== 'fulfilled') continue;
    terbaca++;
    for (const t of tautanKemen(r.value.html, r.value.url)) tautan.set(`${t.jenis}/${t.id}`, t);
  }
  if (!terbaca) throw new Error('situs kementerian tidak dapat dibaca');
  // Hanya yang belum dikenal dan tidak jauh lebih lama dari yang sudah tersimpan.
  const batas = Math.min(maks.pengumuman, maks.berita) - 400;
  const calon = [...tautan.values()]
    .filter((t) => t.id > batas && !kunci.has(`${t.jenis}/${t.id}`))
    .sort((a, b) => b.id - a.id)
    .slice(0, 10);
  const detail = await paralel(calon, 4, async (t) => ({ t, d: detailKemen((await ambil(t.url)).html) }));
  const items: ItemBaru[] = [];
  for (const r of detail) {
    if (r.status !== 'fulfilled') continue;
    const { t, d } = r.value;
    if (!d.judul) continue;
    const semua = `${d.judul} ${d.ringkasan} ${d.tag.join(' ')}`;
    const asal: KategoriInfo = t.jenis === 'pengumuman' ? 'pengumuman' : 'berita';
    items.push({
      sumber: 'kemendikdasmen', akun: '', kategori: asal === 'pengumuman' ? 'pengumuman' : kategoriDari(semua, 'berita'),
      judul: potong(d.judul, 300), ringkasan: potong(d.ringkasan, 600), url: t.url, terbitAt: d.terbit,
      // Pengumuman selalu tampil; berita & siaran pers hanya yang terkait guru/SMK.
      tampil: asal === 'pengumuman' || KATA_GURU.test(semua),
    });
  }
  return { items, pesan: `${calon.length} tautan baru diperiksa` };
}

/* ------------------------------- Direktorat SMK ------------------------------ */

/** Daftar berita di smk.kemendikdasmen.go.id/berita (dirender server). */
export function daftarDitsmk(html: string): { url: string; judul: string; terbit: string | null }[] {
  const map = new Map<string, { url: string; judul: string; terbit: string | null; pos: number }>();
  const re = /<a\b[^>]*href\s*=\s*["']((?:https?:\/\/smk\.kemendikdasmen\.go\.id)?\/berita\/([a-z0-9][a-z0-9-]{8,}))\/?["'][^>]*>([\s\S]*?)<\/a>/gi;
  for (const m of html.matchAll(re)) {
    const url = new URL(m[1], DITSMK).toString().replace(/^http:/, 'https:');
    const judul = teks(m[3]);
    const lama = map.get(url);
    if (!lama) map.set(url, { url, judul, terbit: null, pos: m.index ?? 0 });
    else if (judul.length > lama.judul.length) lama.judul = judul;
  }
  const out = [...map.values()];
  for (const x of out) {
    // Tanggal terdekat sesudah tautan pertama; bila tidak ada, sebelum tautan.
    x.terbit = tanggalTeks(teks(html.slice(x.pos, x.pos + 1500))) || tanggalTeks(teks(html.slice(Math.max(0, x.pos - 600), x.pos)));
    if (x.judul.length < 15) {
      // Judul dari slug bila tautan hanya berupa gambar.
      const slug = x.url.split('/').pop() || '';
      x.judul = slug.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
    }
  }
  return out.map(({ url, judul, terbit }) => ({ url, judul, terbit }));
}

async function segarDitsmk(dikenal: Set<string>): Promise<{ items: ItemBaru[]; pesan: string }> {
  const { html } = await ambil(`${DITSMK}/berita`);
  const daftar = daftarDitsmk(html);
  if (!daftar.length) throw new Error('daftar berita tidak terbaca');
  const items = daftar.filter((x) => !dikenal.has(x.url)).slice(0, 8).map<ItemBaru>((x) => ({
    sumber: 'ditsmk', akun: '', kategori: kategoriDari(x.judul, 'berita'), judul: potong(x.judul, 300), ringkasan: '',
    url: x.url, terbitAt: x.terbit, tampil: true,
  }));
  return { items, pesan: `${daftar.length} berita terbaca` };
}

/* --------------------------------- Instagram --------------------------------- */

export const akunInstagram = () => (process.env.IG_AKUN || 'direktoratsmk,bppmpv.kptk').split(',').map((s) => s.trim().replace(/^@/, '')).filter(Boolean);
const envIg = (k: 'IG_USER_ID' | 'IG_ACCESS_TOKEN') => (process.env[k] || '').trim();
export const instagramSiap = () => !!(envIg('IG_USER_ID') && envIg('IG_ACCESS_TOKEN'));

/**
 * Penjelasan bila Instagram belum siap: variabel mana yang tidak terbaca server, nama variabel yang mirip,
 * dan deployment mana yang sedang menjawab. Hanya nama dan ada/tidaknya; nilai token tidak pernah ditampilkan.
 */
export function diagnosaInstagram(): string {
  const bagian: string[] = [];
  const kurang = (['IG_USER_ID', 'IG_ACCESS_TOKEN'] as const)
    .filter((k) => !envIg(k))
    .map((k) => (k in process.env ? `${k} terisi kosong` : `${k} tidak ada`));
  bagian.push(`Server belum membaca variabel Instagram (${kurang.join(', ')}).`);
  const mirip = Object.keys(process.env)
    .filter((k) => k !== 'IG_USER_ID' && k !== 'IG_ACCESS_TOKEN' && /^\s*ig[\s_-]|instagram/i.test(k) && !/^VERCEL_/.test(k))
    .slice(0, 5);
  if (mirip.length) bagian.push(`Nama mirip yang terbaca: ${mirip.map((k) => `"${k}"`).join(', ')}.`);
  const dep = (process.env.VERCEL_URL || '').split('.')[0];
  const sha = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
  if (dep || sha) bagian.push(`Server: ${[dep, process.env.VERCEL_ENV, sha].filter(Boolean).join(', ')}.`);
  return bagian.join(' ');
}

/** Postingan terbaru akun publik lewat Business Discovery (Instagram Graph API resmi). */
async function postinganInstagram(akun: string) {
  const ver = process.env.IG_GRAPH_VERSION || 'v23.0';
  const fields = `business_discovery.username(${akun}){username,name,media.limit(12){id,caption,permalink,timestamp,media_type}}`;
  const url = `https://graph.facebook.com/${ver}/${encodeURIComponent(envIg('IG_USER_ID'))}?fields=${encodeURIComponent(fields)}&access_token=${encodeURIComponent(envIg('IG_ACCESS_TOKEN'))}`;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    const j: any = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error?.message ? `API Instagram: ${String(j.error.message).slice(0, 160)}` : `API Instagram HTTP ${r.status}`);
    const media: any[] = j.business_discovery?.media?.data || [];
    return media.map((m) => ({ caption: String(m.caption || ''), permalink: String(m.permalink || ''), timestamp: m.timestamp ? String(m.timestamp) : null }));
  } finally {
    clearTimeout(t);
  }
}

/** Judul ringkas dari keterangan postingan: baris pertama yang berisi huruf, tanpa tagar. */
export function judulKeterangan(caption: string) {
  const baris = caption.split(/\r?\n/).map((s) => s.replace(/#[\p{L}\p{N}_]+/gu, '').trim()).find((s) => /\p{L}{3}/u.test(s));
  return potong(baris || 'Postingan Instagram', 160);
}

async function segarInstagram(dikenal: Set<string>): Promise<{ items: ItemBaru[]; pesan: string }> {
  const akun = akunInstagram();
  const hasil = await paralel(akun, 2, async (a) => ({ a, media: await postinganInstagram(a) }));
  const items: ItemBaru[] = [];
  const gagal: string[] = [];
  hasil.forEach((r, i) => {
    if (r.status !== 'fulfilled') { gagal.push(`@${akun[i]}: ${(r.reason as Error)?.message || 'gagal'}`); return; }
    for (const m of r.value.media) {
      if (!/^https:\/\/(www\.)?instagram\.com\//.test(m.permalink) || dikenal.has(m.permalink)) continue;
      items.push({
        sumber: 'instagram', akun: r.value.a, kategori: kategoriDari(m.caption, 'lainnya'), judul: judulKeterangan(m.caption),
        ringkasan: potong(m.caption.replace(/\s+\n/g, '\n').trim(), 800), url: m.permalink, terbitAt: m.timestamp, tampil: true,
      });
    }
  });
  if (gagal.length === akun.length) throw new Error(gagal.join('; '));
  return { items, pesan: gagal.length ? gagal.join('; ') : `${akun.map((a) => `@${a}`).join(', ')} terbaca` };
}

/* ------------------------------ Penyegaran umum ------------------------------ */

const JEDA_MS = 60 * 60 * 1000;
let terakhir = 0;
let berjalan: Promise<StatusSumber[]> | null = null;
let statusTerakhir: StatusSumber[] = [];

export const statusInfo = () => ({ diperbarui: terakhir ? new Date(terakhir).toISOString() : null, sumber: statusTerakhir });

export async function simpanInfo(db: Db, it: ItemBaru, oleh = '') {
  const r = await db.query(
    `insert into sdm_info (id, sumber, akun, kategori, judul, ringkasan, url, terbit_at, tampil, dibuat_oleh)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) on conflict (url) do nothing`,
    [crypto.randomUUID(), it.sumber, it.akun, it.kategori, it.judul, it.ringkasan, it.url, it.terbitAt, it.tampil, oleh],
  );
  return r.rowCount || 0;
}

/** Baca ulang sumber resmi bila sudah lebih dari 1 jam (atau dipaksa). Batas waktu total ±9 detik. */
export async function segarkanInfo(db: Db, paksa = false): Promise<StatusSumber[]> {
  if (!paksa && Date.now() - terakhir < JEDA_MS) return statusTerakhir;
  if (berjalan) return berjalan;
  berjalan = (async () => {
    const dikenal = new Set((await db.query('select url from sdm_info')).rows.map((r) => String(r.url)));
    const tugas: { sumber: string; nama: string; jalan: () => Promise<{ items: ItemBaru[]; pesan: string }> }[] = [
      { sumber: 'kemendikdasmen', nama: 'Situs Kemendikdasmen', jalan: () => segarKemen(dikenal) },
      { sumber: 'ditsmk', nama: 'Situs Direktorat SMK', jalan: () => segarDitsmk(dikenal) },
    ];
    if (instagramSiap()) tugas.push({ sumber: 'instagram', nama: 'Instagram resmi', jalan: () => segarInstagram(dikenal) });
    const batas = new Promise<never>((_, tolak) => setTimeout(() => tolak(new Error('waktu habis')), 9000));
    const hasil = await Promise.allSettled(tugas.map((t) => Promise.race([t.jalan(), batas])));
    const status: StatusSumber[] = [];
    for (let i = 0; i < tugas.length; i++) {
      const r = hasil[i];
      if (r.status === 'fulfilled') {
        let baru = 0;
        for (const it of r.value.items) baru += await simpanInfo(db, dikecualikan(it) ? { ...it, tampil: false } : it);
        status.push({ sumber: tugas[i].sumber, nama: tugas[i].nama, ok: true, pesan: r.value.pesan, baru });
      } else {
        status.push({ sumber: tugas[i].sumber, nama: tugas[i].nama, ok: false, pesan: (r.reason as Error)?.message || 'gagal dibaca', baru: 0 });
      }
    }
    if (!instagramSiap()) {
      status.push({ sumber: 'instagram', nama: 'Instagram resmi', ok: false, pesan: diagnosaInstagram(), baru: 0 });
    }
    terakhir = Date.now();
    statusTerakhir = status;
    return status;
  })().finally(() => { berjalan = null; });
  return berjalan;
}

export const infoOut = (r: any) => ({
  id: r.id, sumber: r.sumber, akun: r.akun, kategori: r.kategori, judul: r.judul, ringkasan: r.ringkasan, url: r.url,
  terbitAt: r.terbit_at, tampil: r.tampil, dibuatOleh: r.dibuat_oleh, createdAt: r.created_at,
});
