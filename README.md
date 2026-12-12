# kanopikaca.id

Situs resmi **Kanopikaca — Fabrikasi & Pemasangan Kanopi Kaca Rangka Hollow** (grup Inland): Astro (statis) +
Cloudflare Workers, dengan dashboard pemilik di `/admin`. Rencana & status: [`docs/PLAN.md`](docs/PLAN.md) ·
Dashboard: [`docs/DASHBOARD.md`](docs/DASHBOARD.md) · Logo: [`docs/brand/`](docs/brand/).

> **Developer/engineer baru?** Mulai dari [`docs/DEVELOPER.md`](docs/DEVELOPER.md): aturan wajib, arsitektur,
> model konten, alur kerja, dan masalah umum untuk ketiga situs grup Inland.

## Perintah

```bash
npm install
npm run dev               # http://localhost:4321
npm run build             # build staging (noindex) + verifikasi URL + audit SEO
npm run build:production  # build produksi (indexable)
npm run preview           # sajikan dist/ + Worker lewat Wrangler
npm run check             # type check situs + Worker
npm test                  # unit test (Worker, skema, JSON-LD)
npm run format            # Prettier
npm run illustrations     # render ilustrasi 3D cadangan (butuh Chromium Playwright)
```

Deploy: setiap push ke `main` otomatis di-build & di-deploy oleh **Cloudflare Workers Builds**.
GitHub Actions hanya menjalankan pemeriksaan (format, type check, test, build).

## Struktur

| Lokasi                             | Isi                                                                              |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| `src/content/schema.ts`            | Skema konten (zod) — dipakai build **dan** form dashboard                        |
| `src/content/pages/{id,en}/*.json` | Halaman: SEO, hero, section                                                      |
| `src/content/posts/{id,en}/*.md`   | Artikel                                                                          |
| `src/assets/images/**`             | Media (di repo), dioptimasi ke AVIF/WebP saat build                              |
| `src/assets/brand/`                | Logo SVG (disisipkan inline oleh `Logo.astro`)                                   |
| `src/data/site.json`               | Data bisnis: NAP, WhatsApp, jam buka, media sosial                               |
| `src/pages/[...slug].astro`        | Satu route untuk semua halaman & artikel → `src/views/{PageView,PostView}.astro` |
| `src/components/sections/`         | Komponen section (hero, kartu, akordeon, tabel, langkah, FAQ, kontak, …)         |
| `src/lib/`                         | Routing & i18n, SEO/JSON-LD, sitemap, Markdown untuk LLM, gambar OG              |
| `src/admin/`                       | Dashboard (Preact, hanya dimuat di `/admin`)                                     |
| `worker/`                          | Cloudflare Worker: formulir kontak (D1 → WhatsApp), login GitHub, API dashboard  |
| `migrations/`                      | Skema database D1                                                                |
| `scripts/`                         | Pasca-build: CSP + noindex staging, verifikasi URL, audit SEO; ilustrasi 3D      |
| `migration/url-inventory.csv`      | Semua URL yang sudah tayang — build gagal jika ada yang hilang                   |
| `tests/`                           | Unit test (Vitest)                                                               |

## Aturan URL

- Bahasa Indonesia di root: `/kanopi-kaca-carport/`; Bahasa Inggris di `/en/` dengan slug terjemahan:
  `/en/glass-carport-canopy/`.
- Selalu diakhiri `/`; sitemap: `/sitemap_index.xml`.

## Staging vs produksi

Build dari branch `main` di Workers Builds (atau `PUBLIC_SITE_ENV=production`) bisa diindeks; build lain otomatis
`noindex` (meta robots + `X-Robots-Tag` + `robots.txt Disallow`).
