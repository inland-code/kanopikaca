import { describe, expect, it } from 'vitest';
import { organizationSchema } from '../src/lib/seo';

describe('JSON-LD organisasi', () => {
  it('organisasi = Kanopikaca dengan induk Inland', () => {
    const org = organizationSchema() as Record<string, unknown> & {
      parentOrganization?: { name?: string; url?: string };
    };
    expect(org['@type']).toContain('HomeAndConstructionBusiness');
    expect(org.name).toBe('Kanopikaca');
    expect(org.parentOrganization?.name).toBe('Inland');
    expect(org.parentOrganization?.url).toBe('https://inland.co.id/');
    expect(org.subOrganization).toBeUndefined();
    expect(JSON.stringify(org)).not.toContain('logo-inland');
  });
});

describe('JSON-LD organisasi tanpa sameAs', () => {
  it('tidak mengklaim akun media sosial Inland sebagai milik Kanopikaca', () => {
    expect((organizationSchema() as Record<string, unknown>).sameAs).toBeUndefined();
  });
});
