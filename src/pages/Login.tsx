import '@fontsource/amiri/arabic-400.css';
import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, AlertCircle, CalendarCheck, Award, Wallet } from 'lucide-react';
import { api } from '../lib/api';
import { Button, Input } from '../components/ui';

/** Dalil di halaman login (desain sama dengan SIM Sarpras). */
function Hadith({ compact = false }: { compact?: boolean }) {
  return (
    <figure>
      <p lang="ar" dir="rtl" className={`font-['Amiri',serif] text-brand-200 leading-loose ${compact ? 'text-xl mb-1' : 'text-3xl mb-3'}`}>
        إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ
      </p>
      <blockquote className={compact ? 'text-[15px] font-semibold leading-snug text-white' : 'text-2xl font-semibold leading-snug'}>
        “Sesungguhnya Allah mencintai seseorang yang apabila bekerja, ia mengerjakannya secara <span className="text-brand-200">itqan</span> (profesional, teliti, dan tuntas).”
      </blockquote>
      <figcaption className={`mt-3 text-brand-300 ${compact ? 'text-[11px]' : 'text-xs'}`}>
        — HR. Ath-Thabrani dalam <i>Al-Mu’jam Al-Awsath</i> no. 897 dan Al-Baihaqi dalam <i>Syu’abul Iman</i> no. 5312
      </figcaption>
    </figure>
  );
}

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [lihat, setLihat] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/auth/login', { body: { email: email.trim(), password } });
      onLogin();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Panel kiri: identitas & dalil */}
      <div className="hidden lg:flex flex-col justify-between bg-brand-900 text-white p-12">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" className="w-11 h-11 rounded-xl bg-white/90 p-1 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <div>
            <div className="font-bold">SMK IT Ibnul Qayyim Makassar</div>
            <div className="text-xs text-brand-200">Sistem Informasi Pegawai — Guru & Tenaga Kependidikan</div>
          </div>
        </div>
        <div>
          <Hadith />
          <div className="mt-8 space-y-4 text-sm text-brand-100">
            <p className="flex gap-3"><CalendarCheck className="w-5 h-5 shrink-0 text-brand-300" /> Absen mandiri, izin & cuti, jadwal mengajar, serta rekap kehadiran yang transparan.</p>
            <p className="flex gap-3"><Award className="w-5 h-5 shrink-0 text-brand-300" /> Penilaian kinerja (diri & atasan) dengan rencana tindak lanjut pembinaan.</p>
            <p className="flex gap-3"><Wallet className="w-5 h-5 shrink-0 text-brand-300" /> Penggajian otomatis dari kehadiran, JP mengajar, infal, dan kinerja.</p>
          </div>
        </div>
        <p className="text-xs text-brand-300">Terhubung dengan semua SIM SMK — satu akun untuk semua aplikasi.</p>
      </div>

      {/* Panel kanan: formulir masuk */}
      <div className="flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-4">
          {/* Di HP panel kiri tersembunyi: identitas & dalil ringkas */}
          <div className="lg:hidden rounded-2xl bg-brand-900 text-white p-5 space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="" className="w-10 h-10 rounded-xl bg-white/90 p-1 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <div>
                <div className="font-bold text-sm">SMK IT Ibnul Qayyim Makassar</div>
                <div className="text-[11px] text-brand-200">SIM Pegawai — Guru & Tenaga Kependidikan</div>
              </div>
            </div>
            <Hadith compact />
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <img src="/logo.png" alt="Logo SMK IT Ibnul Qayyim" className="hidden lg:block h-20 w-auto object-contain mb-5" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <h2 className="text-2xl font-bold text-slate-900">Assalamu&rsquo;alaikum</h2>
              <p className="text-sm text-slate-500 mt-1">Gunakan akun IQIS Ustadz/Ustadzah untuk masuk</p>
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-medium text-slate-700">Email</label>
              <Input id="login-email" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" placeholder="nama@iqis.sch.id" className="h-10" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-sm font-medium text-slate-700">Kata sandi</label>
              <div className="relative">
                <Input id="login-password" type={lihat ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" className="h-10 pr-10" />
                <button type="button" onClick={() => setLihat(!lihat)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  aria-label={lihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>
                  {lihat ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full h-10 bg-brand-800 hover:bg-brand-900" loading={busy}>
              {!busy && <LogIn className="w-4 h-4" />} {busy ? 'Memeriksa akun…' : 'Masuk'}
            </Button>
            <p className="text-xs text-slate-400 text-center">Lupa kata sandi? Hubungi Admin untuk mengatur ulang.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
