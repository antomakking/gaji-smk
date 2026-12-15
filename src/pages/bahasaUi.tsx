import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, Square, Volume2 } from 'lucide-react';
import { cn } from '../components/ui';
import type { Bahasa } from '../shared/bahasa';

/** Bagian bersama menu Belajar Bahasa (percakapan sekolah dan jenjang A1–C2). */

export const persen = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
export const acak = <T,>(a: readonly T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* ------------------------------ Suara peramban ------------------------------ */

const bisaBicara = typeof window !== 'undefined' && 'speechSynthesis' in window;

export function useSuara() {
  const [putar, setPutar] = useState<string | null>(null);
  const [tanpaSuara, setTanpaSuara] = useState<Bahasa | null>(null);
  const henti = useCallback(() => { if (bisaBicara) window.speechSynthesis.cancel(); setPutar(null); }, []);
  const ucap = useCallback((id: string, teks: string, bahasa: Bahasa) => {
    if (!bisaBicara) { setTanpaSuara(bahasa); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks.replace(/…/g, ''));
    u.lang = bahasa === 'ar' ? 'ar-SA' : 'en-US';
    const suara = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(bahasa));
    const pilih = bahasa === 'ar' ? suara.find((v) => v.lang === 'ar-SA') || suara[0] : suara.find((v) => /en-(US|GB)/i.test(v.lang)) || suara[0];
    if (pilih) u.voice = pilih;
    else if (window.speechSynthesis.getVoices().length > 0) setTanpaSuara(bahasa);
    u.rate = bahasa === 'ar' ? 0.8 : 0.9;
    u.onend = () => setPutar(null);
    u.onerror = () => setPutar(null);
    setPutar(id);
    window.speechSynthesis.speak(u);
  }, []);
  useEffect(() => () => henti(), [henti]);
  return { putar, ucap, henti, tanpaSuara };
}
export type Suara = ReturnType<typeof useSuara>;

export function TombolDengar({ id, teks, bahasa, suara, kecil }: { id: string; teks: string; bahasa: Bahasa; suara: Suara; kecil?: boolean }) {
  const on = suara.putar === id;
  return (
    <button type="button" onClick={(e) => { e.stopPropagation(); if (on) suara.henti(); else suara.ucap(id, teks, bahasa); }}
      aria-label={on ? 'Hentikan suara' : 'Dengarkan'}
      className={cn('flex shrink-0 items-center justify-center rounded-full', kecil ? 'h-9 w-9' : 'h-10 w-10', on ? 'bg-gold text-ink' : 'bg-brand-100 text-brand-800')}>
      {on ? <Square className="h-4 w-4" fill="currentColor" /> : <Volume2 className="h-[18px] w-[18px]" />}
    </button>
  );
}

export function CatatanSuara({ suara }: { suara: Suara }) {
  if (!suara.tanpaSuara) return null;
  return (
    <p className="m-0 mb-3 rounded-2xl bg-cream px-3.5 py-2.5 text-xs leading-snug text-ink">
      Suara {suara.tanpaSuara === 'ar' ? 'bahasa Arab' : 'bahasa Inggris'} belum tersedia di perangkat ini. Pasang suara “{suara.tanpaSuara === 'ar' ? 'Arabic' : 'English'}” di pengaturan Text-to-speech HP.
    </p>
  );
}

export function Batang({ nilai, gelap }: { nilai: number; gelap?: boolean }) {
  return (
    <span className={cn('block h-1.5 overflow-hidden rounded-full', gelap ? 'bg-ink-2' : 'bg-slate-100')}>
      <span className={cn('block h-full rounded-full transition-all', gelap ? 'bg-gold' : 'bg-emerald-500')} style={{ width: `${nilai}%` }} />
    </span>
  );
}

export function Kembali({ onClick, label = 'Kembali ke daftar situasi' }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
      <ChevronLeft className="h-4 w-4" /> {label}
    </button>
  );
}
