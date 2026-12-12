import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { api } from './api';
import type { Pegawai, Settings, User } from './types';
import { can, type Permission } from '../shared/roles';
import type { KalenderKaldik } from '../shared/kaldik';

interface Ctx {
  user: User;
  settings: Settings;
  pegawai: Pegawai[];
  now: { tanggal: string; jam: string };
  /** Pengaruh kalender pendidikan per tanggal (libur guru, kelas libur/ujian) */
  kaldik: KalenderKaldik;
  reload: () => Promise<void>;
  can: (p: Permission) => boolean;
  pegawaiById: Map<string, Pegawai>;
  namaPegawai: (id: string) => string;
  setSettings: (s: Settings) => void;
  logout: () => Promise<void>;
}

export interface Boot {
  user: User;
  settings: Settings;
  pegawai: Pegawai[];
  now: { tanggal: string; jam: string };
  kaldik?: KalenderKaldik;
}

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ boot, onLogout, children }: { boot: Boot; onLogout: () => void; children: React.ReactNode }) {
  const [data, setData] = useState(boot);
  const reload = useCallback(async () => {
    setData(await api<Boot>('/bootstrap'));
  }, []);
  const value = useMemo<Ctx>(() => {
    const pegawaiById = new Map(data.pegawai.map((p) => [p.id, p]));
    return {
      ...data,
      kaldik: data.kaldik || {},
      reload,
      can: (p) => can(data.user.role, p),
      pegawaiById,
      namaPegawai: (id) => pegawaiById.get(id)?.nama ?? '(pegawai dihapus)',
      setSettings: (settings) => setData((d) => ({ ...d, settings })),
      logout: async () => {
        await api('/auth/logout', { method: 'POST' }).catch(() => undefined);
        onLogout();
      },
    };
  }, [data, reload, onLogout]);
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp di luar AppProvider');
  return c;
}

/** Tanggal hari ini (WITA) dari jam perangkat. */
export function todayWita() {
  return new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 10);
}
