# Rancangan situs kanopikaca.id

Tanggal: 2026-12-12 · Status: menunggu persetujuan pemilik

## 1. Maksud & alasan

Kanopikaca adalah **brand spesialis** grup Inland untuk **fabrikasi dan pemasangan kanopi kaca**. Workshop fabrikasinya
milik sendiri. Inland sendiri cakupannya luas (arsitek, kontraktor, perawatan gedung). Kanopikaca butuh situs company
profile tersendiri yang terasa seperti ahli satu bidang.

Tujuan situs: **mendatangkan calon pelanggan dari Google** (dan mesin jawaban AI) yang mencari kanopi kaca, lalu
membawa mereka **menghubungi lewat WhatsApp** untuk survei atau penawaran.

Pelanggan:

1. **Pemilik rumah** (carport, teras, pintu masuk). Butuh contoh, gambaran biaya, rasa aman soal kaca, dan tombol WhatsApp.
2. **Kontraktor & pemilik usaha** (muka ruko, kantor, proyek). Butuh spesifikasi, gambar kerja, proses, dan
   kesiapan menjadi subkontraktor.

**Fokus tahap pertama: kanopi kaca rangka besi hollow.** Sistem lain (spider, batang tarik, gantung kabel) belum
ditampilkan dan bisa ditambahkan nanti.

## 2. Sasaran, bukan sasaran, anti-sasaran

**Sasaran**

- Situs live di `https://kanopikaca.id`, dua bahasa (ID di root, EN di `/en/`), mode terang & gelap.
- Halaman layanan yang mendalam untuk kata kunci utama (kanopi kaca, kanopi kaca rangka hollow, kanopi kaca carport,
  harga kanopi kaca per meter, kanopi kaca ruko).
- Kualitas teknis setara Inland/RAC: 0 KB JavaScript di halaman publik (kecuali skrip tema inline), Lighthouse ≈ 100,
  audit SEO 0 error, JSON-LD, sitemap, llms.txt, IndexNow.
- Pemilik bisa mengelola konten sendiri lewat dashboard `/admin` (sama seperti Inland), termasuk mengunggah foto proyek.

**Bukan sasaran (tahap ini)**

- Halaman sistem spider/batang tarik/gantung kabel.
- Galeri/portofolio. Baru ditampilkan setelah foto asli masuk. Komponen galeri tetap ikut disalin, tetapi tidak ada
  halaman galeri dan tidak ada menu galeri.
- Halaman per kota. Bisa ditambahkan nanti seperti Inland.
- Kalkulator harga interaktif.
- Kerangka bersama untuk tiga situs (monorepo). Dibahas terpisah bila perawatan tiga salinan terasa berat.

**Anti-sasaran (gagal walau secara teknis jalan)**

- Mengarang harga Kanopikaca, garansi, sertifikasi, jumlah proyek, testimoni, atau statistik. Tabel biaya hanya
  **kisaran pasar** dengan keterangan. Tidak ada klaim "survei gratis" tanpa konfirmasi.
- Foto stok yang tampak seperti proyek Kanopikaca.
- Mengubah atau merusak situs Inland/RAC yang sudah live dan sudah punya peringkat Google.
- Membocorkan email pribadi pemilik, mencantumkan kredit desainer pihak ketiga, atau ID model AI di repo, commit, atau PR.
- Memakai Cloudflare Zero Trust/Access.

## 3. Batasan

- **Stack sama dengan Inland/RAC**: Astro 7 statis (`trailingSlash: 'always'`, `build.format: 'directory'`),
  Tailwind v4, admin Preact di `/admin`, Cloudflare Worker hanya untuk `/api/*` (`run_worker_first`), D1, Workers Builds
  dari `main`, build lain otomatis `noindex`.
- Alur kerja dan aturan sama dengan `CLAUDE.md` Inland/RAC: branch kerja → `npm run format` → `check` → `test` →
  `build` (verify-urls ✓, seo-audit 0 error) → cek tampilan dengan Playwright → PR draft → merge hanya bila pemilik meminta.
