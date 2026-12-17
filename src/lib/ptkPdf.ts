import { jsPDF } from 'jspdf';
import autoTable, { type RowInput } from 'jspdf-autotable';
import type { Settings } from '../shared/model';
import {
  BAGIAN_PTK, indikatorPtk, isianUntuk, masaKerja, namaBergelar, pendidikanTerakhir, riwayatUntuk, samarkan, usia,
  type Isian, type PtkLengkap,
} from '../shared/ptk';
import { kop, muatFontKop, muatLogo, muatPengesahan, pasangFontKop, type Pengesahan } from './slipPdf';

const BRAND: [number, number, number] = [51, 71, 92];
const BRAND_MUDA: [number, number, number] = [234, 239, 245];
const ABU: [number, number, number] = [100, 116, 139];
const L = 14;

const tgl = (iso?: string | null) =>
  iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : iso || '';

/** Nilai isian siap cetak: tanggal dibaca, jenis kelamin ditulis lengkap, data sensitif disamarkan bila diminta. */
function nilai(i: Isian, v: string | undefined, utuh: boolean): string {
  if (!v) return '-';
  if (i.sensitif && !utuh) return samarkan(v);
  if (i.jenis === 'date') return tgl(v);
  if (i.key === 'jenisKelamin') return v === 'L' ? 'Laki-laki' : v === 'P' ? 'Perempuan' : v;
  return v;
}

const namaBerkas = (nama: string) => nama.replace(/[^\p{L}\p{N} ]+/gu, '').trim().replace(/\s+/g, '_') || 'pegawai';

async function siapkan() {
  const [logo, sah, fontKop] = await Promise.all([muatLogo(), muatPengesahan(), muatFontKop()]);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const huruf = pasangFontKop(doc, fontKop);
  return { doc, logo, sah, huruf };
}

function judul(doc: jsPDF, teks: string, sub: string, y: number) {
  const W = doc.internal.pageSize.getWidth();
  doc.setTextColor(0).setFont('helvetica', 'bold').setFontSize(13).text(teks, W / 2, y, { align: 'center' });
  doc.setFont('helvetica', 'normal').setFontSize(8.5).setTextColor(...ABU).text(sub, W / 2, y + 5, { align: 'center' });
  doc.setTextColor(0);
}

function pasFoto(doc: jsPDF, foto: string, x: number, y: number) {
  const w = 30, h = 40;
  if (foto) {
    try {
      doc.addImage(foto, 'JPEG', x, y, w, h, undefined, 'FAST');
    } catch {
      /* foto rusak: kotak kosong */
    }
  } else {
    doc.setTextColor(...ABU).setFont('helvetica', 'normal').setFontSize(7.5).text('Pas foto 3x4', x + w / 2, y + h / 2, { align: 'center' });
    doc.setTextColor(0);
  }
  doc.setDrawColor(190).setLineWidth(0.25).rect(x, y, w, h);
}

/** Pita judul bagian */
function pita(doc: jsPDF, teks: string, y: number): number {
  const H = doc.internal.pageSize.getHeight();
  const W = doc.internal.pageSize.getWidth();
  if (y > H - 30) {
    doc.addPage();
    y = 16;
  }
  doc.setFillColor(...BRAND).rect(L, y, W - 2 * L, 6.2, 'F');
  doc.setTextColor(255).setFont('helvetica', 'bold').setFontSize(8.8).text(teks.toUpperCase(), L + 2.5, y + 4.3);
  doc.setTextColor(0);
  return y + 6.2;
}

const gayaKv = {
  theme: 'plain' as const,
  styles: { fontSize: 8.2, cellPadding: { top: 1, bottom: 1, left: 2.5, right: 2 }, textColor: 25, overflow: 'linebreak' as const },
  columnStyles: { 0: { cellWidth: 48, textColor: ABU }, 1: { cellWidth: 'auto' as const } },
  alternateRowStyles: { fillColor: [248, 250, 252] as [number, number, number] },
};
const gayaTabel = {
  theme: 'grid' as const,
  styles: { fontSize: 7.6, cellPadding: 1.4, textColor: 25, lineColor: [215, 222, 230] as [number, number, number], lineWidth: 0.15, overflow: 'linebreak' as const },
  headStyles: { fillColor: BRAND_MUDA, textColor: BRAND, fontStyle: 'bold' as const },
};

