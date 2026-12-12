# Situs kanopikaca.id: Rencana Implementasi

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun situs company profile kanopikaca.id (ID + EN, mode terang/gelap, fokus kanopi kaca rangka besi hollow) dengan menyalin kerangka inland.co.id lalu mengganti merek, konten, dan infrastruktur.

**Architecture:** Salinan kerangka Inland: Astro 7 statis, Tailwind v4, admin Preact di `/admin`, Cloudflare Worker hanya untuk `/api/*` (formulir → D1 → WhatsApp, login GitHub OAuth, API dashboard, cron IndexNow). Konten berupa file JSON/Markdown di repo. Ilustrasi 3D dirender offline (three.js di Chromium headless) menjadi PNG dan tidak ada JS 3D di halaman publik.

**Tech Stack:** Astro 7, Tailwind v4, Preact, zod, Cloudflare Workers + D1, Vitest, Prettier, three.js (devDependency, hanya untuk skrip ilustrasi), Playwright (sudah terpasang global di lingkungan sesi).

**Spec:** `docs/superpowers/specs/2026-12-12-situs-kanopikaca-design.md`

**Sumber salinan:** `/home/user/inland.co.id` (branch `main`, commit `9431d25`). Mode gelap dan `ThemeToggle.astro` **sudah ada di Inland**, jadi tidak perlu diambil dari RAC.

## Global Constraints

- Repo `inland-code/kanopikaca`, branch kerja `claude/loving-archimedes-qn27yv`. Jangan push ke `main`. Merge hanya bila pemilik meminta.
- Alur setiap tugas: `npm run format` → `npm run check` (0 error) → `npm test` → `npm run build` (verify-urls ✓, seo-audit 0 error).
- Situs: `https://kanopikaca.id`, `trailingSlash: 'always'`, `build.format: 'directory'`. ID di root, EN di `/en/`, pasangan via `translationKey`.
- Batas SEO tetap: judul SEO ≤ 70 (ideal ≤ 60), meta description 50–170 (ideal 120–160).
- Data bisnis = data Inland: WA `628567700883`, tampilan `+62 856 770 0883`, email `info@inland.co.id`, alamat `Jl. Kelor II No 31, Pd. Cabe Ilir`, `Pamulang`, `Tangerang Selatan, Banten`, `15418`, `ID`. Area Jakarta, Bogor, Depok, Tangerang, Tangerang Selatan, Bekasi. Jam buka Sen–Jum 08:00–17:00, Sab 08:00–13:00. Sosial kosong.
- Warna: Grafit Kanopi `#1E2A35`, Biru Kaca Tua `#18598A`, Biru Kaca `#4FA2D2`, Biru Kaca Muda `#BDE6F8`, Putih Kabut `#F4F8FB`. Mode gelap: latar `#111920`, permukaan `#1A2530`, teks `#E6EDF2`, tombol utama `#8CCDEC` + teks `#0E1A24`. Font Inter.
- Logo: berkas di `docs/brand/` (sumber resmi). Jangan menggambar ulang.
- Dilarang: mengarang harga Kanopikaca, garansi, sertifikasi, jumlah proyek, testimoni, statistik, "survei gratis", tahun berdiri, lokasi workshop. Harga = **kisaran pasar Jabodetabek 2026, bukan penawaran Kanopikaca**. Spesifikasi = "pilihan umum di pasar". Klaim "workshop sendiri" **boleh**.
- Dilarang di repo/commit/PR: rahasia/token, email pribadi pemilik, kredit desainer pihak ketiga, ID model AI. Tanpa Cloudflare Zero Trust/Access.
- Fokus tahap ini: **rangka besi hollow**. Tidak ada halaman spider, batang tarik, gantung kabel, galeri, atau kota.
- Commit diakhiri baris atribusi sesi (Co-Authored-By + Claude-Session) sesuai instruksi sesi.

## Review Focus

