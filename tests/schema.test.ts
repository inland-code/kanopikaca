import { describe, expect, it } from 'vitest';
import { heroSchema, sectionSchema } from '../src/content/schema';

const hero = { title: 'Kanopi', body: 'Teks', image: 'ilustrasi/a.png', imageAlt: 'Alt' };
const accordion = {
  type: 'accordion-media',
  title: 'Detail',
  image: 'ilustrasi/a.png',
  imageAlt: 'Alt',
  items: [{ title: 'Rangka', text: 'Hollow' }],
};

describe('gambar versi mode gelap', () => {
  it('hero menerima imageDark opsional', () => {
    expect(heroSchema.parse(hero).imageDark).toBeUndefined();
    expect(heroSchema.parse({ ...hero, imageDark: 'ilustrasi/b.png' }).imageDark).toBe('ilustrasi/b.png');
  });

  it('accordion-media menerima imageDark opsional', () => {
    const a = sectionSchema.parse(accordion);
    const b = sectionSchema.parse({ ...accordion, imageDark: 'ilustrasi/b.png' });
    expect(a.type === 'accordion-media' && a.imageDark).toBeFalsy();
    expect(b.type === 'accordion-media' && b.imageDark).toBe('ilustrasi/b.png');
  });
});

describe('section steps', () => {
  const item = (n: number) => ({ title: `Langkah ${n}`, text: 'Teks' });
  it('steps butuh 3–6 langkah', () => {
    expect(sectionSchema.safeParse({ type: 'steps', title: 'Cara kerja', items: [1, 2].map(item) }).success).toBe(false);
    expect(sectionSchema.safeParse({ type: 'steps', title: 'Cara kerja', items: [1, 2, 3, 4, 5].map(item) }).success).toBe(true);
    expect(sectionSchema.safeParse({ type: 'steps', title: 'Cara kerja', items: [1, 2, 3, 4, 5, 6, 7].map(item) }).success).toBe(false);
  });
});
