---
name: tambah-artikel
description: Gunakan saat pemilik meminta artikel blog baru atau riset kata kunci untuk Kanopikaca (kanopi kaca rangka hollow, material, perawatan). Mencakup riset, penulisan ID & EN, gambar, SEO, tautan internal, dan verifikasi build.
---

# Tambah artikel Kanopikaca

## 1. Riset kata kunci

- Daftar artikel yang ada: `ls src/content/posts/id`; jangan tumpang tindih dengan artikel atau halaman layanan.
- Prioritaskan kata kunci seputar kanopi kaca (jenis kaca, rangka hollow, carport, ruko, perawatan) yang mengarah
  ke halaman layanan atau `/kontak/`.
- Pakai WebSearch untuk data & sumber kredibel. **Jangan menulis angka harga sama sekali** (termasuk
  kisaran pasar) — keputusan pemilik; arahkan ke penawaran lewat `/kontak/`. Jangan mengarang garansi atau statistik. Ukuran teknis = "pilihan umum di pasar", ukuran
  final dari perhitungan bentang.

## 2. Tulis dua file

- `src/content/posts/id/<slug-id>.md` dan `src/content/posts/en/<slug-en>.md`, `translationKey` sama (`post-...`).
- Frontmatter mengikuti artikel yang ada: `title`, `seo.title` (≤ 60, **ID dan EN tidak boleh sama**),
  `seo.description` (120–160), `excerpt`, `category` (`panduan|material|perawatan|harga`), `image`, `imageAlt` per bahasa,
  `publishedAt`, `sources`, `faq` (2–3).
- Isi 600–1000 kata, subjudul `##`, tabel bila relevan. Tautan internal 4+ ke halaman layanan (`/kanopi-kaca-rumah/`,
  `/kanopi-kaca-carport/`, `/kanopi-kaca-ruko-gedung/`, `/kontak/`) dan artikel lain; EN memakai `/en/...`
  (cek slug di `src/content/pages/en/*.json`).
- Tambahkan URL baru ke `migration/url-inventory.csv` (`type` = `post`).

## 3. Gambar

Sampai foto proyek asli tersedia, pakai visual yang ada di `src/assets/images/visual/` (`visual-rumah.jpg`, `visual-carport.jpg`,
`visual-ruko.jpg`, `visual-detail.jpg`); label "Ilustrasi" tidak ditampilkan di gambar (keputusan pemilik). Alt teks diawali "Ilustrasi …" / "Illustration of …".
Foto baru dari pemilik: simpan di `src/assets/images/<folder>/`, nama file deskriptif. Jangan memakai foto stok yang
tampak seperti proyek Kanopikaca.

## 4. Verifikasi & setelah merge

`npm run format` → `npm run check` → `npm test` → `npm run build` (seo-audit 0 error). Cek di browser terang & gelap.
Setelah merge, minta pemilik mengirim ulang sitemap dan meminta pengindeksan URL penting di Search Console.
