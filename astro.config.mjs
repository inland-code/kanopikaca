// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://kanopikaca.id',
  // Semua URL berakhiran / (sama dengan situs grup Inland).
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  // Prefetch Astro (JS) dimatikan: navigasi instan ditangani Speculation Rules di <head> tanpa JavaScript.
  prefetch: false,
  image: {
    layout: 'constrained',
    // Dimatikan: CSS bawaan Astro tidak ber-layer sehingga mengalahkan utility Tailwind.
    responsiveStyles: false,
    breakpoints: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
  },
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.local(),
      fallbacks: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      optimizedFallbacks: true,
      display: 'swap',
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
  // Preact hanya dipakai dashboard /admin (client:only); halaman publik tetap tanpa JS.
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
  },
});
