import { describe, expect, it } from 'vitest';
import { auditContent, auditHtml } from '../scripts/brand-audit.mjs';

describe('audit merek (HTML hasil build)', () => {
  it('menolak sisa merek Inland', () => {
    expect(auditHtml('<img src="/logo-inland.png">', '/')).toHaveLength(1);
  });
  it('HTML bersih lolos', () => {
    expect(auditHtml('<h1>Kanopi kaca rangka hollow</h1>', '/')).toEqual([]);
  });
});

describe('audit klaim (konten)', () => {
  it('menolak klaim gratis', () => {
    expect(auditContent('Survei gratis!', 'x.json')).toHaveLength(1);
  });
  it('menolak angka jumlah proyek', () => {
    expect(auditContent('Lebih dari 100+ proyek', 'x.md')).toHaveLength(1);
  });
  it('teks teknis biasa lolos', () => {
    expect(auditContent('kaca tempered 10 mm', 'x.md')).toEqual([]);
  });
});

describe('gambar visual (tanpa label ilustrasi, keputusan pemilik Des 2026)', () => {
  it('gambar visual tanpa label lolos', () => {
    expect(auditHtml('<div><img src="/_astro/visual-rumah.Ab12.webp" alt="x"></div>', '/')).toEqual([]);
  });
});
