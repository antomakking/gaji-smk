import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Settings } from '../shared/model';
import type { Slip } from './types';
import { api } from './api';

const rp = (n: number) => `Rp ${Math.round(Number(n) || 0).toLocaleString('id-ID')}`;

export function terbilang(n: number): string {
  const s = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  n = Math.floor(Math.abs(n));
  if (n < 12) return s[n];
  if (n < 20) return `${terbilang(n - 10)} belas`;
  if (n < 100) return `${terbilang(Math.floor(n / 10))} puluh ${terbilang(n % 10)}`.trim();
  if (n < 200) return `seratus ${terbilang(n - 100)}`.trim();
  if (n < 1000) return `${terbilang(Math.floor(n / 100))} ratus ${terbilang(n % 100)}`.trim();
  if (n < 2000) return `seribu ${terbilang(n - 1000)}`.trim();
  if (n < 1e6) return `${terbilang(Math.floor(n / 1000))} ribu ${terbilang(n % 1000)}`.trim();
  if (n < 1e9) return `${terbilang(Math.floor(n / 1e6))} juta ${terbilang(n % 1e6)}`.trim();
  return `${terbilang(Math.floor(n / 1e9))} miliar ${terbilang(n % 1e9)}`.trim();
}

const BRAND: [number, number, number] = [51, 71, 92];
const BRAND_MUDA: [number, number, number] = [234, 239, 245];
const MERAH: [number, number, number] = [159, 18, 57];
const ABU: [number, number, number] = [100, 116, 139];

const CATATAN = [
  'Memberitahukan dan/atau menanyakan nominal gaji kepada sesama pegawai adalah pelanggaran kode etik pegawai di lingkungan Ibnul Qayyim Islamic School Makassar.',
  "Kedisiplinan dan kinerja kita semua sangat berpengaruh pada kemajuan lembaga dan kenaikan mukafa'ah.",
  "Semoga apa yang kita dapatkan diberkahi oleh Allah subhanahu wa ta'ala.",
];

let logoCache: string | null | undefined;
export async function muatLogo(): Promise<string | null> {
  if (logoCache !== undefined) return logoCache;
  try {
    const blob = await (await fetch('/logo.png')).blob();
    logoCache = await new Promise<string>((ok, no) => {
      const fr = new FileReader();
      fr.onload = () => ok(String(fr.result));
      fr.onerror = no;
      fr.readAsDataURL(blob);
    });
  } catch {
    logoCache = null;
  }
  return logoCache;
}

export type GambarPengesahan = { w: number; h: number; data: string };
export type Pengesahan = { ttd: GambarPengesahan | null; stempel: GambarPengesahan | null; kopKiri?: GambarPengesahan | null; kopKanan?: GambarPengesahan | null };
export async function muatPengesahan(): Promise<Pengesahan> {
  try {
    return await api<Pengesahan>('/aset/pengesahan');
  } catch {
    return { ttd: null, stempel: null };
  }
}

