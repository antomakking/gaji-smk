// Menyalin supabase/schema-sdm.sql menjadi modul TypeScript agar ikut dibundel ke server.
import fs from 'node:fs';
const sql = fs.readFileSync('supabase/schema-sdm.sql', 'utf8');
fs.writeFileSync('server/schemaSql.ts', `// Dibuat otomatis dari supabase/schema-sdm.sql oleh scripts/gen-schema.mjs — jangan diubah manual.\nexport const SCHEMA_SQL = ${JSON.stringify(sql)};\n`);
console.log('✓ server/schemaSql.ts diperbarui');
