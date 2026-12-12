#!/usr/bin/env node
/**
 * Memastikan SEMUA URL yang sudah tayang (migration/url-inventory.csv) masih bisa dibuka setelah build:
 * ada sebagai halaman di dist/, atau dialihkan 301 lewat public/_redirects ke halaman yang ada.
 * Gagal (exit 1) jika ada yang hilang — mencegah SEO rusak. Juga memperingatkan slug yang belum terverifikasi.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Baris `/lama/ /baru/ 301` dari _redirects → Map lama → baru (hanya 301). */
export function parseRedirects(text) {
  const map = new Map();
  for (const line of text.split('\n')) {
    const parts = line.trim().split(/\s+/);
    if (!parts[0] || parts[0].startsWith('#') || parts.length < 3 || parts[2] !== '301') continue;
    map.set(parts[0], parts[1]);
  }
  return map;
}

function main() {
  const dist = new URL('../dist/', import.meta.url).pathname;
  const pageExists = (p) => existsSync(p.endsWith('/') ? join(dist, p, 'index.html') : join(dist, p));
  const redirectsFile = new URL('../public/_redirects', import.meta.url);
  const redirects = existsSync(redirectsFile) ? parseRedirects(readFileSync(redirectsFile, 'utf8')) : new Map();
  const csv = readFileSync(new URL('../migration/url-inventory.csv', import.meta.url), 'utf8')
    .trim()
    .split('\n');
  const header = csv.shift().split(',');
  const rows = csv.map((line) => Object.fromEntries(line.split(',').map((v, i) => [header[i], v])));

  const missing = [];
  const unverified = [];
  let redirected = 0;
  for (const row of rows) {
    const p = row.path;
    if (!pageExists(p)) {
      const target = redirects.get(p);
      if (target && pageExists(target)) redirected++;
      else missing.push(p);
    }
    if (row.status !== 'verified') unverified.push(p);
  }

  console.log(`\n[verify-urls] ${rows.length} URL lama dicek terhadap dist/ (${redirected} lewat redirect 301)`);
  if (unverified.length) {
    console.warn(`[verify-urls] ⚠ ${unverified.length} slug belum terverifikasi dengan situs live:`);
    for (const u of unverified) console.warn(`   - ${u}`);
  }
  if (missing.length) {
    console.error(`[verify-urls] ✗ ${missing.length} URL lama TIDAK ada di build:`);
    for (const m of missing) console.error(`   - ${m}`);
    process.exit(1);
  }
  console.log('[verify-urls] ✓ Semua URL lama tersedia.\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
