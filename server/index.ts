/**
 * Server SIM SDM Guru untuk komputer sekolah / VPS:  npm run build && npm start
 * Wajib: DATABASE_URL (Supabase yang sama dengan SIM Sarpras).
 */
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createApp, errorHandler } from './app';
import { createPool, initDb } from './db';

const envFile = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
if (!url) {
  console.error('DATABASE_URL belum diatur. Salin .env.example menjadi .env lalu isi connection string Supabase.');
  process.exit(1);
}
const PORT = Number(process.env.PORT || 3001);
const db = createPool(url);
const app = createApp(db);

const distDir = [path.resolve(process.cwd(), 'dist'), path.resolve(typeof __dirname === 'string' ? __dirname : process.cwd(), '../dist')].find((d) => fs.existsSync(path.join(d, 'index.html')));
if (distDir) {
  app.use(express.static(distDir, { index: false, maxAge: '7d', setHeaders: (res, f) => f.endsWith('.html') && res.setHeader('Cache-Control', 'no-cache') }));
  app.get('*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(distDir, 'index.html'));
  });
}
app.use(errorHandler);

initDb(db)
  .then(() => app.listen(PORT, '0.0.0.0', () => console.log(`\n  SIM SDM Guru berjalan di http://localhost:${PORT}\n`)))
  .catch((err) => {
    console.error('Gagal terhubung ke database:', err);
    process.exit(1);
  });