- Domain `kanopikaca.id` sudah aktif di akun Cloudflare yang sama dengan RAC. Saat ini A record `2.57.91.91` (proxied)
  kemungkinan halaman parkir. MX null + SPF `-all` + DMARC reject (email dimatikan). Belum ada halaman yang terindeks
  Google, jadi **tidak ada URL lama yang harus dijaga**.
- Kontak memakai **data Inland** untuk sementara: WhatsApp/telepon +62 856 770 0883, email `info@inland.co.id`,
  alamat Jl. Kelor II No 31, Pd. Cabe Ilir, Pamulang, Tangerang Selatan 15418, area Jabodetabek, jam buka sama dengan
  Inland. Belum ada media sosial.
- Pemilik non-teknis. Semua laporan dan langkah dashboard ditulis dalam Bahasa Indonesia sederhana.

## 4. Pendekatan (sudah dipilih pemilik)

| Pilihan                                       | Untung                                                                                 | Rugi                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **1. Salin kerangka Inland + ganti merek** ✅ | Tercepat; Inland sudah punya halaman layanan, tabel harga, galeri, FAQ, dashboard, SEO | Tiga salinan kode; perbaikan harus disalin manual antar-situs         |
| 2. Salin kerangka RAC                         | Kode paling baru                                                                       | Banyak fitur pelatihan (jadwal, kursus, akreditasi) harus dibuang     |
| 3. Satu kerangka bersama untuk tiga situs     | Perbaikan cukup sekali                                                                 | Membongkar dua situs live; berminggu-minggu sebelum Kanopikaca tayang |

Dipilih **pilihan 1**. Perbaikan yang sudah ada di RAC tetapi belum ada di Inland ikut dibawa: **mode gelap + tombol
tema** (`ThemeToggle.astro` dan skrip inline di `BaseLayout.astro` RAC) dan, bila perlu, tautan artikel ke layanan
(`lib/related.ts`).

## 5. Keputusan pemilik (sebagaimana diputuskan)

1. Kanopikaca adalah brand tersendiri, bukan sub-layanan Inland. Tetap **satu grup** dan saling menautkan.
2. Domain `kanopikaca.id`, mulai dari nol.
3. Pelanggan: pemilik rumah dan kontraktor (rumah tinggal dan gedung).
4. Kontak & alamat memakai data Inland dulu.
5. **Logo**: "garis atap". Satu panel kaca miring bergradasi **biru gelap (kiri) → biru terang (kanan)** di atas
   tulisan `kanopi` (Inter Light) + `kaca` (Inter Bold), **tanpa tagline**. Panduan lengkap & berkas:
   `docs/brand/` (`panduan-logo.html`, SVG, PNG). Ikon: huruf **k** sebagai tiang + garis atap.
6. **Warna**: Grafit Kanopi `#1E2A35`, Biru Kaca Tua `#18598A`, Biru Kaca `#4FA2D2`, Biru Kaca Muda `#BDE6F8`,
   Putih Kabut `#F4F8FB`. Font **Inter**.
7. **Tampilan**: mengikuti mockup Beranda v2 yang disetujui (lihat §6). **Mode terang & gelap**, **dua bahasa**.
8. **Ilustrasi 3D** kanopi kaca rangka hollow (sebagai gambar, bukan 3D interaktif) sampai foto asli tersedia.
9. **Fokus tahap pertama: rangka besi hollow.**
10. Workshop fabrikasi milik sendiri, jadi klaim "dibuat di workshop sendiri" boleh dipakai.

## 6. Rancangan

### 6.1 Peta situs & URL

ID di root, EN di `/en/` dengan slug terjemahan; pasangan dihubungkan `translationKey` (sama dengan Inland).

