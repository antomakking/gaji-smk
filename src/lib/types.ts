import type { Komponen, Settings, Kehadiran, RekapHadir, Predikat } from '../shared/model';
import type { SdmRole } from '../shared/roles';

export interface User {
  id: string;
  name: string;
  email: string;
  role: SdmRole;
  sarprasRole: string;
  defaultPassword: boolean;
  pegawaiId: string | null;
  jenisKelamin?: string;
}

export interface Pegawai {
  id: string;
  userId: string | null;
  nama: string;
  jenis: 'guru' | 'tendik';
  jabatan: string;
  aktif: boolean;
  statusPegawai: string;
  statusInduk?: string;
  tugasTambahan?: string;
  pendidikan?: string;
  jurusan?: string;
  tmt?: string | null;
  niy?: string;
  nip?: string;
  nuptk?: string;
  jenisKelamin?: string;
  email?: string;
  noHp?: string;
  urutan?: number;
  nik?: string;
  tempatLahir?: string;
  tanggalLahir?: string | null;
  bank?: string;
  noRekening?: string;
  atasNamaRekening?: string;
  npwp?: string;
  komponen?: Komponen;
}

export interface Izin {
  id: string;
  pegawaiId: string;
  jenis: 'S' | 'I' | 'C' | 'DL';
  tanggalMulai: string;
  tanggalSelesai: string;
  alasan: string;
  status: 'DIAJUKAN' | 'DISETUJUI' | 'DITOLAK';
  diputuskanOleh: string;
  catatan: string;
  createdAt: string;
}

export interface Infal {
  id: string;
  tanggal: string;
  guruAbsenId: string;
  guruPenggantiId: string;
  kelas: string;
  mapel: string;
  jumlahJp: number;
  alasan: string;
  dicatatOleh: string;
  jam: string;
}

export interface Penilaian {
  id: string;
  pegawaiId: string;
  periode: string;
  jenis: 'mandiri' | 'atasan';
  penilaiNama: string;
  skor: Record<string, number>;
  nilai: number;
  kekuatan: string;
  pengembangan: string;
  rencanaTindakLanjut: string;
  status: 'DRAF' | 'FINAL';
  updatedAt: string;
}

export interface Slip {
  id: string;
  periode: string;
  pegawaiId: string;
  rincian: any;
  penyesuaian: Record<string, any>;
  totalPenerimaan: number;
  totalPotongan: number;
  gajiBersih: number;
  status: string;
  riwayat: { at: string; by: string; aksi: string; catatan?: string; ref?: string }[];
  updatedAt: string;
}

export type { Settings, Kehadiran, RekapHadir, Predikat };
