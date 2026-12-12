/**
 * Menu Kajian: video kajian dari kanal YouTube resmi sekolah, IQIS TV (@IQISTV, channel UCZcQXArBRQmtFaTkvqlQlwA).
 * Hanya dua playlist: "Tarbiyatul Aulad" dan "Mulia dengan Manhaj Salaf".
 *
 * Sumber daftar video, semuanya cara resmi YouTube:
 * 1. Daftar benih di bawah (dicatat dari halaman playlist pada 12 Des 2026), supaya menu langsung lengkap.
 * 2. Feed RSS resmi playlist (youtube.com/feeds/videos.xml?playlist_id=...), dibaca paling sering sekali per jam.
 *    Feed memuat 15 video teratas playlist, jadi video baru (ditaruh di atas) otomatis ikut.
 * 3. (Opsional) YouTube Data API v3 bila variabel YOUTUBE_API_KEY diisi di Vercel: daftar lengkap + durasi.
 *
 * Video diputar lewat pemutar sematan resmi YouTube (youtube-nocookie.com/embed) atau dibuka di YouTube.
 * Tidak ada tabel database baru.
 */

export type VideoKajian = { id: string; judul: string; detik: number | null; terbit: string | null; ditonton: number | null };
export type KategoriKajian = {
  id: string; judul: string; kitab: string; pemateri: string; deskripsi: string; playlistId: string; videos: VideoKajian[];
};
export type StatusKajian = { kategori: string; ok: boolean; pesan: string };

type Benih = { id: string; detik: number; judul?: string };
type Def = Omit<KategoriKajian, 'videos'> & { benih: Benih[]; judulBawaan: string };

/** Durasi "1:08:44" → detik. */
const d = (s: string) => s.split(':').reduce((a, b) => a * 60 + Number(b), 0);

const TA = 'Kajian Tarbiyatul Aulad: Mendidik Anak Sesuai Tuntunan Nabi ﷺ - Ustadz Budi Hariyanto, Lc., M.Pd.';
const MS = 'MULIA DENGAN MANHAJ SALAF Karya: Ustadz Yazid Bin Abdul Qadir Jawas رحمه الله';

/** Urutan benih = urutan di playlist (paling atas = terbaru). */
export const KATEGORI_KAJIAN: Def[] = [
  {
    id: 'tarbiyatul-aulad',
    judul: 'Tarbiyatul Aulad',
    kitab: 'Al-Hadyu an-Nabawi fi Tarbiyatil Aulad fi Dhau\'il Kitab was Sunnah',
    pemateri: 'Ustadz Budi Hariyanto, Lc., M.Pd.',
    deskripsi: 'Mendidik anak sesuai tuntunan Nabi ﷺ, berdasarkan Al-Qur\'an dan As-Sunnah.',
    playlistId: 'PLxTek3vHrSqlBx3jUrVC1wSgKzJGWeoJT',
    judulBawaan: 'Tarbiyatul Aulad كتاب الهدي النبوي في تربية الأولاد في ضوء الكتاب والسنة',
    benih: [
      { id: '-XUW9EVtUHs', detik: d('1:08:44'), judul: TA },
      { id: '7YW9Msup62o', detik: d('1:10:34'), judul: TA },
      { id: 'NPruC40uTPc', detik: d('50:00'), judul: TA },
      { id: 'JQdufCwcoU8', detik: d('1:09:00') },
      { id: 'QCqcaJDh3W8', detik: d('7:52') },
      { id: 'YaHiaoWQ4J4', detik: d('55:00') },
      { id: 'dIhDwbjFA8Y', detik: d('45:00') },
      { id: 'SyJ6RZrWx2Y', detik: d('48:00') },
      { id: 'XFw2OPHhvuc', detik: d('1:28:00') },
      { id: 'jm7Iti3FYWk', detik: d('1:07:00') },
      { id: 'hx-VMvBlVX4', detik: d('53:00') },
      { id: 'z_bnF7h7YBI', detik: d('15:00') },
      { id: 'iSoAYJnDnPg', detik: d('1:05:00') },
      { id: 'UCvLblGXaNE', detik: d('1:01:00') },
      { id: 'JMa_181v0ik', detik: d('1:02:00'), judul: 'Kajian Pekanan Tarbiyatul Aulad كتاب الهدي النبوي في تربية الأولاد في ضوء الكتاب والسنة' },
    ],
  },
  {
    id: 'manhaj-salaf',
    judul: 'Mulia dengan Manhaj Salaf',
    kitab: 'Mulia dengan Manhaj Salaf, karya Ustadz Yazid bin Abdul Qadir Jawas رحمه الله',
    pemateri: 'Ustadz Budi Hariyanto, Lc., M.Pd.',
    deskripsi: 'Prinsip dasar manhaj salaf: beragama mengikuti pemahaman para sahabat, tabi\'in, dan tabi\'ut tabi\'in.',
    playlistId: 'PLxTek3vHrSqlThdUZeBkGYXwcG0R-1smI',
    judulBawaan: MS,
    benih: [
      { id: 'Xa6dkxULmxU', detik: d('56:36') },
      { id: 'Hpl6Ud-9RNg', detik: d('1:00:06') },
      { id: 'deLjHuCswfE', detik: d('0:26') },
      { id: 'qvsSja4NlpY', detik: d('23:46') },
      { id: 'i-kNjNJ5HSA', detik: d('42:42') },
      { id: 'qgySpcFOZOs', detik: d('2:14') },
      { id: 'sna5gwXq8gU', detik: d('48:34'), judul: 'MULIA DENGAN MANHAJ SALAF' },
      { id: 'CwVqV5rr4eA', detik: d('53:24') },
      { id: 'bjryXrynHOs', detik: d('50:45') },
      { id: '3rSesjZ4_Fo', detik: d('1:06:19') },
      { id: 'MsSOczNZEdg', detik: d('55:56') },
    ],
  },
];

