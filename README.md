# Mine: Akıllı Diş Kliniği

Grafik Animasyon 1 finalinde Photoshop'ta tasarlanan **Mine Akıllı Diş Kliniği** arayüzünün kodlanmış hâli. Kurgusal bir marka için hazırlanmış, Türkçe ve İngilizce, mobile first bir web sitesidir. Merkezinde 3D ağız taraması ve hastanın 32 dişini gösteren etkileşimli "diş kartı" var.

**Canlı adres:** https://KULLANICI-ADINIZ.github.io/mine-dis-klinigi/ _(yayından sonra güncelleyin)_

## Sayfalar

| Sayfa | Türkçe | English |
|---|---|---|
| Ana sayfa | `/` | `/en/` |
| İç sayfa 1: 3D ağız taraması | `/tedaviler/3d-agiz-taramasi/` | `/en/treatments/3d-intraoral-scan/` |
| İç sayfa 2: Randevu ve iletişim (form) | `/randevu/` | `/en/appointment/` |
| 404 | `/404/` | `/en/404/` |

Her sayfadaki dil butonu aynı sayfanın diğer dildeki karşılığını açar; adresteki `#bölüm` ve `?seçimler` korunur.

## Kullanılan teknolojiler

- [Astro 7](https://astro.build): statik site, bileşenler, görsel optimizasyonu
- Saf CSS (CSS değişkenleri) ve küçük, bağımlılıksız TypeScript betikleri
- `astro:assets` ile AVIF + WebP görseller, `srcset` ve lazy loading
- Fontlar: Gabarito ve Figtree (Fontsource, SIL Open Font License)
- İkonlar: [Lucide](https://lucide.dev) (ISC) ve aynı çizgi diliyle çizilmiş diş ikonları
- 3D görseller: Blender ile bu proje için üretildi (stok görsel yok)

## Tasarımdan koda

- **Stil rehberi tek dosyada:** `src/styles/tokens.css`. Renkler HEX kodlarıyla, H1–H3/gövde/küçük metin punto ve satır aralığıyla (390 px ve 1440 px'te PSD ile birebir), boşluk ölçeği, köşe yarıçapları ve ızgara burada tanımlı.
- **12 kolonlu ızgara:** 1440 px'te 12 × 78 px kolon, 24 px oluk, 120 px kenar. Tablette 8, telefonda 4 kolon. Izgarayı görmek için sayfada **Shift+G** tuşlarına basın ya da adrese `?grid=1` ekleyin.
- **Bileşenler** (`src/components`): `Header` (açılır menü + mobil menü), `Footer`, `Button`, `Field` (select, input, textarea, onay kutusu, anahtar), `Odontogram`, `CtaBand`, `BottomTabs`, `LangSwitch`, `Img`, `Logo`, `Icon`. Sayfalar `src/views` içinde bir kez yazıldı, iki dil aynı görünümü kullanır.
- **Butonlar:** birincil ve ikincil; normal, hover, focus ve disabled durumları.

### Layer Comps karşılıkları

| PSD'deki layer comp | Sitede |
|---|---|
| `menu_acik` | Masaüstünde "Tedaviler" açılır menüsü, mobilde hamburger menü |
| `buton_hover` | Tüm butonların gerçek hover durumu |
| `slider_2` | Ana sayfadaki 3 slaytlı slider (noktalar + durdur/oynat). `/?slayt=2` ile doğrudan açılır |
| `grid_gorunur` | Shift+G veya `?grid=1` |

## Erişilebilirlik ve hareket

- Semantik etiketler (`header`, `nav`, `main`, `section`, `article`, `footer`), tek H1 ve sıralı başlıklar
- Klavyeyle tam gezinme: Tab, Enter, Esc (menüler Esc ile kapanır, odak geri döner), "İçeriğe geç" bağlantısı, görünür odak halkası
- Form: her alanda `label`, hata mesajları `aria-describedby` ile bağlı, hata özeti ve alanlara giden bağlantılar
- `prefers-reduced-motion` açıkken kaydırma animasyonları, slider'ın otomatik oynatması ve sayfa geçişleri kapanır
- Dokunma alanları en az 44 px

## SEO ve GEO

- Her sayfada ayrı `title`, `meta description`, `canonical`, `hreflang` ve Open Graph görseli (`public/og/`)
- `sitemap.xml`, `robots.txt` ve yapay zekâ arama motorları için `llms.txt` derleme sırasında üretilir (`src/pages/*.ts`)
- JSON-LD: `Dentist`, `WebSite`, `MedicalWebPage`, `FAQPage`, `BreadcrumbList`

## Lighthouse (yerel ölçüm, 23.12.2026)

| Sayfa | Mobil Perf. | Erişilebilirlik | En iyi uygulama | SEO |
|---|---|---|---|---|
| Ana sayfa | 100 | 100 | 100 | 100 |
| 3D ağız taraması | 100 | 100 | 100 | 100 |
| Randevu ve iletişim | 100 | 100 | 100 | 100 |

Canlı adreste yeniden ölçüp tabloyu güncelleyin.

## Kurulum

Node.js 20 veya üstü gerekir.

```bash
git clone https://github.com/KULLANICI-ADINIZ/mine-dis-klinigi.git
cd mine-dis-klinigi
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/ klasörüne statik site
npm run preview    # derlenmiş siteyi önizleme
npm run og         # paylaşım görsellerini yeniden üretir
```

## Yayına alma

- **GitHub Pages:** Depoda *Settings → Pages → Source: GitHub Actions* seçin. `main` dalına her push'ta `.github/workflows/deploy.yml` siteyi derleyip yayınlar; adres ve alt klasör otomatik ayarlanır.
- **Netlify / Vercel:** Depoyu bağlamanız yeterli (`netlify.toml`, `vercel.json` hazır). Derleme ayarlarına `SITE=https://alan-adiniz` ortam değişkenini ekleyin.
- **Kendi alan adınız:** `SITE` değişkenini alan adınız yapın; sitemap, canonical ve OG adresleri buna göre üretilir.

## Not

Mine kurgusal bir markadır. Hekim adları, adres, telefon ve fiyatlar örnektir; randevu formu hiçbir veriyi sunucuya göndermez.
