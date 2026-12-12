/**
 * Menu Video Resmi: video terbaru dari kanal YouTube resmi pemerintah, terpisah dari menu Kajian.
 * Satu kategori untuk tiap kanal (ID kanal dicek langsung di YouTube pada 12 Des 2026):
 * - Direktorat SMK Kemendikdasmen  @DirektoratSMKKemendikdasmen     UCdtFlBPRe4jN28mmpji8EzA
 * - Kemendikdasmen                 @dikdasmenRI                     UCH9AFSwY4WqgHoCLG2XIveg
 * - Ditjen GTK Kemendikdasmen      @ditjengtkkemendikdasmen         UCc5grr7GkCC5kHP3d7r341A
 * - Cerdas Berkarakter (Puspeka)   @cerdasberkarakter.kemdikdasmen  UCYse1ONQRRiwim9CuNfM10g
 *
 * Sumber daftar video, semuanya cara resmi YouTube:
 * 1. Feed RSS resmi daftar "Videos" kanal (playlist UULF…, tanpa Shorts), dibaca paling sering sekali per jam.
 *    Feed memuat 15 video terbaru. Bila gagal, dipakai feed kanal (Shorts dibuang).
 * 2. (Opsional) YouTube Data API v3 bila YOUTUBE_API_KEY diisi: 50 video terbaru + durasi.
 *
 * Catatan menonton memakai tabel sdm_kajian_tonton yang sudah ada (kolom kategori = id kanal di bawah).
 * Tidak ada tabel database baru.
 */
import { ambilTeks, bacaFeed, lewatApi, type VideoKajian } from './kajian';

export type KanalResmi = { id: string; judul: string; lembaga: string; deskripsi: string; channelId: string; handle: string; videos: VideoKajian[] };
export type StatusResmi = { kategori: string; ok: boolean; pesan: string };
type Def = Omit<KanalResmi, 'videos'>;

export const KANAL_RESMI: Def[] = [
  {
    id: 'resmi-dit-smk', judul: 'Direktorat SMK', lembaga: 'Direktorat SMK, Kemendikdasmen',
    deskripsi: 'Program dan kebijakan SMK: penyelarasan dengan industri, webinar, dan praktik baik sekolah vokasi.',
    channelId: 'UCdtFlBPRe4jN28mmpji8EzA', handle: '@DirektoratSMKKemendikdasmen',
  },
  {
    id: 'resmi-kemendikdasmen', judul: 'Kemendikdasmen', lembaga: 'Kementerian Pendidikan Dasar dan Menengah RI',
    deskripsi: 'Kanal resmi kementerian: kebijakan pendidikan, siaran pers, dan podcast pendidikan.',
    channelId: 'UCH9AFSwY4WqgHoCLG2XIveg', handle: '@dikdasmenRI',
  },
  {
    id: 'resmi-gtk', judul: 'Ditjen GTK', lembaga: 'Direktorat Jenderal Guru, Tenaga Kependidikan, dan Pendidikan Guru',
    deskripsi: 'Info untuk guru dan tenaga kependidikan: sertifikasi, pengembangan kompetensi, dan program GTK.',
    channelId: 'UCc5grr7GkCC5kHP3d7r341A', handle: '@ditjengtkkemendikdasmen',
  },
  {
    id: 'resmi-cerdas-berkarakter', judul: 'Cerdas Berkarakter', lembaga: 'Pusat Penguatan Karakter, Kemendikdasmen',
    deskripsi: 'Penguatan karakter murid: 7 Kebiasaan Anak Indonesia Hebat, film pendek, dan praktik baik sekolah.',
    channelId: 'UCYse1ONQRRiwim9CuNfM10g', handle: '@cerdasberkarakter.kemdikdasmen',
  },
];

const JEDA_MS = 60 * 60 * 1000;
/** Daftar "Videos" kanal tanpa Shorts: UC… → UULF…. */
const playlistVideo = (channelId: string) => `UULF${channelId.slice(2)}`;

/** Feed kanal biasa: buang Shorts (tautannya youtube.com/shorts/…). */
function feedTanpaShorts(xml: string) {
  const shorts = new Set<string>();
  for (const e of xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || []) {
    const m = e.match(/href="https?:\/\/(?:www\.)?youtube\.com\/shorts\/([\w-]{11})"/i);
    if (m) shorts.add(m[1]);
  }
  return bacaFeed(xml).filter((v) => !shorts.has(v.id));
}

async function bacaKanal(def: Def, key: string): Promise<{ videos: VideoKajian[]; pesan: string }> {
  if (key) {
    const videos = await lewatApi(playlistVideo(def.channelId), key, 1);
    return { videos, pesan: `lewat YouTube Data API (${videos.length} video terbaru)` };
  }
  try {
    const videos = bacaFeed(await ambilTeks(`https://www.youtube.com/feeds/videos.xml?playlist_id=${playlistVideo(def.channelId)}`));
    if (videos.length) return { videos, pesan: `feed resmi terbaca (${videos.length} video terbaru)` };
  } catch { /* coba feed kanal */ }
  const videos = feedTanpaShorts(await ambilTeks(`https://www.youtube.com/feeds/videos.xml?channel_id=${def.channelId}`));
  return { videos, pesan: `feed kanal terbaca (${videos.length} video terbaru, Shorts tidak ditampilkan)` };
}

type Cache = { waktu: number; dibaca: number; kategori: KanalResmi[]; status: StatusResmi[] };
let cache: Cache | null = null;
let berjalan: Promise<Cache> | null = null;

/** Video terbaru per kanal resmi. Dibaca ulang paling sering sekali per jam (atau dipaksa). */
export async function daftarVideoResmi(paksa = false): Promise<Cache> {
  if (cache && !paksa && Date.now() - cache.waktu < JEDA_MS) return cache;
  if (berjalan) return berjalan;
  berjalan = (async (): Promise<Cache> => {
    const key = (process.env.YOUTUBE_API_KEY || '').trim();
    const hasil = await Promise.all(KANAL_RESMI.map(async (def) => {
      let videos: VideoKajian[];
      let status: StatusResmi;
      try {
        const r = await bacaKanal(def, key);
        videos = r.videos;
        status = { kategori: def.judul, ok: true, pesan: r.pesan };
      } catch (e) {
        videos = cache?.kategori.find((k) => k.id === def.id)?.videos || [];
        status = { kategori: def.judul, ok: false, pesan: `${(e as Error).message || 'gagal dibaca'}; ${videos.length ? 'menampilkan daftar tersimpan' : 'belum ada daftar tersimpan'}` };
      }
      return { kategori: { ...def, videos }, status };
    }));
    const gagal = hasil.some((h) => !h.status.ok);
    const baru: Cache = { waktu: Date.now() - (gagal ? JEDA_MS - 5 * 60 * 1000 : 0), dibaca: Date.now(), kategori: hasil.map((h) => h.kategori), status: hasil.map((h) => h.status) };
    cache = baru;
    return baru;
  })().finally(() => { berjalan = null; });
  return berjalan;
}