1. **Mode gelap**: logo, ilustrasi, tabel, dan tombol harus berganti versi tanpa kedipan. Teks tetap terbaca (kontras ≥ 4.5:1) di kedua mode. Diuji di Tugas 5 dan Tugas 11.
2. **Pasangan bahasa**: setiap halaman ID punya EN. Pemilih bahasa menuju slug terjemahan (bukan 404). hreflang id/en/x-default benar. Diuji di Tugas 8 dan Tugas 11.
3. **Sisa merek Inland**: tidak boleh ada `logo-inland`, `inland_admin`, `kontak-inland`, `Halo Inland`, `Inland Dashboard`, `inland.co.id/og`, atau palet oranye di hasil build. "Inland" hanya boleh muncul sebagai penyebutan grup/induk. Diuji di Tugas 11 (pemeriksaan otomatis `scripts/brand-audit.mjs` saat build).
4. **Formulir kontak**: pesan WhatsApp diawali "Halo Kanopikaca" / "Hello Kanopikaca". Gagal validasi kembali ke `/kontak/` atau `/en/contact/`. Diuji di Tugas 3.
5. **Klaim terlarang di konten**: kata "gratis", "garansi", "bergaransi", "tahun pengalaman", "bersertifikat", atau angka + "proyek"/"klien" tidak muncul di konten. Diuji di Tugas 11 (`brand-audit.mjs` memeriksa konten).

---

## Struktur berkas (hasil akhir)

Semua jalur di bawah relatif terhadap root repo `kanopikaca`. Berkas bertanda _(Inland)_ disalin dari Inland dengan perubahan merek saja.

- Konfigurasi: `package.json`, `package-lock.json`, `astro.config.mjs`, `wrangler.jsonc`, `tsconfig.json`, `vitest.config.ts`, `.prettierrc.json`, `.prettierignore`, `.editorconfig`, `.nvmrc`, `.gitignore`, `.env.example`, `.github/workflows/ci.yml` _(Inland)_
- `src/` (komponen, layout, lib, pages, views, admin, i18n, styles) _(Inland)_ + baru: `src/components/sections/Steps.astro`
- `src/assets/brand/` (logo & ikon dari `docs/brand/`), `src/assets/images/ilustrasi/` (PNG 3D)
- `src/content/pages/{id,en}/*.json`, `src/content/posts/{id,en}/*.md`, `src/data/site.json`, `src/data/navigation.ts`
- `worker/`, `migrations/`, `tests/` _(Inland)_
- `scripts/` _(Inland)_ + baru: `scripts/brand-audit.mjs`, `scripts/illustrations/kanopi-3d.html`, `scripts/illustrations/render-3d.mjs`
- `migration/url-inventory.csv` (URL Kanopikaca baru)
- `public/` (ikon Kanopikaca, `site.webmanifest`, `_headers`, `_redirects`, kunci IndexNow baru)
- `CLAUDE.md`, `README.md`, `docs/PLAN.md`, `docs/DASHBOARD.md`, `.claude/skills/{cek-sebelum-merge,tambah-artikel}/SKILL.md`

---

### Tugas 1: Kerangka dari Inland, tanpa konten Inland

**Files:**

- Create (salin dari Inland): semua berkas yang dilacak git di Inland **kecuali** `src/content/**`, `src/assets/images/**`, `src/assets/brand/**`, `docs/**`, `migration/**`, `public/logo-inland.png`, `public/b9a7809eb75f8024c29bde6be4b81bbb.txt`, `public/favicon*`, `public/icon-*`, `public/apple-touch-icon.png`, `CLAUDE.md`, `README.md`, `.claude/**`
- Create: `src/content/pages/id/home.json`, `src/content/pages/en/home.json` (sementara, minimal valid)
- Create: `migration/url-inventory.csv`
- Modify: `package.json` (`name: "kanopikaca-id"`, skrip `db:migrate*` → `kanopikaca-db`)
- Modify: `public/_redirects` (hapus semua aturan WordPress; sisakan `/sitemap.xml → /sitemap_index.xml`, `/rss.xml → /feed.xml`, `/en/rss.xml → /en/feed.xml`, 301)

**Interfaces:**

- Produces: proyek yang bisa di-build. `migration/url-inventory.csv` dengan header `path,type,status,source,lastmod_old,content` (format Inland, dibaca `scripts/verify-urls.mjs`).

- [ ] **Step 1:** Salin berkas sesuai daftar (`git -C /home/user/inland.co.id ls-files` → `rsync --files-from`). Simpan `docs/brand/` dan `docs/superpowers/` milik kanopikaca.
- [ ] **Step 2:** Isi `url-inventory.csv` dengan dua baris dulu: `/,page,verified,new-site,,new` dan `/en/,page,verified,new-site,,new`.
- [ ] **Step 3:** Buat `home.json` ID & EN minimal (`template: "home"`, `translationKey: "home"`, `slug: ""`, hero + satu section `cta`), dengan judul/deskripsi SEO sesuai batas. Gambar hero sementara: salin `docs/brand/png/logo-kanopikaca-2000.png` ke `src/assets/images/ilustrasi/sementara.png`.
- [ ] **Step 4:** `npm install` lalu jalankan `npm run format && npm run check && npm test && npm run build`. Expected: semua lulus. `[verify-urls] ✓`, seo-audit 0 error. Perbaiki rujukan berkas Inland yang hilang (mis. import logo) dengan placeholder **hanya bila build gagal**. Merek diganti di Tugas 2.
- [ ] **Step 5:** Commit `"Kerangka situs dari Inland tanpa konten Inland"`.

