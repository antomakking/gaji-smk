import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Dua tampilan SIM Pegawai:
 * - "desktop": sidebar biru baja (sama dengan SIM Sarpras), untuk laptop/komputer.
 * - "app": bergaya aplikasi HP (header gelap membulat, kartu beranda, navigasi bawah).
 * Otomatis menurut lebar layar (di bawah 1024 px = app). Pengguna bisa memaksa salah satu
 * lewat menu, disimpan di perangkat ini saja.
 */
export type Tampilan = 'app' | 'desktop';
export type PilihanTampilan = 'otomatis' | Tampilan;

const KUNCI = 'simpeg.tampilan';
const MQ = '(max-width: 1023px)';
const WARNA_APP = '#243444';
const WARNA_DESKTOP = '#465e78';

interface Ctx {
  mode: Tampilan;
  pilihan: PilihanTampilan;
  setPilihan: (p: PilihanTampilan) => void;
}
const TampilanCtx = createContext<Ctx>({ mode: 'desktop', pilihan: 'otomatis', setPilihan: () => undefined });

function bacaPilihan(): PilihanTampilan {
  try {
    const v = localStorage.getItem(KUNCI);
    return v === 'app' || v === 'desktop' ? v : 'otomatis';
  } catch {
    return 'otomatis';
  }
}

function layarKecil() {
  return typeof window !== 'undefined' && window.matchMedia(MQ).matches;
}

export function TampilanProvider({ children }: { children: React.ReactNode }) {
  const [pilihan, setP] = useState<PilihanTampilan>(bacaPilihan);
  const [kecil, setKecil] = useState(layarKecil);
  useEffect(() => {
    const mq = window.matchMedia(MQ);
    const fn = () => setKecil(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);
  const mode: Tampilan = pilihan === 'otomatis' ? (kecil ? 'app' : 'desktop') : pilihan;
  useEffect(() => {
    document.documentElement.dataset.tampilan = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'app' ? WARNA_APP : WARNA_DESKTOP);
  }, [mode]);
  const setPilihan = useCallback((p: PilihanTampilan) => {
    try {
      if (p === 'otomatis') localStorage.removeItem(KUNCI);
      else localStorage.setItem(KUNCI, p);
    } catch { /* penyimpanan perangkat tidak tersedia */ }
    setP(p);
  }, []);
  const value = useMemo(() => ({ mode, pilihan, setPilihan }), [mode, pilihan, setPilihan]);
  return <TampilanCtx.Provider value={value}>{children}</TampilanCtx.Provider>;
}

export const useTampilan = () => useContext(TampilanCtx);

/* ----------------------- Aksi bersama dari kerangka aplikasi ----------------------- */

const ShellCtx = createContext<{ gantiSandi: () => void }>({ gantiSandi: () => undefined });
export const ShellProvider = ShellCtx.Provider;
export const useShell = () => useContext(ShellCtx);

/* ------------------------------- Pasang sebagai aplikasi ------------------------------- */

type PromptPasang = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let promptPasang: PromptPasang | null = null;
const pendengar = new Set<() => void>();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    promptPasang = e as PromptPasang;
    pendengar.forEach((f) => f());
  });
  window.addEventListener('appinstalled', () => {
    promptPasang = null;
    pendengar.forEach((f) => f());
  });
}

/** Status pemasangan aplikasi (PWA) di perangkat ini. */
export function usePasangAplikasi() {
  const [, paksa] = useState(0);
  useEffect(() => {
    const f = () => paksa((n) => n + 1);
    pendengar.add(f);
    return () => { pendengar.delete(f); };
  }, []);
  const terpasang = typeof window !== 'undefined'
    && (window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true);
  const ios = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);
  const pasang = async () => {
    if (!promptPasang) return;
    await promptPasang.prompt();
    await promptPasang.userChoice.catch(() => undefined);
    promptPasang = null;
    pendengar.forEach((f) => f());
  };
  return { terpasang, ios, bisaPasang: !!promptPasang, pasang };
}
