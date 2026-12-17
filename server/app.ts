/**
 * API SIM Pegawai (Express). Dipakai server lokal (server/index.ts) dan Vercel (server/vercel.ts).
 */
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import type pg from 'pg';
import { bumpSarprasUsersVersion, initDb, tx, type Db } from './db';
import { hashPassword, verifyPassword } from './password';
import { SDM_ROLE, can, resolveSdmRole, PILIHAN_PERAN, type Permission, type SdmRole } from '../src/shared/roles';
import {
  DEFAULT_KOMPONEN, STATUS_HADIR, hariKerjaDalam, hitungGaji, hitungNilai, hitungTerlambat, instrumenUntuk,
  jamKerjaHari, keteranganLibur, mergeSettings, nilaiAkhir, nowWita, periodeDariTanggal, periodeInfo, predikat, rekapKehadiran, skorKehadiran,
  type Kehadiran, type Penyesuaian, type Predikat, type Settings, type StatusHadir, type StatusSlip,
} from '../src/shared/model';
import { dayOfWeek, jarakMeter, tambahHari } from '../src/shared/model';
import { jpHari, sesiHari, sibukPada, type SlotJadwal } from '../src/shared/jadwal';
import { bacaKaldik, bangunKalender, jpEfektif, kelasBelajar, type KalenderKaldik, type KegiatanKaldik } from '../src/shared/kaldik';
import { sapaan } from '../src/shared/sapaan';
import { daftarKajian } from './kajian';
import { daftarVideoResmi } from './videoResmi';
import { AMBANG_LOMPAT, gabungSegmen, jumlahPotongan, statusTonton } from '../src/shared/kajian';
import { KATEGORI_INFO, SQL_TANPA_DIKECUALIKAN, infoOut, segarkanInfo, simpanInfo, statusInfo, type KategoriInfo } from './info';
import { ID_FRASA, KATEGORI_BAHASA } from '../src/shared/bahasa';
import { JENJANG, NILAI_LULUS, jenjangSebelum } from '../src/shared/cefr';
import {
  MIN_JAWABAN, NILAI_LULUS_PPG, cariTopik, sesiTerbuka, tesTerbuka, topikDariSesi, topikLulus, type ProgresPpg,
} from '../src/shared/ppg';
import { BAGIAN_SOP, BIDANG_SOP, STATUS_SOP, type JenisMasukan, type LangkahSop } from '../src/shared/sop';
import {
  KOLOM_PEGAWAI, bersihkanData, kelengkapan, periksaIsian, type DataPtk, type IntiPtk, type PembelajaranPtk, type PtkLengkap,
} from '../src/shared/ptk';

const SESSION_DAYS = 7;
const COOKIE = 'sdm_sid';
const DEFAULT_PASSWORD = 'password123';

interface Me {
  id: string;
  name: string;
  email: string;
  sarprasRole: string;
  role: SdmRole;
  status: string;
  defaultPassword: boolean;
  passwordHash: string;
  data: Record<string, unknown>;
  pegawaiId?: string;
  jenisKelamin?: string;
}
interface Req extends Request {
  me?: Me;
  token?: string;
}

