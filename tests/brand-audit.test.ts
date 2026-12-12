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

describe('audit label ilustrasi (gambar visual realistis)', () => {
  const img = '<img src="/_astro/visual-rumah.Ab12.webp" alt="x">';
  const label = '<span data-label="ilustrasi">Ilustrasi</span>';
  it('menolak gambar visual tanpa label "Ilustrasi"', () => {
    expect(auditHtml(`<div>${img}</div>`, '/')).toHaveLength(1);
  });
  it('gambar visual dengan label lolos', () => {
    expect(auditHtml(`<div>${img}${label}</div>`, '/')).toEqual([]);
  });
  it('setiap gambar visual butuh labelnya sendiri', () => {
    expect(auditHtml(`<div>${img}${label}</div><div>${img}</div>`, '/')).toHaveLength(1);
  });
  it('gambar biasa tidak butuh label', () => {
    expect(auditHtml('<img src="/_astro/foto-proyek.Ab12.webp">', '/')).toEqual([]);
  });
});
