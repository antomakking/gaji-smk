# SIM Pegawai — SMK IT Ibnul Qayyim Makassar

> Alamat: **https://ptk.smk.iqis.sch.id** · Aplikasi saudara: **SIM Sarpras** — https://sarpras.smk.iqis.sch.id

Aplikasi manajemen pegawai (guru & tenaga kependidikan) untuk kontribusi lebih efektif dan produktif — **kehadiran, jadwal, kinerja, dan penggajian**.
Berjalan di **database Supabase yang sama dengan SIM Sarpras** — satu akun login untuk kedua aplikasi.

| Menu | Isi |
|---|---|
| **Dasbor** | Absen mandiri (jam server WITA), rekap kehadiran pribadi, nilai & rencana tindak lanjut kinerja, slip terakhir, peminjaman/laporan kerusakan dari SIM Sarpras. Pimpinan melihat kehadiran hari ini, keterlambatan, sebaran predikat kinerja, dan daftar guru yang perlu pendampingan. |
| **Kehadiran** | Lembar harian (status, jam masuk/pulang, JP mengajar, lembur), rekap per periode gaji (unduh CSV), riwayat pribadi. |
| **Izin & Cuti** | Guru mengajukan → Kepala Sekolah memutuskan → kehadiran terisi otomatis. |
| **Guru Pengganti** | Catatan infal: honor untuk pengganti, potongan untuk yang digantikan. |
| **Kinerja** | Penilaian diri + penilaian atasan per semester (instrumen guru & tendik, skor 1–4, kedisiplinan otomatis dari kehadiran), nilai akhir & predikat, rencana tindak lanjut (coaching). |
| **Penggajian** | Hitung otomatis dari kehadiran (23 s.d. 22), JP, infal, dan kinerja; penyesuaian per slip; alur Hitung (draf) → Disetujui Kepala Sekolah → Ditransfer; slip PDF & rekap transfer. |
| **Administrasi** | Data pegawai & komponen gaji, akun & peran (buat akun massal dengan kata sandi sementara), pengaturan tarif/jam kerja/kebijakan kinerja, log aktivitas. |

## Dua tampilan: desktop dan app (HP)

- **Desktop** (layar 1024 px ke atas): sidebar biru baja, sama dengan SIM Sarpras.
- **App** (HP/tablet): gaya aplikasi terinspirasi Haramain Life, dengan header gelap membulat, kartu sapaan, banner absen, grid ikon menu, dan navigasi bawah (Beranda, Kehadiran, Absen, Izin, Menu).
- Peralihan otomatis menurut lebar layar. Di halaman **Menu** pengguna bisa memaksa App atau Desktop; pilihan disimpan di perangkat itu saja.
- Bisa dipasang ke layar utama HP (PWA lewat `manifest.webmanifest`, dengan pintasan Absen, Izin, dan Jadwal).

## Kalender pendidikan (kaldik)

