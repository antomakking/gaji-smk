-- =============================================================================
-- SIM Pegawai — SMK IT Ibnul Qayyim (Kinerja, Kehadiran & Penggajian)
-- Berjalan di proyek Supabase YANG SAMA dengan SIM Sarpras.
--
-- Pembagian data antar aplikasi:
--   sarpras_users   → akun login BERSAMA (email & kata sandi sama di kedua aplikasi).
--                     Peran khusus aplikasi SDM disimpan di kolom data->>'sdmRole'.
--   sarpras_stores  → data SIM Sarpras; dibaca (read-only) oleh aplikasi SDM.
--   sdm_*           → data milik aplikasi SDM; dapat dibaca SIM Sarpras.
--
-- Dijalankan otomatis oleh server saat pertama terhubung; aman dijalankan ulang.
-- Keamanan: RLS aktif tanpa policy (sama dengan SIM Sarpras) sehingga kunci
-- publik Supabase tidak bisa membaca data. Hanya server aplikasi yang mengakses.
-- =============================================================================

-- Tabel akun bersama (sudah dibuat SIM Sarpras; dibuat di sini hanya bila belum ada).
create table if not exists sarpras_users (
  id text primary key,
  email text not null unique,
  name text not null,
  role text not null,
  status text not null default 'Aktif',
  password_hash text not null,
  default_password boolean not null default false,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create table if not exists sarpras_stores (
  key text primary key,
  value jsonb,
  version integer not null default 1,
  updated_at timestamptz not null default now(),
  updated_by text
);

create table if not exists sdm_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);