const gayaRapat = { ...gayaTabel, styles: { ...gayaTabel.styles, fontSize: 7.4, cellPadding: 1 } };

const akhirY = (doc: jsPDF) => (doc as any).lastAutoTable.finalY as number;

function kv(doc: jsPDF, rows: [string, string][], y: number, kanan = L, rapat = false) {
  const styles = rapat ? { ...gayaKv.styles, fontSize: 7.9, cellPadding: { top: 0.65, bottom: 0.65, left: 2.5, right: 2 } } : gayaKv.styles;
  autoTable(doc, { startY: y, margin: { left: L, right: kanan }, body: rows, ...gayaKv, styles });
  return akhirY(doc);
}

/** Baris tanda tangan: pegawai di kanan; Kepala Sekolah di kiri (ttd + stempel hanya bila data sudah dikunci). */
function tandaTangan(doc: jsPDF, p: PtkLengkap, s: Settings, sah: Pengesahan, tanggal: string, y: number) {
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  if (y > H - 52) {
    doc.addPage();
    y = 20;
  }
  const kx = L + 4;
  const px = W - L - 62;
  const ruang = 24;
  const sahkan = p.terkunci || p.kunciSemua;
  doc.setFont('helvetica', 'normal').setFontSize(8.5).setTextColor(20);
  doc.text(`${s.sekolah.kota}, ${tgl(tanggal)}`, px, y);
  doc.text('Mengetahui,', kx, y + 5);
  doc.text('Kepala Sekolah,', kx, y + 9.5);
  doc.text('Yang bersangkutan,', px, y + 9.5);
  const yb = y + 9.5;
  if (sahkan && sah.ttd) {
    const tw = 29;
    const th = (tw * sah.ttd.h) / sah.ttd.w;
    doc.addImage(sah.ttd.data, 'PNG', kx + 9, yb + ruang / 2 - th / 2, tw, th, 'ttd-kepsek', 'FAST');
  }
  if (sahkan && sah.stempel) {
    const sd = 26;
    const sh = (sd * sah.stempel.h) / sah.stempel.w;
    const GS = (doc as any).GState;
    if (GS) doc.setGState(new GS({ opacity: 0.92 }));
    doc.addImage(sah.stempel.data, 'PNG', kx - 6, yb + ruang / 2 - sh / 2 + 0.5, sd, sh, 'stempel-sekolah', 'FAST');
    if (GS) doc.setGState(new GS({ opacity: 1 }));
  }
  const yn = yb + ruang;
  const kepsek = s.sekolah.kepsek || '(......................)';
  doc.setFont('helvetica', 'bold').text(kepsek, kx, yn);
  doc.setLineWidth(0.25).line(kx, yn + 1, kx + Math.min(doc.getTextWidth(kepsek), 62), yn + 1);
  if (s.sekolah.kepsekNiy) doc.setFont('helvetica', 'normal').setFontSize(7.5).text(`NIY. ${s.sekolah.kepsekNiy}`, kx, yn + 5);
  const nama = namaBergelar(p.inti.nama, p.data);
  doc.setFont('helvetica', 'bold').setFontSize(8.5).text(nama, px, yn, { maxWidth: 62 });
  doc.line(px, yn + 1, px + Math.min(doc.getTextWidth(nama), 62), yn + 1);
  if (p.inti.niy) doc.setFont('helvetica', 'normal').setFontSize(7.5).text(`NIY. ${p.inti.niy}`, px, yn + 5);
  return yn + 10;
}

function kaki(doc: jsPDF, teks: string) {
  const n = doc.getNumberOfPages();
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  for (let i = 1; i <= n; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal').setFontSize(6.8).setTextColor(150);
    doc.text(teks, L, H - 8, { maxWidth: W - 2 * L - 20 });
    doc.text(`Hal. ${i}/${n}`, W - L, H - 8, { align: 'right' });
  }
  doc.setTextColor(0);
}

function statusData(p: PtkLengkap) {
  const kunci = p.terkunci || p.kunciSemua;
  return kunci ? `Data telah dikunci${p.terkunci && p.dikunciOleh ? ` oleh ${p.dikunciOleh}` : ' Kepala Sekolah'}.` : 'Data belum dikunci (masih dapat diperbarui pegawai).';
}

