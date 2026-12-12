/**
 * Audit merek & klaim (dijalankan di akhir `npm run build`).
 * - auditHtml: HTML hasil build tidak boleh memuat sisa merek Inland (logo, cookie, pesan WhatsApp, warna oranye, Roboto).
 * - auditHtml juga: setiap gambar visual realistis (file `visual-*`, buatan AI) wajib diikuti label "Ilustrasi"
 *   (data-label="ilustrasi") agar pengunjung tidak mengira itu foto proyek Kanopikaca.
 * - auditContent: konten tidak boleh memuat klaim yang belum dikonfirmasi pemilik (gratis, garansi, sertifikasi,
 *   lama pengalaman, jumlah proyek/klien). Lihat CLAUDE.md → "Jangan mengarang".
 * CLI: memindai dist/**\/*.html dan src/content/**, exit 1 bila ada pelanggaran.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HTML_RULES = ['logo-inland', 'inland_admin', 'kontak-inland', 'Halo Inland', 'Inland Dashboard', '#f2821f', 'Roboto'];

const CONTENT_RULES = [
  /\bgratis\b/i,
  /\bgaransi\b/i,
  /\bbergaransi\b/i,
  /\btahun pengalaman\b/i,
  /\bbersertifikat\b/i,
  /\bfree survey\b/i,
  /\bwarranty\b/i,
  /\byears of experience\b/i,
  /\bcertified\b/i,
  /\b\d+\+?\s*(proyek|klien|projects|clients)\b/i,
];

/** @returns {string[]} daftar pelanggaran */
export function auditHtml(html, path) {
  const lower = html.toLowerCase();
  const brand = HTML_RULES.filter((r) => lower.includes(r.toLowerCase())).map((r) => `${path}: sisa merek Inland "${r}"`);
  return [...brand, ...auditVisualLabels(html, path)];
}

/** Label harus muncul paling jauh sejauh ini (karakter) setelah gambarnya; mode terang & gelap boleh berbagi satu label. */
const LABEL_WINDOW = 8000;

function auditVisualLabels(html, path) {
  const problems = [];
  /** @type {number[]} posisi gambar visual yang belum berlabel */
  let pending = [];
  for (const m of html.matchAll(/<img\b[^>]*\/visual-[^>]*>|data-label="ilustrasi"/g)) {
    if (m[0].startsWith('<img')) {
      pending.push(m.index);
      continue;
    }
    for (const at of pending) {
      if (m.index - at > LABEL_WINDOW) problems.push(at);
    }
    pending = [];
  }
  problems.push(...pending);
  return problems.map((at) => `${path}: gambar visual tanpa label "Ilustrasi" (posisi ${at})`);
}

/** @returns {string[]} daftar pelanggaran */
export function auditContent(text, path) {
  return CONTENT_RULES.flatMap((re) => {
    const m = text.match(re);
    return m ? [`${path}: klaim belum dikonfirmasi "${m[0]}"`] : [];
  });
}

function walk(dir, ext) {
  let out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out = out.concat(walk(p, ext));
    else if (ext.some((e) => p.endsWith(e))) out.push(p);
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = process.cwd();
  const problems = [
    ...walk(join(root, 'dist'), ['.html']).flatMap((f) => auditHtml(readFileSync(f, 'utf8'), relative(root, f))),
    ...walk(join(root, 'src/content'), ['.json', '.md']).flatMap((f) => auditContent(readFileSync(f, 'utf8'), relative(root, f))),
  ];
  if (problems.length) {
    console.error(`[brand-audit] ✗ ${problems.length} pelanggaran:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  console.log('[brand-audit] ✓ Tidak ada sisa merek Inland atau klaim yang belum dikonfirmasi.');
}
