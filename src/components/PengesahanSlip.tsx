import { useEffect, useRef, useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { api } from '../lib/api';
import type { GambarPengesahan } from '../lib/slipPdf';
import { Button, Card, run, toast } from './ui';

type Data = { ttd: GambarPengesahan | null; stempel: GambarPengesahan | null; kopKiri: GambarPengesahan | null; kopKanan: GambarPengesahan | null };
const LABEL = { kopKiri: 'Logo kiri kop (yayasan)', kopKanan: 'Logo kanan kop (SMK)', ttd: 'Tanda tangan Kepala Sekolah', stempel: 'Stempel sekolah' } as const;
const KOSONG: Data = { ttd: null, stempel: null, kopKiri: null, kopKanan: null };
const MAKS = 800; // lebar/tinggi maksimal yang disimpan (piksel)

/** Baca PNG, perkecil bila perlu (transparansi tetap), kembalikan data URL + ukurannya. */
function olahPng(file: File): Promise<GambarPengesahan> {
  return new Promise((ok, no) => {
    const fr = new FileReader();
    fr.onerror = () => no(new Error('Berkas tidak dapat dibaca.'));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => no(new Error('Berkas bukan gambar PNG yang valid.'));
      img.onload = () => {
        const k = Math.min(1, MAKS / Math.max(img.width, img.height));
        const w = Math.round(img.width * k), h = Math.round(img.height * k);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        c.getContext('2d')!.drawImage(img, 0, 0, w, h);
        ok({ w, h, data: c.toDataURL('image/png') });
      };
      img.src = String(fr.result);
    };
    fr.readAsDataURL(file);
  });
}

export function PengesahanSlip() {
  const [d, setD] = useState<Data | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const input = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    api<Data>('/aset/pengesahan').then((x) => setD({ ...KOSONG, ...x })).catch(() => setD(KOSONG));
  }, []);

  const simpan = async (jenis: keyof Data, gambar: GambarPengesahan | null) => {
    setBusy(jenis);
    const r = await run(() => api<Data>('/aset/pengesahan', { method: 'PUT', body: { jenis, gambar } }), gambar ? `${LABEL[jenis]} tersimpan.` : `${LABEL[jenis]} dihapus.`);
    setBusy(null);
    if (r) setD({ ...KOSONG, ...r });
  };

  const pilih = async (jenis: keyof Data, file?: File) => {
    if (!file) return;
    if (file.type !== 'image/png') return toast.err('Gunakan berkas PNG, sebaiknya berlatar transparan.');
    try {
      await simpan(jenis, await olahPng(file));
    } catch (e: any) {
      toast.err(e.message);
    }
  };

  return (
    <Card title="Kop, tanda tangan & stempel slip gaji" className="pb-4">
      <p className="px-4 -mt-1 mb-3 text-xs text-slate-500">Logo kop tampil di kiri dan kanan kop surat resmi pada PDF slip gaji. Tanda tangan dan stempel tampil di bagian Kepala Sekolah, stempel menumpuk di sisi kiri tanda tangan. Gunakan PNG berlatar transparan.</p>
      <div className="px-4 grid sm:grid-cols-2 gap-3">
        {(['kopKiri', 'kopKanan', 'ttd', 'stempel'] as const).map((jenis) => {
          const g = d?.[jenis];
          return (
            <div key={jenis} className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs font-medium text-slate-600 mb-2">{LABEL[jenis]}</div>
              <div className="h-28 rounded-md bg-white border border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                {!d ? <span className="text-xs text-slate-400">Memuat…</span> : g ? <img src={g.data} alt={LABEL[jenis]} className="max-h-24 max-w-full object-contain" /> : <span className="text-xs text-slate-400">Belum ada</span>}
              </div>
              <input ref={(el) => { input.current[jenis] = el; }} type="file" accept="image/png" className="hidden" onChange={(e) => { pilih(jenis, e.target.files?.[0]); e.target.value = ''; }} />
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="secondary" loading={busy === jenis} onClick={() => input.current[jenis]?.click()}><Upload className="w-3.5 h-3.5" /> {g ? 'Ganti' : 'Unggah'} PNG</Button>
                {g && <Button size="sm" variant="secondary" disabled={busy === jenis} onClick={() => confirm(`Hapus ${LABEL[jenis].toLowerCase()}? Slip gaji tidak lagi memuatnya.`) && simpan(jenis, null)}><Trash2 className="w-3.5 h-3.5" /> Hapus</Button>}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
