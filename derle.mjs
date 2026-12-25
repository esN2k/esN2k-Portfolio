// kaynak/ içindeki iki dilli kalıplardan yayınlanan sayfaları üretir.
// Kullanım: node derle.mjs            sayfaları yazar
//           node derle.mjs --kontrol  yazmaz, sayfalar eskiyse hata verir
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const KOK = 'https://esn2k.engineer';
const DILLER = ['en', 'tr'];
const GUNCELLEME = '2026-12-25';

const SAYFALAR = [
  {
    ad: 'anasayfa',
    yol: { en: '/', tr: '/tr/' },
    title: ['Doğukan Balaman | Computer Engineer', 'Doğukan Balaman | Bilgisayar Mühendisi'],
    description: [
      'Doğukan Balaman, computer engineer in Istanbul. AI response evaluation, SQL and reporting, and small tools for shops. Works in English and Turkish.',
      'Doğukan Balaman, İstanbul’da yaşayan bilgisayar mühendisi. Yapay zekâ yanıt değerlendirme, SQL ve raporlama, dükkânlar için küçük programlar.',
    ],
    image: ['paylasim.png', 'paylasim-tr.png'],
    imageAlt: [
      'Two answers to the question Who is Doğukan Balaman, marked in red pen',
      'Doğukan Balaman kim sorusuna verilen, kırmızı kalemle işaretlenmiş iki yanıt',
    ],
  },
  {
    ad: 'selcuk',
    yol: { en: '/projects/selcuk-ai/', tr: '/tr/projeler/selcuk-ai/' },
    kisa: ['Selçuk AI Assistant', 'Selçuk AI Asistanı'],
    ozet: ['Answers questions from university documents.', 'Yanıtı üniversite belgelerinden bulur.'],
    title: [
      'Selçuk AI Assistant: answers from university documents | Doğukan Balaman',
      'Selçuk AI Asistanı: yanıtlar üniversite belgelerinden | Doğukan Balaman',
    ],
    description: [
      'Graduation project that answers questions about Selçuk University in Turkish and English. How the search works, how it was tested and where it still fails.',
      'Selçuk Üniversitesi sorularını Türkçe ve İngilizce yanıtlayan bitirme projesi. Arama nasıl çalışıyor, nasıl denendi, nerede hâlâ yanılıyor.',
    ],
  },
  {
    ad: 'kokteyl',
    yol: { en: '/projects/nut-mix/', tr: '/tr/projeler/kokteyl/' },
    kisa: ['Nut Mix Calculator', 'Kokteyl Hesaplama'],
    ozet: ['Prices a mixed nut blend per kilo.', 'Karışık kuruyemişin kilo fiyatını bulur.'],
    title: [
      'Nut Mix Calculator: price per kilo for nut shops | Doğukan Balaman',
      'Kokteyl Hesaplama: karışık kuruyemişin kilo fiyatı | Doğukan Balaman',
    ],
    description: [
      'A one-file web app that prices a nut mix per kilo while the seller types and suggests amounts for a target price. No server, prices stay on the device.',
      'Satıcı yazarken karışık kuruyemişin kilo fiyatını hesaplayan, hedef fiyata göre miktar öneren tek dosyalık uygulama. Fiyatlar cihazdan çıkmıyor.',
    ],
  },
  {
    ad: 'store',
    yol: { en: '/projects/nut-store/', tr: '/tr/projeler/magaza/' },
    kisa: ['Ahlat Nuts Online Store', 'Ahlat Nuts İnternet Mağazası'],
    ozet: ['Counts stock in grams. Not live yet.', 'Stoğu gramla tutar. Henüz yayında değil.'],
    title: [
      'Ahlat Nuts Online Store: stock counted in grams | Doğukan Balaman',
      'Ahlat Nuts İnternet Mağazası: gramla tutulan stok | Doğukan Balaman',
    ],
    description: [
      'An online store for a nut shop, built on Medusa and Next.js. Packs and custom mixes share one stock counted in grams. Built, not live yet.',
      'Bir kuruyemişçi için Medusa ve Next.js ile yapılan internet mağazası. Paketler ve karışımlar gramla tutulan aynı stoktan düşüyor. Henüz yayında değil.',
    ],
  },
  {
    ad: 'erp',
    yol: { en: '/projects/nut-shop-till/', tr: '/tr/projeler/kuruyemis-kasa/' },
    kisa: ['Nut Shop Till and Reports', 'Kuruyemişçi Kasası ve Raporları'],
    ozet: ['Reads scale labels at the till. With a video.', 'Kasada terazi etiketini okur. Videosu var.'],
    title: [
      'Nut Shop Till and Reports: an ERPNext add-on | Doğukan Balaman',
      'Kuruyemişçi Kasası ve Raporları: ERPNext eklentisi | Doğukan Balaman',
    ],
    description: [
      'An ERPNext add-on that reads the weight on scale labels at the till and gives a nut shop owner reports on profit, stock and prices. With a short video.',
      'Kasada terazi etiketindeki gramajı okuyan, kuruyemişçiye kâr, stok ve fiyat raporları veren ERPNext eklentisi. Kısa videosuyla.',
    ],
  },
  {
    ad: 'takipte',
    yol: { en: '/projects/takipte/', tr: '/tr/projeler/takipte/' },
    kisa: ['Takipte', 'Takipte'],
    ozet: ['A law office writes, the client reads on the phone.', 'Avukat yazar, müvekkil telefonunda okur.'],
    title: [
      'Takipte: case updates for law office clients | Doğukan Balaman',
      'Takipte: müvekkile sade dava özeti | Doğukan Balaman',
    ],
    description: [
      'A browser sample for small law offices. The office writes a short update after a hearing, a lawyer approves it and the client reads it on the phone.',
      'Küçük hukuk büroları için tarayıcıda çalışan bir örnek. Büro duruşma özetini yazıyor, avukat onaylıyor, müvekkil telefonundan okuyor.',
    ],
  },
  {
    ad: 'personel',
    yol: { en: '/projects/staff-time/', tr: '/tr/projeler/personel/' },
    kisa: ['Staff Time Tracking', 'Personel Giriş Çıkış'],
    ozet: ['Staff clock in on their own phones. Not live yet.', 'Çalışan kendi telefonundan okutur. Henüz yayında değil.'],
    title: [
      'Staff Time Tracking: clock in by phone | Doğukan Balaman',
      'Personel Giriş Çıkış: telefonla giriş kaydı | Doğukan Balaman',
    ],
    description: [
      'Shop staff scan a wall code with their own phones to clock in. Weekly shift plans, late arrivals and a monthly sheet to sign. Built, not live yet.',
      'Dükkân çalışanı duvardaki kodu telefonuyla okutup giriş yapıyor. Haftalık vardiya planı, geç kalanlar ve imzalık aylık çizelge. Henüz yayında değil.',
    ],
  },
];