const h =
  (fn: (req: Req, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) =>
    fn(req as Req, res, next).catch(next);

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
const fail = (status: number, message: string): never => {
  throw new HttpError(status, message);
};

const sha = (t: string) => crypto.createHash('sha256').update(t).digest('hex');
const uid = () => crypto.randomUUID();
const num = (v: unknown, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
const str = (v: unknown, max = 500) => String(v ?? '').trim().slice(0, max);
const isDate = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const dateOrNull = (v: unknown) => (isDate(v) ? (v as string) : null);

function parseCookies(req: Request) {
  const out: Record<string, string> = {};
  for (const part of (req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
function setCookie(req: Request, res: Response, token: string, maxAge: number) {
  const secure = req.secure || req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}

/** Akun dengan tanggal berakhir (fitur SIM Sarpras) yang sudah lewat. */
function isExpired(data: Record<string, unknown>) {
  const until = typeof data.expiresAt === 'string' && isDate(data.expiresAt) ? data.expiresAt : '';
  return !!until && Date.parse(`${until}T23:59:59+08:00`) < Date.now();
}

/* -------------------------------- Pemetaan baris ---------------------------- */

function pegawaiOut(r: any, level: 'full' | 'basic' | 'name') {
  const base = {
    id: r.id, userId: r.user_id, nama: r.nama, jenis: r.jenis, jabatan: r.jabatan, aktif: r.aktif,
    statusPegawai: r.status_pegawai,
  };
  if (level === 'name') return base;
  const basic = {
    ...base,
    statusInduk: r.status_induk, tugasTambahan: r.tugas_tambahan, pendidikan: r.pendidikan, jurusan: r.jurusan,
    tmt: r.tmt, niy: r.niy, nip: r.nip, nuptk: r.nuptk, jenisKelamin: r.jenis_kelamin, email: r.email, noHp: r.no_hp,
    urutan: r.urutan,
  };
  if (level === 'basic') return basic;
  return {
    ...basic,
    nik: r.nik, tempatLahir: r.tempat_lahir, tanggalLahir: r.tanggal_lahir, bank: r.bank, noRekening: r.no_rekening,
    atasNamaRekening: r.atas_nama_rekening, npwp: r.npwp, komponen: { ...DEFAULT_KOMPONEN, ...(r.komponen || {}) },
  };
}

const hadirOut = (r: any): Kehadiran => ({
  id: r.id, pegawaiId: r.pegawai_id, tanggal: r.tanggal, status: r.status, jamMasuk: r.jam_masuk, jamPulang: r.jam_pulang,
  menitTerlambat: r.menit_terlambat, jpMengajar: r.jp_mengajar, jamLembur: r.jam_lembur, metode: r.metode,
  keterangan: r.keterangan, dicatatOleh: r.dicatat_oleh, udzur: r.udzur || '', alasanUdzur: r.alasan_udzur || '', udzurOleh: r.udzur_oleh || '',
  pakaianRapi: r.pakaian_rapi || '', alasanPakaian: r.alasan_pakaian || '',
  tadarus: r.tadarus || '', tadarusJumlah: Number(r.tadarus_jumlah) || 0, tadarusSatuan: r.tadarus_satuan || '', alasanTadarus: r.alasan_tadarus || '',
  areaRapi: r.area_rapi || '', alasanArea: r.alasan_area || '',
});

/**
 * Waktu pengajuan udzur terlambat (sampai detik), diambil dari log "Ajukan Udzur" sehingga tidak perlu kolom baru.
 * Bila diajukan ulang, yang dipakai pengajuan terakhir. Catatan tanpa log (udzur diisi admin dari lembar harian) tidak diberi waktu.
 */
async function lengkapiWaktuUdzur(db: any, list: Kehadiran[]): Promise<Kehadiran[]> {
  const pegIds = [...new Set(list.filter((k) => k.udzur).map((k) => k.pegawaiId))];
  if (!pegIds.length) return list;
  const { rows } = await db.query(
    `select target, split_part(details, ':', 1) as tanggal, max(time) as waktu from sdm_logs
      where menu = 'Kehadiran' and action = 'Ajukan Udzur' and target = any($1) group by 1, 2`,
    [pegIds],
  ).catch(() => ({ rows: [] as any[] }));
  const m = new Map<string, any>(rows.map((r: any) => [`${r.target}|${r.tanggal}`, r.waktu]));
  return list.map((k) => {
    const t = k.udzur ? m.get(`${k.pegawaiId}|${k.tanggal}`) : undefined;
    return t ? { ...k, udzurDiajukanAt: new Date(t).toISOString() } : k;
  });
}

const izinOut = (r: any) => ({
  id: r.id, pegawaiId: r.pegawai_id, jenis: r.jenis, tanggalMulai: r.tanggal_mulai, tanggalSelesai: r.tanggal_selesai,
  alasan: r.alasan, status: r.status, diputuskanOleh: r.diputuskan_oleh, diputuskanAt: r.diputuskan_at, catatan: r.catatan,
  createdAt: r.created_at,
});

const saranOut = (r: any) => ({
  id: r.id, userId: r.user_id, nama: r.nama, peran: r.peran, kategori: r.kategori, isi: r.isi, status: r.status,
  tanggapan: r.tanggapan, ditanggapiOleh: r.ditanggapi_oleh, ditanggapiAt: r.ditanggapi_at, createdAt: r.created_at,
});
const masukanSopOut = (r: any) => ({
  id: r.id, sopId: r.sop_id, nama: r.nama, peran: r.peran, jenis: r.jenis, isi: r.isi, status: r.status,
  createdAt: r.created_at, updatedAt: r.updated_at,
});
const sopOut = (r: any) => ({
  id: r.id, nomor: r.nomor, judul: r.judul, bidang: r.bidang, status: r.status, tanggalTerbit: r.tanggal_terbit || '',
  revisi: r.revisi, isi: r.isi || {}, langkah: Array.isArray(r.langkah) ? r.langkah : [], dokumenTerkait: r.dokumen_terkait,
  url: r.url, urutan: r.urutan, diubahOleh: r.diubah_oleh || r.dibuat_oleh, updatedAt: r.updated_at,
});
const infalOut = (r: any) => ({
  id: r.id, tanggal: r.tanggal, guruAbsenId: r.guru_absen_id, guruPenggantiId: r.guru_pengganti_id, kelas: r.kelas,
  mapel: r.mapel, jumlahJp: r.jumlah_jp, alasan: r.alasan, dicatatOleh: r.dicatat_oleh, jam: r.jam || '',
});

const jadwalOut = (r: any): SlotJadwal & { id: string } => ({
  id: r.id, hari: r.hari, urut: r.urut, jamKe: r.jam_ke, jamMulai: r.jam_mulai, jamSelesai: r.jam_selesai,
  kelas: r.kelas, mapel: r.mapel, kode: r.kode, pegawaiId: r.pegawai_id,
});

const nilaiOut = (r: any) => ({
  id: r.id, pegawaiId: r.pegawai_id, periode: r.periode, jenis: r.jenis, penilaiId: r.penilai_id, penilaiNama: r.penilai_nama,
  skor: r.skor || {}, nilai: r.nilai, kekuatan: r.kekuatan, pengembangan: r.pengembangan,
  rencanaTindakLanjut: r.rencana_tindak_lanjut, status: r.status, updatedAt: r.updated_at,
});

const slipOut = (r: any) => ({
  id: r.id, periode: r.periode, pegawaiId: r.pegawai_id, rincian: r.rincian, penyesuaian: r.penyesuaian || {},
  totalPenerimaan: r.total_penerimaan, totalPotongan: r.total_potongan, gajiBersih: r.gaji_bersih, status: r.status,
  riwayat: r.riwayat || [], updatedAt: r.updated_at,
});

/** Rentang tanggal semester dari label periode kinerja, mis. "2026/2027 Ganjil". */
export function rentangSemester(periode: string) {
  const m = periode.match(/(\d{4})\s*\/\s*(\d{4})\s*(Ganjil|Genap)/i);
  if (!m) return null;
  const genap = /genap/i.test(m[3]);
  return genap ? { mulai: `${m[2]}-01-01`, selesai: `${m[2]}-06-30` } : { mulai: `${m[1]}-07-01`, selesai: `${m[1]}-12-31` };
}

/* ----------------------------------- App ------------------------------------ */

export function createApp(db: Db) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);
  app.use('/api', express.json({ limit: '5mb' }));
  app.use('/api', h(async (_req, _res, next) => {
    await initDb(db);
    next();
  }));

  /* ------------------------------ Utilitas data ----------------------------- */

  async function getSettings(): Promise<Settings> {
    const { rows } = await db.query(`select value from sdm_settings where key = 'app'`);
    return mergeSettings(rows[0]?.value);
  }

  /* --------------------- Kalender pendidikan (kaldik) ---------------------- */

  interface KaldikTersimpan { sumber: string; commit: string | null; tahunAjaran: string[]; kegiatan: KegiatanKaldik[] }
  interface KaldikMuat { data: KaldikTersimpan | null; galat: string; diperiksa: string; dariSalinan: boolean }
  const KALDIK_TTL = 15 * 60_000;
  const KALDIK_TTL_GAGAL = 2 * 60_000;
  let kaldikCache: (KaldikMuat & { at: number; ttl: number; url: string; kal: KalenderKaldik }) | null = null;
  let kaldikProses: Promise<KaldikMuat & { kal: KalenderKaldik }> | null = null;

  async function salinanKaldik(): Promise<KaldikTersimpan | null> {
    const v = (await db.query(`select value from sdm_settings where key = 'kaldik'`)).rows[0]?.value;
    return v && Array.isArray(v.kegiatan) ? v : null;
  }

  /**
   * Baca kaldik-sinkron.json dari situs Kalender Pendidikan (disimpan sementara 15 menit).
   * Salinan terakhir yang berhasil disimpan di sdm_settings (key 'kaldik') dan dipakai bila situs tidak terjangkau.
   */
  async function muatKaldik(s: Settings, paksa = false): Promise<KaldikMuat & { kal: KalenderKaldik }> {
    if (!s.kaldik.aktif) return { data: null, galat: '', diperiksa: '', dariSalinan: false, kal: {} };
    const c = kaldikCache;
    if (!paksa && c && c.url === s.kaldik.url && Date.now() - c.at < c.ttl) return c;
    if (kaldikProses) return kaldikProses;
    kaldikProses = (async () => {
      let data: KaldikTersimpan | null = null;
      let galat = '';
      let dariSalinan = false;
      try {
        const r = await fetch(s.kaldik.url, { signal: AbortSignal.timeout(6000), headers: { accept: 'application/json' } });
        if (!r.ok) throw new Error(`Situs kalender pendidikan menjawab ${r.status}.`);
        const b = bacaKaldik(await r.json());
        data = { sumber: s.kaldik.url, commit: b.commit, tahunAjaran: b.tahunAjaran, kegiatan: b.kegiatan };
        const lama = await salinanKaldik();
        if (!lama || lama.sumber !== data.sumber || JSON.stringify(lama.kegiatan) !== JSON.stringify(data.kegiatan)) {
          await db.query(
            `insert into sdm_settings (key, value, updated_by) values ('kaldik', $1, 'Sistem (kalender pendidikan)')
             on conflict (key) do update set value = excluded.value, updated_by = excluded.updated_by, updated_at = now()`,
            [JSON.stringify(data)],
          );
          if (lama) await log(undefined, 'Pengaturan', 'Kaldik Diperbarui', 'Kalender pendidikan', `${data.kegiatan.length} kegiatan`);
        }
      } catch (e) {
        galat = e instanceof Error ? e.message : String(e);
        console.error('[kaldik]', galat);
        data = await salinanKaldik();
        dariSalinan = !!data;
      }
      const hasil = { data, galat, diperiksa: new Date().toISOString(), dariSalinan, kal: data ? bangunKalender(data.kegiatan) : {} };
      kaldikCache = { ...hasil, at: Date.now(), ttl: galat ? KALDIK_TTL_GAGAL : KALDIK_TTL, url: s.kaldik.url };
      return hasil;
    })().finally(() => { kaldikProses = null; });
    return kaldikProses;
  }

  /** Peta tanggal → pengaruh kaldik (kosong bila kaldik dimatikan atau belum pernah terbaca). */
  async function kalenderKaldik(s: Settings): Promise<KalenderKaldik> {
    return (await muatKaldik(s)).kal;
  }

  async function log(me: Me | undefined, menu: string, action: string, target: string, details = '') {
    await db.query(
      'insert into sdm_logs (user_id, user_name, role, menu, action, target, details) values ($1,$2,$3,$4,$5,$6,$7)',
      [me?.id ?? null, me?.name ?? 'Sistem', me?.role ?? '-', menu, action, target, details],
    ).catch((e) => console.error('[log]', e));
  }

  async function loadMe(req: Req): Promise<Me | undefined> {
    const token = parseCookies(req)[COOKIE];
    if (!token) return undefined;
    const { rows } = await db.query(
      `select u.*, p.id as pegawai_id, p.jenis as pegawai_jenis, p.jenis_kelamin as pegawai_jk from sdm_sessions s
       join sarpras_users u on u.id = s.user_id
       left join sdm_pegawai p on p.user_id = u.id
       where s.token = $1 and s.expires_at > now()`,
      [sha(token)],
    );
    const u = rows[0];
    if (!u || u.status !== 'Aktif' || isExpired(u.data || {})) return undefined;
    req.token = token;
    return toMe(u);
  }

  function toMe(u: any): Me {
    const data = u.data || {};
    return {
      id: u.id, name: u.name, email: u.email, sarprasRole: u.role, role: resolveSdmRole(data.sdmRole, u.role, u.pegawai_jenis),
      status: u.status, defaultPassword: !!u.default_password, passwordHash: u.password_hash, data,
      pegawaiId: u.pegawai_id ?? undefined, jenisKelamin: u.pegawai_jk || '',
    };
  }

  const publicMe = (m: Me) => ({
    id: m.id, name: m.name, email: m.email, role: m.role, sarprasRole: m.sarprasRole,
    defaultPassword: m.defaultPassword, pegawaiId: m.pegawaiId ?? null, jenisKelamin: m.jenisKelamin || '',
  });

  const auth = h(async (req, res, next) => {
    const me = await loadMe(req);
    if (!me) return res.status(401).json({ error: 'Sesi berakhir. Silakan login kembali.' });
    req.me = me;
    next();
  });
  const need = (p: Permission, msg = '{sapaan} tidak memiliki akses untuk tindakan ini.') =>
    h(async (req, res, next) => {
      if (!can(req.me!.role, p)) return res.status(403).json({ error: msg.replace('{sapaan}', sapaan(req.me!.jenisKelamin)) });
      next();
    });

  /** Pastikan pengguna boleh melihat/mengubah data milik pegawai tertentu. */
  function ownOr(me: Me, pegawaiId: string, perm: Permission) {
    if (can(me.role, perm)) return;
    if (me.pegawaiId && me.pegawaiId === pegawaiId) return;
    fail(403, `${sapaan(me.jenisKelamin)} hanya dapat mengakses data milik sendiri.`);
  }

  /* ---------------------------------- Auth ---------------------------------- */

  const attempts = new Map<string, { count: number; until: number }>();

  app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'SIM Pegawai', mode: 'server' }));

  app.post('/api/auth/login', h(async (req, res) => {
    const email = str(req.body?.email).toLowerCase();
    const password = String(req.body?.password || '');
    const key = `${req.ip}|${email}`;
    const a = attempts.get(key);
    if (a && a.count >= 8 && a.until > Date.now()) return res.status(429).json({ error: 'Terlalu banyak percobaan login. Coba lagi dalam 5 menit.' });
    const { rows } = await db.query(
      'select u.*, p.id as pegawai_id, p.jenis_kelamin as pegawai_jk from sarpras_users u left join sdm_pegawai p on p.user_id = u.id where u.email = $1',
      [email],
    );
    const u = rows[0];
    if (!u || !verifyPassword(password, u.password_hash)) {
      if (!a || a.until < Date.now()) attempts.set(key, { count: 1, until: Date.now() + 5 * 60_000 });
      else a.count++;
      return res.status(401).json({ error: 'Email atau kata sandi salah.' });
    }
    if (u.status !== 'Aktif') return res.status(403).json({ error: 'Akun ini nonaktif. Hubungi Admin.' });
    if (isExpired(u.data || {})) return res.status(403).json({ error: 'Masa berlaku akun ini telah berakhir. Hubungi Admin.' });
    attempts.delete(key);
    const token = crypto.randomBytes(32).toString('hex');
    await db.query('insert into sdm_sessions (token, user_id, expires_at) values ($1, $2, now() + interval \'7 days\')', [sha(token), u.id]);
    if (Math.random() < 0.1) await db.query('delete from sdm_sessions where expires_at < now()');
    const me = toMe(u);
    await log(me, 'Autentikasi', 'Login', 'Sistem', `Login dari ${req.ip}`);
    setCookie(req, res, token, SESSION_DAYS * 86400);
    res.json({ user: publicMe(me) });
  }));

  app.post('/api/auth/logout', h(async (req, res) => {
    const token = parseCookies(req)[COOKIE];
    if (token) await db.query('delete from sdm_sessions where token = $1', [sha(token)]);
    setCookie(req, res, '', 0);
    res.json({ ok: true });
  }));

  app.post('/api/auth/change-password', auth, h(async (req, res) => {
    const me = req.me!;
    const oldPassword = String(req.body?.oldPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (!verifyPassword(oldPassword, me.passwordHash)) fail(400, 'Kata sandi lama tidak sesuai.');
    if (newPassword.length < 8) fail(400, 'Kata sandi baru minimal 8 karakter.');
    if (newPassword === DEFAULT_PASSWORD || newPassword === oldPassword) fail(400, 'Gunakan kata sandi baru yang berbeda.');
    await db.query('update sarpras_users set password_hash = $1, default_password = false where id = $2', [hashPassword(newPassword), me.id]);
    await bumpSarprasUsersVersion(db, me.name);
    await log(me, 'Autentikasi', 'Ganti Kata Sandi', me.email, 'Berlaku juga untuk SIM Sarpras');
    res.json({ ok: true });
  }));

  /* ------------------- Tanda tangan Kepala Sekolah & stempel ------------------ */
  // Disimpan di database (sdm_settings key 'pengesahan'), bukan di repo/folder public,
  // dan hanya disajikan untuk pengguna yang login (dipakai di PDF slip gaji).
  type Gambar = { w: number; h: number; data: string };
  const JENIS_ASET = { ttd: 'Tanda tangan Kepala Sekolah', stempel: 'Stempel sekolah', kopKiri: 'Logo kiri kop surat', kopKanan: 'Logo kanan kop surat' } as const;
  type JenisAset = keyof typeof JENIS_ASET;
  async function bacaPengesahan(): Promise<Record<JenisAset, Gambar | null>> {
    const v = (await db.query(`select value from sdm_settings where key = 'pengesahan'`)).rows[0]?.value || {};
    return { ttd: v.ttd || null, stempel: v.stempel || null, kopKiri: v.kopKiri || null, kopKanan: v.kopKanan || null };
  }

  app.get('/api/aset/pengesahan', auth, h(async (_req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(await bacaPengesahan());
  }));

  app.put('/api/aset/pengesahan', auth, need('settings.manage'), h(async (req, res) => {
    const jenis = req.body?.jenis as JenisAset;
    if (!Object.prototype.hasOwnProperty.call(JENIS_ASET, jenis)) fail(400, 'Jenis gambar tidak dikenal.');
    const g = req.body?.gambar;
    let gambar: Gambar | null = null;
    if (g) {
      const w = Math.round(Number(g.w)), hh = Math.round(Number(g.h)), data = String(g.data || '');
      if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(data)) fail(400, 'Gambar harus berformat PNG.');
      if (data.length > 1_500_000) fail(400, 'Ukuran gambar terlalu besar (maksimal sekitar 1 MB).');
      if (!(w > 0 && w <= 3000 && hh > 0 && hh <= 3000)) fail(400, 'Ukuran gambar tidak valid.');
      gambar = { w, h: hh, data };
    }
    const kini = await bacaPengesahan();
    const baru = { ...kini, [jenis]: gambar };
    await db.query(
      `insert into sdm_settings (key, value, updated_by) values ('pengesahan', $1, $2)
       on conflict (key) do update set value = excluded.value, updated_by = excluded.updated_by, updated_at = now()`,
      [JSON.stringify(baru), req.me!.name],
    );
    const nama = JENIS_ASET[jenis];
    await log(req.me, 'Pengaturan', gambar ? 'Unggah' : 'Hapus', nama);
    res.json(baru);
  }));

  /** Data awal setelah login. */
  app.get('/api/bootstrap', auth, h(async (req, res) => {
    const me = req.me!;
    const settings = await getSettings();
    const kaldik = await kalenderKaldik(settings);
    const level = can(me.role, 'pegawai.edit') || can(me.role, 'gaji.view') ? 'full' : can(me.role, 'pegawai.view') ? 'basic' : 'name';
    const { rows } = await db.query('select * from sdm_pegawai order by aktif desc, urutan, nama');
    const pegawai = rows.map((r) => pegawaiOut(r, r.id === me.pegawaiId && level === 'name' ? 'full' : level));
    res.json({ user: publicMe(me), settings, pegawai, now: nowWita(), kaldik });
  }));

  /* -------------------------------- Pengaturan ------------------------------ */

  app.put('/api/settings', auth, need('settings.manage'), h(async (req, res) => {
    const s = mergeSettings(req.body);
    s.hariKerja = (Array.isArray(s.hariKerja) ? s.hariKerja : []).map(Number).filter((d) => d >= 0 && d <= 6);
    const jam = (v: unknown, d: string) => (typeof v === 'string' && /^\d{2}:\d{2}$/.test(v) ? v : d);
    s.jamKerja = Object.fromEntries(Object.entries(s.jamKerja || {}).filter(([k]) => /^[0-6]$/.test(k))
      .map(([k, v]: [string, any]) => [k, { masuk: jam(v?.masuk, s.jamMasuk), pulang: jam(v?.pulang, s.jamPulang) }]));
    for (const [k, v] of Object.entries(s.jamKerja)) if (v.pulang <= v.masuk) fail(400, `Jam pulang hari ke-${k} harus setelah jam masuk.`);
    {
      const l = s.lokasiAbsen;
      const lat = Number(l.lat), lng = Number(l.lng), radius = Math.round(Number(l.radiusMeter));
      if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) fail(400, 'Koordinat lokasi absen tidak valid.');
      if (!Number.isFinite(radius) || radius < 5 || radius > 5000) fail(400, 'Radius absen harus antara 5 dan 5000 meter.');
      s.lokasiAbsen = { aktif: !!l.aktif, lat, lng, radiusMeter: radius };
    }
    s.batasCutiHari = Math.min(60, Math.max(0, Math.round(Number(s.batasCutiHari) || 0)));
    s.hariLibur = (Array.isArray(s.hariLibur) ? s.hariLibur : []).filter((x) => isDate(x?.tanggal)).map((x) => ({ tanggal: x.tanggal, keterangan: str(x.keterangan, 120) }));
    {
      // Jam kerja khusus per tanggal: satu baris per tanggal, jam masuk kosong = jam masuk biasa hari itu.
      const libur = new Set(s.hariLibur.map((x) => x.tanggal));
      const seen = new Set<string>();
      s.jamKhusus = (Array.isArray(s.jamKhusus) ? s.jamKhusus : []).filter((x) => isDate(x?.tanggal) && !libur.has(x.tanggal))
        .map((x) => {
          const biasa = jamKerjaHari({ ...s, jamKhusus: [] }, x.tanggal);
          // Jam fleksibel: jam masuk/pulang tidak dipakai, disimpan sebagai jam biasa hari itu.
          if (x.fleksibel === true) return { tanggal: x.tanggal, masuk: biasa.masuk, pulang: biasa.pulang, keterangan: str(x.keterangan, 120), fleksibel: true };
          return { tanggal: x.tanggal, masuk: jam(x.masuk, biasa.masuk), pulang: jam(x.pulang, biasa.pulang), keterangan: str(x.keterangan, 120) };
        })
        .filter((x) => !seen.has(x.tanggal) && seen.add(x.tanggal))
        .sort((a, b) => a.tanggal.localeCompare(b.tanggal));
      for (const x of s.jamKhusus) if (!x.fleksibel && x.pulang <= x.masuk) fail(400, `Jam pulang tanggal ${x.tanggal} harus setelah jam masuk.`);
    }
    {
      const url = str(s.kaldik.url, 300) || mergeSettings({}).kaldik.url;
      if (s.kaldik.aktif && !/^https:\/\/[^\s/]+\/\S*$/i.test(url)) fail(400, 'Alamat kalender pendidikan harus diawali https://');
      s.kaldik = { aktif: !!s.kaldik.aktif, url, hitungJpSaatUjian: !!s.kaldik.hitungJpSaatUjian };
    }
    await db.query(
      `insert into sdm_settings (key, value, updated_by) values ('app', $1, $2)
       on conflict (key) do update set value = excluded.value, updated_by = excluded.updated_by, updated_at = now()`,
      [JSON.stringify(s), req.me!.name],
    );
    await log(req.me, 'Pengaturan', 'Ubah', 'Pengaturan aplikasi');
    res.json({ settings: s });
  }));

  /** Status kalender pendidikan + daftar hari yang terpengaruh (untuk halaman Pengaturan). */
  async function statusKaldik(s: Settings, paksa = false) {
    const m = await muatKaldik(s, paksa);
    const meta = (await db.query(`select updated_at from sdm_settings where key = 'kaldik'`)).rows[0];
    const hari = Object.entries(m.kal).sort(([a], [b]) => a.localeCompare(b)).map(([tanggal, h]) => ({ tanggal, ...h }));
    return {
      aktif: s.kaldik.aktif, url: s.kaldik.url, galat: m.galat, dariSalinan: m.dariSalinan, diperiksa: m.diperiksa,
      berubah: meta?.updated_at ?? null, commit: m.data?.commit ?? null, tahunAjaran: m.data?.tahunAjaran ?? [],
      jumlahKegiatan: m.data?.kegiatan.length ?? 0, hari,
    };
  }

  app.get('/api/kaldik', auth, need('settings.manage'), h(async (_req, res) => {
    res.json(await statusKaldik(await getSettings()));
  }));

  app.post('/api/kaldik/muat-ulang', auth, need('settings.manage'), h(async (req, res) => {
    const st = await statusKaldik(await getSettings(), true);
    await log(req.me, 'Pengaturan', 'Muat Ulang Kaldik', 'Kalender pendidikan', st.galat ? `Gagal: ${st.galat}` : `${st.jumlahKegiatan} kegiatan`);
    res.json(st);
  }));

  /* --------------------------------- Pegawai -------------------------------- */

  app.put('/api/pegawai/:id', auth, need('pegawai.edit'), h(async (req, res) => {
    const id = req.params.id === 'baru' ? uid() : String(req.params.id);
    const b = req.body || {};
    const nama = str(b.nama, 150);
    if (!nama) fail(400, 'Nama pegawai wajib diisi.');
    const komponen = { ...DEFAULT_KOMPONEN };
    for (const k of Object.keys(DEFAULT_KOMPONEN) as (keyof typeof DEFAULT_KOMPONEN)[]) {
      const v = b.komponen?.[k];
      if (k === 'linier') (komponen as any)[k] = !!v;
      else if (k === 'tjIjazah') (komponen as any)[k] = v === null || v === '' || v === undefined ? null : num(v);
      else (komponen as any)[k] = num(v, (DEFAULT_KOMPONEN as any)[k]);
    }
    const jenis = b.jenis === 'tendik' ? 'tendik' : 'guru';
    const vals = [
      id, nama, jenis, str(b.statusPegawai, 10) || 'GTY', b.statusInduk === 'Non Induk' ? 'Non Induk' : 'Induk', str(b.jabatan, 150),
      str(b.tugasTambahan, 300), str(b.pendidikan, 10) || 'S1', str(b.jurusan, 150), dateOrNull(b.tmt), str(b.niy, 60), str(b.nip, 60),
      str(b.nuptk, 60), str(b.nik, 30), str(b.jenisKelamin, 1), str(b.tempatLahir, 80), dateOrNull(b.tanggalLahir),
      str(b.email, 150).toLowerCase(), str(b.noHp, 30), str(b.bank, 100), str(b.noRekening, 40), str(b.atasNamaRekening, 150),
      str(b.npwp, 40), JSON.stringify(komponen), b.aktif !== false, num(b.urutan),
    ];
    const { rows } = await db.query(
      `insert into sdm_pegawai (id, nama, jenis, status_pegawai, status_induk, jabatan, tugas_tambahan, pendidikan, jurusan, tmt, niy, nip,
         nuptk, nik, jenis_kelamin, tempat_lahir, tanggal_lahir, email, no_hp, bank, no_rekening, atas_nama_rekening, npwp, komponen, aktif, urutan)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)
       on conflict (id) do update set nama=$2, jenis=$3, status_pegawai=$4, status_induk=$5, jabatan=$6, tugas_tambahan=$7, pendidikan=$8,
         jurusan=$9, tmt=$10, niy=$11, nip=$12, nuptk=$13, nik=$14, jenis_kelamin=$15, tempat_lahir=$16, tanggal_lahir=$17, email=$18,
         no_hp=$19, bank=$20, no_rekening=$21, atas_nama_rekening=$22, npwp=$23, komponen=$24, aktif=$25, urutan=$26, updated_at=now()
       returning *`,
      vals,
    );
    await log(req.me, 'Data Pegawai', req.params.id === 'baru' ? 'Tambah' : 'Ubah', nama);
    res.json({ pegawai: pegawaiOut(rows[0], 'full') });
  }));

  app.delete('/api/pegawai/:id', auth, need('users.manage', 'Hanya Admin SDM yang dapat menghapus pegawai.'), h(async (req, res) => {
    const { rows } = await db.query('select nama from sdm_pegawai where id = $1', [req.params.id]);
    if (!rows[0]) fail(404, 'Pegawai tidak ditemukan.');
    const used = await db.query(
      `select (select count(*) from sdm_kehadiran where pegawai_id=$1) + (select count(*) from sdm_slip where pegawai_id=$1)
        + (select count(*) from sdm_penilaian where pegawai_id=$1) as n`,
      [req.params.id],
    );
    if (Number(used.rows[0].n) > 0) {
      await db.query('update sdm_pegawai set aktif = false, updated_at = now() where id = $1', [req.params.id]);
      await log(req.me, 'Data Pegawai', 'Nonaktifkan', rows[0].nama, 'Sudah memiliki riwayat, dinonaktifkan');
      return res.json({ ok: true, nonaktif: true });
    }
    await db.query('delete from sdm_pegawai where id = $1', [req.params.id]);
    await log(req.me, 'Data Pegawai', 'Hapus', rows[0].nama);
    res.json({ ok: true });
  }));

  /* ------------------------- Akun & peran (akun bersama) ---------------------- */

  app.get('/api/users', auth, need('users.manage'), h(async (_req, res) => {
    const { rows } = await db.query(
      `select u.id, u.email, u.name, u.role, u.status, u.default_password, u.data, p.id as pegawai_id, p.jenis as pegawai_jenis
       from sarpras_users u left join sdm_pegawai p on p.user_id = u.id order by u.name`,
    );
    res.json({
      users: rows.map((u) => ({
        id: u.id, email: u.email, name: u.name, sarprasRole: u.role, status: u.status, defaultPassword: u.default_password,
        sdmRole: resolveSdmRole(u.data?.sdmRole, u.role, u.pegawai_jenis), sdmRoleSet: !!u.data?.sdmRole, pegawaiId: u.pegawai_id,
      })),
    });
  }));

  app.put('/api/users/:id/role', auth, need('users.manage'), h(async (req, res) => {
    const role = String(req.body?.sdmRole || '');
    if (!(PILIHAN_PERAN as string[]).includes(role)) fail(400, 'Peran tidak dikenal.');
    if (req.params.id === req.me!.id && !can(role, 'users.manage')) fail(400, `${sapaan(req.me!.jenisKelamin)} tidak dapat menurunkan peran akun sendiri.`);
    const { rows } = await db.query(
      `update sarpras_users set data = coalesce(data, '{}'::jsonb) || jsonb_build_object('sdmRole', $1::text) where id = $2 returning name`,
      [role, req.params.id],
    );
    if (!rows[0]) fail(404, 'Akun tidak ditemukan.');
    await bumpSarprasUsersVersion(db, req.me!.name);
    await log(req.me, 'Akun & Peran', 'Ubah Peran', rows[0].name, `Peran SIM Pegawai: ${role}`);
    res.json({ ok: true });
  }));

  app.put('/api/pegawai/:id/akun', auth, need('users.manage'), h(async (req, res) => {
    const userId = req.body?.userId ? String(req.body.userId) : null;
    if (userId) {
      const taken = await db.query('select nama from sdm_pegawai where user_id = $1 and id <> $2', [userId, req.params.id]);
      if (taken.rows[0]) fail(400, `Akun ini sudah tertaut ke ${taken.rows[0].nama}.`);
    }
    await db.query('update sdm_pegawai set user_id = $1, updated_at = now() where id = $2', [userId, req.params.id]);
    await log(req.me, 'Akun & Peran', userId ? 'Tautkan Akun' : 'Lepas Akun', req.params.id);
    res.json({ ok: true });
  }));

  /**
   * Buat akun login (berlaku juga di SIM Sarpras) untuk pegawai yang belum punya akun.
   * Kata sandi sementara acak; pemilik akun wajib menggantinya saat login pertama.
   */
  app.post('/api/akun/buat', auth, need('users.manage'), h(async (req, res) => {
    const ids: string[] = Array.isArray(req.body?.pegawaiIds) ? req.body.pegawaiIds.map(String) : [];
    const created: { nama: string; email: string; password: string }[] = [];
    const skipped: { nama: string; alasan: string }[] = [];
    await tx(db, async (c) => {
      const { rows } = await c.query('select * from sdm_pegawai where id = any($1) and user_id is null', [ids]);
      for (const p of rows) {
        const email = String(p.email || '').trim().toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          skipped.push({ nama: p.nama, alasan: 'Email belum diisi/tidak valid' });
          continue;
        }
        const existing = await c.query('select id from sarpras_users where email = $1', [email]);
        if (existing.rows[0]) {
          const linked = await c.query('select 1 from sdm_pegawai where user_id = $1', [existing.rows[0].id]);
          if (linked.rows[0]) {
            skipped.push({ nama: p.nama, alasan: `Email ${email} sudah dipakai pegawai lain` });
            continue;
          }
          await c.query('update sdm_pegawai set user_id = $1 where id = $2', [existing.rows[0].id, p.id]);
          skipped.push({ nama: p.nama, alasan: 'Akun sudah ada di SIM Sarpras — langsung ditautkan' });
          continue;
        }
        const password = `IQ-${crypto.randomBytes(4).toString('hex')}`;
        const id = `sdm-${crypto.randomBytes(6).toString('hex')}`;
        await c.query(
          `insert into sarpras_users (id, email, name, role, status, password_hash, default_password, data)
           values ($1, $2, $3, 'Guru & Staf', 'Aktif', $4, true, $5)`,
          [id, email, p.nama, hashPassword(password), JSON.stringify({ niy: p.niy, position: p.jabatan, sdmRole: p.jenis === 'tendik' ? SDM_ROLE.TENDIK : SDM_ROLE.GURU, createdBy: 'SIM Pegawai' })],
        );
        await c.query('update sdm_pegawai set user_id = $1 where id = $2', [id, p.id]);
        created.push({ nama: p.nama, email, password });
      }
      if (created.length) await bumpSarprasUsersVersion(c, req.me!.name);
    });
    await log(req.me, 'Akun & Peran', 'Buat Akun', `${created.length} akun`, created.map((x) => x.email).join(', '));
    res.json({ created, skipped });
  }));

  app.post('/api/users/:id/reset-password', auth, need('users.manage'), h(async (req, res) => {
    const password = `IQ-${crypto.randomBytes(4).toString('hex')}`;
    const { rows } = await db.query(
      'update sarpras_users set password_hash = $1, default_password = true where id = $2 returning name, email',
      [hashPassword(password), req.params.id],
    );
    if (!rows[0]) fail(404, 'Akun tidak ditemukan.');
    await db.query('delete from sdm_sessions where user_id = $1', [req.params.id]);
    await bumpSarprasUsersVersion(db, req.me!.name);
    await log(req.me, 'Akun & Peran', 'Reset Kata Sandi', rows[0].email);
    res.json({ email: rows[0].email, password });
  }));

  /* -------------------------------- Kehadiran ------------------------------- */

  app.get('/api/kehadiran', auth, h(async (req, res) => {
    const me = req.me!;
    const mulai = isDate(req.query.mulai) ? String(req.query.mulai) : nowWita().tanggal;
    const selesai = isDate(req.query.selesai) ? String(req.query.selesai) : mulai;
    let pegawaiId = req.query.pegawaiId ? String(req.query.pegawaiId) : '';
    if (!can(me.role, 'hadir.view')) pegawaiId = me.pegawaiId || '__none__';
    const { rows } = await db.query(
      `select * from sdm_kehadiran where tanggal between $1 and $2 ${pegawaiId ? 'and pegawai_id = $3' : ''} order by tanggal`,
      pegawaiId ? [mulai, selesai, pegawaiId] : [mulai, selesai],
    );
    res.json({ kehadiran: await lengkapiWaktuUdzur(db, rows.map(hadirOut)) });
  }));

  /** Simpan banyak catatan sekaligus (lembar kehadiran harian). */
  app.put('/api/kehadiran', auth, need('hadir.manage'), h(async (req, res) => {
    const list: any[] = Array.isArray(req.body?.items) ? req.body.items.slice(0, 2000) : [];
    const s = await getSettings();
    let saved = 0;
    await tx(db, async (c) => {
      for (const it of list) {
        if (!isDate(it.tanggal) || !it.pegawaiId) continue;
        if (it.hapus) {
          await c.query('delete from sdm_kehadiran where pegawai_id = $1 and tanggal = $2', [it.pegawaiId, it.tanggal]);
          saved++;
          continue;
        }
        const status = (it.status in STATUS_HADIR ? it.status : 'H') as StatusHadir;
        const jamMasuk = /^\d{1,2}:\d{2}$/.test(it.jamMasuk || '') ? it.jamMasuk : '';
        let menit = num(it.menitTerlambat);
        const jkTgl = jamKerjaHari(s, it.tanggal);
        if (jamMasuk && (status === 'H' || status === 'T') && it.menitTerlambat === undefined) menit = hitungTerlambat(jamMasuk, jkTgl.masuk, s.toleransiMenit);
        // Hari jam fleksibel: tidak ada keterlambatan, kehadiran hanya dicatat.
        if (jkTgl.fleksibel) menit = 0;
        const finalStatus: StatusHadir = status === 'H' && menit > 0 ? 'T' : status === 'T' && menit <= 0 ? 'H' : status;
        await c.query(
          `insert into sdm_kehadiran (id, pegawai_id, tanggal, status, jam_masuk, jam_pulang, menit_terlambat, jp_mengajar, jam_lembur, metode, keterangan, dicatat_oleh, udzur, alasan_udzur, udzur_oleh)
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'admin',$10,$11,$12,$13,$14)
           on conflict (pegawai_id, tanggal) do update set status=$4, jam_masuk=$5, jam_pulang=$6, menit_terlambat=$7, jp_mengajar=$8,
             jam_lembur=$9, keterangan=$10, dicatat_oleh=$11, udzur=$12, alasan_udzur=$13,
             udzur_oleh = case when sdm_kehadiran.udzur is distinct from $12 then $14 else sdm_kehadiran.udzur_oleh end, updated_at=now()`,
          [uid(), it.pegawaiId, it.tanggal, finalStatus, jamMasuk, /^\d{1,2}:\d{2}$/.test(it.jamPulang || '') ? it.jamPulang : '',
            finalStatus === 'T' ? Math.max(0, Math.round(menit)) : 0, Math.max(0, num(it.jpMengajar)), Math.max(0, num(it.jamLembur)),
            str(it.keterangan, 200), req.me!.name,
            finalStatus === 'T' && ['DIAJUKAN', 'DITERIMA', 'DITOLAK'].includes(it.udzur) ? it.udzur : '',
            finalStatus === 'T' ? str(it.alasanUdzur, 300) : '', req.me!.name],
        );
        saved++;
      }
    });
    await log(req.me, 'Kehadiran', 'Simpan', `${saved} catatan`, list[0]?.tanggal ? `Tanggal ${list[0].tanggal}` : '');
    res.json({ saved });
  }));

  /** Absen mandiri oleh guru/staf (jam server, WITA). */
  app.post('/api/absen', auth, h(async (req, res) => {
    const me = req.me!;
    const s = await getSettings();
    if (!s.absenMandiri) fail(403, 'Absen mandiri sedang dinonaktifkan. Hubungi Kepala Sekolah.');
    if (!me.pegawaiId) fail(400, 'Akun ini belum ditautkan ke data pegawai. Hubungi Kepala Sekolah.');
    // Lokasi HP harus berada dalam radius sekolah.
    let lokasi = '';
    if (s.lokasiAbsen.aktif) {
      const lat = Number(req.body?.lat), lng = Number(req.body?.lng), akurasi = Math.max(0, Number(req.body?.akurasi) || 0);
      if (req.body?.lat == null || req.body?.lng == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
        fail(400, 'Lokasi HP tidak terbaca. Izinkan akses lokasi (GPS) di browser lalu coba lagi.');
      }
      const r = s.lokasiAbsen.radiusMeter;
      const jarak = jarakMeter(lat, lng, s.lokasiAbsen.lat, s.lokasiAbsen.lng);
      // Ketidakpastian GPS diberi kelonggaran paling banyak sebesar radius itu sendiri.
      if (jarak - Math.min(akurasi, r) > r) {
        const aksi = req.body?.aksi === 'pulang' ? 'Pulang' : 'Masuk';
        await log(me, 'Absen Mandiri', `${aksi} ditolak (lokasi)`, me.name,
          `${Math.round(jarak)} m dari sekolah, ketepatan GPS ± ${Math.round(akurasi)} m`);
        // Bacaan GPS yang masih kasar bisa membuat orang yang di sekolah terbaca jauh.
        // Bila titik sekolah masih masuk dalam lingkar ketidakpastian HP, minta ulang, jangan sebut "berada X m".
        if (akurasi > r && jarak - akurasi <= r) {
          fail(400, `Lokasi HP belum tepat (meleset sampai ± ${Math.round(akurasi)} m), jadi belum bisa dipastikan ${sapaan(me.jenisKelamin)} di sekolah. `
            + 'Nyalakan GPS dan mode lokasi akurasi tinggi, keluar ke tempat terbuka atau dekat jendela, tunggu sebentar, lalu coba lagi.');
        }
        fail(400, `${sapaan(me.jenisKelamin)} terbaca sekitar ${Math.round(jarak)} m dari sekolah (ketepatan GPS ± ${Math.round(akurasi)} m). Absen hanya bisa dalam radius ${r} m dari sekolah. `
          + 'Bila sebenarnya sudah di sekolah, nyalakan GPS akurasi tinggi, tunggu sebentar, lalu coba lagi.');
      }
      lokasi = `, ${Math.round(jarak)} m dari sekolah`;
    }
    const { tanggal, jam } = nowWita();
    const kal = await kalenderKaldik(s);
    const libur = keteranganLibur(s, tanggal, kal);
    if (libur) fail(400, `Hari ini libur (${libur}), jadi tidak perlu absen. Bila ${sapaan(me.jenisKelamin)} bertugas hari ini, hubungi Kepala Sekolah untuk dicatat.`);
    const cur = (await db.query('select * from sdm_kehadiran where pegawai_id = $1 and tanggal = $2', [me.pegawaiId, tanggal])).rows[0];
    if (req.body?.aksi === 'pulang') {
      if (!cur || !cur.jam_masuk) fail(400, `${sapaan(me.jenisKelamin)} belum absen masuk hari ini.`);
      // JP mengajar mengikuti jadwal pelajaran hari itu (bukan isian pegawai); jam infal dihitung terpisah.
      // Kelas yang libur/ujian/PKL menurut kaldik tidak dihitung (kecuali pengaturan "tetap hitung JP saat ujian").
      const slot = (await db.query(`select jam_ke, jam_mulai, kelas from sdm_jadwal where pegawai_id = $1 and hari = $2 and jam_ke <> ''`, [me.pegawaiId, dayOfWeek(tanggal)])).rows;
      const jp = Math.min(16, jpEfektif(slot.map((x) => ({ jamKe: x.jam_ke, jamMulai: x.jam_mulai, kelas: x.kelas })), kal[tanggal], s.kaldik.hitungJpSaatUjian));
      const yt = (v: any) => (v === 'YA' ? 'YA' : v === 'TIDAK' ? 'TIDAK' : '');
      const tadarus = yt(req.body?.tadarus);
      if (!tadarus) fail(400, `Jawab dulu: apakah hari ini ${sapaan(me.jenisKelamin)} sudah tadarus?`);
      const tJumlah = tadarus === 'YA' ? Math.min(604, Math.max(0, num(req.body?.tadarusJumlah))) : 0;
      const tSatuan = tadarus === 'YA' ? (req.body?.tadarusSatuan === 'LEMBAR' ? 'LEMBAR' : 'HALAMAN') : '';
      if (tadarus === 'YA' && !(tJumlah > 0)) fail(400, 'Isi berapa halaman/lembar tadarus hari ini.');
      const alasanTadarus = tadarus === 'TIDAK' ? str(req.body?.alasanTadarus, 300) : '';
      if (tadarus === 'TIDAK' && !alasanTadarus) fail(400, 'Tuliskan alasan belum tadarus hari ini.');
      const area = yt(req.body?.areaRapi);
      if (!area) fail(400, 'Jawab dulu: apakah area kerja sudah rapi sebelum ditinggalkan?');
      const alasanArea = area === 'TIDAK' ? str(req.body?.alasanArea, 300) : '';
      if (area === 'TIDAK' && !alasanArea) fail(400, 'Tuliskan alasan area kerja belum rapi.');
      await db.query(
        `update sdm_kehadiran set jam_pulang = $1, jp_mengajar = $2, tadarus = $4, tadarus_jumlah = $5, tadarus_satuan = $6, alasan_tadarus = $7,
           area_rapi = $8, alasan_area = $9, updated_at = now() where id = $3`,
        [jam, jp, cur.id, tadarus, tJumlah, tSatuan, alasanTadarus, area, alasanArea],
      );
      const ket = `${tadarus === 'YA' ? `tadarus ${tJumlah} ${tSatuan.toLowerCase()}` : `belum tadarus: ${alasanTadarus}`}${area === 'TIDAK' ? `, area kerja belum rapi: ${alasanArea}` : ''}`;
      await log(me, 'Absen Mandiri', 'Pulang', me.name, `${tanggal} ${jam}, ${jp} JP${lokasi}, ${ket}`);
      return res.json({ ok: true, jam });
    }
    if (cur?.jam_masuk) fail(400, `${sapaan(me.jenisKelamin)} sudah absen masuk pukul ${cur.jam_masuk}.`);
    const rapi = req.body?.pakaianRapi === 'YA' ? 'YA' : req.body?.pakaianRapi === 'TIDAK' ? 'TIDAK' : '';
    if (!rapi) fail(400, `Jawab dulu: apakah hari ini ${sapaan(me.jenisKelamin)} menggunakan seragam dengan rapi, ID pegawai dan sepatu sesuai aturan?`);
    const alasanPakaian = rapi === 'TIDAK' ? str(req.body?.alasanPakaian, 300) : '';
    if (rapi === 'TIDAK' && !alasanPakaian) fail(400, 'Tuliskan alasan seragam, ID pegawai atau sepatu belum sesuai aturan.');
    if (cur && !STATUS_HADIR[cur.status as StatusHadir]?.hadir) fail(400, `Hari ini tercatat ${STATUS_HADIR[cur.status as StatusHadir]?.label}. Hubungi Kepala Sekolah bila keliru.`);
    const jk = jamKerjaHari(s, tanggal);
    // Hari jam fleksibel: absen masuk tidak ditutup oleh jam dan tidak ada status terlambat.
    if (!jk.fleksibel && jam >= jk.pulang) fail(400, `Absen masuk ditutup setelah pukul ${jk.pulang}. Hubungi Kepala Sekolah.`);
    const menit = jk.fleksibel ? 0 : hitungTerlambat(jam, jk.masuk, s.toleransiMenit);
    await db.query(
      `insert into sdm_kehadiran (id, pegawai_id, tanggal, status, jam_masuk, menit_terlambat, metode, keterangan, dicatat_oleh, pakaian_rapi, alasan_pakaian)
       values ($1,$2,$3,$4,$5,$6,'mandiri',$7,$8,$9,$10)
       on conflict (pegawai_id, tanggal) do update set status=$4, jam_masuk=$5, menit_terlambat=$6, metode='mandiri', keterangan=$7,
         pakaian_rapi=$9, alasan_pakaian=$10, updated_at=now()`,
      [uid(), me.pegawaiId, tanggal, menit > 0 ? 'T' : 'H', jam, menit, str(req.body?.keterangan, 200), me.name, rapi, alasanPakaian],
    );
    await log(me, 'Absen Mandiri', 'Masuk', me.name, `${tanggal} ${jam}${menit ? `, terlambat ${menit} menit` : ''}${lokasi}${rapi === 'TIDAK' ? `, seragam/ID pegawai/sepatu tidak sesuai: ${alasanPakaian}` : ''}`);
    res.json({ ok: true, jam, menitTerlambat: menit });
  }));

  /** Guru mengajukan udzur syar'i atas keterlambatannya sendiri (atau Kepala Sekolah atas nama guru). */
  app.post('/api/kehadiran/:id/udzur', auth, h(async (req, res) => {
    const me = req.me!;
    const k = (await db.query('select * from sdm_kehadiran where id = $1', [req.params.id])).rows[0];
    if (!k) fail(404, 'Catatan kehadiran tidak ditemukan.');
    ownOr(me, k.pegawai_id, 'hadir.manage');
    if (k.status !== 'T') fail(400, 'Udzur hanya untuk catatan terlambat.');
    if (k.udzur === 'DITERIMA') fail(400, 'Udzur untuk hari ini sudah diterima.');
    const alasan = str(req.body?.alasan, 300);
    if (alasan.length < 5) fail(400, "Tuliskan alasan udzur syar'i (min. 5 karakter).");
    await db.query(`update sdm_kehadiran set udzur = 'DIAJUKAN', alasan_udzur = $1, udzur_oleh = $2, updated_at = now() where id = $3`, [alasan, me.name, k.id]);
    await log(me, 'Kehadiran', 'Ajukan Udzur', k.pegawai_id, `${k.tanggal}: ${alasan}`);
    res.json({ ok: true });
  }));

  /** Daftar udzur keterlambatan (untuk diverifikasi). */
  app.get('/api/kehadiran/udzur', auth, need('izin.approve'), h(async (req, res) => {
    const status = ['DIAJUKAN', 'DITERIMA', 'DITOLAK'].includes(String(req.query.status)) ? String(req.query.status) : 'DIAJUKAN';
    const { rows } = await db.query(`select * from sdm_kehadiran where status = 'T' and udzur = $1 order by tanggal desc limit 300`, [status]);
    res.json({ kehadiran: await lengkapiWaktuUdzur(db, rows.map(hadirOut)) });
  }));

  /** Terima / tolak udzur keterlambatan. Diterima = menit terlambat hari itu tidak dipotong. */
  app.post('/api/kehadiran/:id/udzur/putuskan', auth, need('izin.approve'), h(async (req, res) => {
    const me = req.me!;
    const keputusan = req.body?.keputusan === 'DITERIMA' ? 'DITERIMA' : 'DITOLAK';
    const k = (await db.query('select * from sdm_kehadiran where id = $1', [req.params.id])).rows[0];
    if (!k) fail(404, 'Catatan kehadiran tidak ditemukan.');
    if (k.status !== 'T') fail(400, 'Udzur hanya untuk catatan terlambat.');
    await db.query('update sdm_kehadiran set udzur = $1, udzur_oleh = $2, updated_at = now() where id = $3', [keputusan, me.name, k.id]);
    await log(me, 'Kehadiran', keputusan === 'DITERIMA' ? 'Terima Udzur' : 'Tolak Udzur', k.pegawai_id, `${k.tanggal}, ${k.menit_terlambat} menit`);
    res.json({ ok: true });
  }));

  /** Rekap kehadiran per pegawai untuk rentang tanggal. */
  async function rekapRentang(mulai: string, selesai: string, s: Settings, pegawaiId?: string) {
    const today = nowWita().tanggal;
    const akhir = selesai > today ? today : selesai;
    const kal = await kalenderKaldik(s);
    // Hari kerja dihitung sejak aplikasi mulai dipakai (catatan kehadiran pertama), bukan sebelumnya
    const first = (await db.query('select min(tanggal) as t from sdm_kehadiran')).rows[0]?.t as string | null;
    const awal = first && first > mulai ? first : mulai;
    const daftarHariKerja = !first || akhir < awal ? [] : hariKerjaDalam(awal, akhir, s, kal);
    const hariKerja = daftarHariKerja.length;
    const libur = (t: string) => !!keteranganLibur(s, t, kal);
    // Guru Non Induk (dibayar per JP) hanya wajib hadir pada hari yang ada JP mengajarnya (setelah disesuaikan kaldik).
    const wajibNonInduk = new Map<string, Set<string>>();
    {
      const non = (await db.query(`select id from sdm_pegawai where aktif and jenis = 'guru' and status_induk = 'Non Induk' ${pegawaiId ? 'and id = $1' : ''}`, pegawaiId ? [pegawaiId] : [])).rows;
      if (non.length) {
        const jadwal = (await db.query(`select pegawai_id, hari, jam_ke, jam_mulai, kelas from sdm_jadwal where jam_ke <> '' and pegawai_id = any($1)`, [non.map((x) => x.id)])).rows;
        for (const { id } of non) {
          const milik = jadwal.filter((x) => x.pegawai_id === id).map((x) => ({ hari: Number(x.hari), jamKe: x.jam_ke, jamMulai: x.jam_mulai, kelas: x.kelas }));
          if (!milik.length) continue; // belum terpetakan ke jadwal → ikut hari kerja biasa
          wajibNonInduk.set(id, new Set(daftarHariKerja.filter((t) => jpEfektif(milik.filter((x) => x.hari === dayOfWeek(t)), kal[t], s.kaldik.hitungJpSaatUjian) > 0)));
        }
      }
    }
    const { rows } = await db.query(
      `select * from sdm_kehadiran where tanggal between $1 and $2 ${pegawaiId ? 'and pegawai_id = $3' : ''}`,
      pegawaiId ? [mulai, selesai, pegawaiId] : [mulai, selesai],
    );
    const by = new Map<string, Kehadiran[]>();
    for (const r of rows.map(hadirOut)) {
      if (!by.has(r.pegawaiId)) by.set(r.pegawaiId, []);
      by.get(r.pegawaiId)!.push(r);
    }
    const rekap = (id: string) => {
      const wajib = wajibNonInduk.get(id);
      if (!wajib) return rekapKehadiran(by.get(id) || [], hariKerja, libur);
      return rekapKehadiran(by.get(id) || [], wajib.size, (t) => libur(t) || (s.hariKerja.includes(dayOfWeek(t)) && !wajib.has(t)));
    };
    return { hariKerja, by, rekap };
  }

  app.get('/api/kehadiran/rekap', auth, h(async (req, res) => {
    const me = req.me!;
    const mulai = String(req.query.mulai || '');
    const selesai = String(req.query.selesai || '');
    if (!isDate(mulai) || !isDate(selesai)) fail(400, 'Rentang tanggal tidak valid.');
    const s = await getSettings();
    const only = can(me.role, 'hadir.view') ? undefined : me.pegawaiId || '__none__';
    const r = await rekapRentang(mulai, selesai, s, only);
    const ids = only ? [only] : (await db.query('select id from sdm_pegawai where aktif')).rows.map((x) => x.id);
    res.json({ hariKerja: r.hariKerja, rekap: Object.fromEntries(ids.map((id) => [id, r.rekap(id)])) });
  }));

  /* ------------------------------- Izin & cuti ------------------------------ */

  app.get('/api/izin', auth, h(async (req, res) => {
    const me = req.me!;
    const all = can(me.role, 'izin.approve') || can(me.role, 'hadir.view');
    const { rows } = await db.query(
      `select * from sdm_izin ${all ? '' : 'where pegawai_id = $1'} order by created_at desc limit 500`,
      all ? [] : [me.pegawaiId || '__none__'],
    );
    res.json({ izin: rows.map(izinOut) });
  }));

  app.post('/api/izin', auth, h(async (req, res) => {
    const me = req.me!;
    const b = req.body || {};
    const pegawaiId = String(b.pegawaiId || me.pegawaiId || '');
    if (!pegawaiId) fail(400, 'Akun ini belum ditautkan ke data pegawai.');
    ownOr(me, pegawaiId, 'hadir.manage');
    if (!['S', 'I', 'C', 'DL'].includes(b.jenis)) fail(400, 'Jenis izin tidak valid.');
    if (!isDate(b.tanggalMulai) || !isDate(b.tanggalSelesai) || b.tanggalSelesai < b.tanggalMulai) fail(400, 'Tanggal tidak valid.');
    if (!str(b.alasan)) fail(400, 'Alasan wajib diisi.');
    if (b.jenis === 'C' && !can(me.role, 'izin.approve')) {
      const batas = (await getSettings()).batasCutiHari;
      const paling = tambahHari(nowWita().tanggal, batas);
      if (batas > 0 && b.tanggalMulai < paling) {
        fail(400, `Cuti diajukan paling lambat ${batas} hari sebelumnya (H-${batas}). Tanggal mulai paling cepat ${paling.split('-').reverse().join('-')}.`);
      }
    }
    const id = uid();
    await db.query(
      'insert into sdm_izin (id, pegawai_id, jenis, tanggal_mulai, tanggal_selesai, alasan) values ($1,$2,$3,$4,$5,$6)',
      [id, pegawaiId, b.jenis, b.tanggalMulai, b.tanggalSelesai, str(b.alasan, 500)],
    );
    await log(me, 'Izin & Cuti', 'Ajukan', pegawaiId, `${b.jenis} ${b.tanggalMulai} s.d. ${b.tanggalSelesai}`);
    res.json({ id });
  }));

  app.post('/api/izin/:id/putuskan', auth, need('izin.approve'), h(async (req, res) => {
    const status = req.body?.status === 'DISETUJUI' ? 'DISETUJUI' : 'DITOLAK';
    const me = req.me!;
    const s = await getSettings();
    const kal = await kalenderKaldik(s);
    await tx(db, async (c) => {
      const { rows } = await c.query('select * from sdm_izin where id = $1 for update', [req.params.id]);
      const iz = rows[0];
      if (!iz) fail(404, 'Pengajuan tidak ditemukan.');
      if (iz.status !== 'DIAJUKAN') fail(400, 'Pengajuan ini sudah diputuskan.');
      await c.query(
        'update sdm_izin set status = $1, diputuskan_oleh = $2, diputuskan_at = now(), catatan = $3 where id = $4',
        [status, me.name, str(req.body?.catatan, 300), iz.id],
      );
      if (status === 'DISETUJUI') {
        // Tandai hari kerja dalam rentang izin (catatan hadir yang sudah ada tidak ditimpa)
        for (const t of hariKerjaDalam(iz.tanggal_mulai, iz.tanggal_selesai, s, kal)) {
          await c.query(
            `insert into sdm_kehadiran (id, pegawai_id, tanggal, status, metode, keterangan, dicatat_oleh)
             values ($1,$2,$3,$4,'izin',$5,$6)
             on conflict (pegawai_id, tanggal) do update set status = excluded.status, metode = 'izin', keterangan = excluded.keterangan,
               dicatat_oleh = excluded.dicatat_oleh, updated_at = now()
             where sdm_kehadiran.status not in ('H','T')`,
            [uid(), iz.pegawai_id, t, iz.jenis, `Izin disetujui: ${String(iz.alasan).slice(0, 150)}`, me.name],
          );
        }
      }
    });
    await log(me, 'Izin & Cuti', status === 'DISETUJUI' ? 'Setujui' : 'Tolak', req.params.id);
    res.json({ ok: true });
  }));

  app.delete('/api/izin/:id', auth, h(async (req, res) => {
    const me = req.me!;
    const { rows } = await db.query('select * from sdm_izin where id = $1', [req.params.id]);
    if (!rows[0]) fail(404, 'Pengajuan tidak ditemukan.');
    ownOr(me, rows[0].pegawai_id, 'izin.approve');
    if (rows[0].status !== 'DIAJUKAN') fail(400, 'Pengajuan yang sudah diputuskan tidak dapat dibatalkan.');
    await db.query('delete from sdm_izin where id = $1', [req.params.id]);
    res.json({ ok: true });
  }));

  /* ----------------------------- Saran & masukan ---------------------------- */

  const KATEGORI_SARAN = ['saran', 'masalah', 'lainnya'];

  app.get('/api/saran', auth, h(async (req, res) => {
    const me = req.me!;
    const semua = can(me.role, 'saran.view');
    const { rows } = await db.query(
      `select * from sdm_saran ${semua ? '' : 'where user_id = $1'} order by created_at desc limit 500`,
      semua ? [] : [me.id],
    );
    res.json({ saran: rows.map(saranOut) });
  }));

  app.post('/api/saran', auth, h(async (req, res) => {
    const me = req.me!;
    const kategori = KATEGORI_SARAN.includes(req.body?.kategori) ? req.body.kategori : 'saran';
    const isi = str(req.body?.isi, 2000);
    if (isi.length < 5) fail(400, 'Tuliskan saran atau masukan minimal 5 huruf.');
    const id = uid();
    await db.query(
      'insert into sdm_saran (id, user_id, nama, peran, kategori, isi) values ($1,$2,$3,$4,$5,$6)',
      [id, me.id, me.name, me.role, kategori, isi],
    );
    await log(me, 'Saran & Masukan', 'Kirim', kategori);
    res.json({ id });
  }));

  app.post('/api/saran/:id/tanggapi', auth, need('saran.view'), h(async (req, res) => {
    const me = req.me!;
    const status = ['DIBACA', 'DITINDAKLANJUTI'].includes(req.body?.status) ? req.body.status : 'DIBACA';
    const { rowCount } = await db.query(
      'update sdm_saran set status = $1, tanggapan = $2, ditanggapi_oleh = $3, ditanggapi_at = now() where id = $4',
      [status, str(req.body?.tanggapan, 1000), me.name, req.params.id],
    );
    if (!rowCount) fail(404, 'Saran tidak ditemukan.');
    await log(me, 'Saran & Masukan', status === 'DIBACA' ? 'Tandai dibaca' : 'Tindak lanjut', req.params.id);
    res.json({ ok: true });
  }));

  /* ------------------------- Info Kemendikdasmen (resmi) ------------------------ */

  app.get('/api/info', auth, h(async (req, res) => {
    const me = req.me!;
    const kelola = can(me.role, 'info.manage');
    // Baca ulang sumber resmi paling sering sekali per jam; Kepala Sekolah dapat memaksa (?segar=1).
    await segarkanInfo(db, kelola && req.query.segar === '1').catch(() => undefined);
    const { rows } = await db.query(
      `select * from sdm_info where tampil and ${SQL_TANPA_DIKECUALIKAN} order by coalesce(terbit_at, created_at) desc limit 300`,
    );
    res.json({ info: rows.map(infoOut), ...statusInfo() });
  }));

  /* ----------------------- Kajian (YouTube IQIS TV, resmi) ---------------------- */

  app.get('/api/kajian', auth, h(async (req, res) => {
    // Daftar video dibaca ulang paling sering sekali per jam; Kepala Sekolah dapat memaksa (?segar=1).
    const kelola = can(req.me!.role, 'info.manage');
    const k = await daftarKajian(kelola && req.query.segar === '1');
    // Progres menonton akun ini sendiri (untuk tanda di daftar video).
    const { rows } = await db.query('select video_id, segmen, durasi, lompat, posisi_terjauh from sdm_kajian_tonton where user_id = $1', [req.me!.id]);
    const saya: Record<string, ReturnType<typeof statusTonton>> = {};
    for (const r of rows) saya[r.video_id] = statusTonton({ segmen: r.segmen, durasi: r.durasi, lompat: r.lompat, posisiTerjauh: r.posisi_terjauh });
    res.json({ kategori: k.kategori, diperbarui: new Date(k.dibaca).toISOString(), sumber: kelola ? k.status : [], saya });
  }));

  /* --------------------- Video Resmi (YouTube kanal pemerintah) --------------------- */

  app.get('/api/video-resmi', auth, h(async (req, res) => {
    const kelola = can(req.me!.role, 'info.manage');
    const r = await daftarVideoResmi(kelola && req.query.segar === '1');
    const ids = r.kategori.flatMap((x) => x.videos.map((v) => v.id));
    const { rows } = ids.length
      ? await db.query('select video_id, segmen, durasi, lompat, posisi_terjauh from sdm_kajian_tonton where user_id = $1 and video_id = any($2)', [req.me!.id, ids])
      : { rows: [] as any[] };
    const saya: Record<string, ReturnType<typeof statusTonton>> = {};
    for (const x of rows) saya[x.video_id] = statusTonton({ segmen: x.segmen, durasi: x.durasi, lompat: x.lompat, posisiTerjauh: x.posisi_terjauh });
    res.json({ kategori: r.kategori, diperbarui: new Date(r.dibaca).toISOString(), sumber: kelola ? r.status : [], saya });
  }));

  /** Catatan menonton dari pemutar: dikirim saat video dibuka, berkala selama diputar, dan saat ditutup. */
  app.post('/api/kajian/tonton', auth, h(async (req, res) => {
    const me = req.me!;
    const videoId = String(req.body?.videoId || '');
    if (!/^[\w-]{11}$/.test(videoId)) fail(400, 'Video tidak dikenal.');
    // Video boleh dari menu Kajian atau menu Video Resmi.
    const [k, r] = await Promise.all([daftarKajian(false), daftarVideoResmi(false)]);
    const kat = [...k.kategori, ...r.kategori].find((x) => x.videos.some((v) => v.id === videoId));
    if (!kat) fail(400, 'Video tidak ada di daftar kajian atau video resmi.');
    const bawaan = kat!.videos.find((v) => v.id === videoId)?.detik || 0;
    const durasiKirim = Math.round(num(req.body?.durasi));
    const segmenKirim = String(req.body?.segmen || '').replace(/[^01]/g, '0');
    const posisi = Math.max(0, Math.round(num(req.body?.posisi)));
    const lompatBaru = Math.min(50, Math.max(0, Math.round(num(req.body?.lompat))));
    const buka = req.body?.buka === true ? 1 : 0;
    await tx(db, async (c) => {
      const { rows } = await c.query('select * from sdm_kajian_tonton where user_id = $1 and video_id = $2 for update', [me.id, videoId]);
      const lama = rows[0];
      const durasi = durasiKirim > 0 && durasiKirim <= 36000 ? durasiKirim : lama?.durasi || bawaan;
      const segmen = durasi > 0 ? gabungSegmen(lama?.segmen || '', segmenKirim.slice(0, jumlahPotongan(durasi)), durasi) : '';
      const terjauh = Math.min(durasi || posisi, Math.max(lama?.posisi_terjauh || 0, posisi));
      if (lama) {
        await c.query(
          `update sdm_kajian_tonton set durasi = $3, segmen = $4, posisi_terjauh = $5, lompat = lompat + $6, dibuka = dibuka + $7, kategori = $8, terakhir_at = now()
           where user_id = $1 and video_id = $2`,
          [me.id, videoId, durasi, segmen, terjauh, lompatBaru, buka, kat!.id],
        );
      } else {
        await c.query(
          `insert into sdm_kajian_tonton (user_id, video_id, kategori, durasi, segmen, posisi_terjauh, lompat, dibuka) values ($1,$2,$3,$4,$5,$6,$7,$8)`,
          [me.id, videoId, kat!.id, durasi, segmen, terjauh, lompatBaru, Math.max(1, buka)],
        );
      }
    });
    res.json({ ok: true });
  }));

  /** Rekap progres menonton seluruh pegawai yang punya akun (khusus Kepala Sekolah). */
  app.get('/api/kajian/progres', auth, need('kajian.pantau'), h(async (req, res) => {
    // ?menu=resmi → progres menu Video Resmi; selain itu menu Kajian.
    const k = req.query.menu === 'resmi' ? await daftarVideoResmi(false) : await daftarKajian(false);
    const { rows: pegawai } = await db.query(
      `select p.id, p.nama, p.jenis, p.user_id from sdm_pegawai p where p.aktif and p.user_id is not null order by p.urutan, p.nama`,
    );
    const { rows } = await db.query('select * from sdm_kajian_tonton');
    const perAkun = new Map<string, Record<string, unknown>>();
    for (const r of rows) {
      const m = perAkun.get(r.user_id) || {};
      m[r.video_id] = {
        ...statusTonton({ segmen: r.segmen, durasi: r.durasi, lompat: r.lompat, posisiTerjauh: r.posisi_terjauh }),
        dibuka: r.dibuka, lompat: r.lompat, terakhir: r.terakhir_at,
      };
      perAkun.set(r.user_id, m);
    }
    res.json({
      kategori: k.kategori.map((x) => ({ id: x.id, judul: x.judul, videos: x.videos.map((v) => ({ id: v.id, judul: v.judul, detik: v.detik })) })),
      pegawai: pegawai.map((p) => ({ id: p.id, nama: p.nama, jenis: p.jenis, tonton: perAkun.get(p.user_id) || {} })),
      ambangLompat: AMBANG_LOMPAT,
    });
  }));

  /* ------------------- Belajar Bahasa (Arab & Inggris untuk guru) ------------------- */

  type BarisBahasa = { bahasa: string; frasa_id: string; hafal: boolean; benar: number; salah: number; updated_at: string };
  const bahasaOk = (v: unknown) => (v === 'ar' || v === 'en' ? v : fail(400, 'Bahasa tidak dikenal.'));

  /** Progres belajar akun ini: { ar: { frasaId: { hafal, benar, salah } }, en: {...} }. */
  app.get('/api/bahasa', auth, h(async (req, res) => {
    const { rows } = await db.query<BarisBahasa>('select bahasa, frasa_id, hafal, benar, salah from sdm_bahasa_progres where user_id = $1', [req.me!.id]);
    const saya: Record<string, Record<string, { hafal: boolean; benar: number; salah: number }>> = { ar: {}, en: {} };
    for (const r of rows) if (saya[r.bahasa] && ID_FRASA.has(r.frasa_id)) saya[r.bahasa][r.frasa_id] = { hafal: r.hafal, benar: r.benar, salah: r.salah };
    res.json({ saya, cefr: cefrDariBaris(rows) });
  }));

  /* ---- Belajar berjenjang A1–C2 (CEFR). Disimpan di tabel yang sama dengan kunci berawalan "cefr:" ----
   * cefr:u:<unit>      hafal = materi sudah dibaca, benar = nilai kuis terbaik (0–100), salah = jumlah percobaan kuis
   * cefr:x:<jenjang>   benar = nilai ujian jenjang terbaik, salah = jumlah percobaan
   * cefr:c:<jenjang>:<i> hafal = butir "Saya bisa…" dicentang
   */
  type CefrSaya = { u: Record<string, { m: boolean; q: number | null }>; x: Record<string, number>; c: Record<string, number[]> };
  const CEFR_UNIT = new Map<string, string>(); // `${bahasa}:${unitId}` -> jenjang
  for (const b of ['ar', 'en'] as const) for (const l of JENJANG[b]) for (const u of l.units) CEFR_UNIT.set(`${b}:${u.id}`, l.id);
  const cefrJenjang = (bahasa: string, id: unknown) => JENJANG[bahasa as 'ar' | 'en'].find((l) => l.id === id) || fail(400, 'Jenjang tidak dikenal.');
  function cefrDariBaris(rows: Pick<BarisBahasa, 'bahasa' | 'frasa_id' | 'hafal' | 'benar' | 'salah'>[]) {
    const out: Record<string, CefrSaya> = { ar: { u: {}, x: {}, c: {} }, en: { u: {}, x: {}, c: {} } };
    for (const r of rows) {
      const o = out[r.bahasa];
      if (!o || !r.frasa_id.startsWith('cefr:')) continue;
      const [, jenis, a, b] = r.frasa_id.split(':');
      if (jenis === 'u' && CEFR_UNIT.has(`${r.bahasa}:${a}`)) o.u[a] = { m: r.hafal, q: r.salah > 0 ? r.benar : null };
      else if (jenis === 'x' && r.salah > 0) o.x[a] = r.benar;
      else if (jenis === 'c' && r.hafal) (o.c[a] ||= []).push(Number(b));
    }
    return out;
  }

  /** Catat progres jenjang: jenis 'materi' (unit selesai dibaca), 'kuis' (nilai kuis unit), 'ujian' (nilai ujian jenjang), 'bisa' (centang butir "Saya bisa…"). */
  app.post('/api/bahasa/cefr', auth, h(async (req, res) => {
    const bahasa = bahasaOk(req.body?.bahasa);
    const jenis = String(req.body?.jenis || '');
    const nilai = Math.max(0, Math.min(100, Math.round(Number(req.body?.nilai) || 0)));
    let kunci: string;
    let jenjangId: string;
    let hafal: boolean | null = null;
    let skor: number | null = null;
    if (jenis === 'materi' || jenis === 'kuis') {
      const unit = String(req.body?.unit || '');
      if (!CEFR_UNIT.has(`${bahasa}:${unit}`)) fail(400, 'Unit tidak dikenal.');
      kunci = `cefr:u:${unit}`;
      jenjangId = CEFR_UNIT.get(`${bahasa}:${unit}`)!;
      if (jenis === 'materi') hafal = true; else skor = nilai;
    } else if (jenis === 'ujian') {
      jenjangId = cefrJenjang(bahasa, req.body?.jenjang).id;
      kunci = `cefr:x:${jenjangId}`;
      skor = nilai;
    } else if (jenis === 'bisa') {
      const l = cefrJenjang(bahasa, req.body?.jenjang);
      const i = Number(req.body?.indeks);
      if (!Number.isInteger(i) || i < 0 || i >= l.canDo.length) fail(400, 'Butir tidak dikenal.');
      kunci = `cefr:c:${l.id}:${i}`;
      jenjangId = l.id;
      hafal = !!req.body?.centang;
    } else return fail(400, 'Jenis catatan tidak dikenal.');
    // Jenjang dibuka berurutan: catatan untuk jenjang yang masih terkunci ditolak.
    const sebelum = jenjangSebelum(bahasa, jenjangId!);
    if (sebelum) {
      const { rows } = await db.query<{ benar: number }>(
        'select benar from sdm_bahasa_progres where user_id = $1 and bahasa = $2 and frasa_id = $3 and salah > 0',
        [req.me!.id, bahasa, `cefr:x:${sebelum.id}`],
      );
      if ((rows[0]?.benar ?? -1) < NILAI_LULUS) fail(403, `Jenjang ini masih terkunci. Lulus ujian ${sebelum.code} dulu (nilai ${NILAI_LULUS} ke atas).`);
    }
    await db.query(
      `insert into sdm_bahasa_progres (user_id, bahasa, frasa_id, hafal, benar, salah) values ($1, $2, $3, coalesce($4, false), coalesce($5, 0), $6)
       on conflict (user_id, bahasa, frasa_id) do update set
         hafal = coalesce($4, sdm_bahasa_progres.hafal),
         benar = greatest(sdm_bahasa_progres.benar, coalesce($5, 0)),
         salah = sdm_bahasa_progres.salah + $6,
         updated_at = now()`,
      [req.me!.id, bahasa, kunci!, hafal, skor, skor === null ? 0 : 1],
    );
    res.json({ ok: true });
  }));

  /** Ulangi satu jenjang dari awal: hapus progres materi, kuis, ujian, dan centang "Saya bisa…" jenjang itu milik akun ini. */
  app.post('/api/bahasa/cefr/ulang', auth, h(async (req, res) => {
    const bahasa = bahasaOk(req.body?.bahasa);
    const l = cefrJenjang(bahasa, req.body?.jenjang);
    const kunci = [...l.units.map((u) => `cefr:u:${u.id}`), `cefr:x:${l.id}`, ...l.canDo.map((_, i) => `cefr:c:${l.id}:${i}`)];
    await db.query('delete from sdm_bahasa_progres where user_id = $1 and bahasa = $2 and frasa_id = any($3)', [req.me!.id, bahasa, kunci]);
    res.json({ ok: true });
  }));

  /**
   * Catat progres satu ungkapan. aksi: 'hafal' | 'lupa' (tandai/batalkan hafal dari kartu),
   * 'benar' (jawaban kuis benar, sekaligus ditandai hafal) | 'salah' (jawaban kuis salah).
   */
  app.post('/api/bahasa/catat', auth, h(async (req, res) => {
    const bahasa = bahasaOk(req.body?.bahasa);
    const frasaId = String(req.body?.frasaId || '');
    if (!ID_FRASA.has(frasaId)) fail(400, 'Ungkapan tidak dikenal.');
    const aksi = String(req.body?.aksi || '');
    if (!['hafal', 'lupa', 'benar', 'salah'].includes(aksi)) fail(400, 'Aksi tidak dikenal.');
    const hafal = aksi === 'hafal' || aksi === 'benar' ? true : aksi === 'lupa' ? false : null;
    await db.query(
      `insert into sdm_bahasa_progres (user_id, bahasa, frasa_id, hafal, benar, salah) values ($1, $2, $3, coalesce($4, false), $5, $6)
       on conflict (user_id, bahasa, frasa_id) do update set
         hafal = coalesce($4, sdm_bahasa_progres.hafal),
         benar = sdm_bahasa_progres.benar + $5,
         salah = sdm_bahasa_progres.salah + $6,
         updated_at = now()`,
      [req.me!.id, bahasa, frasaId, hafal, aksi === 'benar' ? 1 : 0, aksi === 'salah' ? 1 : 0],
    );
    res.json({ ok: true });
  }));

  /** Ulangi dari awal: hapus tanda hafal pada satu kategori (atau semua) untuk bahasa itu. Hitungan kuis tetap. */
  app.post('/api/bahasa/ulang', auth, h(async (req, res) => {
    const bahasa = bahasaOk(req.body?.bahasa);
    const kat = KATEGORI_BAHASA.find((k) => k.id === req.body?.kategori);
    const ids = kat ? kat.frasa.map((f) => f.id) : [...ID_FRASA];
    await db.query('update sdm_bahasa_progres set hafal = false, updated_at = now() where user_id = $1 and bahasa = $2 and frasa_id = any($3)', [req.me!.id, bahasa, ids]);
    res.json({ ok: true });
  }));

  /** Rekap progres belajar bahasa seluruh pegawai yang punya akun (khusus Kepala Sekolah). */
  app.get('/api/bahasa/progres', auth, need('kajian.pantau'), h(async (_req, res) => {
    const { rows: pegawai } = await db.query(
      `select p.id, p.nama, p.jenis, p.user_id from sdm_pegawai p where p.aktif and p.user_id is not null order by p.urutan, p.nama`,
    );
    const { rows } = await db.query<BarisBahasa & { user_id: string }>('select user_id, bahasa, frasa_id, hafal, benar, salah, updated_at from sdm_bahasa_progres');
    type Rekap = { hafal: string[]; benar: number; salah: number; terakhir: string };
    const perAkun = new Map<string, Record<string, Rekap>>();
    const cefrAkun = new Map<string, typeof rows>();
    const cefrTerakhir = new Map<string, string>();
    for (const r of rows) {
      if (r.frasa_id.startsWith('cefr:')) {
        const a = cefrAkun.get(r.user_id) || [];
        a.push(r);
        cefrAkun.set(r.user_id, a);
        const k = `${r.user_id}:${r.bahasa}`;
        const t = new Date(r.updated_at).toISOString();
        if (t > (cefrTerakhir.get(k) || '')) cefrTerakhir.set(k, t);
        continue;
      }
      if (!ID_FRASA.has(r.frasa_id)) continue;
      const m = perAkun.get(r.user_id) || { ar: { hafal: [], benar: 0, salah: 0, terakhir: '' }, en: { hafal: [], benar: 0, salah: 0, terakhir: '' } };
      const b = m[r.bahasa];
      if (!b) continue;
      if (r.hafal) b.hafal.push(r.frasa_id);
      b.benar += r.benar;
      b.salah += r.salah;
      const t = new Date(r.updated_at).toISOString();
      if (t > b.terakhir) b.terakhir = t;
      perAkun.set(r.user_id, m);
    }
    /** Ringkasan jenjang per bahasa: unit lulus (kuis ≥ NILAI_LULUS) per jenjang dan jenjang yang ujiannya lulus. */
    const rekapCefr = (userId: string) => {
      const r = cefrAkun.get(userId);
      if (!r) return null;
      const c = cefrDariBaris(r);
      const out: Record<string, { unit: Record<string, number>; ujian: Record<string, number>; terakhir: string }> = {};
      for (const b of ['ar', 'en'] as const) {
        const unit: Record<string, number> = {};
        for (const l of JENJANG[b]) unit[l.id] = l.units.filter((u) => (c[b].u[u.id]?.q ?? -1) >= NILAI_LULUS).length;
        out[b] = { unit, ujian: c[b].x, terakhir: cefrTerakhir.get(`${userId}:${b}`) || '' };
      }
      return out;
    };
    res.json({
      pegawai: pegawai.map((p) => ({ id: p.id, nama: p.nama, jenis: p.jenis, bahasa: perAkun.get(p.user_id) || null, cefr: rekapCefr(p.user_id) })),
      jenjang: Object.fromEntries((['ar', 'en'] as const).map((b) => [b, JENJANG[b].map((l) => ({ id: l.id, code: l.code, name: l.name, unit: l.units.length }))])),
    });
  }));

  /* ------------------------- Belajar Guru (model PPG) ------------------------- *
   * Satu baris per akun per kunci: 's:<sesi>' (tuntas + jawaban tugas) | 't:<topik>' (nilai tes terbaik + percobaan).
   * Urutan dicek juga di server: sesi berikutnya terbuka setelah sesi sebelumnya tuntas, topik berikutnya
   * setelah tes topik sebelumnya ≥ NILAI_LULUS_PPG. */
  type BarisPpg = { user_id: string; kunci: string; selesai: boolean; nilai: number; percobaan: number; jawaban: unknown; updated_at: string };
  function ppgDariBaris(rows: Omit<BarisPpg, 'user_id'>[]): ProgresPpg {
    const out: ProgresPpg = { s: {}, t: {} };
    for (const r of rows) {
      const at = new Date(r.updated_at).toISOString();
      if (r.kunci.startsWith('s:')) {
        const id = r.kunci.slice(2);
        if (topikDariSesi(id)) out.s[id] = { ok: r.selesai, j: Array.isArray(r.jawaban) ? r.jawaban.map((x) => String(x ?? '')) : [], at };
      } else if (r.kunci.startsWith('t:')) {
        const id = r.kunci.slice(2);
        if (cariTopik(id)) out.t[id] = { n: r.nilai, x: r.percobaan, at };
      }
    }
    return out;
  }
  const ppgSaya = async (userId: string) => ppgDariBaris(
    (await db.query<BarisPpg>('select kunci, selesai, nilai, percobaan, jawaban, updated_at from sdm_ppg_progres where user_id = $1', [userId])).rows,
  );

  app.get('/api/ppg', auth, h(async (req, res) => {
    res.json(await ppgSaya(req.me!.id));
  }));

  /** Simpan jawaban tugas satu sesi (draf), atau tuntaskan sesi (selesai = true). */
  app.post('/api/ppg/sesi', auth, h(async (req, res) => {
    const sesiId = String(req.body?.sesi || '');
    const topik = topikDariSesi(sesiId) || fail(400, 'Sesi tidak dikenal.');
    const sesi = topik.sesi.find((s) => s.id === sesiId)!;
    const d = await ppgSaya(req.me!.id);
    if (!sesiTerbuka(d, sesiId)) fail(400, 'Sesi ini belum terbuka. Tuntaskan sesi sebelumnya dulu.');
    const n = sesi.tugas?.isian.length || 0;
    const masuk: unknown[] = Array.isArray(req.body?.jawaban) ? req.body.jawaban : [];
    const jawaban = Array.from({ length: n }, (_, i) => String(masuk[i] ?? '').slice(0, 4000));
    const selesai = req.body?.selesai === true;
    if (selesai && jawaban.some((j) => j.trim().length < MIN_JAWABAN)) fail(400, `Isi setiap jawaban tugas minimal ${MIN_JAWABAN} huruf.`);
    await db.query(
      `insert into sdm_ppg_progres (user_id, kunci, selesai, jawaban) values ($1, $2, $3, $4::jsonb)
       on conflict (user_id, kunci) do update set selesai = sdm_ppg_progres.selesai or $3, jawaban = $4::jsonb, updated_at = now()`,
      [req.me!.id, `s:${sesiId}`, selesai, JSON.stringify(jawaban)],
    );
    res.json({ ok: true });
  }));

  /** Catat nilai tes akhir topik (disimpan nilai terbaik dan jumlah percobaan). */
  app.post('/api/ppg/tes', auth, h(async (req, res) => {
    const topik = cariTopik(req.body?.topik) || fail(400, 'Topik tidak dikenal.');
    const nilai = Math.round(Number(req.body?.nilai));
    if (!Number.isFinite(nilai) || nilai < 0 || nilai > 100) fail(400, 'Nilai tidak valid.');
    const d = await ppgSaya(req.me!.id);
    if (!tesTerbuka(d, topik)) fail(400, 'Tes akhir terbuka setelah ketujuh sesi topik ini tuntas.');
    await db.query(
      `insert into sdm_ppg_progres (user_id, kunci, nilai, percobaan) values ($1, $2, $3, 1)
       on conflict (user_id, kunci) do update set nilai = greatest(sdm_ppg_progres.nilai, $3), percobaan = sdm_ppg_progres.percobaan + 1, updated_at = now()`,
      [req.me!.id, `t:${topik.id}`, nilai],
    );
    if (nilai >= NILAI_LULUS_PPG && !topikLulus(d, topik.id)) await log(req.me, 'Belajar Guru', 'Lulus topik', topik.judul, `Nilai ${nilai}`);
    res.json({ ok: true });
  }));

  /** Rekap progres Belajar Guru seluruh pegawai (khusus Kepala Sekolah). */
  app.get('/api/ppg/progres', auth, need('kajian.pantau'), h(async (_req, res) => {
    const { rows: pegawai } = await db.query(
      `select p.id, p.nama, p.jenis, p.user_id from sdm_pegawai p where p.aktif and p.user_id is not null order by p.urutan, p.nama`,
    );
    const { rows } = await db.query<BarisPpg>('select user_id, kunci, selesai, nilai, percobaan, updated_at, \'[]\'::jsonb as jawaban from sdm_ppg_progres');
    const perAkun = new Map<string, Omit<BarisPpg, 'user_id'>[]>();
    for (const r of rows) { const a = perAkun.get(r.user_id) || []; a.push(r); perAkun.set(r.user_id, a); }
    res.json({
      pegawai: pegawai.map((p) => {
        const r = perAkun.get(p.user_id) || [];
        const d = ppgDariBaris(r);
        const terakhir = r.map((x) => new Date(x.updated_at).toISOString()).sort().pop() || '';
        return {
          id: p.id, nama: p.nama, jenis: p.jenis, terakhir,
          sesi: Object.keys(d.s).filter((k) => d.s[k].ok),
          tes: Object.fromEntries(Object.entries(d.t).map(([k, v]) => [k, { n: v.n, x: v.x }])),
        };
      }),
    });
  }));

  /** Jawaban tugas satu pegawai (khusus Kepala Sekolah), untuk membaca refleksi dan rencana aksi nyata. */
  app.get('/api/ppg/progres/:pegawaiId', auth, need('kajian.pantau'), h(async (req, res) => {
    const { rows } = await db.query('select user_id, nama from sdm_pegawai where id = $1', [req.params.pegawaiId]);
    if (!rows.length || !rows[0].user_id) fail(404, 'Pegawai tidak ditemukan atau belum punya akun.');
    res.json(await ppgSaya(rows[0].user_id));
  }));

  app.post('/api/info', auth, need('info.manage'), h(async (req, res) => {
    const me = req.me!;
    const url = str(req.body?.url, 500);
    let u: URL;
    try { u = new URL(url); } catch { fail(400, 'Tautan tidak valid. Tempel tautan lengkap yang diawali https://'); }
    if (u!.protocol !== 'https:') fail(400, 'Tautan harus diawali https://');
    const judul = str(req.body?.judul, 300);
    if (judul.length < 5) fail(400, 'Isi judul info minimal 5 huruf.');
    const kategori = (KATEGORI_INFO as string[]).includes(req.body?.kategori) ? (req.body.kategori as KategoriInfo) : 'lainnya';
    const terbit = isDate(req.body?.tanggal) ? `${req.body.tanggal}T12:00:00+08:00` : new Date().toISOString();
    const n = await simpanInfo(db, {
      sumber: 'manual', akun: str(req.body?.sumberNama, 100), kategori, judul, ringkasan: str(req.body?.ringkasan, 1000),
      url: u!.toString(), terbitAt: terbit, tampil: true,
    }, me.name);
    if (!n) fail(400, 'Info dengan tautan ini sudah ada.');
    await log(me, 'Info Kemendikdasmen', 'Tambah info', judul);
    res.json({ ok: true });
  }));

  app.post('/api/info/:id/sembunyikan', auth, need('info.manage'), h(async (req, res) => {
    const me = req.me!;
    const { rows } = await db.query('update sdm_info set tampil = false where id = $1 returning judul', [req.params.id]);
    if (!rows.length) fail(404, 'Info tidak ditemukan.');
    await log(me, 'Info Kemendikdasmen', 'Sembunyikan info', rows[0].judul);
    res.json({ ok: true });
  }));

  /* -------------------------------- SOP Sekolah ------------------------------- */

  /**
   * Daftar SOP untuk semua pegawai, termasuk DRAF (agar pegawai dapat menanggapinya).
   * Hitungan tanggapan: Kepala Sekolah melihat semua pegawai, pegawai hanya miliknya sendiri.
   */
  app.get('/api/sop', auth, h(async (req, res) => {
    const me = req.me!;
    const kelola = can(me.role, 'sop.manage');
    const { rows } = await db.query('select * from sdm_sop order by bidang, urutan, nomor, judul');
    const { rows: hit } = await db.query(
      `select sop_id,
         count(*) filter (where jenis = 'SETUJU')::int as setuju,
         count(*) filter (where jenis = 'PERBAIKAN')::int as perbaikan,
         count(*) filter (where jenis = 'REVISI')::int as revisi,
         count(*) filter (where status = 'BARU')::int as baru,
         max(jenis) filter (where jenis in ('SETUJU','PERBAIKAN')) as tanggapan
       from sdm_sop_masukan ${kelola ? '' : 'where user_id = $1'} group by sop_id`,
      kelola ? [] : [me.id],
    );
    const per = new Map(hit.map((x: any) => [x.sop_id, x]));
    res.json({
      sop: rows.map((r: any) => {
        const x: any = per.get(r.id);
        return {
          ...sopOut(r),
          masukan: { setuju: x?.setuju || 0, perbaikan: x?.perbaikan || 0, revisi: x?.revisi || 0, baru: kelola ? x?.baru || 0 : 0 },
          tanggapanSaya: kelola ? '' : x?.tanggapan || '',
        };
      }),
    });
  }));

  /** Tanggapan atas satu SOP. Kepala Sekolah melihat semua (lalu ditandai dibaca); pegawai hanya miliknya. */
  app.get('/api/sop/:id/masukan', auth, h(async (req, res) => {
    const me = req.me!;
    const kelola = can(me.role, 'sop.manage');
    const { rows } = await db.query(
      `select * from sdm_sop_masukan where sop_id = $1 ${kelola ? '' : 'and user_id = $2'} order by created_at desc limit 500`,
      kelola ? [req.params.id] : [req.params.id, me.id],
    );
    if (kelola && rows.some((r: any) => r.status === 'BARU')) {
      await db.query(`update sdm_sop_masukan set status = 'DIBACA' where sop_id = $1 and status = 'BARU'`, [req.params.id]);
    }
    res.json({ masukan: rows.map(masukanSopOut) });
  }));

  /**
   * Kirim tanggapan. SOP DRAF: SETUJU atau PERBAIKAN (satu per pegawai, tanggapan baru menggantikan yang lama).
   * SOP BERLAKU: REVISI (usulan revisi; boleh lebih dari sekali).
   */
  app.post('/api/sop/:id/masukan', auth, h(async (req, res) => {
    const me = req.me!;
    const { rows } = await db.query('select id, judul, status from sdm_sop where id = $1', [req.params.id]);
    if (!rows.length) fail(404, 'SOP tidak ditemukan.');
    const sop = rows[0];
    const isi = str(req.body?.isi, 2000);
    let jenis: JenisMasukan;
    if (sop.status === 'DRAF') {
      jenis = req.body?.jenis === 'PERBAIKAN' ? 'PERBAIKAN' : 'SETUJU';
      if (jenis === 'PERBAIKAN' && isi.length < 5) fail(400, 'Tuliskan bagian yang perlu diperbaiki, minimal 5 huruf.');
      await db.query(`delete from sdm_sop_masukan where sop_id = $1 and user_id = $2 and jenis in ('SETUJU','PERBAIKAN')`, [sop.id, me.id]);
    } else {
      jenis = 'REVISI';
      if (isi.length < 5) fail(400, 'Tuliskan usulan revisi, minimal 5 huruf.');
    }
    await db.query(
      'insert into sdm_sop_masukan (id, sop_id, user_id, nama, peran, jenis, isi) values ($1,$2,$3,$4,$5,$6,$7)',
      [uid(), sop.id, me.id, me.name, me.role, jenis, isi],
    );
    await log(me, 'SOP Sekolah', jenis === 'REVISI' ? 'Usulan revisi' : 'Tanggapan draf', sop.judul, jenis);
    res.json({ ok: true });
  }));

  /** Tambah (id = baru) atau ubah SOP. */
  app.post('/api/sop/:id', auth, need('sop.manage'), h(async (req, res) => {
    const me = req.me!;
    const b = req.body || {};
    const judul = str(b.judul, 200);
    if (judul.length < 5) fail(400, 'Isi judul SOP minimal 5 huruf.');
    const bidang = BIDANG_SOP.some((x) => x.v === b.bidang) ? b.bidang : 'umum';
    const status = (STATUS_SOP as readonly string[]).includes(b.status) ? b.status : 'DRAF';
    let url = str(b.url, 500);
    if (url) {
      let u: URL | undefined;
      try { u = new URL(url); } catch { fail(400, 'Tautan dokumen tidak valid. Tempel tautan lengkap yang diawali https://'); }
      if (u!.protocol !== 'https:') fail(400, 'Tautan dokumen harus diawali https://');
      url = u!.toString();
    }
    const isi: Record<string, string> = {};
    for (const bg of BAGIAN_SOP) {
      const t = str(b.isi?.[bg.k], 5000);
      if (t) isi[bg.k] = t;
    }
    const langkah: LangkahSop[] = (Array.isArray(b.langkah) ? b.langkah : [])
      .slice(0, 50)
      .map((l: any) => ({ kegiatan: str(l?.kegiatan, 500), pelaksana: str(l?.pelaksana, 200), waktu: str(l?.waktu, 100), output: str(l?.output, 200) }))
      .filter((l: LangkahSop) => l.kegiatan);
    const vals = [
      str(b.nomor, 80), judul, bidang, status, dateOrNull(b.tanggalTerbit), str(b.revisi, 10) || '00',
      JSON.stringify(isi), JSON.stringify(langkah), str(b.dokumenTerkait, 3000), url, Math.round(num(b.urutan)), me.name,
    ];
    if (req.params.id === 'baru') {
      await db.query(
        `insert into sdm_sop (nomor, judul, bidang, status, tanggal_terbit, revisi, isi, langkah, dokumen_terkait, url, urutan, dibuat_oleh, id)
         values ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9,$10,$11,$12,$13)`,
        [...vals, uid()],
      );
      await log(me, 'SOP Sekolah', 'Tambah SOP', judul, status);
    } else {
      const { rowCount } = await db.query(
        `update sdm_sop set nomor = $1, judul = $2, bidang = $3, status = $4, tanggal_terbit = $5, revisi = $6, isi = $7::jsonb,
           langkah = $8::jsonb, dokumen_terkait = $9, url = $10, urutan = $11, diubah_oleh = $12, updated_at = now() where id = $13`,
        [...vals, req.params.id],
      );
      if (!rowCount) fail(404, 'SOP tidak ditemukan.');
      await log(me, 'SOP Sekolah', 'Ubah SOP', judul, status);
    }
    res.json({ ok: true });
  }));

  app.post('/api/sop/:id/hapus', auth, need('sop.manage'), h(async (req, res) => {
    const { rows } = await db.query('delete from sdm_sop where id = $1 returning judul', [req.params.id]);
    if (!rows.length) fail(404, 'SOP tidak ditemukan.');
    await db.query('delete from sdm_sop_masukan where sop_id = $1', [req.params.id]);
    await log(req.me!, 'SOP Sekolah', 'Hapus SOP', rows[0].judul);
    res.json({ ok: true });
  }));

  /* -------------------------------- Data PTK -------------------------------- */
  // Data lengkap pendidik & tenaga kependidikan (mengacu Dapodik/Info GTK). Diperbarui mandiri oleh pegawai,
  // dapat dikunci Kepala Sekolah per pegawai atau semuanya. Hanya pegawai itu sendiri, Kepala Sekolah, dan Admin SDM yang bisa membaca.

  async function kunciSemuaPtk(): Promise<boolean> {
    const v = (await db.query(`select value from sdm_settings where key = 'ptk'`)).rows[0]?.value;
    return !!v?.kunciSemua;
  }

  function intiPtk(r: any): IntiPtk {
    return {
      nama: r.nama, jenis: r.jenis === 'tendik' ? 'tendik' : 'guru', niy: r.niy, statusPegawai: r.status_pegawai, statusInduk: r.status_induk,
      jabatan: r.jabatan, tugasTambahan: r.tugas_tambahan, tmt: r.tmt, email: r.email, pendidikan: r.pendidikan, jurusan: r.jurusan,
      bank: r.bank, noRekening: r.no_rekening, atasNamaRekening: r.atas_nama_rekening,
    };
  }

  /** Gabungkan isian jsonb dengan kolom sdm_pegawai (NIK, NUPTK, dst. bersumber dari kolom). */
  function dataPtkDari(peg: any, raw: any): DataPtk {
    const d = bersihkanData(raw || {});
    for (const [key, kolom] of Object.entries(KOLOM_PEGAWAI)) {
      const v = peg[kolom];
      if (v) d.isian[key] = String(v);
      else delete d.isian[key];
    }
    return d;
  }

  async function bacaPtk(me: Me, pegawaiId: string): Promise<PtkLengkap> {
    const { rows } = await db.query(
      `select p.*, t.data as ptk_data, t.foto as ptk_foto, t.terkunci, t.dikunci_oleh, t.dikunci_at, t.diubah_oleh as ptk_oleh, t.updated_at as ptk_at
         from sdm_pegawai p left join sdm_ptk t on t.pegawai_id = p.id where p.id = $1`,
      [pegawaiId],
    );
    const r = rows[0];
    if (!r) fail(404, 'Pegawai tidak ditemukan.');
    const jp = await db.query(
      `select mapel, kelas, count(*)::int as jp from sdm_jadwal where pegawai_id = $1 and jam_ke <> '' and mapel <> '' group by 1, 2 order by 1, 2`,
      [pegawaiId],
    );
    const perMapel = new Map<string, PembelajaranPtk>();
    for (const j of jp.rows) {
      const m = perMapel.get(j.mapel) || ({ mapel: j.mapel, kelas: [] as string[], jp: 0 } as PembelajaranPtk);
      m.kelas.push(j.kelas);
      m.jp += j.jp;
      perMapel.set(j.mapel, m);
    }
    const kunciSemua = await kunciSemuaPtk();
    const terkunci = !!r.terkunci;
    return {
      pegawaiId, inti: intiPtk(r), data: dataPtkDari(r, r.ptk_data), foto: r.ptk_foto || '', terkunci, kunciSemua,
      dikunciOleh: r.dikunci_oleh || '', dikunciAt: r.dikunci_at, diubahOleh: r.ptk_oleh || '', updatedAt: r.ptk_at,
      bolehUbah: can(me.role, 'pegawai.edit') || (!terkunci && !kunciSemua),
      pembelajaran: [...perMapel.values()],
    };
  }

  /** Daftar kelengkapan Data PTK seluruh pegawai aktif (Kepala Sekolah). */
  app.get('/api/ptk', auth, need('pegawai.view'), h(async (_req, res) => {
    const { rows } = await db.query(
      `select p.*, t.data as ptk_data, (t.foto <> '') as ada_foto, t.terkunci, t.diubah_oleh as ptk_oleh, t.updated_at as ptk_at
         from sdm_pegawai p left join sdm_ptk t on t.pegawai_id = p.id where p.aktif order by p.urutan, p.nama`,
    );
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      kunciSemua: await kunciSemuaPtk(),
      daftar: rows.map((r) => {
        const d = dataPtkDari(r, r.ptk_data);
        const k = kelengkapan(d, r.jenis === 'tendik' ? 'tendik' : 'guru', !!r.ada_foto);
        return {
          pegawaiId: r.id, nama: r.nama, jenis: r.jenis, jabatan: r.jabatan, tertaut: !!r.user_id, persen: k.persen, kurang: k.kurang,
          terkunci: !!r.terkunci, diubahOleh: r.ptk_oleh || '', updatedAt: r.ptk_at,
        };
      }),
    });
  }));

  app.post('/api/ptk/kunci-semua', auth, need('pegawai.edit'), h(async (req, res) => {
    const kunci = !!req.body?.kunci;
    await db.query(
      `insert into sdm_settings (key, value, updated_by) values ('ptk', $1, $2)
       on conflict (key) do update set value = excluded.value, updated_by = excluded.updated_by, updated_at = now()`,
      [JSON.stringify({ kunciSemua: kunci }), req.me!.name],
    );
    await log(req.me, 'Data PTK', kunci ? 'Kunci Semua' : 'Buka Semua', 'Data PTK seluruh pegawai');
    res.json({ kunciSemua: kunci });
  }));

  app.get('/api/ptk/:pegawaiId', auth, h(async (req, res) => {
    const me = req.me!;
    const pid = String(req.params.pegawaiId);
    ownOr(me, pid, 'pegawai.view');
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(await bacaPtk(me, pid));
  }));

  app.put('/api/ptk/:pegawaiId', auth, h(async (req, res) => {
    const me = req.me!;
    const pid = String(req.params.pegawaiId);
    ownOr(me, pid, 'pegawai.edit');
    const kini = await bacaPtk(me, pid);
    if (!kini.bolehUbah) fail(403, `Data PTK sedang dikunci Kepala Sekolah. ${sapaan(me.jenisKelamin)} hanya dapat melihat dan mengunduhnya.`);
    const data = bersihkanData(req.body?.data);
    const salah = periksaIsian(data);
    if (salah.length) fail(400, salah.join(' '));
    let foto: string | undefined;
    if (req.body?.foto !== undefined) {
      foto = String(req.body.foto || '');
      if (foto && !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(foto)) fail(400, 'Pas foto harus berupa gambar JPEG.');
      if (foto.length > 400_000) fail(400, 'Ukuran pas foto terlalu besar.');
    }
    const isianJson = { ...data.isian };
    for (const key of Object.keys(KOLOM_PEGAWAI)) delete isianJson[key];
    await tx(db, async (c) => {
      const kolom = Object.entries(KOLOM_PEGAWAI);
      const sets = kolom.map(([, k], i) => `${k} = $${i + 2}`).join(', ');
      const vals = kolom.map(([key, k]) => {
        const v = data.isian[key] || '';
        if (k === 'tanggal_lahir') return v || null;
        if (k === 'jenis_kelamin') return v.slice(0, 1);
        return v.slice(0, 60);
      });
      await c.query(`update sdm_pegawai set ${sets}, updated_at = now() where id = $1`, [pid, ...vals]);
      await c.query(
        `insert into sdm_ptk (pegawai_id, data, foto, diubah_oleh) values ($1, $2, coalesce($3, ''), $4)
         on conflict (pegawai_id) do update set data = excluded.data, foto = coalesce($3, sdm_ptk.foto), diubah_oleh = excluded.diubah_oleh, updated_at = now()`,
        [pid, JSON.stringify({ isian: isianJson, riwayat: data.riwayat }), foto ?? null, me.name],
      );
    });
    await log(me, 'Data PTK', 'Perbarui', kini.inti.nama, me.pegawaiId === pid ? 'Diperbarui sendiri' : '');
    res.json(await bacaPtk(me, pid));
  }));

  app.post('/api/ptk/:pegawaiId/kunci', auth, need('pegawai.edit'), h(async (req, res) => {
    const pid = String(req.params.pegawaiId);
    const kunci = !!req.body?.kunci;
    const { rows } = await db.query('select nama from sdm_pegawai where id = $1', [pid]);
    if (!rows[0]) fail(404, 'Pegawai tidak ditemukan.');
    await db.query(
      `insert into sdm_ptk (pegawai_id, terkunci, dikunci_oleh, dikunci_at) values ($1, $2, $3, case when $2 then now() end)
       on conflict (pegawai_id) do update set terkunci = $2, dikunci_oleh = $3, dikunci_at = case when $2 then now() end`,
      [pid, kunci, kunci ? req.me!.name : ''],
    );
    await log(req.me, 'Data PTK', kunci ? 'Kunci' : 'Buka Kunci', rows[0].nama);
    res.json(await bacaPtk(req.me!, pid));
  }));

  /* ---------------------------------- Infal --------------------------------- */

  app.get('/api/infal', auth, h(async (req, res) => {
    const me = req.me!;
    const mulai = isDate(req.query.mulai) ? String(req.query.mulai) : '2000-01-01';
    const selesai = isDate(req.query.selesai) ? String(req.query.selesai) : '2999-12-31';
    const all = can(me.role, 'hadir.view');
    const { rows } = await db.query(
      `select * from sdm_infal where tanggal between $1 and $2 ${all ? '' : 'and (guru_absen_id = $3 or guru_pengganti_id = $3)'} order by tanggal desc`,
      all ? [mulai, selesai] : [mulai, selesai, me.pegawaiId || '__none__'],
    );
    res.json({ infal: rows.map(infalOut) });
  }));

  app.post('/api/infal', auth, need('infal.manage'), h(async (req, res) => {
    const b = req.body || {};
    if (!isDate(b.tanggal) || !b.guruAbsenId || !b.guruPenggantiId) fail(400, 'Tanggal, guru berhalangan, dan guru pengganti wajib diisi.');
    if (b.guruAbsenId === b.guruPenggantiId) fail(400, 'Guru pengganti harus berbeda.');
    const jp = num(b.jumlahJp);
    if (jp <= 0 || jp > 12) fail(400, 'Jumlah JP harus 1–12.');
    const jam = /^\d{2}:\d{2}-\d{2}:\d{2}$/.test(String(b.jam || '')) ? String(b.jam) : '';
    if (jam) {
      const mulai = jam.slice(0, 5);
      const bentrokJadwal = await db.query('select kelas from sdm_jadwal where pegawai_id = $1 and hari = $2 and jam_mulai = $3 limit 1', [b.guruPenggantiId, dayOfWeek(b.tanggal), mulai]);
      if (bentrokJadwal.rows[0] && !b.paksa) fail(409, `Guru pengganti sedang mengajar ${bentrokJadwal.rows[0].kelas} pada jam ${jam}.`);
      const bentrokInfal = await db.query('select 1 from sdm_infal where tanggal = $1 and guru_pengganti_id = $2 and jam = $3', [b.tanggal, b.guruPenggantiId, jam]);
      if (bentrokInfal.rows[0]) fail(409, `Guru pengganti sudah ditugaskan menggantikan pada jam ${jam}.`);
      const sudah = await db.query('select 1 from sdm_infal where tanggal = $1 and guru_absen_id = $2 and jam = $3 and kelas = $4', [b.tanggal, b.guruAbsenId, jam, str(b.kelas, 60)]);
      if (sudah.rows[0]) fail(409, 'Jam ini sudah memiliki guru pengganti.');
    }
    await db.query(
      'insert into sdm_infal (id, tanggal, guru_absen_id, guru_pengganti_id, kelas, mapel, jumlah_jp, alasan, dicatat_oleh, jam) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
      [uid(), b.tanggal, b.guruAbsenId, b.guruPenggantiId, str(b.kelas, 60), str(b.mapel, 100), jp, str(b.alasan, 200), req.me!.name, jam],
    );
    await log(req.me, 'Guru Pengganti', 'Tambah', `${b.tanggal}`, `${jp} JP`);
    res.json({ ok: true });
  }));

  app.delete('/api/infal/:id', auth, need('infal.manage'), h(async (req, res) => {
    await db.query('delete from sdm_infal where id = $1', [req.params.id]);
    await log(req.me, 'Guru Pengganti', 'Hapus', req.params.id);
    res.json({ ok: true });
  }));

  /* --------------------------------- Jadwal --------------------------------- */

  async function bacaJadwal(): Promise<(SlotJadwal & { id: string })[]> {
    const { rows } = await db.query('select * from sdm_jadwal order by hari, jam_mulai, kelas');
    return rows.map(jadwalOut);
  }
  async function metaJadwal() {
    const { rows } = await db.query(`select value, updated_at, updated_by from sdm_settings where key = 'jadwal'`);
    return rows[0] ? { ...rows[0].value, diperbarui: rows[0].updated_at, oleh: rows[0].updated_by } : null;
  }

  app.get('/api/jadwal', auth, h(async (_req, res) => {
    res.json({ meta: await metaJadwal(), slot: await bacaJadwal() });
  }));

  /** Ganti seluruh jadwal (hasil impor dari Google Sheets / Excel). */
  app.put('/api/jadwal', auth, need('jadwal.manage', '{sapaan} tidak memiliki akses mengelola jadwal.'), h(async (req, res) => {
    const b = req.body || {};
    const list: any[] = Array.isArray(b.slot) ? b.slot.slice(0, 5000) : [];
    if (!list.length) fail(400, 'Jadwal kosong.');
    const kodeGuru: Record<string, { nama: string; mapel: string[]; pegawaiId: string | null }> = {};
    for (const [k, v] of Object.entries(b.kodeGuru || {}) as [string, any][]) {
      if (!/^[A-Z]{1,4}$/.test(k)) continue;
      kodeGuru[k] = { nama: str(v?.nama, 150), mapel: Array.isArray(v?.mapel) ? v.mapel.map((m: unknown) => str(m, 150)).slice(0, 20) : [], pegawaiId: v?.pegawaiId ? String(v.pegawaiId) : null };
    }
    const ids = new Set((await db.query('select id from sdm_pegawai')).rows.map((r) => r.id));
    await tx(db, async (c) => {
      await c.query('delete from sdm_jadwal');
      for (let i = 0; i < list.length; i += 200) {
        const vals: unknown[] = [];
        const tuples = list.slice(i, i + 200).map((s, j) => {
          const kode = String(s.kode || '').toUpperCase();
          const peg = kodeGuru[kode]?.pegawaiId;
          vals.push(uid(), Math.min(6, Math.max(1, num(s.hari, 1))), num(s.urut), str(s.jamKe, 4), str(s.jamMulai, 5), str(s.jamSelesai, 5),
            str(s.kelas, 20), str(s.mapel, 150), kode, peg && ids.has(peg) ? peg : null);
          const o = j * 10;
          return `($${o + 1},$${o + 2},$${o + 3},$${o + 4},$${o + 5},$${o + 6},$${o + 7},$${o + 8},$${o + 9},$${o + 10})`;
        });
        await c.query(`insert into sdm_jadwal (id, hari, urut, jam_ke, jam_mulai, jam_selesai, kelas, mapel, kode, pegawai_id) values ${tuples.join(',')}`, vals);
      }
      const meta = { keterangan: str(b.keterangan, 300), sumber: str(b.sumber, 200), kelas: Array.isArray(b.kelas) ? b.kelas.map((k: unknown) => str(k, 20)) : [], kodeGuru };
      await c.query(
        `insert into sdm_settings (key, value, updated_by) values ('jadwal', $1, $2)
         on conflict (key) do update set value = excluded.value, updated_by = excluded.updated_by, updated_at = now()`,
        [JSON.stringify(meta), req.me!.name],
      );
    });
    const tanpa = Object.entries(kodeGuru).filter(([, v]) => !v.pegawaiId).map(([k]) => k);
    await log(req.me, 'Jadwal Mengajar', 'Impor', `${list.length} slot`, tanpa.length ? `Kode belum tertaut: ${tanpa.join(', ')}` : '');
    res.json({ ok: true, slot: list.length });
  }));

  /** Ubah tautan satu kode guru ke data pegawai. */
  app.put('/api/jadwal/kode/:kode', auth, need('jadwal.manage'), h(async (req, res) => {
    const kode = String(req.params.kode).toUpperCase();
    const pegawaiId = req.body?.pegawaiId ? String(req.body.pegawaiId) : null;
    await tx(db, async (c) => {
      await c.query('update sdm_jadwal set pegawai_id = $1 where kode = $2', [pegawaiId, kode]);
      await c.query(
        `update sdm_settings set value = jsonb_set(value, array['kodeGuru', $1::text, 'pegawaiId'], coalesce(to_jsonb($2::text), 'null'::jsonb)), updated_at = now()
         where key = 'jadwal' and value->'kodeGuru' ? $1`,
        [kode, pegawaiId],
      );
    });
    await log(req.me, 'Jadwal Mengajar', 'Tautkan Kode', kode, pegawaiId || '(dilepas)');
    res.json({ ok: true });
  }));

  /**
   * Kebutuhan guru pengganti pada tanggal tertentu:
   * guru yang tidak hadir (status S/I/C/DL/A atau izin disetujui) → jam mengajarnya hari itu →
   * calon pengganti = guru yang hadir & sedang jam kosong, diurutkan paling sedikit beban;
   * tenaga kependidikan (tanpa jadwal mengajar) ikut sebagai calon cadangan setelah guru.
   */
  app.get('/api/infal/kebutuhan', auth, need('hadir.view'), h(async (req, res) => {
    const tanggal = isDate(req.query.tanggal) ? String(req.query.tanggal) : nowWita().tanggal;
    const hari = dayOfWeek(tanggal);
    const s = await getSettings();
    const kaldikHari = (await kalenderKaldik(s))[tanggal];
    const jadwal = await bacaJadwal();
    if (!jadwal.length) return res.json({ tanggal, hari, adaJadwal: false, absen: [], sesi: [] });

    const peg = (await db.query('select id, nama, jabatan, jenis from sdm_pegawai where aktif')).rows;
    const pegById = new Map(peg.map((p) => [p.id, p]));
    const hadirRows = (await db.query('select * from sdm_kehadiran where tanggal = $1', [tanggal])).rows.map(hadirOut);
    const statusHariIni = new Map(hadirRows.map((k) => [k.pegawaiId, k.status]));
    const izin = (await db.query(`select * from sdm_izin where status = 'DISETUJUI' and $1 between tanggal_mulai and tanggal_selesai`, [tanggal])).rows;
    const absenIds = new Map<string, string>();
    for (const k of hadirRows) if (!STATUS_HADIR[k.status].hadir && k.status !== 'L') absenIds.set(k.pegawaiId, STATUS_HADIR[k.status].label + (k.keterangan ? ` — ${k.keterangan}` : ''));
    for (const iz of izin) if (!absenIds.has(iz.pegawai_id)) absenIds.set(iz.pegawai_id, `Izin disetujui — ${iz.alasan}`);

    const infal = (await db.query('select * from sdm_infal where tanggal = $1', [tanggal])).rows.map(infalOut);
    const info = periodeInfo(periodeDariTanggal(tanggal));
    const beban = new Map<string, number>();
    for (const r of (await db.query('select guru_pengganti_id, sum(jumlah_jp) jp from sdm_infal where tanggal between $1 and $2 group by 1', [info.mulai, info.selesai])).rows) {
      beban.set(r.guru_pengganti_id, Number(r.jp));
    }
    const guruJadwal = new Set(jadwal.map((x) => x.pegawaiId).filter(Boolean) as string[]);
    const tendik = peg.filter((p) => p.jenis === 'tendik' && !guruJadwal.has(p.id)).map((p) => p.id as string);
    const sesi = sesiHari(jadwal, hari);

    const absen = [...absenIds.entries()].filter(([id]) => pegById.has(id)).map(([id, alasan]) => {
      // Kelas yang libur/ujian/PKL menurut kaldik tidak belajar, jadi tidak perlu guru pengganti.
      const slot = jadwal.filter((x) => x.pegawaiId === id && x.hari === hari && x.jamKe && kelasBelajar(kaldikHari, x.kelas))
        .sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));
      return {
        pegawaiId: id, nama: pegById.get(id)!.nama, alasan,
        slot: slot.map((x) => {
          const jam = `${x.jamMulai}-${x.jamSelesai}`;
          const sudah = infal.find((i) => i.guruAbsenId === id && i.jam === jam && i.kelas === x.kelas);
          const sibuk = sibukPada(jadwal, hari, x.jamMulai);
          const sudahInfal = new Set(infal.filter((i) => i.jam === jam).map((i) => i.guruPenggantiId));
          const bisa = (g: string) => pegById.has(g) && !absenIds.has(g) && !sibuk.has(g) && !sudahInfal.has(g);
          const kandidatTendik = tendik.filter(bisa)
            .map((g) => ({ pegawaiId: g, nama: pegById.get(g)!.nama, jpHariIni: 0, infalPeriode: beban.get(g) || 0, samaMapel: false, samaKelas: false, status: statusHariIni.get(g) || null, tendik: true }))
            .sort((a, b) => a.infalPeriode - b.infalPeriode || a.nama.localeCompare(b.nama))
            .slice(0, 3);
          const kandidatGuru = [...guruJadwal]
            .filter(bisa)
            .map((g) => {
              const samaMapel = jadwal.some((y) => y.pegawaiId === g && y.mapel && y.mapel === x.mapel);
              const samaKelas = jadwal.some((y) => y.pegawaiId === g && y.kelas === x.kelas);
              return {
                pegawaiId: g, nama: pegById.get(g)!.nama, jpHariIni: jpHari(jadwal, g, hari), infalPeriode: beban.get(g) || 0,
                samaMapel, samaKelas, status: statusHariIni.get(g) || null, tendik: false,
              };
            })
            .sort((a, b) =>
              Number(b.samaMapel) - Number(a.samaMapel) || a.infalPeriode - b.infalPeriode ||
              Number(b.samaKelas) - Number(a.samaKelas) || a.jpHariIni - b.jpHariIni || a.nama.localeCompare(b.nama))
            .slice(0, 6);
          const kandidat = [...kandidatGuru, ...kandidatTendik];
          return { jam, jamKe: x.jamKe, kelas: x.kelas, mapel: x.mapel, infal: sudah || null, kandidat };
        }),
      };
    }).filter((a) => a.slot.length);

    res.json({ tanggal, hari, adaJadwal: true, absen, sesi, hariKerja: s.hariKerja.includes(hari), kaldik: kaldikHari || null });
  }));

  /** Jam kosong semua guru pada satu hari (untuk tabel "Jam kosong"). */
  app.get('/api/jadwal/kosong', auth, h(async (req, res) => {
    const hari = Math.min(6, Math.max(1, num(req.query.hari, dayOfWeek(nowWita().tanggal) || 1)));
    const jadwal = await bacaJadwal();
    const guru = [...new Set(jadwal.map((x) => x.pegawaiId).filter(Boolean) as string[])];
    const sesi = sesiHari(jadwal, hari).filter((x) => x.jamKe);
    res.json({
      hari,
      sesi: sesi.map((x) => ({ ...x, kosong: guru.filter((g) => !sibukPada(jadwal, hari, x.jamMulai).has(g)) })),
    });
  }));

  /* --------------------------------- Kinerja -------------------------------- */

  app.get('/api/penilaian', auth, h(async (req, res) => {
    const me = req.me!;
    const periode = req.query.periode ? String(req.query.periode) : '';
    const all = can(me.role, 'kinerja.view');
    const where: string[] = [];
    const args: unknown[] = [];
    if (periode) { args.push(periode); where.push(`periode = $${args.length}`); }
    if (!all) { args.push(me.pegawaiId || '__none__'); where.push(`pegawai_id = $${args.length}`); }
    const { rows } = await db.query(`select * from sdm_penilaian ${where.length ? `where ${where.join(' and ')}` : ''} order by updated_at desc`, args);
    // Guru melihat penilaian atasan atas dirinya hanya setelah difinalkan
    const list = rows.map(nilaiOut).filter((n) => all || n.jenis === 'mandiri' || n.status === 'FINAL');
    res.json({ penilaian: list });
  }));

  /** Skor kedisiplinan otomatis dari data kehadiran semester. */
  app.get('/api/penilaian/skor-kehadiran', auth, h(async (req, res) => {
    const pegawaiId = String(req.query.pegawaiId || '');
    ownOr(req.me!, pegawaiId, 'kinerja.view');
    const r = rentangSemester(String(req.query.periode || ''));
    if (!r) return res.json({ skor: 0, rekap: null });
    const s = await getSettings();
    const rk = (await rekapRentang(r.mulai, r.selesai, s, pegawaiId)).rekap(pegawaiId);
    res.json({ skor: skorKehadiran(rk), rekap: rk });
  }));

  app.put('/api/penilaian', auth, h(async (req, res) => {
    const me = req.me!;
    const b = req.body || {};
    const pegawaiId = String(b.pegawaiId || '');
    const periode = str(b.periode, 40);
    const jenis = b.jenis === 'atasan' ? 'atasan' : 'mandiri';
    if (!pegawaiId || !periode) fail(400, 'Pegawai dan periode wajib diisi.');
    const peg = (await db.query('select * from sdm_pegawai where id = $1', [pegawaiId])).rows[0];
    if (!peg) fail(404, 'Pegawai tidak ditemukan.');
    if (jenis === 'mandiri' && me.pegawaiId !== pegawaiId) fail(403, 'Penilaian diri hanya dapat diisi oleh pegawai yang bersangkutan.');
    if (jenis === 'atasan') {
      if (!can(me.role, 'kinerja.nilai')) fail(403, `${sapaan(me.jenisKelamin)} tidak memiliki akses menilai kinerja.`);
      if (me.pegawaiId === pegawaiId) fail(403, `${sapaan(me.jenisKelamin)} tidak dapat menilai kinerja diri sendiri sebagai atasan.`);
    }
    const cur = (await db.query('select * from sdm_penilaian where pegawai_id=$1 and periode=$2 and jenis=$3', [pegawaiId, periode, jenis])).rows[0];
    if (cur?.status === 'FINAL' && !can(me.role, 'kinerja.final')) fail(403, 'Penilaian sudah final. Hanya Kepala Sekolah yang dapat mengubahnya.');
    const status = b.status === 'FINAL' ? 'FINAL' : 'DRAF';
    if (jenis === 'atasan' && status === 'FINAL' && !can(me.role, 'kinerja.final')) fail(403, 'Hanya Kepala Sekolah yang dapat memfinalkan penilaian.');
    const instrumen = instrumenUntuk(peg.jenis);
    const valid = new Set(instrumen.flatMap((a) => a.indikator.map((i) => i.key)));
    const skor: Record<string, number> = {};
    for (const [k, v] of Object.entries(b.skor || {})) if (valid.has(k) && num(v) >= 1 && num(v) <= 4) skor[k] = Math.round(num(v));
    if (status === 'FINAL' && Object.keys(skor).length < valid.size) fail(400, 'Lengkapi semua indikator sebelum memfinalkan.');
    const nilai = hitungNilai(instrumen, skor);
    const { rows } = await db.query(
      `insert into sdm_penilaian (id, pegawai_id, periode, jenis, penilai_id, penilai_nama, skor, nilai, kekuatan, pengembangan, rencana_tindak_lanjut, status)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       on conflict (pegawai_id, periode, jenis) do update set penilai_id=$5, penilai_nama=$6, skor=$7, nilai=$8, kekuatan=$9,
         pengembangan=$10, rencana_tindak_lanjut=$11, status=$12, updated_at=now()
       returning *`,
      [cur?.id || uid(), pegawaiId, periode, jenis, me.id, me.name, JSON.stringify(skor), nilai, str(b.kekuatan, 2000),
        str(b.pengembangan, 2000), str(b.rencanaTindakLanjut, 2000), status],
    );
    await log(me, 'Kinerja', status === 'FINAL' ? 'Finalkan' : 'Simpan', peg.nama, `${jenis} ${periode}: ${nilai}`);
    res.json({ penilaian: nilaiOut(rows[0]) });
  }));

  /** Nilai akhir kinerja terbaru (final) tiap pegawai — dipakai penggajian & dasbor. */
  async function kinerjaTerbaru(s: Settings, periode?: string) {
    const { rows } = await db.query(
      `select * from sdm_penilaian ${periode ? 'where periode = $1' : ''} order by updated_at desc`,
      periode ? [periode] : [],
    );
    const out = new Map<string, { periode: string; nilai: number; predikat: Predikat; rtl: string }>();
    const mandiri = new Map<string, number>();
    for (const r of rows) if (r.jenis === 'mandiri') mandiri.set(`${r.pegawai_id}|${r.periode}`, Number(r.nilai));
    for (const r of rows) {
      if (r.jenis !== 'atasan' || r.status !== 'FINAL' || out.has(r.pegawai_id)) continue;
      const n = nilaiAkhir(Number(r.nilai), mandiri.get(`${r.pegawai_id}|${r.periode}`), s.kinerja.bobotAtasan) ?? 0;
      out.set(r.pegawai_id, { periode: r.periode, nilai: n, predikat: predikat(n), rtl: r.rencana_tindak_lanjut });
    }
    return out;
  }

  /* -------------------------------- Penggajian ------------------------------ */

  async function dasarGaji(periode: string, s: Settings) {
    const info = periodeInfo(periode);
    const hadir = await rekapRentang(info.mulai, info.selesai, s);
    const infal = (await db.query('select * from sdm_infal where tanggal between $1 and $2', [info.mulai, info.selesai])).rows;
    const ganti = new Map<string, number>();
    const diganti = new Map<string, number>();
    for (const r of infal) {
      ganti.set(r.guru_pengganti_id, (ganti.get(r.guru_pengganti_id) || 0) + Number(r.jumlah_jp));
      diganti.set(r.guru_absen_id, (diganti.get(r.guru_absen_id) || 0) + Number(r.jumlah_jp));
    }
    const kinerja = await kinerjaTerbaru(s);
    // Uang kehadiran memakai seluruh hari kerja periode (seperti sheet gaji), bukan hanya sejak aplikasi dipakai
    const hariKerjaPeriode = hariKerjaDalam(info.mulai, info.selesai, s, await kalenderKaldik(s)).length;
    return { info, hadir, ganti, diganti, kinerja, hariKerjaPeriode };
  }

  function bangunSlip(p: any, s: Settings, d: Awaited<ReturnType<typeof dasarGaji>>, adj: Penyesuaian) {
    const rk = d.hadir.rekap(p.id);
    const kin = d.kinerja.get(p.id);
    const hasil = hitungGaji(
      { pendidikan: p.pendidikan, statusInduk: p.status_induk },
      p.komponen || {},
      {
        hadir: rk.hadir, alpa: rk.alpa, hariKerja: d.hariKerjaPeriode, tidakMasuk: rk.sakit + rk.izin + rk.cuti + rk.alpa, menitTerlambat: rk.menitTerlambatDipotong, jpMengajar: rk.jpMengajar, jamLembur: rk.jamLembur,
        jpMenggantikan: d.ganti.get(p.id) || 0, jpDigantikan: d.diganti.get(p.id) || 0,
        predikatKinerja: kin?.predikat, nilaiKinerja: kin?.nilai,
      },
      s,
      adj,
    );
    return {
      rincian: {
        pegawai: {
          nama: p.nama, niy: p.niy, jabatan: p.jabatan, statusPegawai: p.status_pegawai, statusInduk: p.status_induk,
          bank: p.bank, noRekening: p.no_rekening, atasNama: p.atas_nama_rekening || p.nama,
        },
        periode: d.info,
        rekap: rk,
        kinerja: kin ? { periode: kin.periode, nilai: kin.nilai, predikat: kin.predikat } : null,
        ...hasil,
      },
      hasil,
    };
  }

  app.get('/api/gaji', auth, h(async (req, res) => {
    const me = req.me!;
    const periode = String(req.query.periode || '');
    const all = can(me.role, 'gaji.view');
    const args: unknown[] = [];
    const where: string[] = [];
    if (/^\d{4}-\d{2}$/.test(periode)) { args.push(periode); where.push(`periode = $${args.length}`); }
    if (!all) {
      args.push(me.pegawaiId || '__none__');
      where.push(`pegawai_id = $${args.length}`, `status in ('DISETUJUI','DITRANSFER')`);
    }
    const { rows } = await db.query(`select * from sdm_slip ${where.length ? `where ${where.join(' and ')}` : ''} order by periode desc`, args);
    res.json({ slip: rows.map(slipOut) });
  }));

  /** Hitung (ulang) gaji periode. Slip yang sudah diajukan/disetujui tidak diubah. */
  app.post('/api/gaji/hitung', auth, need('gaji.manage'), h(async (req, res) => {
    const periode = String(req.body?.periode || '');
    if (!/^\d{4}-\d{2}$/.test(periode)) fail(400, 'Periode tidak valid.');
    const s = await getSettings();
    const d = await dasarGaji(periode, s);
    const peg = (await db.query('select * from sdm_pegawai where aktif order by urutan, nama')).rows;
    const existing = new Map((await db.query('select * from sdm_slip where periode = $1', [periode])).rows.map((r) => [r.pegawai_id, r]));
    let dihitung = 0;
    let dilewati = 0;
    await tx(db, async (c) => {
      for (const p of peg) {
        const cur = existing.get(p.id);
        if (cur && !['DRAF', 'DITOLAK'].includes(cur.status)) { dilewati++; continue; }
        const adj = (cur?.penyesuaian || {}) as Penyesuaian;
        const { rincian, hasil } = bangunSlip(p, s, d, adj);
        await c.query(
          `insert into sdm_slip (id, periode, pegawai_id, rincian, penyesuaian, total_penerimaan, total_potongan, gaji_bersih, status, riwayat)
           values ($1,$2,$3,$4,$5,$6,$7,$8,'DRAF',$9)
           on conflict (periode, pegawai_id) do update set rincian=$4, total_penerimaan=$6, total_potongan=$7, gaji_bersih=$8,
             status='DRAF', riwayat = sdm_slip.riwayat || $9::jsonb, updated_at=now()`,
          [cur?.id || uid(), periode, p.id, JSON.stringify(rincian), JSON.stringify(adj), hasil.totalPenerimaan, hasil.totalPotongan,
            hasil.gajiBersih, JSON.stringify([{ at: new Date().toISOString(), by: req.me!.name, aksi: cur ? 'Hitung ulang' : 'Dihitung' }])],
        );
        dihitung++;
      }
    });
    await log(req.me, 'Penggajian', 'Hitung', d.info.label, `${dihitung} slip dihitung, ${dilewati} dilewati`);
    res.json({ dihitung, dilewati });
  }));

  app.put('/api/gaji/:id/penyesuaian', auth, need('gaji.manage'), h(async (req, res) => {
    const cur = (await db.query('select * from sdm_slip where id = $1', [req.params.id])).rows[0];
    if (!cur) fail(404, 'Slip tidak ditemukan.');
    if (!['DRAF', 'DITOLAK'].includes(cur.status)) fail(400, 'Slip yang sudah diajukan tidak dapat diubah. Kembalikan ke draf terlebih dahulu.');
    const b = req.body || {};
    const tambahan = (Array.isArray(b.tambahan) ? b.tambahan : [])
      .map((x: any) => ({ label: str(x?.label, 80) || 'Tambahan lainnya', jumlah: num(x?.jumlah) }))
      .filter((x: { jumlah: number }) => x.jumlah !== 0)
      .slice(0, 20);
    const adj: Penyesuaian = {
      tambahan,
      insentifLain: Math.max(0, num(b.insentifLain)), koreksiPenerimaan: num(b.koreksiPenerimaan), potPinjaman: Math.max(0, num(b.potPinjaman)),
      potKoperasi: Math.max(0, num(b.potKoperasi)), koreksiPotongan: num(b.koreksiPotongan), potLain: Math.max(0, num(b.potLain)),
      catatan: str(b.catatan, 300),
    };
    const s = await getSettings();
    const p = (await db.query('select * from sdm_pegawai where id = $1', [cur.pegawai_id])).rows[0];
    const d = await dasarGaji(cur.periode, s);
    const { rincian, hasil } = bangunSlip(p, s, d, adj);
    const { rows } = await db.query(
      `update sdm_slip set rincian=$1, penyesuaian=$2, total_penerimaan=$3, total_potongan=$4, gaji_bersih=$5,
         riwayat = riwayat || $6::jsonb, updated_at=now() where id=$7 returning *`,
      [JSON.stringify(rincian), JSON.stringify(adj), hasil.totalPenerimaan, hasil.totalPotongan, hasil.gajiBersih,
        JSON.stringify([{ at: new Date().toISOString(), by: req.me!.name, aksi: 'Penyesuaian', catatan: adj.catatan }]), cur.id],
    );
    await log(req.me, 'Penggajian', 'Penyesuaian', p.nama, cur.periode);
    res.json({ slip: slipOut(rows[0]) });
  }));

  const ALUR: Record<string, { dari: StatusSlip[]; ke: StatusSlip; perm: Permission[]; label: string }> = {
    ajukan: { dari: ['DRAF', 'DITOLAK'], ke: 'DIAJUKAN', perm: ['gaji.manage'], label: 'Diajukan ke Kepala Sekolah' },
    batal: { dari: ['DIAJUKAN'], ke: 'DRAF', perm: ['gaji.manage'], label: 'Ditarik kembali ke draf' },
    setujui1: { dari: ['DRAF', 'DIAJUKAN', 'DITOLAK', 'DISETUJUI_KEPSEK'], ke: 'DISETUJUI', perm: ['gaji.approve1'], label: 'Disetujui Kepala Sekolah' },
    tolak: { dari: ['DIAJUKAN', 'DISETUJUI_KEPSEK', 'DISETUJUI'], ke: 'DITOLAK', perm: ['gaji.approve1'], label: 'Dikembalikan untuk revisi' },
    transfer: { dari: ['DISETUJUI'], ke: 'DITRANSFER', perm: ['gaji.transfer'], label: 'Ditransfer' },
  };

  app.post('/api/gaji/aksi', auth, h(async (req, res) => {
    const me = req.me!;
    const alur = ALUR[String(req.body?.aksi)];
    if (!alur) fail(400, 'Aksi tidak dikenal.');
    if (!alur.perm.some((p) => can(me.role, p))) fail(403, `${sapaan(me.jenisKelamin)} tidak memiliki wewenang untuk tindakan ini.`);
    const ids: string[] = Array.isArray(req.body?.ids) ? req.body.ids.map(String) : [];
    const catatan = str(req.body?.catatan, 300);
    if (alur.ke === 'DITOLAK' && !catatan) fail(400, 'Tuliskan alasan pengembalian.');
    const entry = JSON.stringify([{ at: new Date().toISOString(), by: me.name, aksi: alur.label, catatan: catatan || undefined, ref: str(req.body?.ref, 100) || undefined }]);
    const { rowCount } = await db.query(
      `update sdm_slip set status = $1, riwayat = riwayat || $2::jsonb, updated_at = now() where id = any($3) and status = any($4)`,
      [alur.ke, entry, ids, alur.dari],
    );
    await log(me, 'Penggajian', alur.label, `${rowCount} slip`, catatan);
    res.json({ diubah: rowCount, dilewati: ids.length - (rowCount || 0) });
  }));

  /* ------------------------------ Data SIM Sarpras --------------------------- */

  /** Data SIM Sarpras milik pengguna (dibaca langsung dari database bersama). */
  app.get('/api/sarpras/saya', auth, h(async (req, res) => {
    const me = req.me!;
    const { rows } = await db.query(`select key, value from sarpras_stores where key in ('iq-loans','iq-maintenances','iq-book-loans')`);
    const st = Object.fromEntries(rows.map((r) => [r.key, Array.isArray(r.value) ? r.value : []]));
    const norm = (v: unknown) => String(v ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const nama = norm(me.name);
    const mine = (x: any) =>
      x?.borrowerId === me.id || x?.requesterId === me.id || x?.reportedById === me.id ||
      (nama.length > 3 && [x?.borrowerName, x?.requester, x?.reportedBy, x?.documentedBy].some((v) => norm(v).includes(nama)));
    const aktif = (s: string) => !['DIKEMBALIKAN', 'SELESAI', 'DITOLAK', 'DIBATALKAN', 'RETURNED'].includes(String(s || '').toUpperCase());
    res.json({
      peminjaman: (st['iq-loans'] || []).filter(mine).filter((x: any) => aktif(x.status)).slice(0, 20)
        .map((x: any) => ({ id: x.id, item: x.itemName, jenis: x.type, mulai: x.startDate, selesai: x.endDate, status: x.status })),
      pemeliharaan: (st['iq-maintenances'] || []).filter(mine).slice(0, 10)
        .map((x: any) => ({ id: x.id, tiket: x.ticketNumber, judul: x.title, aset: x.assetName, status: x.status, tanggal: x.serviceDate })),
      buku: (st['iq-book-loans'] || []).filter(mine).filter((x: any) => aktif(x.status)).slice(0, 10)
        .map((x: any) => ({ id: x.id, judul: x.bookTitle || x.title, status: x.status, jatuhTempo: x.dueDate })),
    });
  }));

  /* ---------------------------------- Dasbor -------------------------------- */

  app.get('/api/dashboard', auth, h(async (req, res) => {
    const me = req.me!;
    const s = await getSettings();
    const { tanggal } = nowWita();
    const periode = periodeDariTanggal(tanggal);
    const info = periodeInfo(periode);
    const kal = await kalenderKaldik(s);
    const out: Record<string, unknown> = {
      tanggal, periode, periodeInfo: info, hariKerjaHariIni: hariKerjaDalam(tanggal, tanggal, s, kal).length > 0, jamKerja: jamKerjaHari(s, tanggal),
      liburHariIni: keteranganLibur(s, tanggal, kal), kaldikHariIni: kal[tanggal] || null,
    };
    // Waktu masuk 20 info terbaru, untuk lencana "baru" di beranda (dibandingkan dengan kunjungan terakhir di perangkat).
    out.infoTerbaru = (await db.query(`select created_at from sdm_info where tampil and ${SQL_TANPA_DIKECUALIKAN} order by created_at desc limit 20`).catch(() => ({ rows: [] as any[] }))).rows.map((r) => r.created_at);

    if (me.pegawaiId) {
      const hariIni = (await db.query('select * from sdm_kehadiran where pegawai_id=$1 and tanggal=$2', [me.pegawaiId, tanggal])).rows[0];
      const rk = (await rekapRentang(info.mulai, info.selesai, s, me.pegawaiId)).rekap(me.pegawaiId);
      const kin = (await kinerjaTerbaru(s)).get(me.pegawaiId) || null;
      const mandiri = (await db.query('select status, nilai from sdm_penilaian where pegawai_id=$1 and periode=$2 and jenis=$3', [me.pegawaiId, s.kinerja.periodeAktif, 'mandiri'])).rows[0];
      const slip = (await db.query(`select * from sdm_slip where pegawai_id=$1 and status in ('DISETUJUI','DITRANSFER') order by periode desc limit 1`, [me.pegawaiId])).rows[0];
      const izin = (await db.query(`select * from sdm_izin where pegawai_id=$1 order by created_at desc limit 5`, [me.pegawaiId])).rows;
      const udzur = (await db.query(`select * from sdm_kehadiran where pegawai_id=$1 and status = 'T' and udzur <> '' order by tanggal desc limit 5`, [me.pegawaiId])).rows;
      const hariIniNo = dayOfWeek(tanggal);
      const jadwalSaya = (await db.query('select * from sdm_jadwal where pegawai_id = $1 and hari = $2 order by jam_mulai', [me.pegawaiId, hariIniNo])).rows.map(jadwalOut);
      const tugasInfal = (await db.query('select * from sdm_infal where tanggal = $1 and (guru_pengganti_id = $2 or guru_absen_id = $2) order by jam', [tanggal, me.pegawaiId])).rows.map(infalOut);
      out.saya = {
        jadwal: jadwalSaya, tugasInfal, jpJadwal: jpEfektif(jadwalSaya, kal[tanggal], s.kaldik.hitungJpSaatUjian),
        hariIni: hariIni ? hadirOut(hariIni) : null, rekap: rk, kinerja: kin, penilaianDiri: mandiri || null,
        slip: slip ? slipOut(slip) : null, izin: izin.map(izinOut), udzur: await lengkapiWaktuUdzur(db, udzur.map(hadirOut)),
      };
    }

    if (can(me.role, 'hadir.view')) {
      const peg = (await db.query('select id, nama, jabatan, jenis, status_induk, email from sdm_pegawai where aktif order by urutan, nama')).rows;
      // Ringkasan sekolah hanya menghitung pegawai induk SMK. Guru Non Induk (honor per JP) tidak ikut dihitung di sini;
      // kehadiran & JP mereka tetap tercatat dan tetap dipakai untuk slip gaji.
      // Akun uji "Dummy" juga tidak ikut dihitung (akunnya tetap bisa dipakai untuk mencoba aplikasi).
      const akunUji = (p: { nama: string; email: string }) => /^dummy$/i.test(String(p.nama || '').trim()) || /^dummy@/i.test(String(p.email || ''));
      const pegInduk = peg.filter((p) => p.status_induk !== 'Non Induk' && !akunUji(p));
      const today = (await db.query('select * from sdm_kehadiran where tanggal = $1', [tanggal])).rows.map(hadirOut);
      const map = new Map(today.map((k) => [k.pegawaiId, k]));
      const hit: Record<string, number> = { H: 0, T: 0, DL: 0, S: 0, I: 0, C: 0, A: 0, L: 0, belum: 0 };
      for (const p of pegInduk) {
        const k = map.get(p.id);
        hit[k ? k.status : 'belum']++;
      }
      const rk = await rekapRentang(info.mulai, info.selesai, s);
      const rekap = peg.map((p) => ({ id: p.id, nama: p.nama, jabatan: p.jabatan, ...rk.rekap(p.id) }));
      const indukIds = new Set(pegInduk.map((p) => p.id));
      const rekapInduk = rekap.filter((r) => indukIds.has(r.id));
      const tercatat = rekapInduk.filter((r) => r.tercatat > 0);
      const avg = (f: (r: (typeof rekap)[number]) => number) => (tercatat.length ? Math.round((tercatat.reduce((a, r) => a + f(r), 0) / tercatat.length) * 10) / 10 : 0);
      out.tim = {
        jumlahPegawai: pegInduk.length,
        jumlahNonInduk: peg.filter((p) => p.status_induk === 'Non Induk').length,
        hariIni: hit,
        belumAbsen: pegInduk.filter((p) => !map.has(p.id)).map((p) => ({ id: p.id, nama: p.nama })),
        rataHadir: avg((r) => r.persenHadir),
        rataTepatWaktu: avg((r) => r.persenTepatWaktu),
        totalMenitTerlambat: rekapInduk.reduce((a, r) => a + r.menitTerlambat, 0),
        hariKerja: rk.hariKerja,
        palingSeringTerlambat: [...rekapInduk].filter((r) => r.terlambat > 0).sort((a, b) => b.menitTerlambat - a.menitTerlambat).slice(0, 5),
        izinMenunggu: Number((await db.query(`select count(*) from sdm_izin where status = 'DIAJUKAN'`)).rows[0].count),
        udzurMenunggu: Number((await db.query(`select count(*) from sdm_kehadiran where status = 'T' and udzur = 'DIAJUKAN'`)).rows[0].count),
        saranBaru: can(me.role, 'saran.view') ? Number((await db.query(`select count(*) from sdm_saran where status = 'BARU'`)).rows[0].count) : 0,
        sopMasukanBaru: can(me.role, 'sop.manage') ? Number((await db.query(`select count(*) from sdm_sop_masukan where status = 'BARU'`)).rows[0].count) : 0,
      };
      if (can(me.role, 'kinerja.view')) {
        const kin = await kinerjaTerbaru(s, s.kinerja.periodeAktif);
        const sebaran: Record<string, number> = { 'Amat Baik': 0, Baik: 0, Cukup: 0, Kurang: 0, 'Sangat Kurang': 0, 'Belum dinilai': 0 };
        const pembinaan: { id: string; nama: string; alasan: string }[] = [];
        for (const p of peg) {
          const k = kin.get(p.id);
          sebaran[k ? k.predikat : 'Belum dinilai']++;
          const r = rekap.find((x) => x.id === p.id)!;
          const alasan: string[] = [];
          if (k && k.nilai < 76) alasan.push(`nilai kinerja ${k.nilai} (${k.predikat})`);
          if (r.tercatat >= 5 && r.persenHadir < 85) alasan.push(`kehadiran ${r.persenHadir}%`);
          if (r.terlambat - r.udzurDiterima >= 4) alasan.push(`terlambat ${r.terlambat - r.udzurDiterima}× tanpa udzur (${r.menitTerlambatDipotong} menit)`);
          if (alasan.length) pembinaan.push({ id: p.id, nama: p.nama, alasan: alasan.join(', ') });
        }
        out.kinerja = { periode: s.kinerja.periodeAktif, sebaran, pembinaan };
      }
    }

    if (can(me.role, 'gaji.view')) {
      const { rows } = await db.query('select status, count(*)::int n, coalesce(sum(gaji_bersih),0)::numeric total from sdm_slip where periode = $1 group by status', [periode]);
      out.gaji = { periode, label: info.label, perStatus: rows };
    }
    res.json(out);
  }));

  /* ----------------------------------- Log ---------------------------------- */

  app.get('/api/logs', auth, need('logs.view'), h(async (req, res) => {
    const limit = Math.min(num(req.query.limit, 500), 5000);
    const { rows } = await db.query('select * from sdm_logs order by time desc limit $1', [limit]);
    res.json({ logs: rows.map((r) => ({ id: String(r.id), time: r.time, user: r.user_name, role: r.role, menu: r.menu, action: r.action, target: r.target, details: r.details })) });
  }));

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan' }));
  return app;
}

export function errorHandler(err: Error & { status?: number; type?: string }, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Data terlalu besar.' });
  console.error(err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server. Periksa koneksi database.' });
}

export type { pg };