create table if not exists sdm_pegawai (
  id text primary key,
  user_id text unique,                 -- tautan ke sarpras_users.id (akun login)
  nama text not null,
  jenis text not null default 'guru',  -- guru | tendik
  status_pegawai text not null default 'GTY', -- GTY | GTT | PTY | PTT
  status_induk text not null default 'Induk', -- Induk | Non Induk
  jabatan text not null default '',
  tugas_tambahan text not null default '',
  pendidikan text not null default 'S1',
  jurusan text not null default '',
  tmt date,
  niy text not null default '',
  nip text not null default '',
  nuptk text not null default '',
  nik text not null default '',
  jenis_kelamin text not null default '',
  tempat_lahir text not null default '',
  tanggal_lahir date,
  email text not null default '',
  no_hp text not null default '',
  bank text not null default '',
  no_rekening text not null default '',
  atas_nama_rekening text not null default '',
  npwp text not null default '',
  komponen jsonb not null default '{}'::jsonb, -- komponen gaji tetap
  aktif boolean not null default true,
  urutan integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists sdm_kehadiran (
  id text primary key,
  pegawai_id text not null references sdm_pegawai(id) on delete cascade,
  tanggal date not null,
  status text not null,                -- H T DL S I C A L
  jam_masuk text not null default '',
  jam_pulang text not null default '',
  menit_terlambat integer not null default 0,
  jp_mengajar numeric not null default 0,
  jam_lembur numeric not null default 0,
  metode text not null default 'admin', -- admin | mandiri | izin
  keterangan text not null default '',
  dicatat_oleh text not null default '',
  updated_at timestamptz not null default now(),
  unique (pegawai_id, tanggal)
);
create index if not exists sdm_kehadiran_tanggal_idx on sdm_kehadiran (tanggal);
-- Udzur syar'i atas keterlambatan: '' | DIAJUKAN | DITERIMA | DITOLAK (DITERIMA = tidak dipotong)
alter table sdm_kehadiran add column if not exists udzur text not null default '';
alter table sdm_kehadiran add column if not exists alasan_udzur text not null default '';
alter table sdm_kehadiran add column if not exists udzur_oleh text not null default '';
-- Pernyataan kerapian saat absen masuk mandiri: '' (tidak diisi) | YA | TIDAK
alter table sdm_kehadiran add column if not exists pakaian_rapi text not null default '';
alter table sdm_kehadiran add column if not exists alasan_pakaian text not null default '';
-- Pernyataan saat absen pulang mandiri: tadarus (YA/TIDAK + jumlah halaman/lembar) dan kerapian area kerja
alter table sdm_kehadiran add column if not exists tadarus text not null default '';
alter table sdm_kehadiran add column if not exists tadarus_jumlah numeric not null default 0;
alter table sdm_kehadiran add column if not exists tadarus_satuan text not null default '';
alter table sdm_kehadiran add column if not exists alasan_tadarus text not null default '';
alter table sdm_kehadiran add column if not exists area_rapi text not null default '';
alter table sdm_kehadiran add column if not exists alasan_area text not null default '';

create table if not exists sdm_izin (
  id text primary key,
  pegawai_id text not null references sdm_pegawai(id) on delete cascade,
  jenis text not null,                 -- S I C DL
  tanggal_mulai date not null,
  tanggal_selesai date not null,
  alasan text not null default '',
  status text not null default 'DIAJUKAN', -- DIAJUKAN | DISETUJUI | DITOLAK
  diputuskan_oleh text not null default '',
  diputuskan_at timestamptz,
  catatan text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists sdm_infal (
  id text primary key,
  tanggal date not null,
  guru_absen_id text not null references sdm_pegawai(id) on delete cascade,
  guru_pengganti_id text not null references sdm_pegawai(id) on delete cascade,
  kelas text not null default '',
  mapel text not null default '',
  jumlah_jp numeric not null default 0,
  alasan text not null default '',
  dicatat_oleh text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists sdm_infal_tanggal_idx on sdm_infal (tanggal);
alter table sdm_infal add column if not exists jam text not null default '';   -- mis. "07:40-08:20"

-- Jadwal mengajar (diimpor dari Google Sheets "Jadwal SMK TP …"); satu baris = satu kelas pada satu jam.
create table if not exists sdm_jadwal (
  id text primary key,
  hari integer not null,               -- 1 = Senin … 6 = Sabtu
  urut integer not null default 0,
  jam_ke text not null default '',     -- kosong untuk kegiatan (Adab, Dzikir Pagi, …)
  jam_mulai text not null,
  jam_selesai text not null,
  kelas text not null,
  mapel text not null default '',
  kode text not null default '',
  pegawai_id text references sdm_pegawai(id) on delete set null
);
create index if not exists sdm_jadwal_hari_idx on sdm_jadwal (hari, jam_mulai);
create index if not exists sdm_jadwal_pegawai_idx on sdm_jadwal (pegawai_id);

create table if not exists sdm_penilaian (
  id text primary key,
  pegawai_id text not null references sdm_pegawai(id) on delete cascade,
  periode text not null,               -- mis. "2026/2027 Ganjil"
  jenis text not null,                 -- mandiri | atasan
  penilai_id text not null default '',
  penilai_nama text not null default '',
  skor jsonb not null default '{}'::jsonb,
  nilai numeric not null default 0,
  kekuatan text not null default '',
  pengembangan text not null default '',
  rencana_tindak_lanjut text not null default '',
  status text not null default 'DRAF', -- DRAF | FINAL
  updated_at timestamptz not null default now(),
  unique (pegawai_id, periode, jenis)
);

create table if not exists sdm_slip (
  id text primary key,
  periode text not null,               -- YYYY-MM
  pegawai_id text not null references sdm_pegawai(id) on delete cascade,
  rincian jsonb not null,              -- seluruh komponen & dasar perhitungan
  penyesuaian jsonb not null default '{}'::jsonb, -- input manual per periode
  total_penerimaan numeric not null default 0,
  total_potongan numeric not null default 0,
  gaji_bersih numeric not null default 0,
  status text not null default 'DRAF', -- DRAF | DIAJUKAN | DISETUJUI_KEPSEK | DISETUJUI | DITRANSFER | DITOLAK
  riwayat jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (periode, pegawai_id)
);

create table if not exists sdm_sessions (
  token text primary key,
  user_id text not null,
  expires_at timestamptz not null
);
create index if not exists sdm_sessions_user_idx on sdm_sessions (user_id);

create table if not exists sdm_logs (
  id bigint generated always as identity primary key,
  time timestamptz not null default now(),
  user_id text,
  user_name text not null,
  role text not null,
  menu text not null,
  action text not null,
  target text not null,
  details text not null default ''
);
create index if not exists sdm_logs_time_idx on sdm_logs (time desc);

-- Saran & masukan pengembangan aplikasi dari pegawai; hanya dibaca Kepala Sekolah (dan Admin SDM) lewat server.
create table if not exists sdm_saran (
  id text primary key,
  user_id text not null,
  nama text not null,
  peran text not null default '',
  kategori text not null default 'saran',  -- saran | masalah | lainnya
  isi text not null,
  status text not null default 'BARU',     -- BARU | DIBACA | DITINDAKLANJUTI
  tanggapan text not null default '',
  ditanggapi_oleh text not null default '',
  ditanggapi_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists sdm_saran_user_idx on sdm_saran (user_id, created_at desc);

-- Info resmi untuk guru (menu Info Kemendikdasmen): dibaca otomatis dari situs Kemendikdasmen, situs Direktorat SMK,
-- dan Instagram resmi (API Meta), atau ditambahkan Kepala Sekolah. Selalu menautkan ke sumber asli.
create table if not exists sdm_info (
  id text primary key,
  sumber text not null,                    -- kemendikdasmen | ditsmk | instagram | manual
  akun text not null default '',           -- akun Instagram / nama sumber manual
  kategori text not null,                  -- pengumuman | berita | pelatihan | lainnya
  judul text not null,
  ringkasan text not null default '',
  url text not null unique,
  terbit_at timestamptz,
  tampil boolean not null default true,    -- false: berita tidak terkait guru/SMK, atau disembunyikan Kepala Sekolah
  dibuat_oleh text not null default '',    -- kosong = otomatis
  created_at timestamptz not null default now()
);
create index if not exists sdm_info_terbit_idx on sdm_info (tampil, terbit_at desc nulls last);

-- Progres menonton menu Kajian IQIS TV (satu baris per akun per video); hanya dibaca Kepala Sekolah lewat server.
-- segmen: potongan 5 detik ('1' = sudah diputar); lompat: jumlah lompatan maju > 15 detik.
create table if not exists sdm_kajian_tonton (
  user_id text not null,
  video_id text not null,
  kategori text not null default '',
  durasi integer not null default 0,
  segmen text not null default '',
  posisi_terjauh integer not null default 0,
  lompat integer not null default 0,
  dibuka integer not null default 0,
  pertama_at timestamptz not null default now(),
  terakhir_at timestamptz not null default now(),
  primary key (user_id, video_id)
);

-- Progres menu Belajar Bahasa (Arab & Inggris): satu baris per akun per bahasa per ungkapan.
-- frasa_id = id ungkapan di src/shared/bahasa.ts; benar/salah = jawaban kuis. Hanya dibaca lewat server.
create table if not exists sdm_bahasa_progres (
  user_id text not null,
  bahasa text not null,                    -- ar | en
  frasa_id text not null,
  hafal boolean not null default false,
  benar integer not null default 0,
  salah integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, bahasa, frasa_id)
);

-- Progres menu Belajar Guru (model PPG): satu baris per akun per sesi/tes. Hanya dibaca lewat server.
-- kunci: 's:<id sesi>' (selesai = sesi tuntas, jawaban = isian tugas) | 't:<id topik>' (nilai = tes terbaik, percobaan).
-- id sesi/topik = src/shared/ppg.
create table if not exists sdm_ppg_progres (
  user_id text not null,
  kunci text not null,
  selesai boolean not null default false,
  nilai integer not null default 0,
  percobaan integer not null default 0,
  jawaban jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, kunci)
);

-- SOP Sekolah (menu SOP): ditulis Kepala Sekolah mengikuti TEMPLATE SOP sekolah. Pegawai hanya melihat yang BERLAKU.
-- isi: { tujuan, ruangLingkup, definisi, peran, prinsip, ketentuan }; langkah: [{ kegiatan, pelaksana, waktu, output }].
create table if not exists sdm_sop (
  id text primary key,
  nomor text not null default '',          -- No. dokumen, mis. 001/SOP/SMKIT-IQM/X/2026
  judul text not null,
  bidang text not null default 'umum',     -- kurikulum | kesiswaan | sdm | sarpras | humas | keuangan | tu | umum
  status text not null default 'DRAF',     -- BERLAKU | DRAF
  tanggal_terbit date,
  revisi text not null default '00',
  isi jsonb not null default '{}'::jsonb,
  langkah jsonb not null default '[]'::jsonb,
  dokumen_terkait text not null default '',
  url text not null default '',            -- tautan dokumen asli (Google Drive/PDF), opsional
  urutan integer not null default 0,
  dibuat_oleh text not null default '',
  diubah_oleh text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Tanggapan pegawai atas SOP: SETUJU/PERBAIKAN untuk SOP berstatus DRAF (satu tanggapan per pegawai per SOP),
-- REVISI untuk usulan revisi SOP yang sudah BERLAKU. Isinya hanya dibaca Kepala Sekolah (dan Admin SDM) lewat server.
create table if not exists sdm_sop_masukan (
  id text primary key,
  sop_id text not null,
  user_id text not null,
  nama text not null,
  peran text not null default '',
  jenis text not null,                     -- SETUJU | PERBAIKAN | REVISI
  isi text not null default '',
  status text not null default 'BARU',     -- BARU | DIBACA (dibaca Kepala Sekolah)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists sdm_sop_masukan_sop_idx on sdm_sop_masukan (sop_id, created_at desc);

-- Data PTK (menu Data PTK): satu baris per pegawai. data = { isian: {...}, riwayat: { pendidikan: [...], ... } } (src/shared/ptk.ts).
-- NIK, NUPTK, NIP, jenis kelamin, tempat/tanggal lahir, HP, NPWP tetap di kolom sdm_pegawai. Hanya dibaca lewat server:
-- pegawai itu sendiri, Kepala Sekolah, dan Admin SDM. terkunci = dikunci Kepala Sekolah (pegawai hanya bisa melihat).
create table if not exists sdm_ptk (
  pegawai_id text primary key references sdm_pegawai(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  foto text not null default '',           -- pas foto (data URL JPEG kecil)
  terkunci boolean not null default false,
  dikunci_oleh text not null default '',
  dikunci_at timestamptz,
  diubah_oleh text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Ringkasan pegawai untuk dibaca SIM Sarpras (tanpa data gaji & data pribadi sensitif).
create or replace view sdm_v_pegawai_ringkas with (security_invoker = true) as
  select p.id, p.user_id, p.nama, p.jenis, p.status_pegawai, p.jabatan, p.tugas_tambahan, p.niy, p.email, p.no_hp, p.aktif
  from sdm_pegawai p;

alter table sdm_settings enable row level security;
alter table sdm_pegawai enable row level security;
alter table sdm_kehadiran enable row level security;
alter table sdm_izin enable row level security;
alter table sdm_infal enable row level security;
alter table sdm_penilaian enable row level security;
alter table sdm_slip enable row level security;
alter table sdm_sessions enable row level security;
alter table sdm_logs enable row level security;
alter table sdm_jadwal enable row level security;
alter table sdm_saran enable row level security;
alter table sdm_info enable row level security;
alter table sdm_kajian_tonton enable row level security;
alter table sdm_bahasa_progres enable row level security;
alter table sdm_ppg_progres enable row level security;
alter table sdm_sop enable row level security;
alter table sdm_sop_masukan enable row level security;
alter table sdm_ptk enable row level security;
alter table sarpras_users enable row level security;
alter table sarpras_stores enable row level security;
