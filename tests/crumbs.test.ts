import { describe, expect, it } from 'vitest';
import { pageSchema } from '../src/content/schema';
import { crumbName } from '../src/lib/crumbs';

const base = {
  translationKey: 'service-home',
  slug: 'kanopi-kaca-rumah',
  template: 'service',
  seo: { title: 'Kanopi Kaca Rumah', description: 'x'.repeat(130) },
  hero: { title: 'Kanopi Kaca Rumah untuk Teras, Pintu Masuk, dan Area Jemur', body: 'Teks', image: 'visual/a.jpg', imageAlt: 'Alt' },
};

describe('nama breadcrumb', () => {
  it('memakai kolom breadcrumb bila diisi', () => {
    const page = pageSchema.parse({ ...base, breadcrumb: 'Kanopi kaca rumah' });
    expect(crumbName(page)).toBe('Kanopi kaca rumah');
  });

  it('kembali ke judul hero bila kosong', () => {
    expect(crumbName(pageSchema.parse(base))).toBe(base.hero.title);
  });
});