const tgl = (iso: string, opt: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', opt);

/**
 * Huruf kop: Caladea (lisensi OFL, ukurannya sama dengan Cambria yang dipakai kop surat resmi).
 * Hanya huruf Latin dasar agar PDF tetap kecil; bila gagal dimuat, kop memakai Times.
 */
type FontKop = { reg: string; bold: string } | null;
let fontKopCache: FontKop | undefined;
export async function muatFontKop(): Promise<FontKop> {
  if (fontKopCache !== undefined) return fontKopCache;
  const ambil = async (f: string) => {
    const r = await fetch(f);
    if (!r.ok) throw new Error(f);
    const b = new Uint8Array(await r.arrayBuffer());
    let bin = '';
    for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode(...b.subarray(i, i + 0x8000));
    return btoa(bin);
  };
  try {
    const [reg, bold] = await Promise.all([ambil('/fonts/Caladea-Regular-latin.ttf'), ambil('/fonts/Caladea-Bold-latin.ttf')]);
    fontKopCache = { reg, bold };
  } catch {
    fontKopCache = null;
  }
  return fontKopCache;
}
export function pasangFontKop(doc: jsPDF, f: FontKop): string {
  if (!f) return 'times';
  try {
    doc.addFileToVFS('Caladea-Regular.ttf', f.reg);
    doc.addFont('Caladea-Regular.ttf', 'Caladea', 'normal');
    doc.addFileToVFS('Caladea-Bold.ttf', f.bold);
    doc.addFont('Caladea-Bold.ttf', 'Caladea', 'bold');
    return 'Caladea';
  } catch {
    return 'times';
  }
}

/** Teks kop surat resmi sekolah (sama dengan kop di surat keluar SMK IT Ibnul Qayyim). */
const KOP_RESMI = {
  yayasan: 'YAYASAN PENDIDIKAN ISLAM IBNUL QAYYIM SUDIANG MAKASSAR',
  sekolah: 'SMK IT IBNUL QAYYIM MAKASSAR',
  akreditasi: 'Terakreditasi A',
  alamat: [
    'Jl. Goa Ria Taman Bunga 2, Laikang, Kec. Biringkanaya,',
    'Kota Makassar, Sulawesi Selatan 90242. Telpon: 0811 4411 432.',
    'Email : smkit@iqis.sch.id, Website: https://smkit.iqis.sch.id',
  ],
};

/** Kop surat resmi: logo yayasan di kiri, logo SMK di kanan, teks di tengah, garis ganda hitam. */
export function kop(doc: jsPDF, logo: string | null, sah: Pengesahan, huruf: string) {
  const W = doc.internal.pageSize.getWidth();
  const L = 14;
  if (sah.kopKiri) doc.addImage(sah.kopKiri.data, 'PNG', L + 6.3, 11.3, 25, (25 * sah.kopKiri.h) / sah.kopKiri.w, 'kop-kiri', 'FAST');
  else if (logo) doc.addImage(logo, 'PNG', L + 6.3, 11.3, 25, 25, 'kop-logo', 'FAST');
  if (sah.kopKanan) {
    const lw = 23.8;
    doc.addImage(sah.kopKanan.data, 'PNG', W - L - 2.8 - lw, 12.5, lw, (lw * sah.kopKanan.h) / sah.kopKanan.w, 'kop-kanan', 'FAST');
  }
  const cx = W / 2;
  doc.setTextColor(0);
  doc.setFont(huruf, 'normal').setFontSize(11).text(KOP_RESMI.yayasan, cx, 13, { align: 'center' });
  doc.setFont(huruf, 'bold').setFontSize(16).text(KOP_RESMI.sekolah, cx, 19.2, { align: 'center' });
  doc.setFontSize(12).text(KOP_RESMI.akreditasi, cx, 24.2, { align: 'center' });
  doc.setFont(huruf, 'normal').setFontSize(10);
  KOP_RESMI.alamat.forEach((b, i) => doc.text(b, cx, 28.6 + i * 4.1, { align: 'center' }));
  doc.setDrawColor(0).setLineWidth(0.35).line(L, 38.6, W - L, 38.6);
  doc.setLineWidth(0.53).line(L, 39.35, W - L, 39.35);
  doc.setLineWidth(0.2);
}

function tulisSlip(doc: jsPDF, slip: Slip, s: Settings, logo: string | null, sah: Pengesahan, huruf: string) {
  const r = slip.rincian;
  const p = r.pegawai;
  const rk = r.rekap || {};
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const L = 14;
  const lebar = W - 28;

  kop(doc, logo, sah, huruf);

  // Pita judul
  doc.setFillColor(...BRAND).roundedRect(L, 42.5, lebar, 13, 2, 2, 'F');
  doc.setTextColor(255).setFont('helvetica', 'bold').setFontSize(13).text('SLIP GAJI', L + 5, 50.8);
  doc.setFontSize(10.5).text(String(r.periode.label).toUpperCase(), W - L - 5, 48.8, { align: 'right' });
  doc.setFont('helvetica', 'normal').setFontSize(7.5).text(`Kehadiran ${r.periode.labelCutoff}`, W - L - 5, 52.8, { align: 'right' });
  doc.setTextColor(0);

  // Identitas
  const kiri: [string, string][] = [['Nama', p.nama], ['NIY', p.niy || '-'], ['Jabatan', p.jabatan || '-']];
  const kanan: [string, string][] = [['Status pegawai', p.statusPegawai || '-'], ['Unit kerja', s.sekolah.nama], ['Tanggal bayar', tgl(r.periode.bayar)]];
  doc.setFontSize(8.5);
  kiri.forEach(([k, v], i) => {
    const y = 62 + i * 5;
    doc.setTextColor(...ABU).setFont('helvetica', 'normal').text(k, L, y);
    doc.setTextColor(20).setFont('helvetica', i === 0 ? 'bold' : 'normal').text(`: ${v}`, L + 18, y, { maxWidth: 78 });
  });
  kanan.forEach(([k, v], i) => {
    const y = 62 + i * 5;
    doc.setTextColor(...ABU).setFont('helvetica', 'normal').text(k, 112, y);
    doc.setTextColor(20).text(`: ${v}`, 136, y, { maxWidth: 60 });
  });

  // Ringkasan kehadiran
  const kotak: [string, string][] = [
    ['Hadir', `${rk.hadir ?? 0} hari`], ['Sakit', `${rk.sakit ?? 0}`], ['Izin', `${rk.izin ?? 0}`],
    ['Cuti', `${rk.cuti ?? 0}`], ['Alpa', `${rk.alpa ?? 0}`], ['Terlambat', `${rk.terlambat ?? 0}× · ${rk.menitTerlambat ?? 0} mnt`],
  ];
  const gap = 2.5;
  const kw = (lebar - gap * (kotak.length - 1)) / kotak.length;
  kotak.forEach(([k, v], i) => {
    const x = L + i * (kw + gap);
    doc.setFillColor(...BRAND_MUDA).roundedRect(x, 76, kw, 12, 1.5, 1.5, 'F');
    doc.setTextColor(...ABU).setFont('helvetica', 'normal').setFontSize(7).text(k.toUpperCase(), x + kw / 2, 80, { align: 'center' });
    doc.setTextColor(...BRAND).setFont('helvetica', 'bold').setFontSize(9.5).text(v, x + kw / 2, 85.4, { align: 'center' });
  });
  doc.setTextColor(0);

  // Penerimaan & potongan
  const body = (rows: any[]) => rows.map((x: any) => [x.label + (x.ket ? `\n${x.ket}` : ''), rp(x.jumlah)]);
  const gaya = (warna: [number, number, number], muda: [number, number, number]) => ({
    theme: 'plain' as const,
    styles: { fontSize: 7.8, cellPadding: { top: 1.3, bottom: 1.3, left: 2, right: 2 }, textColor: 30 },
    headStyles: { fillColor: warna, textColor: 255, fontStyle: 'bold' as const, fontSize: 8 },
    footStyles: { fillColor: muda, textColor: 20, fontStyle: 'bold' as const },
    alternateRowStyles: { fillColor: [248, 250, 252] as [number, number, number] },
    columnStyles: { 1: { halign: 'right' as const, cellWidth: 27 } },
  });
  const startY = 93;
  autoTable(doc, {
    startY, margin: { left: L, right: W / 2 + 2 }, head: [['PENERIMAAN', '']], body: body(r.penerimaan),
    foot: [['Total penerimaan', rp(slip.totalPenerimaan)]], ...gaya(BRAND, BRAND_MUDA),
  });
  const y1 = (doc as any).lastAutoTable.finalY;
  autoTable(doc, {
    startY, margin: { left: W / 2 + 2, right: L }, head: [['POTONGAN', '']],
    body: r.potongan.length ? body(r.potongan) : [['Tidak ada potongan', rp(0)]],
    foot: [['Total potongan', rp(slip.totalPotongan)]], ...gaya(MERAH, [252, 231, 236]),
  });
  let y = Math.max(y1, (doc as any).lastAutoTable.finalY) + 5;

  // Take home pay
  const rekening = p.noRekening ? `Telah ditransfer ke rekening ${p.bank} nomor ${p.noRekening} a.n. ${p.atasNama || p.nama}.` : '';
  const tinggi = rekening ? 25 : 19;
  doc.setFillColor(...BRAND_MUDA).roundedRect(L, y, lebar, tinggi, 2, 2, 'F');
  doc.setFillColor(...BRAND).rect(L, y, 2.2, tinggi, 'F');
  doc.setTextColor(...ABU).setFont('helvetica', 'bold').setFontSize(8).text('TAKE HOME PAY', L + 7, y + 7);
  doc.setTextColor(...BRAND).setFontSize(17).text(rp(slip.gajiBersih), W - L - 6, y + 9, { align: 'right' });
  doc.setTextColor(60).setFont('helvetica', 'italic').setFontSize(8).text(`Terbilang: ${terbilang(slip.gajiBersih)} rupiah`, L + 7, y + 13.5, { maxWidth: lebar - 14 });
  if (rekening) doc.setFont('helvetica', 'normal').setTextColor(20).text(rekening, L + 7, y + 19.5, { maxWidth: lebar - 14 });
  y += tinggi + 7;

  // Tanda tangan Kepala Sekolah + stempel sekolah (stempel menumpuk di sisi kiri tanda tangan, seperti surat resmi)
  const tx = W - L - 55;
  const ruang = sah.ttd || sah.stempel ? 24 : 16; // jarak dari "Kepala Sekolah," ke nama
  doc.setTextColor(20).setFont('helvetica', 'normal').setFontSize(8.5);
  doc.text(`${s.sekolah.kota}, ${tgl(r.periode.bayar)}`, tx, y);
  doc.text('Kepala Sekolah,', tx, y + 5);
  if (sah.ttd) {
    const tw = 29;
    const th = (tw * sah.ttd.h) / sah.ttd.w;
    doc.addImage(sah.ttd.data, 'PNG', tx + 9, y + 5 + ruang / 2 - th / 2, tw, th, 'ttd-kepsek', 'FAST');
  }
  if (sah.stempel) {
    const sd = 26;
    const sh = (sd * sah.stempel.h) / sah.stempel.w;
    const GS = (doc as any).GState;
    if (GS) doc.setGState(new GS({ opacity: 0.92 }));
    doc.addImage(sah.stempel.data, 'PNG', tx - 12, y + 5 + ruang / 2 - sh / 2 + 0.5, sd, sh, 'stempel-sekolah', 'FAST');
    if (GS) doc.setGState(new GS({ opacity: 1 }));
  }
  const yNama = y + 5 + ruang;
  doc.setFont('helvetica', 'bold').text(s.sekolah.kepsek || '(......................)', tx, yNama);
  const nw = Math.min(doc.getTextWidth(s.sekolah.kepsek || '(......................)'), 55);
  doc.setLineWidth(0.25).line(tx, yNama + 1, tx + nw, yNama + 1);
  if (s.sekolah.kepsekNiy) doc.setFont('helvetica', 'normal').setFontSize(7.5).text(`NIY. ${s.sekolah.kepsekNiy}`, tx, yNama + 5);
  y = yNama + 10;

  // Catatan
  doc.setFontSize(7.6).setFont('helvetica', 'normal');
  const baris = CATATAN.map((c) => doc.splitTextToSize(c, lebar - 16) as string[]);
  const tinggiCat = 9 + baris.reduce((a, b) => a + b.length * 3.4 + 1.2, 0);
  const yc = y + tinggiCat > H - 12 ? (doc.addPage(), 16) : y;
  doc.setFillColor(250, 247, 238).setDrawColor(230, 220, 190).roundedRect(L, yc, lebar, tinggiCat, 2, 2, 'FD');
  doc.setTextColor(120, 90, 20).setFont('helvetica', 'bold').setFontSize(8).text('CATATAN', L + 5, yc + 5.5);
  doc.setTextColor(60).setFont('helvetica', 'normal').setFontSize(7.6);
  baris.reduce((cy, b, i) => {
    doc.text(`${i + 1}.`, L + 5, cy);
    doc.text(b, L + 10, cy);
    return cy + b.length * 3.4 + 1.2;
  }, yc + 10);

  const status = slip.riwayat?.filter((h) => /Disetujui|Ditransfer/.test(h.aksi)).map((h) => `${h.aksi} (${h.by}, ${new Date(h.at).toLocaleDateString('id-ID')})`).join(' · ');
  doc.setTextColor(150).setFontSize(6.8).text(`Dokumen ini dibuat oleh SIM Pegawai.${status ? ` ${status}` : ''}`, L, H - 8, { maxWidth: lebar });
  doc.setTextColor(0).setDrawColor(0);
}

export async function unduhSlip(slips: Slip[], s: Settings, filename: string) {
  const [logo, sah, fontKop] = await Promise.all([muatLogo(), muatPengesahan(), muatFontKop()]);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const huruf = pasangFontKop(doc, fontKop);
  slips.forEach((slip, i) => {
    if (i > 0) doc.addPage();
    tulisSlip(doc, slip, s, logo, sah, huruf);
  });
  doc.save(filename);
}
