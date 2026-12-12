import { describe, expect, it } from 'vitest';
import { parseRedirects } from '../scripts/verify-urls.mjs';

describe('parseRedirects (_redirects)', () => {
  it('membaca redirect 301 dan mengabaikan komentar', () => {
    const text = '# komentar\n/harga-kanopi-kaca/        /kontak/       301\n/a/ /b/ 302\n';
    expect(parseRedirects(text)).toEqual(new Map([['/harga-kanopi-kaca/', '/kontak/']]));
  });
  it('baris kosong atau rusak diabaikan', () => {
    expect(parseRedirects('\n/hanya-satu\n')).toEqual(new Map());
  });
});
