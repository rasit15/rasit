export type Lang = 'tr' | 'en';
export type PageKey = 'home' | 'detail' | 'appt' | 'notFound';

export const ROUTES: Record<Lang, Record<PageKey, string>> = {
  tr: { home: '/', detail: '/tedaviler/3d-agiz-taramasi/', appt: '/randevu/', notFound: '/404/' },
  en: { home: '/en/', detail: '/en/treatments/3d-intraoral-scan/', appt: '/en/appointment/', notFound: '/en/404/' },
};

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Taban yolu (GitHub Pages alt klasörü) ekleyerek adres üretir. */
export const url = (p: string) => BASE + p;
export const route = (lang: Lang, key: PageKey, hash = '') => url(ROUTES[lang][key]) + hash;

export const TEL = '+902120000000';
export const TEL_GOR = '0212 000 00 00';
export const EPOSTA = 'merhaba@mineklinik.example';

const tr = {
  langName: 'Türkçe', other: 'English', otherShort: 'EN', switchLabel: 'Switch to English',
  skip: 'İçeriğe geç',
  brandTagline: 'Akıllı Diş Kliniği',
  nav: { treatments: 'Tedaviler', tech: 'Teknoloji', doctors: 'Hekimler', contact: 'İletişim', home: 'Ana sayfa', book: 'Randevu al', bookShort: 'Randevu', menu: 'Menü', openMenu: 'Menüyü aç', closeMenu: 'Menüyü kapat', main: 'Ana menü', tabs: 'Hızlı gezinme', call: 'Telefon' },
  mega: {
    groups: [
      { title: 'Onarım', items: [['Dolgu', 'dolgu'], ['Kanal tedavisi', 'kanal'], ['Kaplama ve köprü', 'kaplama'], ['İmplant', 'implant']] },
      { title: 'Düzeltme', items: [['Şeffaf plak', 'plak'], ['Telli ortodonti', 'ortodonti'], ['Gece plağı', 'gece-plagi'], ['Çocuk ortodontisi', 'cocuk-ortodonti']] },
      { title: 'Bakım', items: [['3D ağız taraması', 'tarama'], ['Diş taşı temizliği', 'temizlik'], ['Diş beyazlatma', 'beyazlatma'], ['Diş eti tedavisi', 'dis-eti']] },
    ],
    featTitle: 'Nereden başlayacağınızı bilmiyor musunuz?', featLink: 'Tarama ile başlayın', featAlt: 'Üstten görülen alt çene diş arkının 3D modeli',
  },
  mobileMenu: { emergency: 'Acil ağrınız mı var?', emergencySub: 'Aynı gün için arayın.', language: 'Dil' },
  footer: {
    tagline: 'Taramadan takibe, dişlerinizin\ntüm geçmişi tek kartta.',
    cols: [
      { title: 'Tedaviler', links: [['İmplant', 'implant'], ['Şeffaf plak', 'plak'], ['Kanal tedavisi', 'kanal'], ['Diş beyazlatma', 'beyazlatma']] },
      { title: 'Klinik', links: [['Teknoloji', '#dis-karti'], ['Hekimler', '#hekimler'], ['İlk ziyaret', '#ilk-ziyaret'], ['3D tarama', 'detail']] },
    ],
    contactTitle: 'İletişim', address: 'Çiçek Sokak No 12, İstanbul', hours: 'Pzt–Cmt 09.00–20.00',
    legal: '© 2027 Mine Akıllı Diş Kliniği. Öğrenci projesi, kurgusal marka.', kvkk: 'KVKK aydınlatma metni',
  },
  cta: { title: 'İlk tarama için\n30 dakikanızı ayırın.', text: 'Sonuçlarınız aynı gün diş kartınıza işlenir.', primary: 'Randevu al', secondary: 'Bizi arayın', alt: 'Kökleriyle birlikte tek bir azı dişinin 3D modeli' },
  home: {
    title: 'Mine Akıllı Diş Kliniği | 3D ağız taraması ve diş kartı',
    description: 'İstanbul\'da 3D ağız taraması, implant, şeffaf plak ve kanal tedavisi. Bulgular, tedavi planı ve fiyat aynı gün telefonunuzda.',
    slides: [
      { title: 'Dişlerinizin\nharitası üç\ndakikada çıkar.', text: 'Ağız içi 3D tarama 32 dişinizi kaydeder. Bulguları, tedavi planını ve fiyatı aynı gün telefonunuzda görürsünüz.', alt: 'Bir dişi mavi renkle işaretlenmiş alt çene diş arkının 3D taraması', tag: ['Kontrol önerilir', 'Hekiminiz inceledi'] },
      { title: 'Eksik dişin\nyeri boş\nkalmasın.', text: 'İmplantınızı önce ekranda yerleştiririz. Ölçü, açı ve bitiş tarihi ilk günden bellidir.', alt: 'Titanyum vida, dayanak ve kron parçalarıyla diş implantı modeli' },
      { title: 'Dişleriniz\ngörünmeden\ndüzelsin.', text: 'Şeffaf plak tedavisinin her aşamasını başlamadan önce ekranda görürsünüz.', alt: 'Üst çene için şeffaf ortodontik plak' },
    ],
    secondary: 'Taramayı inceleyin',
    slider: { label: 'Öne çıkanlar', slide: 'Slayt', of: '/', pause: 'Slaytları durdur', play: 'Slaytları oynat' },
    quick: { title: 'Hızlı randevu', treatment: 'Tedavi', doctor: 'Hekim', date: 'Tarih', submit: 'Saatleri göster', any: 'Fark etmez' },
    why: { title: 'Ne için geldiniz?', all: 'Tüm tedaviler' },
    cards: [
      { key: 'implant', link: 'İmplant', title: 'Eksik dişim var', text: 'İmplant ve üst yapı, dijital\nplanlama ile.' },
      { key: 'plak', link: 'Şeffaf plak', title: 'Dişlerim çapraşık', text: 'Şeffaf plakla telsiz ortodonti.\nHer aşamayı baştan görün.' },
      { key: 'kanal', title: 'Dişim ağrıyor', text: 'Aynı gün muayene ve\nkanal tedavisi.' },
      { key: 'beyazlatma', title: 'Rengi koyulaştı', text: 'Klinikte tek seans\nbeyazlatma.' },
    ],
    chart: {
      title: '32 dişiniz, tek kartta.', text: 'Her tarama kartınıza işlenir. Hangi dişe ne zaman, ne yapıldığını siz de hekiminiz gibi okursunuz.',
      hint: 'Bir dişe dokunun', upper: 'Üst çene', lower: 'Alt çene', tooth: 'numaralı diş', scroll: 'Dişleri görmek için yana kaydırın',
      legend: { saglikli: 'Sağlıklı', tedavi: 'Tedavi edildi', kontrol: 'Kontrol önerilir' },
      notes: { saglikli: 'Sağlıklı görünüyor. Son tarama: 12 Aralık 2026.', tedavi: 'Kompozit dolgu yapıldı, kontrolü temiz.', kontrol: 'Başlangıç çürüğü olabilir, kontrol önerilir.' },
    },
    visit: {
      title: 'İlk ziyaretiniz\n30 dakika sürer.', alt: 'Kobalt mavi döşemeli diş ünitesi, ekranında diş taraması görünen klinik odası',
      steps: [['0–3 dk', 'Tarama', 'Ağız içi kamerayla 3D kayıt.'], ['3–10 dk', 'Ön değerlendirme', 'Yazılım işaretler, hekim karar verir.'], ['10–25 dk', 'Muayene', 'Bulgular ekranda size gösterilir.'], ['25–30 dk', 'Plan ve fiyat', 'Yazılı olarak kartınıza eklenir.']],
    },
    team: { title: 'Taramanızı bu ekip okur.', all: 'Randevu için hekim seçin', alt: 'maskeli 3D portre' },
  },
  doctors: [['Dt. Ece Yalın', 'Restoratif diş tedavisi'], ['Dt. Mert Aras', 'Çene cerrahisi, implant'], ['Dt. Selin Koru', 'Ortodonti'], ['Dt. Deniz Uçar', 'Çocuk diş hekimliği']],
  treatments: { tarama: '3D ağız taraması', agri: 'Diş ağrısı', diger: 'Diğer', implant: 'İmplant', plak: 'Şeffaf plak', kanal: 'Kanal tedavisi', beyazlatma: 'Diş beyazlatma', dolgu: 'Dolgu', kaplama: 'Kaplama ve köprü', ortodonti: 'Telli ortodonti', 'gece-plagi': 'Gece plağı', 'cocuk-ortodonti': 'Çocuk ortodontisi', temizlik: 'Diş taşı temizliği', 'dis-eti': 'Diş eti tedavisi' } as Record<string, string>,
  detail: {
    title: '3D ağız taraması: kalıpsız dijital ölçü | Mine',
    description: '3D ağız taraması 3 dakika sürer, ölçü macunu kullanılmaz, radyasyon içermez. Sonuç aynı gün diş kartınızda. Muayene ile birlikte 950 TL.',
    crumbs: ['Tedaviler', 'Bakım', '3D ağız taraması'], crumbLabel: 'Sayfa konumu',
    h1: 'Kalıp yok,\nışık var.', mobileTitle: '3D ağız taraması',
    lead: '3D ağız taraması, dişlerinizin dijital kopyasını kalemden biraz büyük bir kamerayla çıkarır. Ölçü macunu kullanılmaz.',
    price: 'Fiyatı görün', back: 'Geri',
    alt: 'Ağız içi tarayıcının ucu bir azı dişinin üzerinde, mavi ışıkla tarama yapıyor',
    stats: [['3 dk', 'tarama süresi'], ['0', 'ölçü kalıbı'], ['Aynı gün', 'sonuç']],
    facts: [['saat', 'Süre', '3 dakika'], ['kalkan', 'Radyasyon', 'Yok, görünür ışık'], ['mobil', 'Sonuç', 'Aynı gün telefonunuzda']],
    compare: { title: 'Klasik ölçüden farkı', cols: ['Konu', 'Klasik ölçü', '3D tarama'], caption: 'Klasik ölçü ile 3D taramanın karşılaştırması',
      rows: [['Süre', '10–15 dakika', '3 dakika'], ['His', 'Macun, bulantı hissi', 'Dudak kenarında kamera'], ['Hata', 'Baştan alınır', 'Eksik bölge yeniden taranır'], ['Sonuç', 'Laboratuvardan birkaç gün sonra', 'Taramadan hemen sonra ekranda'], ['Saklama', 'Alçı model', 'Diş kartınızda, süresiz']] },
    side: { title: 'Tarama randevusu', price: 'Muayene ile birlikte 950 TL', submit: 'Saat seçin' },
    findings: { title: 'Bir taramada\nneler görülür?', text: 'Yazılım şüpheli bölgeleri işaretler. Tanıyı her zaman hekiminiz koyar.', btn: 'Örnek diş kartı', alt: 'Üstten görülen alt çene diş arkı, üç bölgesi işaretli',
      items: [['Çapraşıklık', 'Dişlerin eğimi ve aradaki boşluklar'], ['Aşınma', 'Gece sıkmaya bağlı yüzey kaybı'], ['Diş eti çizgisi', 'Çekilme milimetrik olarak ölçülür']] },
    faq: { title: 'Sık sorulanlar', items: [
      ['Tarama radyasyon içerir mi?', 'Hayır. Kamera yalnızca görünür ışık kullanır. Röntgen gerekirse ayrıca sorulur.'],
      ['Çocuğum için uygun mu?', 'Evet. Kamera ucu küçüktür, 6 yaş ve üstü çocuklarda rahatça kullanılır. Tarama oyun gibi ekranda izlenir.'],
      ['Kaydımı başka hekimle paylaşabilir miyim?', 'Evet. Diş kartınızdaki taramayı tek tıkla bağlantı ya da standart STL dosyası olarak paylaşabilirsiniz.'],
      ['Telim varken tarama yapılır mı?', 'Yapılır. Teller taramayı engellemez, yalnızca süre birkaç dakika uzayabilir.'],
    ] },
    priceLabel: 'Muayene ile birlikte', priceValue: '950 TL',
  },
  appt: {
    title: 'Randevu ve iletişim | Mine Akıllı Diş Kliniği',
    description: 'Mine Akıllı Diş Kliniği\'nde online randevu alın: tedavi, hekim, gün ve saat seçin. Adres, telefon ve çalışma saatleri.',
    crumbs: ['Ana sayfa', 'Randevu ve iletişim'], h1: 'Size uyan saati seçin.', mobileTitle: 'Randevu',
    lead: 'Form iki dakika sürer. Onay SMS ile gelir, 24 saat öncesine kadar ücretsiz değiştirirsiniz.',
    form: {
      label: 'Randevu formu', treatment: 'Tedavi', doctor: 'Hekim', any: 'Fark etmez', date: 'Gün', time: 'Saat', month: 'Ocak 2027', prev: 'Önceki ay', next: 'Sonraki ay',
      days: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], daysLong: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], monthName: 'Ocak',
      full: 'Soluk saatler dolu.', fullSr: 'dolu', closed: 'kapalı',
      name: 'Ad soyad', namePh: 'Adınızı yazın', phone: 'Telefon', phonePh: '5__ ___ __ __', note: 'Notunuz (isteğe bağlı)', notePh: 'Ağrı, hassasiyet ya da sormak istedikleriniz',
      kvkk: 'KVKK aydınlatma metnini okudum.', sms: 'Randevudan bir gün önce SMS ile hatırlatın.', smsShort: 'SMS ile hatırlat',
      submit: 'Randevuyu onayla', cancel: 'Vazgeç',
      errors: { summary: 'Lütfen işaretli alanları düzeltin.', treatment: 'Bir tedavi seçin.', date: 'Bir gün seçin.', time: 'Bir saat seçin.', name: 'Adınızı ve soyadınızı yazın.', phone: 'Telefon numarası 10 haneli olmalı ve 5 ile başlamalı.', kvkk: 'Devam etmek için aydınlatma metnini onaylayın.' },
      success: 'Randevunuz alındı.', successText: 'Onay SMS\'i birkaç dakika içinde gelir. Bu bir öğrenci projesidir, gerçek randevu oluşturulmadı.', again: 'Yeni randevu',
      selected: 'seçili', today: 'Seçili gün',
    },
    summary: { title: 'Randevu özeti', amount: 'Tutar', empty: 'Seçilmedi', fee: '950 TL', note: 'Muayene ve tarama dahil' },
    contact: { title: 'Bize ulaşın', mapLabel: 'Kliniğin konumunu gösteren sade harita', directions: 'Yol tarifi alın' },
  },
  notFound: {
    title: 'Sayfa bulunamadı | Mine', description: 'Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.',
    code: '404', h1: 'Bu diş kartta yok.', text: 'Aradığınız sayfa taşınmış ya da hiç olmamış olabilir. Ağzınızda 32 diş var, bu sitede de birkaç sayfa. Aşağıdan devam edin.',
    home: 'Ana sayfaya dönün', book: 'Randevu al', alt: 'Bir dişi eksik diş arkı',
  },
};

