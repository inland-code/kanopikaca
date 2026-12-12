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