### Tugas 2: Identitas merek (palet, font, logo, ikon, OG, teks merek)

**Files:**

- Modify: `src/styles/global.css` (ganti token `brand-*`/`espresso-*` dengan skala biru kaca + grafit, token semantik terang & `.dark`)
- Modify: `astro.config.mjs` (`site: 'https://kanopikaca.id'`, font `Inter` `cssVariable: '--font-inter'`), `src/layouts/BaseLayout.astro`, `src/pages/admin/index.astro` (`--font-inter`), `package.json` (ganti `@fontsource-variable/roboto` → `@fontsource-variable/inter`, `@fontsource/roboto` → `@fontsource/inter`)
- Modify: `src/components/Logo.astro` (SVG inline: `logo-kanopikaca.svg` dengan `dark:hidden` + `logo-kanopikaca-latar-gelap.svg` dengan `hidden dark:block`; prop `variant?: 'auto' | 'white'`; alt "Kanopikaca")
- Create: `src/assets/brand/*.svg` (salin dari `docs/brand/`)
- Modify: `src/components/Header.astro` (aria "Kanopikaca — Beranda", hapus `dark:bg-white` di pembungkus logo), `src/components/Footer.astro` (logo `variant="white"`; teks "Kanopikaca, bagian dari grup Inland"; tautan grup: Inland `https://inland.co.id/` / `https://inland.co.id/en/` dan Rope Access Center)
- Modify: `src/lib/og.ts` (font Inter dari `@fontsource/inter`, logo dari `src/assets/brand/logo-kanopikaca-latar-gelap.svg` → PNG via sharp, warna latar `#1E2A35` + aksen gradasi `#18598A→#BDE6F8`, teks domain `kanopikaca.id`)
- Modify: `src/admin/App.tsx` (judul "Kanopikaca Dashboard"), `src/admin/views.tsx:307` (deskripsi default: "…di blog Kanopikaca seputar kanopi kaca rangka hollow."), `src/pages/admin/index.astro` (title), `src/pages/404.astro`, `src/layouts/BaseLayout.astro:114` (RSS title "Kanopikaca — Artikel"), `scripts/postbuild.mjs:30` (regex domain `kanopikaca\.id`), `src/lib/env.ts` (komentar domain)
- Modify: `src/data/site.json` (`name`/`legalName: "Kanopikaca"`, `url: "https://kanopikaca.id"`, tagline ID "Fabrikasi & Pemasangan Kanopi Kaca Rangka Hollow" / EN "Hollow-Frame Glass Canopy Fabrication & Installation", `whatsappMessage` "Halo Kanopikaca" / "Hello Kanopikaca", data lain sesuai Global Constraints)
- Create: `public/favicon.ico`, `public/favicon-48.png`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` (dari `docs/brand/ikon-kanopikaca-gelap.svg` via sharp; ico berisi 16/32/48), `public/logo-kanopikaca.png` (dari `png/logo-kanopikaca-2000.png`, lebar 600)
- Modify: `public/site.webmanifest` (`name: "Kanopikaca"`, `theme_color: "#1E2A35"`, `background_color: "#F4F8FB"`)

**Interfaces:**

- Produces: `<Logo variant?: 'auto' | 'white' class?: string />`. Token Tailwind `brand-50…950` (skala biru kaca, `brand-700 = #18598A`) dan token semantik yang sama namanya dengan Inland (`ink`, `muted`, `heading`, `surface`, `surface-alt`, `card`, `line`, `accent`, `accent-strong`), sehingga komponen Inland tidak perlu diubah.