const JEDA_MS = 60 * 60 * 1000;
const ID_VIDEO = /^[A-Za-z0-9_-]{11}$/;

/* --------------------------------- RSS --------------------------------- */

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const xmlTeks = (s: string) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
  .replace(/\s+/g, ' ')
  .trim();
const tag = (s: string, nama: string) => {
  const m = s.match(new RegExp(`<${nama}\\b[^>]*>([\\s\\S]*?)</${nama}>`, 'i'));
  return m ? xmlTeks(m[1]) : '';
};

/** Isi feed RSS playlist YouTube → video (urutan feed, tanpa ganda). */
export function bacaFeed(xml: string): VideoKajian[] {
  const out: VideoKajian[] = [];
  const lihat = new Set<string>();
  for (const e of xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || []) {
    const id = tag(e, 'yt:videoId');
    if (!ID_VIDEO.test(id) || lihat.has(id)) continue;
    lihat.add(id);
    const v = e.match(/<media:statistics\b[^>]*views\s*=\s*"(\d+)"/i);
    out.push({ id, judul: tag(e, 'title'), detik: null, terbit: tag(e, 'published') || null, ditonton: v ? Number(v[1]) : null });
  }
  return out;
}

export async function ambilTeks(url: string, ms = 6000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SIM-Pegawai-SMK-IQIS/1.0)' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.text();
  } finally {
    clearTimeout(t);
  }
}

/* ----------------------- YouTube Data API v3 (opsional) ---------------------- */

/** Durasi ISO 8601 (PT1H8M44S) → detik. */
export function durasiIso(s: string): number | null {
  const m = s.match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return null;
  return (Number(m[1] || 0) * 86400) + (Number(m[2] || 0) * 3600) + (Number(m[3] || 0) * 60) + Number(m[4] || 0);
}

async function apiJson(url: string) {
  const j: any = JSON.parse(await ambilTeks(url, 7000).catch((e) => { throw new Error(`API YouTube: ${(e as Error).message}`); }));
  if (j.error) throw new Error(`API YouTube: ${String(j.error.message || j.error.code).slice(0, 160)}`);
  return j;
}

export async function lewatApi(playlistId: string, key: string, halamanMaks = 6): Promise<VideoKajian[]> {
  const ids: string[] = [];
  let halaman = '';
  for (let i = 0; i < halamanMaks; i++) {
    const q = new URLSearchParams({ part: 'contentDetails', maxResults: '50', playlistId, key });
    if (halaman) q.set('pageToken', halaman);
    const j = await apiJson(`https://www.googleapis.com/youtube/v3/playlistItems?${q}`);
    for (const it of j.items || []) {
      const id = String(it.contentDetails?.videoId || '');
      if (ID_VIDEO.test(id) && !ids.includes(id)) ids.push(id);
    }
    halaman = j.nextPageToken || '';
    if (!halaman) break;
  }
  const rinci = new Map<string, VideoKajian>();
  for (let i = 0; i < ids.length; i += 50) {
    const q = new URLSearchParams({ part: 'snippet,contentDetails,statistics', id: ids.slice(i, i + 50).join(','), key });
    const j = await apiJson(`https://www.googleapis.com/youtube/v3/videos?${q}`);
    for (const v of j.items || []) {
      rinci.set(v.id, {
        id: v.id,
        judul: String(v.snippet?.title || ''),
        detik: durasiIso(String(v.contentDetails?.duration || '')),
        terbit: v.snippet?.publishedAt ? String(v.snippet.publishedAt) : null,
        ditonton: v.statistics?.viewCount != null ? Number(v.statistics.viewCount) : null,
      });
    }
  }
  // Video privat/terhapus tidak dikembalikan oleh videos.list, jadi ikut terbuang.
  return ids.map((id) => rinci.get(id)).filter((v): v is VideoKajian => !!v);
}