const oku = (ad) => readFileSync(new URL(`kaynak/${ad}.tpl`, import.meta.url), 'utf8');
const kacis = (metin) => metin.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

/** [[en||tr]] ve <span lang> çiftlerinden yalnız istenen dili bırakır. */
function dilSec(metin, d) {
  return metin
    .replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)\]\]/g, (_, en, tr) => (d ? tr : en))
    .replace(/<span lang="(en|tr)">([\s\S]*?)<\/span>/g, (_, dil, ic) => (dil === DILLER[d] ? ic : ''));
}

function jsonld(sayfa, dil, d) {
  const kisi = {
    '@type': 'Person',
    name: 'Doğukan Balaman',
    jobTitle: d ? 'Bilgisayar Mühendisi' : 'Computer Engineer',
    url: `${KOK}/`,
    image: `${KOK}/assets/dogukan.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Selçuk University' },
    knowsLanguage: ['tr', 'en'],
    sameAs: ['https://github.com/esN2k', 'https://www.linkedin.com/in/esn2k/'],
  };
  const veri = sayfa.kisa
    ? {
        '@type': 'CreativeWork',
        name: sayfa.kisa[d],
        description: sayfa.description[d],
        url: KOK + sayfa.yol[dil],
        inLanguage: dil,
        author: { '@type': 'Person', name: kisi.name, url: kisi.url },
      }
    : kisi;
  return JSON.stringify({ '@context': 'https://schema.org', ...veri });
}

function sayfaUret(sayfa, d) {
  const dil = DILLER[d];
  const proje = Boolean(sayfa.kisa);
  const digerleri = SAYFALAR.filter((s) => s.kisa && s !== sayfa)
    .map((s) => `<li><a href="${s.yol[dil]}"><b>${s.kisa[d]}</b><span>${s.ozet[d]}</span></a></li>`)
    .join('');
  const degerler = {
    lang: dil,
    title: kacis(sayfa.title[d]),
    description: kacis(sayfa.description[d]),
    canonical: KOK + sayfa.yol[dil],
    canonical_en: KOK + sayfa.yol.en,
    canonical_tr: KOK + sayfa.yol.tr,
    og_type: proje ? 'article' : 'website',
    locale: d ? 'tr_TR' : 'en_US',
    locale_diger: d ? 'en_US' : 'tr_TR',
    image: sayfa.image ? sayfa.image[d] : `paylasim-${sayfa.ad}-${dil}.png`,
    image_alt: kacis(sayfa.imageAlt ? sayfa.imageAlt[d] : `${sayfa.kisa[d]}, Doğukan Balaman`),
    jsonld: jsonld(sayfa, dil, d),
    // Eski ?lang=tr bağlantıları yeni Türkçe adrese gider.
    eski_adres:
      sayfa.ad === 'anasayfa' && !d
        ? "<script>if (new URLSearchParams(location.search).get('lang') === 'tr') location.replace('/tr/' + location.hash);</script>\n"
        : '',
    icerik_id: proje ? 'content' : 'works',
    betik: proje ? '' : '<script src="/script.js" defer></script>\n',
    govde: oku(sayfa.ad) + (proje ? '\n' + oku('proje-alt') : ''),
    menu: oku('menu').trimEnd(),
    digerleri,
    ana: proje ? (d ? '/tr/' : '/') : '',
    adres_en: sayfa.yol.en,
    adres_tr: sayfa.yol.tr,
    simdi_en: d ? '' : ' aria-current="true"',
    simdi_tr: d ? ' aria-current="true"' : '',
  };
  for (const s of SAYFALAR) degerler[`url:${s.ad}`] = s.yol[dil];

  let html = oku('kabuk');
  for (let tur = 0; tur < 3; tur += 1) {
    html = html.replace(/\{\{([\w:]+)\}\}/g, (_, ad) => {
      if (!(ad in degerler)) throw new Error(`${sayfa.ad}: bilinmeyen alan {{${ad}}}`);
      return degerler[ad];
    });
  }
  html = dilSec(html, d);
  if (/\{\{|\[\[|\|\||<span lang=/.test(html)) throw new Error(`${sayfa.ad}/${dil}: açılmamış kalıp kaldı`);
  return html;
}

function siteHaritasi() {
  const satirlar = SAYFALAR.flatMap((s) =>
    DILLER.map(
      (dil) => `  <url>
    <loc>${KOK}${s.yol[dil]}</loc>
    <lastmod>${GUNCELLEME}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${KOK}${s.yol.en}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${KOK}${s.yol.tr}"/>
  </url>`
    )
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${satirlar.join('\n')}
</urlset>
`;
}

const ciktilar = new Map([['sitemap.xml', siteHaritasi()]]);
for (const sayfa of SAYFALAR) {
  DILLER.forEach((dil, d) => ciktilar.set(`${sayfa.yol[dil]}index.html`.slice(1), sayfaUret(sayfa, d)));
}

let eski = 0;
for (const [ad, icerik] of ciktilar) {
  const adres = new URL(ad, import.meta.url);
  if (process.argv.includes('--kontrol')) {
    if (!existsSync(adres) || readFileSync(adres, 'utf8') !== icerik) {
      console.error(`Eski: ${ad}`);
      eski += 1;
    }
  } else {
    mkdirSync(dirname(adres.pathname), { recursive: true });
    writeFileSync(adres, icerik);
  }
}
if (eski) {
  console.error('Önce "node derle.mjs" çalıştır.');
  process.exit(1);
}
console.log(`${ciktilar.size} dosya ${process.argv.includes('--kontrol') ? 'güncel' : 'yazıldı'}`);