export type Dict = typeof tr;

const en: Dict = {
  langName: 'English', other: 'Türkçe', otherShort: 'TR', switchLabel: 'Türkçeye geç',
  skip: 'Skip to content',
  brandTagline: 'Smart Dental Clinic',
  nav: { treatments: 'Treatments', tech: 'Technology', doctors: 'Dentists', contact: 'Contact', home: 'Home', book: 'Book a visit', bookShort: 'Booking', menu: 'Menu', openMenu: 'Open menu', closeMenu: 'Close menu', main: 'Main menu', tabs: 'Quick navigation', call: 'Phone' },
  mega: {
    groups: [
      { title: 'Repair', items: [['Fillings', 'dolgu'], ['Root canal', 'kanal'], ['Crowns and bridges', 'kaplama'], ['Implants', 'implant']] },
      { title: 'Straighten', items: [['Clear aligners', 'plak'], ['Braces', 'ortodonti'], ['Night guard', 'gece-plagi'], ['Kids orthodontics', 'cocuk-ortodonti']] },
      { title: 'Care', items: [['3D intraoral scan', 'tarama'], ['Scale and polish', 'temizlik'], ['Teeth whitening', 'beyazlatma'], ['Gum treatment', 'dis-eti']] },
    ],
    featTitle: 'Not sure where to start?', featLink: 'Start with a scan', featAlt: '3D model of a lower dental arch seen from above',
  },
  mobileMenu: { emergency: 'In pain right now?', emergencySub: 'Call us for a same-day visit.', language: 'Language' },
  footer: {
    tagline: 'From scan to follow-up, your\nwhole dental history on one chart.',
    cols: [
      { title: 'Treatments', links: [['Implants', 'implant'], ['Clear aligners', 'plak'], ['Root canal', 'kanal'], ['Teeth whitening', 'beyazlatma']] },
      { title: 'Clinic', links: [['Technology', '#dis-karti'], ['Dentists', '#hekimler'], ['First visit', '#ilk-ziyaret'], ['3D scan', 'detail']] },
    ],
    contactTitle: 'Contact', address: '12 Cicek Street, Istanbul', hours: 'Mon–Sat 09:00–20:00',
    legal: '© 2027 Mine Smart Dental Clinic. Student project, fictional brand.', kvkk: 'Privacy notice',
  },
  cta: { title: 'Set aside 30 minutes\nfor your first scan.', text: 'Your results are added to your dental chart the same day.', primary: 'Book a visit', secondary: 'Call us', alt: '3D model of a single molar with its roots' },
  home: {
    title: 'Mine Smart Dental Clinic | 3D intraoral scan and dental chart',
    description: '3D intraoral scans, implants, clear aligners and root canal treatment in Istanbul. Findings, treatment plan and price on your phone the same day.',
    slides: [
      { title: 'A map of\nyour teeth in\nthree minutes.', text: 'A 3D intraoral scan records all 32 teeth. You see the findings, the treatment plan and the price on your phone the same day.', alt: '3D scan of a lower dental arch with one tooth highlighted in blue', tag: ['Check-up advised', 'Reviewed by your dentist'] },
      { title: 'Don’t leave\nthe gap\nempty.', text: 'We place your implant on screen first. Size, angle and finish date are clear from day one.', alt: 'Dental implant model with titanium screw, abutment and crown' },
      { title: 'Straighter teeth,\nno one\nnotices.', text: 'See every stage of your clear aligner treatment on screen before it starts.', alt: 'Clear orthodontic aligner for the upper jaw' },
    ],
    secondary: 'See how the scan works',
    slider: { label: 'Highlights', slide: 'Slide', of: '/', pause: 'Pause slides', play: 'Play slides' },
    quick: { title: 'Quick booking', treatment: 'Treatment', doctor: 'Dentist', date: 'Date', submit: 'Show times', any: 'Any dentist' },
    why: { title: 'What brings you in?', all: 'All treatments' },
    cards: [
      { key: 'implant', link: 'Implants', title: 'I have a missing tooth', text: 'Implant and crown,\nplanned digitally.' },
      { key: 'plak', link: 'Clear aligners', title: 'My teeth are crooked', text: 'Wire-free orthodontics with aligners.\nSee every stage up front.' },
      { key: 'kanal', title: 'My tooth hurts', text: 'Same-day exam and\nroot canal treatment.' },
      { key: 'beyazlatma', title: 'They look darker', text: 'In-clinic whitening\nin one session.' },
    ],
    chart: {
      title: '32 teeth, one chart.', text: 'Every scan is added to your chart. You can read what was done to which tooth, and when, just like your dentist.',
      hint: 'Tap a tooth', upper: 'Upper jaw', lower: 'Lower jaw', tooth: 'Tooth', scroll: 'Scroll sideways to see all teeth',
      legend: { saglikli: 'Healthy', tedavi: 'Treated', kontrol: 'Check-up advised' },
      notes: { saglikli: 'Looks healthy. Last scan: 12 December 2026.', tedavi: 'Composite filling done, follow-up is clear.', kontrol: 'Possible early decay, a check-up is advised.' },
    },
    visit: {
      title: 'Your first visit\ntakes 30 minutes.', alt: 'Clinic room with a cobalt blue dental chair and a dental scan on the screen',
      steps: [['0–3 min', 'Scan', '3D record with an intraoral camera.'], ['3–10 min', 'Pre-assessment', 'Software flags, the dentist decides.'], ['10–25 min', 'Exam', 'Findings are shown to you on screen.'], ['25–30 min', 'Plan and price', 'Added to your chart in writing.']],
    },
    team: { title: 'This team reads your scan.', all: 'Pick a dentist to book', alt: '3D portrait wearing a mask' },
  },
  doctors: [['Dr. Ece Yalın', 'Restorative dentistry'], ['Dr. Mert Aras', 'Oral surgery, implants'], ['Dr. Selin Koru', 'Orthodontics'], ['Dr. Deniz Uçar', 'Paediatric dentistry']],
  treatments: { tarama: '3D intraoral scan', agri: 'Toothache', diger: 'Other', implant: 'Implants', plak: 'Clear aligners', kanal: 'Root canal', beyazlatma: 'Teeth whitening', dolgu: 'Fillings', kaplama: 'Crowns and bridges', ortodonti: 'Braces', 'gece-plagi': 'Night guard', 'cocuk-ortodonti': 'Kids orthodontics', temizlik: 'Scale and polish', 'dis-eti': 'Gum treatment' },
  detail: {
    title: '3D intraoral scan: digital impressions without moulds | Mine',
    description: 'A 3D intraoral scan takes 3 minutes, uses no impression paste and no radiation. Results on your dental chart the same day. 950 TL with the exam.',
    crumbs: ['Treatments', 'Care', '3D intraoral scan'], crumbLabel: 'Breadcrumb',
    h1: 'No moulds,\njust light.', mobileTitle: '3D intraoral scan',
    lead: 'A 3D intraoral scan creates a digital copy of your teeth with a camera just a little bigger than a pen. No impression paste is used.',
    price: 'See the price', back: 'Back',
    alt: 'The tip of an intraoral scanner over a molar, scanning with blue light',
    stats: [['3 min', 'scan time'], ['0', 'moulds'], ['Same day', 'results']],
    facts: [['saat', 'Duration', '3 minutes'], ['kalkan', 'Radiation', 'None, visible light'], ['mobil', 'Results', 'On your phone, same day']],
    compare: { title: 'How it differs from a classic impression', cols: ['Topic', 'Classic impression', '3D scan'], caption: 'Comparison of a classic impression and a 3D scan',
      rows: [['Time', '10–15 minutes', '3 minutes'], ['Feel', 'Paste, gag reflex', 'A camera at your lip'], ['Errors', 'Start over', 'Rescan the missing area'], ['Result', 'From the lab days later', 'On screen right after'], ['Storage', 'Plaster model', 'In your chart, forever']] },
    side: { title: 'Book a scan', price: '950 TL including the exam', submit: 'Pick a time' },
    findings: { title: 'What does a\nscan show?', text: 'The software flags suspicious areas. Your dentist always makes the diagnosis.', btn: 'Sample dental chart', alt: 'Lower dental arch seen from above, with three areas marked',
      items: [['Crowding', 'Tooth angles and the gaps between them'], ['Wear', 'Surface loss from night-time clenching'], ['Gum line', 'Recession measured to the millimetre']] },
    faq: { title: 'Frequently asked', items: [
      ['Does the scan involve radiation?', 'No. The camera only uses visible light. If an X-ray is needed, we ask you separately.'],
      ['Is it suitable for my child?', 'Yes. The camera tip is small and works comfortably for children aged 6 and over. They can watch the scan on screen like a game.'],
      ['Can I share my record with another dentist?', 'Yes. Share the scan from your dental chart as a link or a standard STL file in one click.'],
      ['Can I be scanned while wearing braces?', 'Yes. Braces don’t block the scan, it may just take a few minutes longer.'],
    ] },
    priceLabel: 'Including the exam', priceValue: '950 TL',
  },
  appt: {
    title: 'Book a visit and contact | Mine Smart Dental Clinic',
    description: 'Book online at Mine Smart Dental Clinic: choose a treatment, a dentist, a day and a time. Address, phone and opening hours.',
    crumbs: ['Home', 'Book a visit and contact'], h1: 'Pick a time that suits you.', mobileTitle: 'Book a visit',
    lead: 'The form takes two minutes. You get a confirmation by SMS and can change it for free up to 24 hours before.',
    form: {
      label: 'Booking form', treatment: 'Treatment', doctor: 'Dentist', any: 'Any dentist', date: 'Day', time: 'Time', month: 'January 2027', prev: 'Previous month', next: 'Next month',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], daysLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], monthName: 'January',
      full: 'Faded times are taken.', fullSr: 'taken', closed: 'closed',
      name: 'Full name', namePh: 'Type your name', phone: 'Phone', phonePh: '5__ ___ __ __', note: 'Your note (optional)', notePh: 'Pain, sensitivity or anything you want to ask',
      kvkk: 'I have read the privacy notice.', sms: 'Remind me by SMS the day before.', smsShort: 'SMS reminder',
      submit: 'Confirm booking', cancel: 'Cancel',
      errors: { summary: 'Please fix the marked fields.', treatment: 'Choose a treatment.', date: 'Choose a day.', time: 'Choose a time.', name: 'Type your first and last name.', phone: 'The phone number must have 10 digits and start with 5.', kvkk: 'Please accept the privacy notice to continue.' },
      success: 'Your visit is booked.', successText: 'A confirmation SMS will arrive in a few minutes. This is a student project, no real booking was made.', again: 'New booking',
      selected: 'selected', today: 'Selected day',
    },
    summary: { title: 'Booking summary', amount: 'Total', empty: 'Not selected', fee: '950 TL', note: 'Exam and scan included' },
    contact: { title: 'Get in touch', mapLabel: 'Simple map showing the clinic location', directions: 'Get directions' },
  },
  notFound: {
    title: 'Page not found | Mine', description: 'The page you are looking for may have moved or never existed.',
    code: '404', h1: 'This tooth isn’t on the chart.', text: 'The page you are looking for may have moved or never existed. You have 32 teeth, this site has a few pages. Carry on below.',
    home: 'Back to the home page', book: 'Book a visit', alt: 'Dental arch with one tooth missing',
  },
};

export const DICT: Record<Lang, Dict> = { tr, en };
export const other = (l: Lang): Lang => (l === 'tr' ? 'en' : 'tr');
