import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Settings } from '../shared/model';
import type { Slip } from './types';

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

function tulisSlip(doc: jsPDF, slip: Slip, s: Settings) {
  const r = slip.rincian;
  const p = r.pegawai;
  const W = doc.internal.pageSize.getWidth();
  doc.setFont('helvetica', 'bold').setFontSize(13).text(s.sekolah.nama.toUpperCase(), W / 2, 16, { align: 'center' });
  doc.setFont('helvetica', 'normal').setFontSize(8.5);
  if (s.sekolah.alamat) doc.text(s.sekolah.alamat, W / 2, 21, { align: 'center' });
  doc.setLineWidth(0.6).line(14, 24, W - 14, 24);
  doc.setFont('helvetica', 'bold').setFontSize(11.5).text(`SLIP GAJI — ${String(r.periode.label).toUpperCase()}`, W / 2, 32, { align: 'center' });
  doc.setFont('helvetica', 'normal').setFontSize(8.5).text(`Periode kehadiran ${r.periode.labelCutoff}`, W / 2, 37, { align: 'center' });

  const ident: [string, string][] = [
    ['Nama', p.nama], ['NIY', p.niy || '-'], ['Jabatan', p.jabatan || '-'], ['Status', `${p.statusPegawai} · ${p.statusInduk}`],
    ['Rekening', [p.bank, p.noRekening, p.atasNama ? `a.n. ${p.atasNama}` : ''].filter(Boolean).join(' · ') || '-'],
  ];
  const rk = r.rekap || {};
  const ident2: [string, string][] = [
    ['Hadir', `${rk.hadir ?? 0} dari ${rk.hariKerja ?? 0} hari kerja`],
    ['Terlambat', `${rk.terlambat ?? 0} kali (${rk.menitTerlambat ?? 0} mnt, dipotong ${rk.menitTerlambatDipotong ?? rk.menitTerlambat ?? 0} mnt)`],
    ['Sakit/Izin/Cuti/Alpa', `${rk.sakit ?? 0} / ${rk.izin ?? 0} / ${rk.cuti ?? 0} / ${rk.alpa ?? 0}`],
    ['JP mengajar', `${rk.jpMengajar ?? 0} JP`],
    ['Kinerja', r.kinerja ? `${r.kinerja.nilai} (${r.kinerja.predikat}, ${r.kinerja.periode})` : 'belum ada penilaian final'],
  ];
  doc.setFontSize(8.5);
  ident.forEach(([k, v], i) => { doc.text(k, 14, 46 + i * 5); doc.text(`: ${v}`, 38, 46 + i * 5, { maxWidth: 70 }); });
  ident2.forEach(([k, v], i) => { doc.text(k, 112, 46 + i * 5); doc.text(`: ${v}`, 146, 46 + i * 5); });

  const body = (rows: any[]) => rows.map((x: any) => [x.label + (x.ket ? `\n${x.ket}` : ''), rp(x.jumlah)]);
  const startY = 74;
  autoTable(doc, {
    startY, margin: { left: 14, right: W / 2 + 2 }, head: [['PENERIMAAN', '']], body: body(r.penerimaan),
    foot: [['Total penerimaan', rp(slip.totalPenerimaan)]], theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 1.4 }, headStyles: { fillColor: [70, 94, 120] }, footStyles: { fillColor: [230, 237, 244], textColor: 20 },
    columnStyles: { 1: { halign: 'right', cellWidth: 28 } },
  });
  const y1 = (doc as any).lastAutoTable.finalY;
  autoTable(doc, {
    startY, margin: { left: W / 2 + 2, right: 14 }, head: [['POTONGAN', '']],
    body: r.potongan.length ? body(r.potongan) : [['Tidak ada potongan', rp(0)]],
    foot: [['Total potongan', rp(slip.totalPotongan)]], theme: 'grid',
    styles: { fontSize: 7.8, cellPadding: 1.4 }, headStyles: { fillColor: [159, 18, 57] }, footStyles: { fillColor: [252, 231, 236], textColor: 20 },
    columnStyles: { 1: { halign: 'right', cellWidth: 28 } },
  });
  const y = Math.max(y1, (doc as any).lastAutoTable.finalY) + 6;
  doc.setFillColor(243, 246, 250).rect(14, y, W - 28, 15, 'F');
  doc.setFont('helvetica', 'bold').setFontSize(11).text('GAJI BERSIH (TAKE HOME PAY)', 18, y + 6.5);
  doc.text(rp(slip.gajiBersih), W - 18, y + 6.5, { align: 'right' });
  doc.setFont('helvetica', 'italic').setFontSize(8).text(`Terbilang: ${terbilang(slip.gajiBersih)} rupiah`, 18, y + 12);

  const ty = y + 26;
  doc.setFont('helvetica', 'normal').setFontSize(8.5);
  doc.text(`${s.sekolah.kota}, ${new Date(`${r.periode.bayar}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, W - 14, ty, { align: 'right' });
  doc.text('Bendahara,', 30, ty + 6);
  doc.text('Kepala Sekolah,', W - 60, ty + 6);
  doc.setFont('helvetica', 'bold');
  doc.text(s.sekolah.bendahara || '(......................)', 30, ty + 26);
  doc.text(s.sekolah.kepsek || '(......................)', W - 60, ty + 26);
  doc.setFont('helvetica', 'normal').setFontSize(7.5);
  if (s.sekolah.bendaharaNiy) doc.text(`NIY. ${s.sekolah.bendaharaNiy}`, 30, ty + 30);
  if (s.sekolah.kepsekNiy) doc.text(`NIY. ${s.sekolah.kepsekNiy}`, W - 60, ty + 30);
  doc.setFont('helvetica', 'bold').setFontSize(7.5).text('CATATAN', 14, ty + 40);
  doc.setFont('helvetica', 'normal');
  [
    'Memberitahukan dan atau menanyakan nominal gaji kepada sesama pegawai adalah pelanggaran kode etik pegawai di lingkungan Ibnul Qayyim Islamic School Makassar.',
    "Kedisiplinan dan kinerja kita semua sangat berpengaruh pada kemajuan lembaga dan kenaikan mukafa'ah.",
    "Semoga apa yang kita dapatkan diberkahi oleh Allah subhanahu wa ta'ala.",
  ].reduce((cy, c) => {
    const baris = doc.splitTextToSize(`- ${c}`, W - 28) as string[];
    doc.text(baris, 14, cy);
    return cy + baris.length * 3.6 + 0.8;
  }, ty + 44.5);
  const status = slip.riwayat?.filter((h) => /Disetujui|Ditransfer/.test(h.aksi)).map((h) => `${h.aksi} (${h.by}, ${new Date(h.at).toLocaleDateString('id-ID')})`).join(' · ');
  doc.setTextColor(120).setFontSize(7).text(`Dokumen dibuat oleh SIM Pegawai. ${status || ''}`, 14, doc.internal.pageSize.getHeight() - 10, { maxWidth: W - 28 });
  doc.setTextColor(0);
}

export function unduhSlip(slips: Slip[], s: Settings, filename: string) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  slips.forEach((slip, i) => {
    if (i > 0) doc.addPage();
    tulisSlip(doc, slip, s);
  });
  doc.save(filename);
}
