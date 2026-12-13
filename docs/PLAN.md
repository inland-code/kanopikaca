# Rencana & riwayat keputusan — kanopikaca.id

Rancangan lengkap: [`docs/superpowers/specs/2026-12-12-situs-kanopikaca-design.md`](superpowers/specs/2026-12-12-situs-kanopikaca-design.md) ·
rencana kerja: [`docs/superpowers/plans/2026-12-12-situs-kanopikaca.md`](superpowers/plans/2026-12-12-situs-kanopikaca.md).

## Keputusan pemilik

1. Kanopikaca adalah brand tersendiri (fabrikasi & pemasangan kanopi kaca), bukan sub-layanan Inland. Tetap **satu
   grup** dengan Inland dan Rope Access Center, saling menautkan.
2. Domain `kanopikaca.id`, mulai dari nol.
3. Pelanggan: pemilik rumah dan kontraktor (rumah tinggal dan gedung).
4. Kontak & alamat memakai data Inland dulu.
5. Logo "garis atap": panel kaca miring bergradasi biru gelap (kiri) → biru terang (kanan) di atas tulisan
   `kanopi` (Inter Light) + `kaca` (Inter Bold), tanpa tagline. Panduan: `docs/brand/panduan-logo.html`.
6. Warna: Grafit Kanopi `#1E2A35`, Biru Kaca Tua `#18598A`, Biru Kaca `#4FA2D2`, Biru Kaca Muda `#BDE6F8`,
   Putih Kabut `#F4F8FB`. Font Inter.
7. Tampilan mengikuti mockup Beranda v2; mode terang & gelap; dua bahasa (ID/EN).
8. Ilustrasi 3D kanopi kaca rangka hollow sebagai gambar sampai foto asli tersedia. **Diperbarui 12 Des 2026:** diganti visual
   realistis buatan pemilik (ChatGPT) dengan bentuk kanopi yang benar, selalu berlabel "Ilustrasi" di halaman, kartu artikel,
   dan gambar OG. **Diperbarui 12 Des 2026 (malam):** label "Ilustrasi" di atas gambar dihapus atas permintaan pemilik;
   alt teks tetap "Ilustrasi …" dan visual tetap tidak disebut sebagai proyek.
9. Fokus tahap pertama: rangka besi hollow.
10. Workshop fabrikasi milik sendiri.

## Status

| Fase                                                                   | Status              |
| ---------------------------------------------------------------------- | ------------------- |
| Logo & panduan merek                                                   | ✅                  |
| Kerangka situs dari Inland, identitas merek, Worker                    | ✅ (PR #2)          |
| 9 halaman ID + EN, 4 artikel, ilustrasi 3D                             | ✅ (PR #2)          |
| Peluncuran: Workers Builds, D1, secret, OAuth App, DNS, Search Console | ⏳ menunggu pemilik |
| Tautan dari situs Inland & RAC ke Kanopikaca                           | ⏳ PR terpisah      |
| Foto proyek asli & galeri                                              | ⏳ menunggu foto    |

## Lighthouse (build produksi lokal, 2026-12-12)

| Halaman                 | Ponsel (perf/a11y/BP/SEO) | Desktop         | CLS |
| ----------------------- | ------------------------- | --------------- | --- |
| `/`                     | 100/100/100/100           | 100/100/100/100 | 0   |
| `/kanopi-kaca-carport/` | 100/100/100/100           | 100/100/100/100 | 0   |
| `/en/`                  | 100/100/100/100           | 100/100/100/100 | 0   |

Halaman publik tanpa berkas JavaScript (hanya skrip tema & data terstruktur inline).

## Keputusan setelah peluncuran

- **12 Des 2026 — tanpa harga.** Pemilik memutuskan situs tidak menampilkan harga sama sekali. Halaman
  `/harga-kanopi-kaca/` & `/en/glass-canopy-price/` dihapus dan dialihkan 301 ke Kontak; tabel kisaran biaya di halaman
  layanan, menu "Harga", dan tautan ke halaman harga di artikel dihapus. `verify-urls` kini menerima URL lama yang
  dialihkan 301 ke halaman yang ada.

## Langkah peluncuran (dipandu satu per satu)

1. ✅ Database D1 `kanopikaca-db` dibuat (APAC), tabel terpasang, `database_id` di `wrangler.jsonc`.
2. ✅ Cloudflare Workers Builds terhubung: Worker `kanopikaca`, repo `inland-code/kanopikaca`, hanya branch `main` (tanpa build preview).
3. ✅ Token GitHub, OAuth App "Kanopikaca Dashboard", dan 4 secret Worker terpasang; login `/admin` berhasil.
4. ✅ DNS: A record lama `2.57.91.91` dan CNAME `www` dihapus; custom domain `kanopikaca.id` & `www.kanopikaca.id` → Worker `kanopikaca`. Situs tayang 12 Des 2026.
5. ✅ Google Search Console: properti domain diverifikasi (lewat Cloudflare), `sitemap_index.xml` dikirim.

## Sub-layanan Balkon & Mezzanine (2026-12-13)

Permintaan pemilik: satu halaman layanan terpisah untuk railing kaca, kanopi kaca balkon, dan struktur mezzanine/balkon
rangka besi — `/balkon-mezzanine/` dan `/en/balcony-mezzanine/` (`translationKey: service-balcony-mezzanine`). Masuk menu
("Balkon & Mezzanine"; jarak menu header dirapatkan agar muat di 1280 px), footer, kartu layanan Beranda & Tentang. Gambar sementara memakai
visual yang ada; perlu visual balkon/mezzanine bila tersedia.

Revisi copywriting & SEO dari tim (13 Des 2026) diterapkan ke ID & EN: meta description, H1, hero, kartu, bagian railing/kanopi/
mezzanine (dengan catatan keselamatan), tahapan, 7 FAQ, CTA, kartu Beranda/Tentang, label menu/footer/breadcrumb.
