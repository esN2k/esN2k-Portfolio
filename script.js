const root = document.documentElement;
const META = {
  en: {
    title: 'Doğukan Balaman | Computer Engineer',
    description:
      'Doğukan Balaman, computer engineer in Istanbul. AI response evaluation, SQL and reporting, and small tools for shops. Works in English and Turkish.',
  },
  tr: {
    title: 'Doğukan Balaman | Bilgisayar Mühendisi',
    description:
      'Doğukan Balaman, İstanbul’da yaşayan bilgisayar mühendisi. Yapay zekâ yanıt değerlendirme, SQL ve raporlama, dükkânlar için küçük programlar.',
  },
};

function setLanguage(lang) {
  root.lang = lang;
  document.title = META[lang].title;
  document.querySelector('meta[name=description]').content = META[lang].description;
  document.querySelector('link[rel=canonical]').href =
    'https://esn2k.engineer/' + (lang === 'tr' ? '?lang=tr' : '');
  document.querySelectorAll('[data-lang]').forEach((link) => {
    if (link.dataset.lang === lang) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

document.querySelectorAll('[data-lang]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const lang = link.dataset.lang;
    try {
      localStorage.setItem('site-lang', lang);
    } catch {
      // Depolama kapalıysa dil yalnız bu adreste kalır.
    }
    history.replaceState(null, '', (lang === 'tr' ? '?lang=tr' : location.pathname) + location.hash);
    setLanguage(lang);
  });
});

const desk = document.querySelector('.desk');
const criteria = desk.querySelectorAll('button[data-k]');
criteria.forEach((button) => {
  button.addEventListener('click', () => {
    desk.dataset.focus = button.dataset.k;
    criteria.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
  });
});

setLanguage(root.lang);
