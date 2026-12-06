import React, { useState } from 'react';
import { LogIn, CalendarCheck, Award, Wallet } from 'lucide-react';
import { api } from '../lib/api';
import { Button, Field, Input } from '../components/ui';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/auth/login', { body: { email, password } });
      onLogin();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-brand-900 text-white p-12">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" className="w-11 h-11 rounded-xl bg-white/90 p-1 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <div>
            <div className="font-bold">SMK IT Ibnul Qayyim Makassar</div>
            <div className="text-xs text-brand-200">Sistem Informasi Pegawai — Guru & Tenaga Kependidikan</div>
          </div>
        </div>
        <div>
          <figure>
            <blockquote className="text-2xl font-semibold leading-snug">
              “Sesungguhnya Allah mencintai seseorang yang apabila bekerja, ia mengerjakannya secara <span className="text-brand-200">itqan</span> (profesional, teliti, dan tuntas).”
            </blockquote>
            <figcaption className="mt-3 text-xs text-brand-300">— HR. Ath-Thabrani dalam <i>Al-Mu’jam Al-Awsath</i> no. 897 dan Al-Baihaqi dalam <i>Syu’abul Iman</i> no. 5312</figcaption>
          </figure>
          <div className="mt-8 space-y-4 text-sm text-brand-100">
            <p className="flex gap-3"><CalendarCheck className="w-5 h-5 shrink-0 text-brand-300" /> Absen mandiri, izin & cuti, serta rekap kehadiran yang transparan.</p>
            <p className="flex gap-3"><Award className="w-5 h-5 shrink-0 text-brand-300" /> Penilaian kinerja (diri & atasan) dengan rencana tindak lanjut pembinaan.</p>
            <p className="flex gap-3"><Wallet className="w-5 h-5 shrink-0 text-brand-300" /> Penggajian otomatis dari kehadiran, JP mengajar, infal, dan kinerja.</p>
          </div>
        </div>
        <p className="text-xs text-brand-300">Terhubung dengan SIM Sarpras — satu akun untuk kedua aplikasi.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Masuk</h2>
            <p className="text-sm text-slate-500 mt-1">Gunakan email & kata sandi yang sama dengan SIM Sarpras.</p>
          </div>
          {error && <div className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">{error}</div>}
          <Field label="Email"><Input type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" placeholder="nama@smkit.sch.id" /></Field>
          <Field label="Kata sandi"><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></Field>
          <Button type="submit" className="w-full h-10" loading={busy}><LogIn className="w-4 h-4" /> Masuk</Button>
          <p className="text-xs text-slate-400 text-center">Lupa kata sandi? Hubungi Admin untuk mengatur ulang.</p>
        </form>
      </div>
    </div>
  );
}
