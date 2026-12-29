import { defineConfig } from 'astro/config';
// SITE ve BASE ortam değişkenleri yayın adresine göre ayarlanır (README'ye bakın).
export default defineConfig({
  site: process.env.SITE || 'https://rasit-plum.vercel.app',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