- [ ] **Step 1:** Ganti token di `global.css`. Skala `brand`: 50 `#F4F8FB`, 100 `#E3F2FA`, 200 `#BDE6F8`, 300 `#8CCDEC`, 400 `#4FA2D2`, 500 `#2F86BD`, 600 `#2677AC`, 700 `#18598A`, 800 `#134870`, 900 `#1E2A35`, 950 `#111920`. `espresso-*` diganti nama `graphite-*` (50 `#F4F6F8` … 700 `#1E2A35`, 900 `#111920`). Ganti semua `espresso-` di `src/` menjadi `graphite-`. Token `.dark` sesuai Global Constraints.
- [ ] **Step 2:** Ganti font ke Inter (konfigurasi, layout, admin, og.ts, package.json), lalu `npm install`.
- [ ] **Step 3:** Logo, ikon, manifest, OG, dan semua teks merek pada daftar Files.
- [ ] **Step 4:** Jalankan `npm run format && npm run check && npm test && npm run build`. Expected: lulus. Lalu `grep -rIl "logo-inland\|Roboto\|roboto" src public scripts astro.config.mjs` → kosong.
- [ ] **Step 5:** Playwright: buka `/` di `npm run preview`, ambil screenshot terang & gelap (toggle `ThemeToggle`), cek logo berganti versi dan teks terbaca.
- [ ] **Step 6:** Commit `"Identitas merek Kanopikaca: palet biru kaca, Inter, logo, ikon, OG"`.

### Tugas 3: Worker & infrastruktur

**Files:**

- Modify: `tests/worker.test.ts`, `tests/indexnow.test.ts` (dulu, TDD)
- Modify: `worker/index.ts` (komentar, back link default ID `/kontak/`, pesan `Halo Kanopikaca, saya ${name}.` / `Hello Kanopikaca, my name is ${name}.`), `worker/auth.ts` (cookie `kanopikaca_admin`, `kanopikaca_oauth_state`, User-Agent `kanopikaca-dashboard`), `worker/github.ts` (User-Agent, committer/author `Kanopikaca Dashboard` <`dashboard@kanopikaca.id`>), `worker/env.ts` (komentar)
- Modify: `wrangler.jsonc` (`name: "kanopikaca-id"`, `GITHUB_REPO: "inland-code/kanopikaca"`, D1 `database_name: "kanopikaca-db"`, `database_id: "GANTI-SETELAH-wrangler-d1-create"`, cron `"7 * * * *"`)
- Create: `public/<32-hex>.txt` (kunci IndexNow baru: `openssl rand -hex 16`, isi berkas = kunci). Modify: tempat kunci dirujuk (cari `b9a7809e` di repo)
- Modify: `.env.example` (nama variabel sama, contoh nilai netral)

**Interfaces:**

- Consumes: kontrak handler Worker Inland (`POST /api/contact`, `/api/auth/*`, `/api/admin/*`, `scheduled`). Tidak ada perubahan signature.

- [ ] **Step 1:** Ubah test lebih dulu. Di `worker.test.ts`: `ORIGIN = 'https://kanopikaca.example'`, `GITHUB_REPO: 'inland-code/kanopikaca'`, `page: '/kontak/'`, `service: 'Kanopi carport'`, `expect(loc).toContain('Halo Kanopikaca, saya Budi.')`. Tambahkan test baru `'gagal validasi kembali ke /kontak/ bila page kosong'`: POST tanpa `page` dan tanpa `name` → status 303 dan `Location` diakhiri `/kontak/?error=` (ikuti format query error yang dipakai handler Inland). Di `indexnow.test.ts`: ganti host/URL `inland.co.id` → `kanopikaca.id`. Bila ada test cookie, harapkan `kanopikaca_admin`.
- [ ] **Step 2:** `npm test`. Expected: FAIL pada pesan "Halo Kanopikaca", back link, dan cookie.
- [ ] **Step 3:** Ubah `worker/*`, `wrangler.jsonc`, kunci IndexNow, dan `.env.example` sesuai daftar Files.
- [ ] **Step 4:** `npm test` → PASS semua. `npm run check` → 0 error.
- [ ] **Step 5:** Commit `"Worker & infrastruktur Kanopikaca: D1 kanopikaca-db, cookie, pesan WhatsApp, IndexNow"`.

### Tugas 4: Entitas SEO/GEO (JSON-LD organisasi & llms.txt)

**Files:**

- Modify: `src/lib/seo.ts` (fungsi organisasi), `src/pages/llms.txt.ts`
- Test: `tests/seo.test.ts`

**Interfaces:**

