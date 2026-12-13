# Kanopikaca — kanopikaca.id

Situs brand spesialis **fabrikasi & pemasangan kanopi kaca rangka besi hollow** dari **grup Inland** (rumah tinggal,
carport, ruko & gedung; pelanggan pemilik rumah dan kontraktor; workshop sendiri), plus sub-layanan **railing kaca,
kanopi kaca balkon, dan mezzanine/balkon rangka besi** (`/balkon-mezzanine/`). Pemilik non-teknis: jelaskan dalam
**Bahasa Indonesia sederhana**, pandu langkah dashboard (Cloudflare/GitHub/Search Console) satu per satu dan minta
screenshot bila perlu.

## Aturan wajib

- **Jangan commit rahasia** (token, secret, `.env`). Secret hanya di Cloudflare → Variables and Secrets.
- **Email pribadi pemilik dijaga privat**: jangan ditulis di repo, commit, PR, atau dikirim ke layanan luar.
  Email bisnis yang boleh tampil hanya `info@inland.co.id`.
- **Jangan cantumkan kredit desainer pihak ketiga** dan **jangan cantumkan ID model AI** di commit/PR/kode.
- **Jangan pakai Cloudflare Zero Trust/Access**. Login dashboard = GitHub OAuth.
- **Jangan mengarang** harga Kanopikaca, garansi, sertifikasi, jumlah proyek, testimoni, atau statistik. **Situs tidak
  menampilkan harga sama sekali** (keputusan pemilik, Des 2026): tanpa angka Rp, tabel biaya, atau halaman harga;
  arahkan ke penawaran via WhatsApp/Kontak. `/harga-kanopi-kaca/` dialihkan 301 ke `/kontak/` (`public/_redirects`).
- Klaim yang boleh: "dibuat/difabrikasi di **workshop sendiri**", "bagian dari grup Inland".
- Jangan memakai foto stok yang tampak seperti proyek Kanopikaca. Sampai foto asli ada, gambar = **visual realistis
  buatan AI** di `src/assets/images/visual/visual-*.jpg`. Label "Ilustrasi" di atas gambar **dihapus atas permintaan
  pemilik (Des 2026)**; alt teks tetap diawali "Ilustrasi …". Jangan sebut visual ini sebagai proyek/hasil kerja.
- Kontak & alamat = data Inland (`src/data/site.json`). Jangan ganti tanpa diminta.
- Kanopikaca, Inland (https://inland.co.id), dan Rope Access Center (https://ropeaccesscenter.id) **satu grup** dan
  saling menautkan. JSON-LD: `parentOrganization` = Inland. Jangan mengubah situs Inland/RAC dari repo ini.
- **URL yang sudah tayang tidak boleh berubah** (`migration/url-inventory.csv` dicek `verify-urls` saat build).
- Logo & warna mengikuti `docs/brand/panduan-logo.html` (logo SVG di `src/assets/brand/`).

## Alur kerja setiap perubahan

1. Branch kerja sesuai instruksi sesi; jangan push ke `main`.
2. `npm run format` → `npm run check` (0 error) → `npm test` → `npm run build` (verify-urls ✓, **seo-audit 0 error**).
3. Untuk perubahan tampilan, cek halaman di browser (Playwright) **mode terang & gelap**, desktop & mobile.
4. Commit → push → **PR draft** → tunggu cek GitHub `check` hijau → **merge hanya bila pemilik meminta**.
5. Laporkan ke pemilik dalam bahasa sederhana + cara cek di situs live (`?cek=1` untuk hindari cache).

Skill proyek di `.claude/skills/`: `tambah-artikel`, `cek-sebelum-merge`.

## Arsitektur singkat

Panduan lengkap untuk developer, engineer, dan Claude: **`docs/DEVELOPER.md`** (peta grup, arsitektur, model konten,
build & audit, resep umum, masalah umum).

- **Astro 7 statis** (`trailingSlash: 'always'`, `build.format: 'directory'`), Tailwind v4 (mode gelap = class `.dark`
  di `<html>`, tombol tema di header), font Inter, admin Preact di `/admin`.
- **Cloudflare Worker** (`worker/`) hanya untuk `/api/*`: formulir kontak → D1 `kanopikaca-db` → WhatsApp, login
  GitHub OAuth (cookie `kanopikaca_admin`), API dashboard (commit via GitHub contents API), dan **cron IndexNow** tiap jam.
- **Workers Builds**: push ke `main` → deploy produksi otomatis. Build preview branch lain dimatikan.
- Konten: `src/content/pages/{id,en}/*.json`, `src/content/posts/{id,en}/*.md`, dipasangkan lewat `translationKey`.
  ID di root, EN di `/en/`. Menu di `src/data/navigation.ts`. Data bisnis di `src/data/site.json`.
- Section khusus Kanopikaca: `steps` (langkah kerja) dan `imageDark` (gambar versi gelap) di hero & `accordion-media`.
- Batas SEO di `src/content/schema.ts`: judul SEO ≤ 70 (ideal ≤ 60), meta description 50–170 (ideal 120–160).
- Gambar: `src/assets/images/visual/visual-{rumah,carport,ruko,detail,detail-malam}.jpg` dan, untuk halaman Balkon &
  Mezzanine, `visual-{balkon,balkon-malam,railing,kanopi-balkon,mezzanine}.jpg` (dibuat pemilik di ChatGPT, versi malam dipakai
  sebagai `imageDark`). Skrip ilustrasi 3D lama (`scripts/illustrations/`, `npm run illustrations`) masih ada.
- Dokumentasi: `docs/PLAN.md` (riwayat keputusan), `docs/DASHBOARD.md`, `docs/brand/`.