| translationKey       | ID                          | EN                                       | Isi utama                                                                   |
| -------------------- | --------------------------- | ---------------------------------------- | --------------------------------------------------------------------------- |
| `home`               | `/`                         | `/en/`                                   | Beranda (mockup v2)                                                         |
| `service-home`       | `/kanopi-kaca-rumah/`       | `/en/glass-canopy-for-homes/`            | Teras, pintu masuk, area jemur, belakang rumah                              |
| `service-carport`    | `/kanopi-kaca-carport/`     | `/en/glass-carport-canopy/`              | Carport: bentang lebar, tiang, kemiringan, talang                           |
| `service-commercial` | `/kanopi-kaca-ruko-gedung/` | `/en/glass-canopy-shophouses-buildings/` | Ruko, kantor, sekolah, klinik; info untuk kontraktor (gambar kerja, subkon) |
| `price`              | `/harga-kanopi-kaca/`       | `/en/glass-canopy-price/`                | Kisaran **pasar** per m² + faktor biaya + FAQ harga                         |
| `about`              | `/tentang-kanopikaca/`      | `/en/about-kanopikaca/`                  | Workshop sendiri, proses, grup Inland                                       |
| `contact`            | `/kontak/`                  | `/en/contact/`                           | Formulir → D1 → WhatsApp, NAP, jam buka                                     |
| `articles`           | `/artikel/`                 | `/en/articles/`                          | Daftar artikel                                                              |
| `privacy`            | `/kebijakan-privasi/`       | `/en/privacy-policy/`                    | Kebijakan privasi (formulir menyimpan nama/nomor)                           |

**Artikel awal (ID + EN)**, 4 artikel pendukung kata kunci, mengikuti pola skill `tambah-artikel` Inland. Daftar
final dari riset kata kunci saat pembangunan. Kandidat:

- tempered vs laminated untuk kanopi;
- ukuran besi hollow untuk kanopi kaca;
- perawatan kanopi kaca & mencegah karat rangka;
- kanopi kaca vs polycarbonate/alderon.

Menu: Kanopi Rumah · Carport · Ruko & Gedung · Harga · Artikel · Tentang · Kontak, plus pilihan **ID | EN**, tombol
tema, dan tombol WhatsApp. Galeri **tidak** di menu sampai ada foto.

`migration/url-inventory.csv` diisi dengan URL **baru** di atas (bukan URL WordPress Inland), supaya `verify-urls` menjaga
URL Kanopikaca sejak hari pertama. `public/_redirects` hanya berisi alias umum (`/sitemap.xml`, `/rss.xml`). Semua aturan
WordPress Inland dibuang.

### 6.2 Beranda (sesuai mockup v2 yang disetujui)

