---
name: cek-sebelum-merge
description: Gunakan sebelum melaporkan pekerjaan selesai, membuat PR, atau menggabungkan PR di repo Kanopikaca. Daftar periksa verifikasi berbasis bukti.
---

# Cek sebelum merge

Jangan bilang "selesai" atau "lolos" tanpa melihat output perintahnya sendiri.

## Perintah wajib (urut)

```bash
npm run format          # lalu: npm run format:check
npm run check           # harus exit 0: "0 errors" dari astro check DAN tanpa error dari tsc -p worker
npm test                # semua lulus
npm run build           # "[verify-urls] ✓", "[brand-audit] ✓", dan "[seo-audit] ✓ 0 error"
```

## Periksa diff

- `git diff --stat origin/main` — hanya file yang dimaksud.
- Tidak ada rahasia, email pribadi pemilik, kredit desainer pihak ketiga, atau ID model AI.
- URL yang sudah tayang tidak berubah; halaman ID & EN berpasangan; tautan internal memakai URL yang ada.
- Tidak ada garansi, sertifikasi, jumlah proyek, testimoni, atau statistik yang dikarang.
  **Tidak ada angka harga sama sekali** (termasuk kisaran pasar) — keputusan pemilik.
- Perubahan tampilan: screenshot dicek **terang & gelap** (desktop; mobile bila menyentuh layout).

## PR & merge

1. Commit (Bahasa Indonesia) → push branch kerja → PR **draft** dengan ringkasan + daftar pengujian.
2. Tunggu cek GitHub `check` = success (`gh api repos/inland-code/kanopikaca/commits/<sha>/check-runs`).
3. **Merge hanya bila pemilik meminta**: tandai ready for review → squash merge dengan `sha` head.
4. Beri tahu pemilik cara cek di situs live (deploy 2–5 menit, `https://kanopikaca.id/?cek=1`).
