/**
 * Koneksi database Postgres/Supabase (proyek yang sama dengan SIM Sarpras).
 */
import pg from 'pg';
import { SCHEMA_SQL } from './schemaSql';
import { hashPassword } from './password';

export type Db = pg.Pool;

/** Rapikan connection string Supabase (sama seperti SIM Sarpras). */
export function cleanConnectionString(raw: string) {
  const trimmed = raw.trim().replace(/^['"]|['"]$/g, '');
  try {
    const u = new URL(trimmed);
    for (const k of ['sslmode', 'sslrootcert', 'supa', 'pgbouncer']) u.searchParams.delete(k);
    return u.toString();
  } catch {
    return trimmed;
  }
}

export function createPool(raw: string): Db {
  const connectionString = cleanConnectionString(raw);
  const local = /localhost|127\.0\.0\.1|\/var\/run/.test(connectionString);
  // Tipe DATE dikembalikan sebagai teks YYYY-MM-DD (tanpa geser zona waktu)
  pg.types.setTypeParser(1082, (v) => v);
  pg.types.setTypeParser(1700, (v) => Number(v));
  return new pg.Pool({
    connectionString,
    max: Number(process.env.PG_POOL_MAX || 3),
    idleTimeoutMillis: 10_000,
    ssl: local || process.env.PGSSLMODE === 'disable' ? undefined : { rejectUnauthorized: false },
  });
}

let ready: Promise<void> | null = null;

/** Buat tabel sdm_* (aman diulang). Tidak mengubah tabel SIM Sarpras yang sudah ada. */
export function initDb(db: Db) {
  ready ||= (async () => {
    await db.query(SCHEMA_SQL);
    // Database benar-benar baru (SIM Sarpras belum pernah dijalankan): buat Admin awal.
    const { rows } = await db.query('select count(*)::int as n from sarpras_users');
    if (rows[0].n === 0) {
      await db.query(
        `insert into sarpras_users (id, email, name, role, status, password_hash, default_password, data)
         values ('1', 'admin@smkit.sch.id', 'Admin Utama', 'Admin Utama', 'Aktif', $1, true, '{"sdmRole":"Admin SDM"}')
         on conflict do nothing`,
        [hashPassword('password123')],
      );
    }
  })().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

/**
 * SIM Sarpras mendeteksi perubahan daftar pengguna lewat versi store "iq-users".
 * Setiap kali aplikasi ini mengubah akun, versinya dinaikkan agar SIM Sarpras
 * memuat ulang daftar pengguna (tidak menimpa perubahan dari aplikasi ini).
 */
export async function bumpSarprasUsersVersion(db: Db | pg.PoolClient, by: string) {
  await db.query(
    `insert into sarpras_stores (key, value, version, updated_by) values ('iq-users', 'null', 1, $1)
     on conflict (key) do update set version = sarpras_stores.version + 1, updated_by = $1, updated_at = now()`,
    [`${by} (SIM Pegawai)`],
  );
}

export async function tx<T>(db: Db, fn: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const c = await db.connect();
  try {
    await c.query('begin');
    const out = await fn(c);
    await c.query('commit');
    return out;
  } catch (err) {
    await c.query('rollback').catch(() => undefined);
    throw err;
  } finally {
    c.release();
  }
}