/* ------------------------------- Penggabungan ------------------------------- */

/**
 * Gabungkan daftar terbaru (feed/API, urutan playlist) dengan benih.
 * Feed hanya memuat bagian atas playlist, jadi benih yang tidak ada di feed tetap dipertahankan di belakangnya.
 * Bila daftar dari API (lengkap), benih yang tidak ada lagi di playlist dibuang.
 */
export function gabung(def: Def, terbaru: VideoKajian[] | null, lengkap: boolean): VideoKajian[] {
  const benih = new Map(def.benih.map((b) => [b.id, b]));
  const out: VideoKajian[] = [];
  const lihat = new Set<string>();
  for (const v of terbaru || []) {
    if (lihat.has(v.id)) continue;
    lihat.add(v.id);
    const b = benih.get(v.id);
    out.push({ ...v, judul: v.judul || b?.judul || def.judulBawaan, detik: v.detik ?? b?.detik ?? null });
  }
  if (!lengkap) {
    for (const b of def.benih) {
      if (lihat.has(b.id)) continue;
      lihat.add(b.id);
      out.push({ id: b.id, judul: b.judul || def.judulBawaan, detik: b.detik, terbit: null, ditonton: null });
    }
  }
  return out;
}

type Cache = { waktu: number; dibaca: number; kategori: KategoriKajian[]; status: StatusKajian[] };
let cache: Cache | null = null;
let berjalan: Promise<Cache> | null = null;

/** Daftar kajian per kategori. Sumber dibaca ulang paling sering sekali per jam (atau dipaksa). */
export async function daftarKajian(paksa = false): Promise<Cache> {
  if (cache && !paksa && Date.now() - cache.waktu < JEDA_MS) return cache;
  if (berjalan) return berjalan;
  berjalan = (async (): Promise<Cache> => {
    const key = (process.env.YOUTUBE_API_KEY || '').trim();
    const hasil = await Promise.all(KATEGORI_KAJIAN.map(async (def) => {
      const { benih: _b, judulBawaan: _j, ...info } = def;
      let videos: VideoKajian[];
      let status: StatusKajian;
      try {
        if (key) {
          videos = gabung(def, await lewatApi(def.playlistId, key), true);
          status = { kategori: def.judul, ok: true, pesan: `daftar lengkap lewat YouTube Data API (${videos.length} video)` };
        } else {
          const feed = bacaFeed(await ambilTeks(`https://www.youtube.com/feeds/videos.xml?playlist_id=${def.playlistId}`));
          videos = gabung(def, feed, false);
          status = { kategori: def.judul, ok: true, pesan: `feed resmi terbaca (${feed.length} video teratas), ${videos.length} video ditampilkan` };
        }
      } catch (e) {
        // Sumber gagal dibaca: tampilkan daftar terakhir yang berhasil, atau benih.
        const lama = cache?.kategori.find((k) => k.id === def.id)?.videos;
        videos = lama?.length ? lama : gabung(def, null, false);
        status = { kategori: def.judul, ok: false, pesan: `${(e as Error).message || 'gagal dibaca'}; menampilkan daftar tersimpan` };
      }
      return { kategori: { ...info, videos }, status };
    }));
    // Bila ada sumber yang gagal, coba lagi setelah ±5 menit, bukan 1 jam.
    const gagal = hasil.some((h) => !h.status.ok);
    const baru: Cache = { waktu: Date.now() - (gagal ? JEDA_MS - 5 * 60 * 1000 : 0), dibaca: Date.now(), kategori: hasil.map((h) => h.kategori), status: hasil.map((h) => h.status) };
    cache = baru;
    return baru;
  })().finally(() => { berjalan = null; });
  return berjalan;
}
