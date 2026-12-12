/**
 * Render ilustrasi 3D kanopi kaca ke src/assets/images/ilustrasi/<scene>-<tema>.png.
 * Jalankan: npm run illustrations  (opsional: node scripts/illustrations/render-3d.mjs rumah carport)
 * Butuh Chromium Playwright; WebGL dijalankan lewat SwiftShader (tanpa GPU).
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import sharp from 'sharp';

// Playwright tidak dijadikan dependency proyek: pakai instalasi global (require mengikuti NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const all = ['rumah', 'carport', 'ruko', 'detail'];
const scenes = process.argv.slice(2).length ? process.argv.slice(2) : all;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
// Modul ES tidak bisa dimuat dari file:// (CORS), jadi berkas repo disajikan lewat host semu.
await page.route('http://local/**', async (route) => {
  const file = path.join(root, decodeURIComponent(new URL(route.request().url()).pathname));
  if (!file.startsWith(root)) return route.abort();
  await route.fulfill({ status: 200, contentType: types[path.extname(file)] ?? 'application/octet-stream', body: await readFile(file) });
});
page.on('pageerror', (e) => console.error('[3d] error:', e.message));

for (const scene of scenes) {
  for (const theme of ['terang', 'gelap']) {
    await page.goto(`http://local/scripts/illustrations/kanopi-3d.html?scene=${scene}&theme=${theme}`);
    await page.waitForFunction(() => window.__done, null, { timeout: 180_000 });
    const data = await page.evaluate(() => window.__done);
    const out = path.join(root, 'src/assets/images/ilustrasi', `${scene}-${theme}.png`);
    const trimmed = await sharp(Buffer.from(data.split(',')[1], 'base64'))
      .trim({ threshold: 1 })
      .toBuffer();
    const info = await sharp(trimmed)
      .resize({ width: 1800, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: false })
      .toFile(out);
    console.log(`[3d] ${scene}-${theme}.png ${info.width}×${info.height}`);
  }
}
await browser.close();
