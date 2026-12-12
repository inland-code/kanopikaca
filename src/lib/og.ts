import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';
import site from '@/data/site.json';

/**
 * Gambar Open Graph bermerek 1200×630 (preview saat link dibagikan ke WhatsApp, Facebook, LinkedIn, X).
 * Dibuat saat build: gambar halaman + panel grafit brand + logo + judul. Teks dirender menjadi path oleh satori,
 * lalu SVG diubah ke PNG oleh sharp — tidak butuh font sistem.
 */

const W = 1200;
const H = 630;
let fonts: { name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[] | undefined;
let logo: string | undefined;

async function assets() {
  fonts ??= [
    {
      name: 'Inter',
      data: await readFile('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: await readFile('node_modules/@fontsource/inter/files/inter-latin-700-normal.woff'),
      weight: 700,
      style: 'normal',
    },
  ];
  logo ??= `data:image/png;base64,${(await sharp('src/assets/brand/logo-kanopikaca-latar-gelap.svg', { density: 300 }).resize({ height: 120 }).png().toBuffer()).toString('base64')}`;
  return { fonts, logo };
}

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

export async function renderOg(opts: { title: string; eyebrow?: string; photoPath: string; locale: 'id' | 'en' }): Promise<Buffer> {
  const { fonts, logo } = await assets();
  const photo = `data:image/jpeg;base64,${(
    await (
      opts.photoPath.endsWith('.png')
        ? // Ilustrasi berlatar transparan: tampil utuh di panel terang, bukan dipotong di atas hitam.
          sharp(opts.photoPath)
            .resize(500, H - 80, { fit: 'contain', background: '#F4F8FB' })
            .extend({ top: 40, bottom: 40, left: 30, right: 30, background: '#F4F8FB' })
            .flatten({ background: '#F4F8FB' })
        : sharp(opts.photoPath).resize(560, H, { fit: 'cover', position: 'attention' })
    )
      .jpeg({ quality: 82 })
      .toBuffer()
  ).toString('base64')}`;
  const title = opts.title.length > 90 ? `${opts.title.slice(0, 87).trim()}…` : opts.title;
  const size = title.length > 60 ? 50 : title.length > 36 ? 58 : 68;

  const tree = h('div', { display: 'flex', width: W, height: H, fontFamily: 'Inter', background: '#1E2A35' }, [
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        width: 640 - 112,
        height: H - 112,
        padding: '52px 56px',
        backgroundImage: 'linear-gradient(160deg, #1E2A35 0%, #16212B 60%, #103E62 100%)',
        borderBottom: '8px solid #4FA2D2',
        color: '#fff',
      },
      [
        h('div', { display: 'flex', alignItems: 'center' }, [h('img', { height: 64 }, undefined, { src: logo, height: 64 })]),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          ...(opts.eyebrow
            ? [
                h(
                  'div',
                  { fontSize: 24, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#8CCDEC', marginBottom: 16 },
                  opts.eyebrow,
                ),
              ]
            : []),
          h('div', { fontSize: size, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1 }, title),
        ]),
        h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: '#BDE6F8' }, [
          h('div', { display: 'flex' }, 'kanopikaca.id'),
          h(
            'div',
            {
              display: 'flex',
              background: '#18598A',
              color: '#fff',
              borderRadius: 999,
              padding: '10px 22px',
              fontWeight: 700,
              fontSize: 22,
            },
            `WhatsApp ${site.phoneDisplay}`,
          ),
        ]),
      ],
    ),
    h('div', { display: 'flex', position: 'relative', width: 560, height: H, flexShrink: 0 }, [
      h('img', { width: 560, height: H, objectFit: 'cover' }, undefined, { src: photo, width: 560, height: H }),
      // Gambar visual buatan AI bukan foto proyek: beri label, sama seperti di halaman.
      ...(opts.photoPath.includes('/visual/')
        ? [
            h(
              'div',
              {
                display: 'flex',
                position: 'absolute',
                left: 24,
                bottom: 24,
                background: 'rgba(30,42,53,0.8)',
                color: '#fff',
                borderRadius: 999,
                padding: '8px 18px',
                fontSize: 22,
                fontWeight: 700,
              },
              opts.locale === 'en' ? 'Illustration' : 'Ilustrasi',
            ),
          ]
        : []),
    ]),
  ]);

  const svg = await satori(tree as never, { width: W, height: H, fonts });
  return sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' }).toBuffer();
}

/** "/" -> "/og/index.jpg", "/a/" -> "/og/a.jpg", "/en/a/" -> "/og/en/a.jpg" */
export function ogPath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '');
  if (!clean) return '/og/index.jpg';
  if (clean === 'en') return '/og/en/index.jpg';
  return `/og/${clean}.jpg`;
}
