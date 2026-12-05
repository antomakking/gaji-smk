/** Fungsi serverless Vercel: seluruh /api/* ditangani di sini (DATABASE_URL = Supabase SIM Sarpras). */
import express from 'express';
import { createApp, errorHandler } from './app';
import { createPool } from './db';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
const app = express();

app.use((req, _res, next) => {
  const u = new URL(req.url, 'http://x');
  const p = u.searchParams.get('__p');
  if (p !== null && (u.pathname === '/api' || u.pathname === '/api/')) {
    u.searchParams.delete('__p');
    const qs = u.searchParams.toString();
    req.url = `/api/${p}${qs ? `?${qs}` : ''}`;
  }
  next();
});

if (url) app.use(createApp(createPool(url)));
else app.use('/api', (_req, res) => res.status(503).json({ error: 'DATABASE_URL belum diatur di Vercel (isi dengan connection string Supabase SIM Sarpras).' }));
app.use(errorHandler);

export default app;
