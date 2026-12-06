import React, { useEffect, useState } from 'react';
import { History } from 'lucide-react';
import { api } from '../lib/api';
import { Card, Empty, Input, PageHeader, Spinner, fmtWaktu } from '../components/ui';

export default function LogPage() {
  const [logs, setLogs] = useState<any[] | null>(null);
  const [q, setQ] = useState('');
  useEffect(() => {
    api('/logs?limit=1000').then((r) => setLogs(r.logs)).catch(() => setLogs([]));
  }, []);
  const list = (logs || []).filter((l) => `${l.user} ${l.menu} ${l.action} ${l.target} ${l.details}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <PageHeader icon={History} kicker="Administrasi" title="Log Aktivitas" desc="Jejak audit seluruh perubahan di SIM Pegawai (1.000 aktivitas terakhir)." />
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari…" className="w-72 mb-3" />
      <Card>
        {!logs ? <Spinner /> : list.length === 0 ? <Empty>Tidak ada aktivitas.</Empty> : (
          <ul className="divide-y divide-slate-100 text-sm">
            {list.map((l) => (
              <li key={l.id} className="px-4 py-2 flex flex-col md:flex-row md:gap-4">
                <span className="text-xs text-slate-500 w-40 shrink-0">{fmtWaktu(l.time)}</span>
                <span className="w-56 shrink-0 truncate">{l.user} <span className="text-[11px] text-slate-400">({l.role})</span></span>
                <span className="flex-1"><b>{l.menu}</b> · {l.action} · {l.target}{l.details && <span className="text-slate-500"> — {l.details}</span>}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
