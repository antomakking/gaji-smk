/**
 * Sapaan personal untuk pegawai: "Ustadz" (laki-laki) atau "Ustadzah" (perempuan),
 * dari kolom jenis_kelamin di sdm_pegawai ('L' / 'P'). Bila jenis kelamin belum diisi
 * (atau akun belum ditautkan ke data pegawai), dipakai "Ustadz/Ustadzah".
 */
export function sapaan(jenisKelamin?: string | null): string {
  const jk = String(jenisKelamin || '').trim().toUpperCase();
  if (jk === 'L') return 'Ustadz';
  if (jk === 'P') return 'Ustadzah';
  return 'Ustadz/Ustadzah';
}

/** Nama panggilan: tanpa gelar di belakang koma dan tanpa awalan seperti "Gr." atau "Ust.". */
export function namaPanggilan(nama?: string | null): string {
  return String(nama || '')
    .split(',')[0]
    .replace(/^((gr|ust|ustdz|ustadz|ustadzah|ustzh)\.?\s+)+/i, '')
    .trim();
}

/** "Ustadz Anto" / "Ustadzah Aisyah"; tanpa sapaan bila jenis kelamin belum diisi. */
export function sapaanNama(nama?: string | null, jenisKelamin?: string | null): string {
  const n = namaPanggilan(nama);
  const s = sapaan(jenisKelamin);
  return s.includes('/') ? n : `${s} ${n}`.trim();
}