SIM Pegawai membaca `kaldik-sinkron.json` dari situs Kalender Pendidikan (https://kaldik.smk.iqis.sch.id/kaldik-sinkron.json — berkas yang sama yang dibaca SIMPEL), disimpan sementara 15 menit; salinan terakhir disimpan di `sdm_settings` (key `kaldik`) dan dipakai bila situs tidak terjangkau. Atur di **Pengaturan → Kalender pendidikan**.

| Di kaldik | Di SIM Pegawai |
|---|---|
| Libur untuk semua kelas (X, XI, XII) atau libur nasional | Bukan hari kerja: tidak dihitung alpa/terlambat, absen mandiri ditutup, izin/cuti tidak mengisi hari itu, uang kehadiran mengikuti jumlah hari kerja |
| Libur sebagian kelas | Guru tetap masuk; JP kelas yang libur tidak dihitung dan tidak perlu guru pengganti |
| Asesmen/ujian/sumatif/UKK, PKL, MPLS, Class Meeting, Pesantren Ramadhan | Guru tetap masuk; JP kelas sasarannya tetap dihitung sesuai jadwal (bisa diubah di Pengaturan menjadi "tidak dihitung") dan tidak perlu guru pengganti |
| Guru Non Induk | Hanya wajib hadir pada hari yang ada JP mengajarnya setelah disesuaikan kaldik |

Kelas 7–9 di jadwal tidak diatur kaldik SMK. Aturan ada di `src/shared/kaldik.ts`.

## Berbagi database dengan SIM Sarpras

```
                 ┌──────────────── Supabase "SIM Sarpras" ────────────────┐
 SIM Sarpras ───►│ sarpras_users  (akun BERSAMA: email, kata sandi)       │◄─── SIM Pegawai
                 │ sarpras_stores (data aset, peminjaman, pemeliharaan)   │──► dibaca SIM Pegawai
                 │ sdm_*          (pegawai, kehadiran, izin, infal,       │◄── milik SIM Pegawai
                 │                 penilaian, slip, pengaturan, log)      │
                 │ sdm_v_pegawai_ringkas (view tanpa gaji, utk Sarpras)   │──► dapat dibaca SIM Sarpras
                 └────────────────────────────────────────────────────────┘
```

- **Satu akun**: login & ganti kata sandi berlaku di kedua aplikasi. Peran SIM Pegawai disimpan terpisah (`data.sdmRole`) sehingga peran di SIM Sarpras tidak berubah.
- **Aman berjalan paralel**: tabel SIM Pegawai berawalan `sdm_`; sesi login terpisah (`sdm_sessions`); setiap perubahan akun menaikkan versi `iq-users` sehingga SIM Sarpras memuat ulang daftar pengguna dan tidak menimpa perubahan.
- **Keamanan**: semua tabel memakai Row Level Security tanpa policy — kunci publik Supabase tidak bisa membaca data; hanya server aplikasi (koneksi `DATABASE_URL`) yang mengakses. Ada tiga peran: **Kepala Sekolah** (seluruh fitur, menyetujui izin, cuti, dan udzur terlambat), **Guru**, dan **Tenaga Kependidikan** (termasuk Bendahara). Guru dan Tenaga Kependidikan hanya melihat data dirinya, termasuk progres persetujuan pengajuannya. Guru hanya melihat slip miliknya setelah disetujui.

## Hosting di Vercel

1. Vercel → **Add New Project** → impor repo ini (build command sudah diatur di `vercel.json`).
2. **Settings → Environment Variables**: `DATABASE_URL` = connection string yang **sama persis** dengan milik proyek Vercel SIM Sarpras (`sim-sarpras-smkit`) — salin dari sana (Supabase → Connect → Transaction pooler, port 6543).
3. **Settings → Functions → Region**: samakan dengan SIM Sarpras (Supabase `ap-southeast-2` → **Sydney (syd1)**).
4. Deploy. Tabel `sdm_*` dibuat otomatis saat pertama terhubung (skema: `supabase/schema-sdm.sql`).

## Langkah pertama

1. Login dengan akun Admin Utama SIM Sarpras (otomatis menjadi **Admin SDM**).
2. **Pengaturan**: periksa jam masuk, hari kerja, tarif, penandatangan, periode kinerja aktif.
3. **Data Pegawai**: lengkapi email & komponen gaji.
4. **Akun & Peran**: pilih pegawai → **Buat akun** → cetak kata sandi sementara; atur peran (Kepala Sekolah, Guru, atau Tenaga Kependidikan).

## Pengembangan

```bash
cp .env.example .env   # isi DATABASE_URL
npm install
npm run dev            # API :3001 + Vite :5174
npm run lint && npm run build
```

Struktur: `server/` (API Express + Postgres), `src/shared/` (peran, rumus gaji, instrumen kinerja — dipakai server & browser), `src/pages/` (halaman), `supabase/schema-sdm.sql` (skema).
