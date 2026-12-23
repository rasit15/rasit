// Open Graph paylaşım görselleri (1200×630) ve apple-touch-icon üretir: npm run og
import { createCanvas, loadImage, GlobalFonts, Path2D } from '@napi-rs/canvas';
import fs from 'node:fs';
const fs_ = (p) => new URL('../node_modules/' + p, import.meta.url).pathname;
GlobalFonts.registerFromPath(fs_('@fontsource-variable/gabarito/files/gabarito-latin-ext-wght-normal.woff2'), 'GabExt');
GlobalFonts.registerFromPath(fs_('@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'), 'Gab');
GlobalFonts.registerFromPath(fs_('@fontsource-variable/figtree/files/figtree-latin-ext-wght-normal.woff2'), 'FigExt');
GlobalFonts.registerFromPath(fs_('@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2'), 'Fig');
const A = (f) => new URL('../src/assets/' + f, import.meta.url).pathname;
const tooth = new Path2D('M12 5.1C10.5 4 9.2 3.5 7.8 3.5 5.2 3.5 3.7 5.6 3.7 8.2c0 2 .8 3.2 1.3 4.9.5 1.9.6 4.6 1.2 6.3.3.9 1 1.3 1.6 1.1 1.5-.5 1.2-5.9 4.2-5.9s2.7 5.4 4.2 5.9c.6.2 1.3-.2 1.6-1.1.6-1.7.7-4.4 1.2-6.3.5-1.7 1.3-2.9 1.3-4.9 0-2.6-1.5-4.7-4.1-4.7-1.4 0-2.7.5-4.2 1.6z');
const logo = (c, x, y, s, col = '#2340E8', ink = '#12163A') => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fill(tooth); c.fillStyle = '#FF8F86'; c.beginPath(); c.roundRect(6.9, 8.5, 10.2, 1.6, .8); c.fill(); c.restore(); c.fillStyle = ink; c.font = `700 ${s * 17}px Gab, GabExt`; c.fillText('mine', x + s * 25, y + s * 17); };
const P = {
  anasayfa: { img: 'ark.png', bg: '#DDE4FF', t: { tr: 'Dişlerinizin haritası\nüç dakikada çıkar.', en: 'A map of your teeth\nin three minutes.' }, s: { tr: '3D ağız taraması · İstanbul', en: '3D intraoral scan · Istanbul' }, box: [650, 100, 560, 470] },
  tarama: { img: 'tarama.png', bg: '#F5F6F2', t: { tr: 'Kalıp yok,\nışık var.', en: 'No moulds,\njust light.' }, s: { tr: '3D ağız taraması · 950 TL', en: '3D intraoral scan · 950 TL' }, box: [560, 60, 760, 531] },
  randevu: { img: 'oda.jpg', bg: '#FFDCD7', t: { tr: 'Size uyan saati\nseçin.', en: 'Pick a time\nthat suits you.' }, s: { tr: 'Online randevu · Pzt–Cmt 09.00–20.00', en: 'Book online · Mon–Sat 09:00–20:00' }, box: [600, 0, 945, 630], photo: true },
};
fs.mkdirSync(new URL('../public/og', import.meta.url), { recursive: true });
for (const [k, p] of Object.entries(P)) for (const l of ['tr', 'en']) {
  const c = createCanvas(1200, 630).getContext('2d'); c.fillStyle = p.bg; c.fillRect(0, 0, 1200, 630);
  const im = await loadImage(fs.readFileSync(A(p.img))); const [x, y, w, h] = p.box;
  if (p.photo) { c.save(); c.beginPath(); c.roundRect(600, 40, 560, 550, 32); c.clip(); const r = Math.max(560 / im.width, 550 / im.height); c.drawImage(im, 880 - im.width * r / 2, 315 - im.height * r / 2, im.width * r, im.height * r); c.restore(); }
  else { const r = Math.min(w / im.width, h / im.height); c.drawImage(im, x + (w - im.width * r) / 2, y + (h - im.height * r) / 2, im.width * r, im.height * r); }
  logo(c, 64, 64, 2.3);
  c.fillStyle = '#12163A'; c.font = '700 60px Gab, GabExt'; p.t[l].split('\n').forEach((s, i) => c.fillText(s, 64, 300 + i * 66));
  c.fillStyle = '#2340E8'; c.font = '600 26px Fig, FigExt'; const tw = c.measureText(p.s[l]).width; c.beginPath(); c.roundRect(64, 480, tw + 40, 56, 14); c.fill(); c.fillStyle = '#fff'; c.fillText(p.s[l], 84, 517);
  fs.writeFileSync(new URL(`../public/og/${k}-${l}.jpg`, import.meta.url), await c.canvas.encode('jpeg', 86));
}
const ic = createCanvas(180, 180).getContext('2d'); ic.fillStyle = '#2340E8'; ic.fillRect(0, 0, 180, 180); ic.translate(28, 26); ic.scale(5.2, 5.2); ic.fillStyle = '#fff'; ic.fill(tooth); ic.fillStyle = '#FF8F86'; ic.beginPath(); ic.roundRect(6.9, 8.5, 10.2, 1.6, .8); ic.fill();
fs.writeFileSync(new URL('../public/apple-touch-icon.png', import.meta.url), await ic.canvas.encode('png'));
console.log('og tamam');