Urutan: header → hero (judul "Kanopi kaca rangka hollow, dibuat di workshop sendiri", dua tombol: _Minta survei via
WhatsApp_ / _Lihat kisaran harga_, tiga poin centang, ilustrasi 3D) → **Untuk siapa** (dua kartu: rumah / ruko-kantor-proyek)
→ **Bagian-bagian kanopi kaca rangka hollow** (6 komponen bernomor + tabel "pilihan umum di pasar" dengan catatan
bukan spesifikasi baku) → **Cara kerja** 5 langkah (survei & ukur → gambar & penawaran → fabrikasi → pemasangan →
serah terima) → **Harga** (teaser + tautan) & **FAQ** → bilah ajakan WhatsApp → footer ("Kanopikaca, bagian dari grup
Inland", tautan inland.co.id & ropeaccesscenter.id) + tombol WhatsApp melayang.

Tanpa statistik, testimoni, atau portofolio sampai ada data asli. Section `stats`/`testimonials`/`gallery-teaser`
tetap ada di skema agar bisa diaktifkan dari dashboard nanti.

### 6.3 Halaman layanan

Template `service` Inland (`accordion-media`, `service-cards`, `banner`, `table`, `faq`, `cta`). Setiap halaman layanan
punya: ilustrasi 3D sesuai kasus, penjelasan konstruksi hollow untuk kasus itu, tabel kisaran pasar (dengan keterangan),
FAQ (FAQPage JSON-LD), CTA WhatsApp, dan tautan ke halaman harga & artikel terkait.

Komponen baru yang dibutuhkan beranda:

- **`audience-cards`** (dua pintu). Boleh memakai `service-cards` bila cukup.
- **`parts-list`** (komponen bernomor + tabel). Boleh memakai `table` + daftar bernomor.

Penggunaan ulang section yang ada lebih diutamakan daripada membuat baru.

### 6.4 Tampilan

- Token warna Tailwind v4 dari §5. Mode gelap memakai variabel seperti mockup v2: latar `#111920`, permukaan
  `#1A2530`, teks `#E6EDF2`, aksen/tombol utama `#8CCDEC` dengan teks gelap. Tombol utama mode terang `#18598A`
  dengan teks putih.
- Tema awal mengikuti `prefers-color-scheme`. Pilihan pengunjung disimpan di `localStorage`, tanpa kedipan (pola RAC).
  Logo & ilustrasi berganti versi terang/gelap.
- Font Inter variable woff2 self-hosted (pengganti Roboto Inland), preload.
- Logo dan ikon dari `docs/brand/` disalin ke `src/assets/brand/`. Favicon, apple-touch-icon, dan manifest dari PNG ikon gelap.
- Gambar OG bermerek (satori + sharp, seperti Inland) dengan logo Kanopikaca dan warna biru kaca.

### 6.5 Ilustrasi 3D

- Dibuat **offline** dengan three.js yang dirender di Chromium headless (Playwright). Skrip disimpan di
  `scripts/illustrations/` dan bisa dijalankan ulang. Hasilnya PNG transparan di `src/assets/images/ilustrasi/`,
  dioptimasi Astro ke AVIF/WebP. Tidak ada JavaScript 3D di halaman publik.
- Prototipe sudah ada (dinding rumah, balok dinding, 7 kasau, 2 gording, balok depan, 2 tiang hollow cat gelap,
  6 panel kaca biru transparan, bayangan). Versi terang & gelap: `/home/user/mockup-kanopikaca/img/` dan skrip
  prototipe di scratchpad sesi. Perlu dipindah ke repo.
- Set awal (masing-masing terang + gelap): **hero/rumah** (kanopi dua tiang di muka rumah), **carport** (bentang lebar +
  mobil sederhana), **ruko** (muka ruko 2 lantai, kanopi tanpa tiang dengan besi tarik), **detail sambungan** (close-up
  kasau–gording–kaca–sealant) untuk section bagian-bagian.
- Alt text deskriptif. Diberi label "ilustrasi" di keterangan bila tampil dekat klaim proyek.

### 6.6 Konten & SEO/GEO

- Batas SEO di `src/content/schema.ts` tetap: judul SEO ≤ 70 (ideal ≤ 60), meta description 50–170 (ideal 120–160).
- JSON-LD: `Organization` + `HomeAndConstructionBusiness` (atau `GeneralContractor`) dengan `parentOrganization` Inland,
  `WebSite`, `WebPage`, `Service` (per halaman layanan), `FAQPage`, `BlogPosting`, `BreadcrumbList`, `contactPoint`.
- `llms.txt` / `llms-full.txt` / versi `.md` per halaman, robots.txt mengizinkan crawler AI, sitemap index,
  `feed.xml` ID + `/en/feed.xml`, IndexNow cron.
- Semua harga ditulis sebagai **kisaran pasar Jabodetabek 2026, bukan penawaran Kanopikaca**. Spesifikasi teknis ditulis
  sebagai "pilihan umum", dengan ketentuan akhir setelah survei & perhitungan.
- Fakta yang belum dikonfirmasi pemilik **tidak ditulis**: tahun berdiri, kapasitas workshop, garansi, area di luar Jabodetabek.

### 6.7 Backend & infrastruktur (pola Inland)

- `wrangler.jsonc`: `name: "kanopikaca-id"`, D1 baru **`kanopikaca-db`** (migrasi `0001_contact_messages.sql` dari Inland),
  `GITHUB_REPO: "inland-code/kanopikaca"`, `GITHUB_BRANCH: "main"`, `ADMIN_GITHUB_USERS: "inland-code"`,
  `WHATSAPP_NUMBER: "628567700883"`, cron IndexNow dengan menit berbeda dari Inland (41) dan RAC (23), misalnya `7 * * * *`.
- Secret di Cloudflare: `GITHUB_TOKEN` (fine-grained PAT khusus repo kanopikaca), `GITHUB_OAUTH_CLIENT_ID/SECRET`
  (OAuth App baru "Kanopikaca Dashboard"), `SESSION_SECRET`, `ADMIN_EMAIL`. **Tidak pernah di repo.**
- Kunci IndexNow baru (berkas `<key>.txt` di `public/`).
- Dashboard `/admin` sama dengan Inland: Halaman, Artikel, Media, Pesan Masuk, Data Bisnis, Redirect.
- CI GitHub Actions `ci.yml` disalin (format, check, test, build).
- Skill proyek disalin & disesuaikan: `cek-sebelum-merge`, `tambah-artikel`. `CLAUDE.md` baru untuk Kanopikaca dengan
  aturan wajib yang sama, ditambah fokus rangka hollow dan "jangan klaim tanpa konfirmasi".
- `docs/PLAN.md` (riwayat keputusan) dan `docs/DASHBOARD.md` (panduan setup & pakai) versi Kanopikaca.

### 6.8 Peluncuran (langkah pemilik dipandu satu per satu)

1. Buat Worker + **Workers Builds** dari `main` dengan `PUBLIC_SITE_ENV=staging` (noindex), lalu matikan build Previews.
2. Buat D1 `kanopikaca-db` + jalankan migrasi; isi `database_id` di `wrangler.jsonc`.
3. Buat PAT, OAuth App, dan secret; uji login `/admin`.
4. Domain: hapus A record parkir `2.57.91.91` (dan CNAME `www` bila perlu), pasang custom domain Worker `kanopikaca.id` +
   `www`, Redirect Rule 301 `www` → root, matikan "Block AI bots".
5. `PUBLIC_SITE_ENV=production` → rebuild → robots Allow. Daftarkan Search Console (properti Domain, TXT via Cloudflare),
   kirim `sitemap_index.xml`.

### 6.9 Tautan grup (repo lain, PR terpisah, hanya setelah pemilik setuju)

- Inland: link footer "Kanopikaca (grup Inland)", tautan dari halaman/artikel yang menyebut kanopi, JSON-LD `subOrganization`.
- RAC: link footer grup.

Ini mengubah situs live, jadi **dikerjakan terpisah dan tidak ikut rilis pertama Kanopikaca**.

## 7. Diserahkan ke pembangun (keputusan teknis kecil)

- Nama komponen/section baru dan apakah memakai ulang `service-cards`/`table`.
- Detail geometri & sudut kamera ilustrasi 3D, asalkan konstruksinya masuk akal (rangka hollow, kaca di atas rangka,
  kemiringan ke depan, talang).
- Teks lengkap halaman & artikel, mengikuti batasan klaim di §2 dan §6.6.
- Urutan kerja & pembagian PR.

## 8. Catatan dari pemeriksaan pembangun (diselesaikan sendiri, mohon dicek pemilik)

- **Alamat workshop.** Data bisnis memakai alamat Inland. Bila workshop ada di alamat lain, cukup diubah lewat dashboard
  Data Bisnis. Situs tidak menulis "workshop kami di Pamulang" sampai dikonfirmasi.
- **Galeri.** Komponen ada, halaman tidak dibuat. Saat foto masuk: buat halaman `/galeri-kanopikaca/` ↔
  `/en/kanopikaca-gallery/` + tambahkan menu (PR terpisah).
- **Kebijakan privasi** dibuat karena formulir menyimpan data pribadi. Isinya generik, menyebut Kanopikaca/grup Inland
  dan `info@inland.co.id`.
- **Jenis bisnis JSON-LD**: `HomeAndConstructionBusiness` + `parentOrganization` Inland.