/** PDF Daftar Riwayat Hidup lengkap (seluruh isian Data PTK + riwayat + pembelajaran). */
export async function unduhCvPtk(p: PtkLengkap, s: Settings, tanggal: string, utuh: boolean) {
  const { doc, logo, sah, huruf } = await siapkan();
  const W = doc.internal.pageSize.getWidth();
  const d = p.data;
  const jenis = p.inti.jenis;

  kop(doc, logo, sah, huruf);
  judul(doc, 'DAFTAR RIWAYAT HIDUP', `Data ${jenis === 'tendik' ? 'Tenaga Kependidikan' : 'Pendidik'} · ${s.sekolah.nama}`, 47);
  pasFoto(doc, p.foto, W - L - 30, 56);

  // Ringkas di samping foto
  const nama = namaBergelar(p.inti.nama, d);
  const atas: [string, string][] = [
    ['Nama lengkap', nama],
    ['Jabatan', p.inti.jabatan || (jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru')],
    ['Status kepegawaian', `${p.inti.statusPegawai}${p.inti.statusInduk ? ` (${p.inti.statusInduk})` : ''}`],
    ['NIY', p.inti.niy || '-'],
    ['Tugas tambahan', p.inti.tugasTambahan || '-'],
    ['TMT di sekolah ini', tgl(p.inti.tmt) || '-'],
    ['Masa kerja', masaKerja(d.isian.tmtPengangkatan || p.inti.tmt, tanggal) || '-'],
    ['Email', p.inti.email || d.isian.emailPribadi || '-'],
  ];
  let y = kv(doc, atas, 56, 30 + L + 4);
  y = Math.max(y, 98) + 3;

  const huruf2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let no = 0;
  for (const b of BAGIAN_PTK) {
    const rows = isianUntuk(jenis, b)
      .filter((i) => !(i.key === 'gelarDepan' || i.key === 'gelarBelakang'))
      .map((i) => [i.label, nilai(i, d.isian[i.key], utuh)] as [string, string]);
    if (b.key === 'identitas') {
      const u = usia(d.isian.tanggalLahir, tanggal);
      if (u !== null) rows.splice(rows.findIndex((r) => r[0].startsWith('Tanggal lahir')) + 1, 0, ['Usia', `${u} tahun`]);
    }
    if (b.key === 'kompetensi') {
      const pt = pendidikanTerakhir(d);
      rows.unshift(['Pendidikan terakhir', pt ? `${pt.jenjang} ${pt.prodi || ''}`.trim() + (pt.satuan ? `, ${pt.satuan}` : '') : '-']);
    }
    y = pita(doc, `${huruf2[no++]}. ${b.label}`, y);
    y = kv(doc, rows, y) + 3;
  }

  for (const r of riwayatUntuk(jenis)) {
    const rows = d.riwayat[r.key] || [];
    y = pita(doc, `${huruf2[no++]}. ${r.label}`, y);
    if (!rows.length) {
      doc.setFont('helvetica', 'italic').setFontSize(7.8).setTextColor(...ABU).text('Belum ada data.', L + 2.5, y + 4.5);
      doc.setTextColor(0);
      y += 9;
      continue;
    }
    const total = r.kolom.reduce((a, k) => a + (k.w || 15), 0) + 6;
    const lebar = W - 2 * L;
    const colStyles: Record<number, { cellWidth: number }> = { 0: { cellWidth: (6 / total) * lebar } };
    r.kolom.forEach((k, i) => { colStyles[i + 1] = { cellWidth: ((k.w || 15) / total) * lebar }; });
    autoTable(doc, {
      startY: y,
      margin: { left: L, right: L },
      head: [['No', ...r.kolom.map((k) => k.label)]],
      body: rows.map((row, i) => [String(i + 1), ...r.kolom.map((k) => (k.jenis === 'date' ? tgl(row[k.key]) : row[k.key]) || '-')]) as RowInput[],
      columnStyles: colStyles,
      ...gayaTabel,
    });
    y = akhirY(doc) + 3;
  }

  if (jenis === 'guru') {
    y = pita(doc, `${huruf2[no++]}. Pembelajaran semester ini`, y);
    if (p.pembelajaran.length) {
      const jp = p.pembelajaran.reduce((a, b) => a + b.jp, 0);
      autoTable(doc, {
        startY: y,
        margin: { left: L, right: L },
        head: [['No', 'Mata pelajaran', 'Kelas', 'JP/minggu']],
        body: p.pembelajaran.map((m, i) => [String(i + 1), m.mapel, m.kelas.join(', '), String(m.jp)]),
        foot: [['', 'Jumlah', '', String(jp)]],
        footStyles: { fillColor: BRAND_MUDA, textColor: 20, fontStyle: 'bold' },
        columnStyles: { 0: { cellWidth: 9 }, 3: { cellWidth: 22, halign: 'right' } },
        ...gayaTabel,
      });
      y = akhirY(doc) + 3;
    } else {
      doc.setFont('helvetica', 'italic').setFontSize(7.8).setTextColor(...ABU).text('Belum ada jadwal mengajar.', L + 2.5, y + 4.5);
      doc.setTextColor(0);
      y += 9;
    }
  }

  doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(40);
  const pernyataan = 'Daftar riwayat hidup ini saya buat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.';
  if (y > doc.internal.pageSize.getHeight() - 60) {
    doc.addPage();
    y = 20;
  }
  doc.text(pernyataan, L, y + 4, { maxWidth: W - 2 * L });
  tandaTangan(doc, p, s, sah, tanggal, y + 12);

  kaki(doc, `Dibuat dari Data PTK SIM Pegawai ${s.sekolah.nama}, ${tgl(tanggal)}. ${statusData(p)}${utuh ? '' : ' Nomor identitas disamarkan.'}`);
  doc.save(`Riwayat_Hidup_${namaBerkas(p.inti.nama)}.pdf`);
}

/** PDF ringkasan satu halaman bergaya Info GTK. */
export async function unduhRingkasanPtk(p: PtkLengkap, s: Settings, tanggal: string, utuh: boolean) {
  const { doc, logo, sah, huruf } = await siapkan();
  const W = doc.internal.pageSize.getWidth();
  const d = p.data;
  const i = d.isian;
  const jenis = p.inti.jenis;
  const sens = (v?: string) => (v ? (utuh ? v : samarkan(v)) : '-');

  kop(doc, logo, sah, huruf);
  judul(doc, 'RINGKASAN INFO GTK', `Keadaan data per ${tgl(tanggal)} · ${s.sekolah.nama}`, 47);
  pasFoto(doc, p.foto, W - L - 30, 56);

  const ttl = [i.tempatLahir, tgl(i.tanggalLahir)].filter(Boolean).join(', ');
  const u = usia(i.tanggalLahir, tanggal);
  let y = kv(doc, [
    ['Nama', namaBergelar(p.inti.nama, d)],
    ['NIK', sens(i.nik)],
    ['NUPTK', i.nuptk || '-'],
    ['NIY / NIP', [p.inti.niy, i.nip].filter(Boolean).join(' / ') || '-'],
    ['Jenis kelamin', i.jenisKelamin === 'L' ? 'Laki-laki' : i.jenisKelamin === 'P' ? 'Perempuan' : '-'],
    ['Tempat, tanggal lahir', ttl ? `${ttl}${u !== null ? ` (${u} tahun)` : ''}` : '-'],
    ['Nama ibu kandung', i.namaIbu || '-'],
    ['Jenis PTK', i.jenisPtk || (jenis === 'tendik' ? 'Tenaga kependidikan' : 'Guru')],
  ], 56, 30 + L + 4, true);
  y = Math.max(y, 98) + 2.5;

  y = pita(doc, 'Kepegawaian', y);
  y = kv(doc, [
    ['Status kepegawaian', `${p.inti.statusPegawai}${p.inti.statusInduk ? ` (${p.inti.statusInduk})` : ''}`],
    ['Jabatan / tugas tambahan', [p.inti.jabatan, p.inti.tugasTambahan].filter(Boolean).join(' / ') || '-'],
    ['SK pengangkatan', [i.skPengangkatan, tgl(i.tglSkPengangkatan)].filter(Boolean).join(', ') || '-'],
    ['TMT pengangkatan', tgl(i.tmtPengangkatan || p.inti.tmt) || '-'],
    ['Masa kerja', masaKerja(i.tmtPengangkatan || p.inti.tmt, tanggal) || '-'],
    ['Lembaga pengangkat / sumber gaji', [i.lembagaPengangkat, i.sumberGaji].filter(Boolean).join(' / ') || '-'],
    ['Pangkat/golongan', i.pangkatGolongan || '-'],
    ['NPWP', sens(i.npwp)],
  ], y, L, true) + 2.5;

  const pt = pendidikanTerakhir(d);
  const serts = d.riwayat.sertifikasi || [];
  const serdik = serts.find((x) => x.jenis === 'Sertifikat Pendidik');
  y = pita(doc, 'Kualifikasi & sertifikasi', y);
  y = kv(doc, [
    ['Kualifikasi akademik', pt ? `${pt.jenjang} ${pt.prodi || ''}`.trim() + (pt.satuan ? `, ${pt.satuan}` : '') + (pt.tahunLulus ? ` (${pt.tahunLulus})` : '') : '-'],
    ...(jenis === 'guru' ? [
      ['Sertifikat pendidik', serdik ? `${serdik.bidang || '-'}${serdik.tahun ? `, ${serdik.tahun}` : ''}${serdik.nomor ? `, No. ${serdik.nomor}` : ''}` : 'Belum'] as [string, string],
      ['NRG', i.nrg || '-'] as [string, string],
      ['Bidang studi', i.bidangStudi || '-'] as [string, string],
    ] : []),
    ['Sertifikat lain', serts.filter((x) => x !== serdik).map((x) => `${x.bidang || x.jenis}${x.tahun ? ` (${x.tahun})` : ''}`).join('; ') || '-'],
    ['Diklat tercatat', `${(d.riwayat.diklat || []).length} kegiatan`],
  ], y, L, true) + 2.5;

  if (jenis === 'guru') {
    const jp = p.pembelajaran.reduce((a, b) => a + b.jp, 0);
    y = pita(doc, `Pembelajaran (${jp} JP per minggu)`, y);
    if (p.pembelajaran.length) {
      autoTable(doc, {
        startY: y,
        margin: { left: L, right: L },
        head: [['Mata pelajaran', 'Kelas', 'JP/minggu']],
        body: p.pembelajaran.map((m) => [m.mapel, m.kelas.join(', '), String(m.jp)]),
        columnStyles: { 2: { cellWidth: 22, halign: 'right' } },
        ...gayaRapat,
      });
      y = akhirY(doc) + 3;
    } else {
      doc.setFont('helvetica', 'italic').setFontSize(7.8).setTextColor(...ABU).text('Belum ada jadwal mengajar.', L + 2.5, y + 4.5);
      doc.setTextColor(0);
      y += 9;
    }
  }

  y = pita(doc, 'Indikator kelengkapan data', y);
  const label = { sesuai: 'Sesuai', perlu: 'Perlu dilengkapi', info: 'Catatan' };
  autoTable(doc, {
    startY: y,
    margin: { left: L, right: L },
    head: [['Indikator', 'Status', 'Keterangan']],
    body: indikatorPtk(p, tanggal).map((x) => [x.label, label[x.status], x.ket]),
    columnStyles: { 0: { cellWidth: 44 }, 1: { cellWidth: 28, fontStyle: 'bold' } },
    didParseCell: (c) => {
      if (c.section === 'body' && c.column.index === 1) {
        const v = String(c.cell.raw);
        c.cell.styles.textColor = v === 'Sesuai' ? [4, 120, 87] : v === 'Perlu dilengkapi' ? [180, 83, 9] : [3, 105, 161];
      }
    },
    ...gayaRapat,
  });
  y = akhirY(doc) + 4;
  doc.setFont('helvetica', 'italic').setFontSize(7.2).setTextColor(...ABU);
  doc.text('Ringkasan ini disusun dari Data PTK di SIM Pegawai sekolah sebagai bahan pemutakhiran Dapodik. Bukan hasil validasi resmi Info GTK Kemendikdasmen.', L, y, { maxWidth: W - 2 * L });
  doc.setTextColor(0);

  kaki(doc, `Dibuat dari Data PTK SIM Pegawai ${s.sekolah.nama}, ${tgl(tanggal)}. ${statusData(p)}`);
  doc.save(`Info_GTK_${namaBerkas(p.inti.nama)}.pdf`);
}
