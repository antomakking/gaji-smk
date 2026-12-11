import { useCallback, useEffect, useMemo, useState } from 'react';
import { UserCog, UserPlus, KeyRound, Printer, Link2 } from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../lib/app';
import { Badge, Button, Card, Empty, Modal, PageHeader, Select, Spinner, run, toast } from '../components/ui';
import { PILIHAN_PERAN, SDM_ROLE_DESCRIPTION } from '../shared/roles';

interface U { id: string; email: string; name: string; sarprasRole: string; status: string; defaultPassword: boolean; sdmRole: string; sdmRoleSet: boolean; pegawaiId: string | null }

export default function AkunPage() {
  const { pegawai, reload, namaPegawai, user } = useApp();
  const [users, setUsers] = useState<U[] | null>(null);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [hasil, setHasil] = useState<{ created: { nama: string; email: string; password: string }[]; skipped: { nama: string; alasan: string }[] } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    api<{ users: U[] }>('/users').then((r) => setUsers(r.users)).catch(() => setUsers([]));
  }, []);
  useEffect(load, [load]);

  const tanpaAkun = pegawai.filter((p) => p.aktif && !p.userId);
  const terpakai = useMemo(() => new Set(pegawai.map((p) => p.userId).filter(Boolean)), [pegawai]);

  const ubahPeran = async (u: U, sdmRole: string) => {
    if (await run(() => api(`/users/${u.id}/role`, { method: 'PUT', body: { sdmRole } }), `Peran ${u.name} diubah menjadi ${sdmRole}.`)) load();
  };
  const reset = async (u: U) => {
    if (!confirm(`Atur ulang kata sandi ${u.name}? Kata sandi lama tidak berlaku lagi di SIM Pegawai maupun SIM Sarpras.`)) return;
    const r = await run(() => api(`/users/${u.id}/reset-password`, { method: 'POST' }));
    if (r) { setHasil({ created: [{ nama: u.name, email: r.email, password: r.password }], skipped: [] }); load(); }
  };
  const buat = async () => {
    setBusy(true);
    const r = await run(() => api('/akun/buat', { body: { pegawaiIds: [...sel] } }));
    setBusy(false);
    if (r) { setHasil(r); setSel(new Set()); await reload(); load(); }
  };
  const tautkan = async (pegawaiId: string, userId: string) => {
    if (await run(() => api(`/pegawai/${pegawaiId}/akun`, { method: 'PUT', body: { userId: userId || null } }), userId ? 'Akun ditautkan.' : 'Tautan dilepas.')) { await reload(); load(); }
  };

  return (
    <div>
      <PageHeader icon={UserCog} kicker="Administrasi" title="Akun & Peran"
        desc="Akun login dipakai bersama dengan SIM Sarpras (email & kata sandi sama). Peran di bawah ini hanya berlaku di SIM Pegawai — peran SIM Sarpras tidak berubah." />

      <div className="grid lg:grid-cols-2 gap-3 mb-5">
        {PILIHAN_PERAN.map((r) => <div key={r} className="text-xs bg-white border border-slate-200 rounded-lg p-2.5"><b>{r}</b> — {SDM_ROLE_DESCRIPTION[r]}</div>)}
      </div>

      {tanpaAkun.length > 0 && (
        <Card className="mb-5" title={`Pegawai belum punya akun (${tanpaAkun.length})`}
          action={<Button size="sm" onClick={buat} loading={busy} disabled={!sel.size}><UserPlus className="w-4 h-4" /> Buat akun ({sel.size})</Button>}>
          <div className="px-4 pb-4">
            <p className="text-xs text-slate-500 mb-2">Akun dibuat dengan email pegawai dan kata sandi sementara acak yang wajib diganti saat login pertama. Akun langsung bisa dipakai juga di SIM Sarpras sebagai "Guru & Staf" (peran SIM Sarpras); peran SIM Pegawai mengikuti jenis pegawai: Guru atau Tenaga Kependidikan. Bila email sudah terdaftar di SIM Sarpras, akun tersebut langsung ditautkan.</p>
            <label className="flex items-center gap-2 text-sm py-1 font-medium"><input type="checkbox" checked={sel.size === tanpaAkun.length} onChange={(e) => setSel(e.target.checked ? new Set(tanpaAkun.map((p) => p.id)) : new Set())} /> Pilih semua</label>
            <div className="grid md:grid-cols-2 gap-x-6">
              {tanpaAkun.map((p) => (
                <div key={p.id} className="flex items-center gap-2 text-sm py-1.5 border-b border-slate-100">
                  <input type="checkbox" checked={sel.has(p.id)} onChange={(e) => { const n = new Set(sel); if (e.target.checked) n.add(p.id); else n.delete(p.id); setSel(n); }} />
                  <span className="flex-1 min-w-0"><span className="block truncate">{p.nama}</span><span className="block text-[11px] text-slate-500 truncate">{p.email || 'email belum diisi'}</span></span>
                  <Select className="w-40 h-8 text-xs" value="" onChange={(e) => e.target.value && tautkan(p.id, e.target.value)}>
                    <option value="">Tautkan ke akun…</option>
                    {(users || []).filter((u) => !terpakai.has(u.id)).map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </Select>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      <Card title="Semua akun">
        {!users ? <Spinner /> : users.length === 0 ? <Empty>Belum ada akun.</Empty> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>{['Nama / email', 'Peran SIM Sarpras', 'Peran SIM Pegawai', 'Data pegawai', ''].map((h) => <th key={h} className="text-left font-medium px-4 py-2">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-2"><div className="font-medium">{u.name}</div><div className="text-[11px] text-slate-500">{u.email}{u.status !== 'Aktif' && ' · nonaktif'}{u.defaultPassword && ' · kata sandi sementara'}</div></td>
                    <td className="px-4 py-2 text-xs text-slate-600">{u.sarprasRole}</td>
                    <td className="px-4 py-2">
                      <Select className="w-48 h-8 text-xs" value={u.sdmRole} onChange={(e) => ubahPeran(u, e.target.value)} disabled={u.id === user.id}>
                        {!(PILIHAN_PERAN as string[]).includes(u.sdmRole) && <option value={u.sdmRole}>{u.sdmRole}</option>}
                        {PILIHAN_PERAN.map((r) => <option key={r} value={r}>{r}</option>)}
                      </Select>
                      {!u.sdmRoleSet && <div className="text-[10px] text-slate-400 mt-0.5">otomatis dari peran Sarpras</div>}
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {u.pegawaiId ? (
                        <span className="flex items-center gap-1"><Badge color="green"><Link2 className="w-3 h-3" /> {namaPegawai(u.pegawaiId)}</Badge>
                          <button className="text-slate-400 hover:text-rose-600 underline" onClick={() => tautkan(u.pegawaiId!, '')}>lepas</button></span>
                      ) : <span className="text-slate-400">—</span>}
                    </td>
                    <td className="px-4 py-2 text-right"><Button size="sm" variant="ghost" onClick={() => reset(u)}><KeyRound className="w-3.5 h-3.5" /> Reset sandi</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={!!hasil} onClose={() => setHasil(null)} wide title="Kata sandi sementara"
        footer={<><Button variant="secondary" onClick={() => window.print()}><Printer className="w-4 h-4" /> Cetak</Button><Button onClick={() => { setHasil(null); toast.info('Simpan/serahkan kata sandi sementara secara pribadi.'); }}>Selesai</Button></>}>
        {hasil && (
          <div className="space-y-3">
            {hasil.created.length > 0 && (
              <>
                <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">Catat atau cetak sekarang — kata sandi ini tidak ditampilkan lagi. Serahkan ke masing-masing pegawai secara pribadi; mereka wajib menggantinya saat login pertama.</p>
                <table className="w-full text-sm border border-slate-200">
                  <thead className="bg-slate-50 text-xs"><tr><th className="text-left p-2">Nama</th><th className="text-left p-2">Email login</th><th className="text-left p-2">Kata sandi sementara</th></tr></thead>
                  <tbody>{hasil.created.map((c) => <tr key={c.email} className="border-t border-slate-100"><td className="p-2">{c.nama}</td><td className="p-2">{c.email}</td><td className="p-2 font-mono">{c.password}</td></tr>)}</tbody>
                </table>
              </>
            )}
            {hasil.skipped.length > 0 && (
              <div className="text-sm"><div className="font-medium mb-1">Catatan:</div><ul className="list-disc pl-5 text-slate-600">{hasil.skipped.map((s) => <li key={s.nama}>{s.nama} — {s.alasan}</li>)}</ul></div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