- Produces: fungsi organisasi Inland yang sudah ada di `src/lib/seo.ts` (nama tetap sama, cek dengan `grep -n "export function" src/lib/seo.ts`), kini mengembalikan `@type: ['Organization', 'HomeAndConstructionBusiness']`, `name: 'Kanopikaca'`, `url: 'https://kanopikaca.id/'`, `logo`/`image` `https://kanopikaca.id/logo-kanopikaca.png`, `description` tentang fabrikasi & pemasangan kanopi kaca rangka hollow untuk rumah, ruko, dan gedung di Jabodetabek dengan workshop sendiri, `parentOrganization: { '@type': 'Organization', name: 'Inland', url: 'https://inland.co.id/' }`. **Tanpa** `subOrganization` RAC. `sameAs` dari `site.social` yang terisi (saat ini kosong → tidak ada properti).

- [ ] **Step 1:** Tulis `tests/seo.test.ts`: test `'organisasi = Kanopikaca dengan induk Inland'` yang memeriksa `@type` memuat `'HomeAndConstructionBusiness'`, `name === 'Kanopikaca'`, `parentOrganization.name === 'Inland'`, `parentOrganization.url === 'https://inland.co.id/'`, `subOrganization` undefined, dan `JSON.stringify(result)` tidak memuat `logo-inland`. Bila `seo.ts` bergantung pada modul virtual Astro, tambahkan alias di `vitest.config.ts` atau pisahkan fungsi murni ke `src/lib/organization.ts` dan uji itu.
- [ ] **Step 2:** `npx vitest run tests/seo.test.ts` → FAIL.
- [ ] **Step 3:** Ubah fungsi organisasi. Di `llms.txt.ts`, ganti fakta entitas: Kanopikaca = brand fabrikasi & pemasangan kanopi kaca rangka besi hollow, grup Inland (https://inland.co.id), workshop sendiri, area Jabodetabek, kontak WA & email. Hapus kalimat RAC versi Inland, ganti dengan "Satu grup dengan Inland dan Rope Access Center (https://ropeaccesscenter.id)".
- [ ] **Step 4:** `npm test` → PASS. `npm run build` → seo-audit 0 error.
- [ ] **Step 5:** Commit `"JSON-LD organisasi Kanopikaca (induk Inland) dan fakta llms.txt"`.

### Tugas 5: Gambar versi gelap (hero & akordeon)

**Files:**

- Modify: `src/content/schema.ts` (hero: `imageDark: img('Gambar versi mode gelap').optional()`; section `accordion-media`: `imageDark` sama)
- Modify: `src/components/PageHero.astro`, `src/components/sections/AccordionMedia.astro`
- Test: `tests/schema.test.ts`

**Interfaces:**

- Produces: field opsional `hero.imageDark` dan `accordion-media.imageDark` (path relatif `src/assets/images`, sama seperti `image`). Komponen merender `image` dengan class `dark:hidden` dan `imageDark` dengan `hidden dark:block` bila ada. Bila tidak ada, `image` tampil di kedua mode. Dashboard otomatis menampilkan field baru (form dari skema).

- [ ] **Step 1:** `tests/schema.test.ts`: `'hero menerima imageDark opsional'` (parse halaman dengan dan tanpa `imageDark` → keduanya sukses) dan `'accordion-media menerima imageDark opsional'`.
- [ ] **Step 2:** `npx vitest run tests/schema.test.ts` → FAIL (field tak dikenal dibuang/ditolak sesuai mode zod; pastikan test memeriksa nilai hasil parse `imageDark` sama dengan input).
- [ ] **Step 3:** Tambahkan field & render di komponen (pakai helper gambar Inland yang sama dengan `image`, `loading`/`fetchpriority` sama).
- [ ] **Step 4:** `npm test` → PASS. Build lulus. Playwright: halaman dengan `imageDark` menampilkan gambar berbeda saat class `dark` di `<html>` (cek `getComputedStyle(...).display`).
- [ ] **Step 5:** Commit `"Gambar versi mode gelap untuk hero dan akordeon"`.

### Tugas 6: Section `steps` (cara kerja)

**Files:**

- Modify: `src/content/schema.ts` (anggota baru `sectionSchema`)
- Create: `src/components/sections/Steps.astro`
- Modify: `src/components/sections/Sections.astro` (cabang `steps`)
- Test: `tests/schema.test.ts`

**Interfaces:**

- Produces: `{ type: 'steps', eyebrow?, title, intro?, items: { title: string; text: string }[] (min 3, max 6) }`, meta title "Langkah kerja". Render: daftar `<ol>` bernomor horizontal di desktop (garis gradasi `brand-400 → transparan` antar-nomor), vertikal di mobile, sesuai mockup v2. Tanpa JS.

- [ ] **Step 1:** Test `'steps butuh 3–6 langkah'`: 2 item → gagal, 5 item → sukses.
- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Implementasi skema + komponen + cabang di `Sections.astro`.
- [ ] **Step 4:** `npm test` PASS. Build lulus. Cek `/admin/schema.json` memuat `steps`.
- [ ] **Step 5:** Commit `"Section langkah kerja (steps)"`.

### Tugas 7: Ilustrasi 3D kanopi kaca rangka hollow

**Files:**

- Create: `scripts/illustrations/kanopi-3d.html` (scene three.js, parameter URL `scene` & `theme`), `scripts/illustrations/render-3d.mjs` (Playwright: menyajikan berkas lewat `page.route`, render tiap scene × tema, simpan PNG, lalu `sharp().trim()`)
- Create: `src/assets/images/ilustrasi/{rumah,carport,ruko,detail}-{terang,gelap}.png`
- Modify: `package.json` (devDependency `three`, skrip `"illustrations": "node scripts/illustrations/render-3d.mjs"`)
- Delete: `src/assets/images/ilustrasi/sementara.png` (setelah Tugas 8 tidak lagi merujuknya)

**Interfaces:**

- Produces: 8 PNG transparan, lebar ≥ 1600 px, nama tetap seperti di atas (dirujuk Tugas 8 sebagai `ilustrasi/<scene>-<tema>.png`).

Acuan prototipe yang disetujui pemilik: `/home/user/mockup-kanopikaca/img/kanopi-3d-{light,dark}.png` dan skrip `/tmp/claude-0/s/196710798718/scratchpad/r3d/{scene.html,render.cjs}`. Bila scratchpad sudah hilang, susun ulang dari uraian berikut. Konstruksi (meter): dinding 8.2×4.2; balok dinding hollow 8×16 cm di y 3.25; balok depan di z 4.0, y 2.95; tiang 10×10 cm; 7 kasau 5×10 cm; 2 gording; panel kaca `#7FC3E6` opacity 0.42 dengan clearcoat; rangka cat `#262F37` metalness 0.6; tema gelap memakai dinding lebih gelap dan eksposur 0.95; tone mapping ACES; RoomEnvironment; bayangan PCF soft; latar transparan dengan `ShadowMaterial`. Chromium dijalankan dengan `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.

- [ ] **Step 1:** Pindahkan prototipe menjadi scene `rumah` (sama dengan prototipe).
- [ ] **Step 2:** Tambah scene `carport`: bentang 6.4 m × kedalaman 5.5 m, 3 tiang depan, mobil sederhana (kotak membulat abu) di bawahnya.
- [ ] **Step 3:** Tambah scene `ruko`: muka ruko 2 lantai (rolling door + jendela atas), kanopi kedalaman 1.6 m **tanpa tiang** dengan 3 besi tarik ke dinding di atasnya.
- [ ] **Step 4:** Tambah scene `detail`: close-up satu sudut (kasau, gording, karet, panel kaca, garis sealant, balok depan + talang), kamera dekat.
- [ ] **Step 5:** `npm run illustrations`. Expected: 8 berkas dibuat. Periksa tiap PNG secara visual (Read): konstruksi masuk akal, tidak ada objek terpotong, versi gelap terbaca di latar `#111920`.
- [ ] **Step 6:** Commit `"Ilustrasi 3D kanopi kaca rangka hollow (rumah, carport, ruko, detail)"`.

### Tugas 8: Halaman, menu, dan teks antarmuka (ID + EN)

**Files:**

- Create/Modify: `src/content/pages/{id,en}/*.json` untuk 9 halaman (lihat tabel), `src/data/navigation.ts`, `src/i18n/ui.ts` (string "Inland" → "Kanopikaca", label menu), `migration/url-inventory.csv` (18 baris)

| translationKey       | template   | ID slug                   | EN slug                             |
| -------------------- | ---------- | ------------------------- | ----------------------------------- |
| `home`               | `home`     | ``                        | ``                                  |
| `service-home`       | `service`  | `kanopi-kaca-rumah`       | `glass-canopy-for-homes`            |
| `service-carport`    | `service`  | `kanopi-kaca-carport`     | `glass-carport-canopy`              |
| `service-commercial` | `service`  | `kanopi-kaca-ruko-gedung` | `glass-canopy-shophouses-buildings` |
| `price`              | `generic`  | `harga-kanopi-kaca`       | `glass-canopy-price`                |
| `about`              | `about`    | `tentang-kanopikaca`      | `about-kanopikaca`                  |
| `contact`            | `contact`  | `kontak`                  | `contact`                           |
| `articles`           | `articles` | `artikel`                 | `articles`                          |
| `privacy`            | `generic`  | `kebijakan-privasi`       | `privacy-policy`                    |

Isi per halaman:

- **home**: hero (`ilustrasi/rumah-terang.png`, `imageDark` `rumah-gelap`, judul "Kanopi kaca rangka hollow, dibuat di workshop sendiri", tombol WhatsApp + "Lihat kisaran harga" → `/harga-kanopi-kaca/`) → `trust` (3 poin: kaca tempered/laminated, gambar kerja sebelum produksi, grup Inland) → `service-cards` "Untuk siapa" (3 kartu → rumah, carport, ruko & gedung) → `accordion-media` bernomor "Bagian-bagian kanopi kaca rangka hollow" (6 poin, gambar `detail-*`) → `table` "Pilihan umum di pasar" (5 baris dari mockup v2 + catatan) → `steps` (5 langkah mockup v2) → `faq` (4) → `latest-posts` → `cta`.
- **service-\***: hero dengan ilustrasi sesuai (`rumah`/`carport`/`ruko`) → 2× `accordion-media` (konstruksi & pertimbangan khusus kasus) → `table` kisaran pasar per m² untuk kasus itu (catatan wajib "kisaran pasar Jabodetabek 2026, bukan penawaran Kanopikaca") → `steps` → `faq` (5–6) → `cta`. **service-commercial** juga punya poin untuk kontraktor: gambar kerja/shop drawing, spesifikasi material untuk persetujuan, kesiapan subkontraktor.
- **price**: `table` utama (kisaran per m² menurut ukuran hollow × jenis kaca), `table` faktor biaya, `faq` harga, `cta`. Angka kisaran diriset dari sumber publik saat pengerjaan dan dicantumkan sebagai kisaran pasar.
- **about**: workshop sendiri (tanpa lokasi/kapasitas/tahun), proses, grup Inland (tautan inland.co.id & ropeaccesscenter.id), `cta`.
- **contact**: section `contact` Inland.
- **privacy**: teks generik (data formulir: nama, nomor, pesan; disimpan untuk menindaklanjuti; kontak `info@inland.co.id`).

Menu `mainNav`: home · Kanopi Rumah (`service-home`) · Carport (`service-carport`) · Ruko & Gedung (`service-commercial`) · Harga (`price`) · Artikel (`articles`) · Tentang (`about`) · Kontak (`contact`), tanpa submenu.

- [ ] **Step 1:** Tulis 18 berkas halaman (ID dulu, lalu EN terjemahan natural, bukan harfiah). Semua judul/deskripsi SEO dalam batas.
- [ ] **Step 2:** Ubah `navigation.ts`, `ui.ts`, dan isi `url-inventory.csv` dengan 18 path (status `verified`, source `new-site`).
- [ ] **Step 3:** `npm run format && npm run check && npm run build`. Expected: verify-urls ✓ 18 URL, seo-audit 0 error (termasuk halaman yatim & tautan rusak).
- [ ] **Step 4:** Playwright desktop 1280 & mobile (iPhone 13), terang & gelap, untuk `/`, `/kanopi-kaca-carport/`, `/en/`, `/en/glass-carport-canopy/`: cek pemilih bahasa menuju pasangan yang benar (klik → status 200, URL sesuai tabel) dan menu mobile berfungsi. Kirim screenshot Beranda ke pemilik.
- [ ] **Step 5:** Commit `"Halaman Kanopikaca ID & EN, menu, dan inventaris URL"`.

### Tugas 9: Empat artikel awal (ID + EN)

**Files:**

- Create: `src/content/posts/{id,en}/<slug>.md` × 4 pasang
- Modify: `migration/url-inventory.csv` (+8 baris, `type: post`)

Ikuti pola skill `tambah-artikel` Inland (`/home/user/inland.co.id/.claude/skills/tambah-artikel/SKILL.md`): frontmatter skema post, `translationKey`, FAQ, referensi sumber kredibel, tautan ke halaman layanan & harga. Topik (slug final dari riset kata kunci): tempered vs laminated untuk kanopi; ukuran besi hollow untuk kanopi kaca; perawatan kanopi kaca & mencegah karat rangka; kanopi kaca vs polycarbonate/alderon. Gambar unggulan: ilustrasi 3D yang paling relevan (tanpa membuat gambar baru).

- [ ] **Step 1:** Riset kata kunci singkat (WebSearch) untuk 4 topik, tetapkan slug ID & EN.
- [ ] **Step 2:** Tulis 8 berkas.
- [ ] **Step 3:** `npm run build` → verify-urls ✓ 26 URL, seo-audit 0 error. `latest-posts` di Beranda menampilkan artikel.
- [ ] **Step 4:** Commit `"Empat artikel awal Kanopikaca (ID & EN)"`.

### Tugas 10: Dokumen & skill proyek

**Files:**

- Create: `CLAUDE.md` (struktur sama dengan CLAUDE.md Inland: aturan wajib Global Constraints, alur kerja, arsitektur singkat, skill proyek), `README.md` (perintah & struktur, dari README Inland), `docs/PLAN.md` (riwayat keputusan dari spec §5 + status fase), `docs/DASHBOARD.md` (dari Inland: setup PAT, OAuth App "Kanopikaca Dashboard" callback `https://kanopikaca.id/api/auth/callback` + workers.dev, `SESSION_SECRET`, `ADMIN_EMAIL`, D1 `kanopikaca-db`, cara pakai dashboard)
- Create: `.claude/skills/cek-sebelum-merge/SKILL.md`, `.claude/skills/tambah-artikel/SKILL.md` (dari Inland, ganti merek/topik ke kanopi kaca rangka hollow)

- [ ] **Step 1:** Tulis berkas-berkas. Tanpa email pribadi, tanpa rahasia.
- [ ] **Step 2:** `npm run format:check` lulus. `grep -rIn "inland-db\|inland_admin\|kontak-inland" CLAUDE.md README.md docs .claude` → kosong.
- [ ] **Step 3:** Commit `"CLAUDE.md, README, PLAN, DASHBOARD, dan skill proyek Kanopikaca"`.

### Tugas 11: Audit merek & klaim, verifikasi akhir, PR siap

**Files:**

- Create: `scripts/brand-audit.mjs`
- Modify: `package.json` (tambahkan `&& node scripts/brand-audit.mjs` di akhir skrip `build`)
- Test: `tests/brand-audit.test.ts`

**Interfaces:**

- Produces: `export function auditHtml(html: string, path: string): string[]` dan `export function auditContent(text: string, path: string): string[]` (mengembalikan daftar pelanggaran). CLI memindai `dist/**/*.html` + `src/content/**`, lalu exit 1 bila ada pelanggaran.
- Aturan `auditHtml`: tolak `logo-inland`, `inland_admin`, `kontak-inland`, `Halo Inland`, `Inland Dashboard`, `#f2821f`/`#F2821F`, `Roboto`.
- Aturan `auditContent` (case-insensitive, kata utuh): tolak `gratis`, `garansi`, `bergaransi`, `tahun pengalaman`, `bersertifikat`, `free survey`, `warranty`, `years of experience`, `certified`, dan pola `\d+\+?\s*(proyek|klien|projects|clients)`.

- [ ] **Step 1:** `tests/brand-audit.test.ts`: `auditHtml('<img src="/logo-inland.png">','/')` → 1 pelanggaran; HTML bersih → `[]`; `auditContent('Survei gratis!','x.json')` → 1; `auditContent('Lebih dari 100+ proyek','x.md')` → 1; `auditContent('kaca tempered 10 mm','x.md')` → `[]`.
- [ ] **Step 2:** Jalankan → FAIL.
- [ ] **Step 3:** Implementasi + sambungkan ke `build`.
- [ ] **Step 4:** `npm run format && npm run check && npm test && npm run build`. Expected: semua lulus, termasuk brand-audit. Perbaiki konten bila audit menemukan pelanggaran.
- [ ] **Step 5:** `npm run build:production` + `npm run preview`. Jalankan Lighthouse (mobile & desktop) untuk `/`, `/kanopi-kaca-carport/`, `/en/`. Target performa ≥ 95, aksesibilitas/best practices/SEO 100, CLS 0, 0 KB JS publik selain skrip tema inline. Catat angka di `docs/PLAN.md`.
- [ ] **Step 6:** Jalankan skill `cek-sebelum-merge`. Commit `"Audit merek & klaim di build, verifikasi akhir"`, push, perbarui deskripsi PR draft #2 (ringkasan semua tugas + langkah peluncuran §6.8 spec), tunggu cek `check` hijau.
- [ ] **Step 7:** Laporkan ke pemilik dalam bahasa sederhana. Setelah pemilik meminta merge, pandu peluncuran §6.8 spec satu per satu (Workers Builds, D1, secret, OAuth App, domain, Search Console).
