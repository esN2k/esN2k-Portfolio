const SITE_LANG_STORAGE_KEY = 'site-lang';
const SUPPORTED_LANGS = ['en', 'tr'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const translations = {
    en: {
        meta: {
            title: 'Doğukan Balaman | Computer Engineer',
            description:
                'Doğukan Balaman, computer engineer in Istanbul. AI response evaluation, SQL and reporting, and small tools for shops. Works in English and Turkish.',
            ogDescription:
                'Computer engineer in Istanbul. AI response evaluation, SQL and reporting, and small tools for shops.',
            ogLocale: 'en_US',
            imageAlt: 'Portrait of Doğukan Balaman',
        },
        skip: {
            link: 'Skip to content',
        },
        nav: {
            about: 'About',
            skills: 'Skills',
            experience: 'Experience',
            projects: 'Projects',
            education: 'Education',
            contact: 'Contact',
            logoAria: 'esN2k. Go to top of page',
            languageAria: 'Language switcher',
            toggleOpen: 'Open navigation menu',
            toggleClose: 'Close navigation menu',
            langButtons: {
                en: 'Switch to English',
                tr: 'Türkçe versiyona geç',
            },
        },
        sections: {
            about: 'About Me',
            skills: 'Skills',
            experience: 'Experience',
            projects: 'Projects',
            education: 'Education and Certificates',
            contact: 'Contact',
        },
        hero: {
            badge: 'Available for work',
            greeting: "Hi, I'm",
            name: 'Doğukan Balaman',
            rolePrefix: 'I work on',
            roleSummary: 'AI response evaluation, SQL and reporting, tools for small shops, and English and Turkish text.',
            roles: [
                'AI response evaluation',
                'SQL and reporting',
                'tools for small shops',
                'English and Turkish text',
            ],
            description:
                'I am a computer engineer in Istanbul. I graduated from Selçuk University in July 2026, and since January 2026 I have been rating the answers AI models give in <strong>English and Turkish</strong>.',
            ctaPrimary: 'See my projects',
            ctaSecondary: 'Contact me',
            stats: {
                yds: 'YDS English, Nov 2026',
                yokdil: 'YÖKDİL Science, Mar 2026',
                efset: 'EF SET English',
            },
        },
        about: {
            imageAlt: 'Portrait of Doğukan Balaman',
            p1:
                'I studied <strong>Computer Engineering</strong> at Selçuk University and graduated on 9 July 2026. My graduation project was an assistant that answers questions in Turkish and English by first looking them up in university documents.',
            p2:
                'Since January 2026 I have worked freelance on AI training platforms. I score model answers to everyday and health questions, compare them side by side and write down the reason for each score.',
            p3:
                'I also worked in dried fruit and nut shops in Istanbul from 2024 to 2026, and most of the tools I build now are for that kind of shop. I design and run my projects myself and use AI coding tools heavily for the code.',
            languages: {
                turkish: 'Native',
                english: 'C2 (EF SET)',
            },
            details: {
                location: 'Location',
                locationValue: 'Istanbul, Turkey',
                languagesLabel: 'Languages',
            },
        },
        skills: {
            categories: {
                evaluation: 'AI output evaluation',
                data: 'Data and code',
                language: 'Languages and office',
            },
            tags: {
                rubric: 'Rubric scoring',
                comparison: 'Side-by-side comparison',
                factCheck: 'Fact-checking',
                feedback: 'Written feedback',
                prompts: 'Prompt writing',
                python: 'Python (basic)',
                fastapi: 'FastAPI (basic)',
                flutter: 'Flutter (basic)',
                translation: 'English to Turkish translation',
                correspondence: 'English correspondence',
                transcription: 'Turkish transcription',
                support: 'Windows and IT support',
            },
        },
        experience: {
            freelance: {
                role: 'Freelance AI Data and Text Evaluator',
                company: 'DataAnnotation, Outlier, Appen (Remote)',
                date: 'Jan 2026 - Present',
                bullets: [
                    'I rate English and Turkish model answers to everyday and health questions for accuracy, instruction following, fluency and safety, and write a reason for each rating',
                    'I compare answers side by side, write prompts and check facts under each project’s guidelines',
                    'Since November 2026 I have been transcribing Turkish speech for a project on Appen',
                ],
            },
            ahlat: {
                role: 'Sales Associate, Dried Fruits and Nuts',
                company: 'Ahlat Kuruyemiş, Istanbul',
                date: 'Mar 2025 - Jul 2026',
                bullets: ['I sold in the shop, tracked stock and orders, and kept the daily records'],
            },
            bi: {
                role: 'Business Intelligence and Data Intern',
                company: 'Bi-Art (Remote)',
                date: 'Sep 2025 - Jan 2026',
                bullets: [
                    'I wrote <strong>SQL (MSSQL)</strong> queries and views and set up a database for reporting work',
                    'I supported the team on Power BI reports and built a C#/.NET reporting portal prototype as an internship assignment',
                ],
            },
            ser: {
                role: 'Store Associate',
                company: 'Ser Yöresel Kuru Gıda, Istanbul',
                date: 'Sep 2024 - Feb 2025',
                bullets: ['Shelf and stock work, customer sales and order tracking'],
            },
            kardelen: {
                role: 'Import-Export Assistant',
                company: 'Kardelen Kuruyemiş, Istanbul',
                date: 'May 2024',
                bullets: ['I handled export correspondence and English communication with overseas customers'],
            },
            essen: {
                role: 'English Correspondence Assistant',
                company: 'Essen Trade, Istanbul',
                date: 'Jan 2024 - Apr 2024',
                bullets: ['I handled English correspondence with customers and suppliers'],
            },
            summer: {
                role: 'Intern (mandatory summer internship)',
                company: 'Bi-Art',
                date: 'Jul 2023 - Sep 2023',
            },
        },
        projects: {
            selcuk: {
                title: 'Selçuk AI Assistant',
                badge: 'Graduation project',
                description:
                    'Answers questions about the university in Turkish and English. It finds the relevant documents first, then writes the answer with a language model that runs locally.',
                linkLabel: 'Open Selçuk AI Assistant on GitHub',
            },
            kokteyl: {
                title: 'Nut Mix Calculator',
                badge: 'Live',
                description:
                    'Works out the price per kilo of a mixed nut blend and suggests amounts for a target price. Prices stay on the device they were typed on. The app is in Turkish.',
                linkLabel: 'Open Nut Mix Calculator on GitHub',
                liveLabel: 'Open the Nut Mix Calculator app',
            },
            magaza: {
                title: 'Ahlat Nuts Online Store',
                badge: 'Built, not live yet',
                description:
                    'An online store for a nut shop. Customers order in 250 g, 500 g and 1 kg packs or put together their own mix. Warehouse staff can prepare orders and enter stock but cannot change prices.',
            },
            personel: {
                title: 'Staff Time Tracking',
                badge: 'Built, not live yet',
                description:
                    'Shop staff clock in and out on their phones, and the manager follows the hours on a separate panel. There is a printable sheet for days when the system is down.',
            },
            pos: {
                title: 'Nut Shop POS',
                badge: 'Prototype',
                description:
                    'A point-of-sale setup built on ERPNext and POS Awesome. I added weighed barcode support, receipt and shelf label printing, and setup scripts for Windows.',
                linkLabel: 'Open Nut Shop POS on GitHub',
            },
            biportal: {
                title: 'BiartBiPortal',
                badge: 'Internship assignment',
                description:
                    'A reporting portal prototype with user roles, built during my internship at Bi-Art.',
                linkLabel: 'Open BiartBiPortal on GitHub',
            },
            essenyemek: {
                title: 'EssenYemek',
                badge: 'Prototype',
                description:
                    'A Flutter app for ordering weekly meal kits. It was my idea during my time at Essen Trade and it was not released.',
                linkLabel: 'Open EssenYemek on GitHub',
            },
            vbds: {
                title: 'Superstore Profit Model',
                badge: 'Data project',
                description:
                    'Cleans the Superstore sample sales data and compares two models that predict profit. Random forest did better than linear regression (R² 0.49).',
                linkLabel: 'Open Superstore Profit Model on GitHub',
            },
        },
        education: {
            degree: {
                title: 'B.Sc. Computer Engineering',
                school: 'Selçuk University, Faculty of Technology, Konya',
                date: '2020 - 9 July 2026',
                description: 'GPA 2.97 / 4.00. Graduation project: Selçuk AI Assistant.',
            },
            tnc: {
                title: 'AI Professional Development Program',
                school: 'TNC Group (Social Office)',
                date: 'Jul - Aug 2026',
                description: 'Certificate of completion. For the final project I wrote a brand strategy, a content calendar and a content report with AI tools.',
            },
            canada: {
                title: 'Summer English Program (St. Giles)',
                school: "St. Andrew's College, Ontario, Canada",
                date: 'Summer 2018',
            },
            uk: {
                title: 'Summer English Program (St. Giles)',
                school: 'University of Nottingham campus, UK',
                date: 'Summer 2017',
            },
            certTitle: 'English results',
            certificates: {
                yds: { name: 'YDS', detail: '88.75 / 100, 2026/2' },
                yokdil: { name: 'YÖKDİL Science', detail: '85 / 100, 2026/1' },
                efset: { name: 'EF SET English Certificate', detail: 'C2, March 2026' },
                ismek: { name: 'İSMEK English C1 course', detail: '120 hours, June 2026' },
            },
        },
        contact: {
            lead:
                'I am open to work in Istanbul or <strong>remotely</strong>: AI data work, reporting, and jobs that need good English.',
            labels: {
                email: 'Email',
                linkedin: 'LinkedIn',
                github: 'GitHub',
                phone: 'Phone',
            },
            cta: 'Send an email',
        },
        footer: {
            credit: '© 2026 Doğukan Balaman',
        },
    },
    tr: {
        meta: {
            title: 'Doğukan Balaman | Bilgisayar Mühendisi',
            description:
                'Doğukan Balaman, İstanbul’da yaşayan bilgisayar mühendisi. Yapay zekâ yanıt değerlendirme, SQL ve raporlama, dükkânlar için küçük programlar.',
            ogDescription:
                'İstanbul’da yaşayan bilgisayar mühendisi. Yapay zekâ yanıt değerlendirme, SQL ve raporlama, dükkânlar için küçük programlar.',
            ogLocale: 'tr_TR',
            imageAlt: 'Doğukan Balaman portresi',
        },
        skip: {
            link: 'İçeriğe geç',
        },
        nav: {
            about: 'Hakkımda',
            skills: 'Beceriler',
            experience: 'Deneyim',
            projects: 'Projeler',
            education: 'Eğitim',
            contact: 'İletişim',
            logoAria: 'esN2k. Sayfanın en üstüne git',
            languageAria: 'Dil seçici',
            toggleOpen: 'Gezinme menüsünü aç',
            toggleClose: 'Gezinme menüsünü kapat',
            langButtons: {
                en: 'Switch to English',
                tr: 'Türkçeye geç',
            },
        },
        sections: {
            about: 'Hakkımda',
            skills: 'Beceriler',
            experience: 'Deneyim',
            projects: 'Projeler',
            education: 'Eğitim ve Belgeler',
            contact: 'İletişim',
        },
        hero: {
            badge: 'Yeni işlere açığım',
            greeting: 'Merhaba, ben',
            name: 'Doğukan Balaman',
            rolePrefix: 'Uğraştığım işler:',
            roleSummary: 'Yapay zekâ yanıt değerlendirme, SQL ve raporlama, dükkânlar için programlar, İngilizce ve Türkçe metin.',
            roles: [
                'yapay zekâ yanıtları',
                'SQL ve raporlama',
                'dükkân programları',
                'İngilizce ve Türkçe metin',
            ],
            description:
                'İstanbul’da yaşayan bir bilgisayar mühendisiyim. Temmuz 2026’da Selçuk Üniversitesi’nden mezun oldum. Ocak 2026’dan beri yapay zekâ modellerinin <strong>İngilizce ve Türkçe</strong> yanıtlarını puanlıyorum.',
            ctaPrimary: 'Projelerime bak',
            ctaSecondary: 'Bana yaz',
            stats: {
                yds: 'YDS İngilizce, Kasım 2026',
                yokdil: 'YÖKDİL Fen, Mart 2026',
                efset: 'EF SET İngilizce',
            },
        },
        about: {
            imageAlt: 'Doğukan Balaman portresi',
            p1:
                'Selçuk Üniversitesi <strong>Bilgisayar Mühendisliği</strong> bölümünden 9 Temmuz 2026’da mezun oldum. Bitirme projem, Türkçe ve İngilizce soruları önce üniversite belgelerinde arayıp sonra yanıtlayan bir asistandı.',
            p2:
                'Ocak 2026’dan beri yapay zekâ eğitim platformlarında serbest çalışıyorum. Modellerin gündelik ve sağlık sorularına verdiği yanıtları puanlıyor, yan yana karşılaştırıyor ve her puanın gerekçesini yazıyorum.',
            p3:
                '2024’ten 2026’ya kadar İstanbul’da kuruyemiş dükkânlarında da çalıştım. Şimdi yaptığım programların çoğu böyle dükkânlar için. Projeleri kendim tasarlayıp yürütüyorum, kodlamada yapay zekâ araçlarından çok yararlanıyorum.',
            languages: {
                turkish: 'Ana dil',
                english: 'C2 (EF SET)',
            },
            details: {
                location: 'Konum',
                locationValue: 'İstanbul, Türkiye',
                languagesLabel: 'Diller',
            },
        },
        skills: {
            categories: {
                evaluation: 'Yapay zekâ çıktısı değerlendirme',
                data: 'Veri ve kod',
                language: 'Dil ve ofis',
            },
            tags: {
                rubric: 'Ölçüte göre puanlama',
                comparison: 'Yanıt karşılaştırma',
                factCheck: 'Bilgi doğrulama',
                feedback: 'Yazılı geri bildirim',
                prompts: 'Prompt yazma',
                python: 'Python (temel)',
                fastapi: 'FastAPI (temel)',
                flutter: 'Flutter (temel)',
                translation: 'İngilizce-Türkçe çeviri',
                correspondence: 'İngilizce yazışma',
                transcription: 'Türkçe ses yazıya dökme',
                support: 'Windows ve BT destek',
            },
        },
        experience: {
            freelance: {
                role: 'Serbest Yapay Zekâ Veri ve Metin Değerlendirme',
                company: 'DataAnnotation, Outlier, Appen (Uzaktan)',
                date: 'Ocak 2026 - halen',
                bullets: [
                    'Modellerin gündelik ve sağlık sorularına verdiği İngilizce ve Türkçe yanıtları doğruluk, talimata uyum, akıcılık ve güvenlik açısından puanlıyor, her puan için gerekçe yazıyorum',
                    'Proje yönergelerine göre yanıt karşılaştırıyor, prompt yazıyor ve bilgi doğruluyorum',
                    'Kasım 2026’dan beri Appen’de Türkçe ses kayıtlarını yazıya döküyorum',
                ],
            },
            ahlat: {
                role: 'Kuruyemiş Satış Elemanı',
                company: 'Ahlat Kuruyemiş, İstanbul',
                date: 'Mart 2025 - Temmuz 2026',
                bullets: ['Mağazada satış yaptım, stok ve siparişleri takip ettim, günlük kayıtları tuttum'],
            },
            bi: {
                role: 'İş Zekâsı (BI) ve Veri Stajyeri',
                company: 'Bi-Art (Uzaktan)',
                date: 'Eylül 2025 - Ocak 2026',
                bullets: [
                    '<strong>MSSQL</strong>’de sorgu ve view yazdım, raporlama için veritabanı kurdum',
                    'Power BI raporlarında ekibe destek oldum, staj ödevi olarak C#/.NET ile bir raporlama portalı prototipi yaptım',
                ],
            },
            ser: {
                role: 'Reyon Görevlisi',
                company: 'Ser Yöresel Kuru Gıda, İstanbul',
                date: 'Eylül 2024 - Şubat 2025',
                bullets: ['Reyon ve stok düzeni, müşteriye satış ve sipariş takibi'],
            },
            kardelen: {
                role: 'İthalat-İhracat Elemanı',
                company: 'Kardelen Kuruyemiş, İstanbul',
                date: 'Mayıs 2024',
                bullets: ['İhracat yazışmalarını ve yurt dışı müşterilerle İngilizce iletişimi yürüttüm'],
            },
            essen: {
                role: 'İngilizce Yazışma Elemanı',
                company: 'Essen Trade, İstanbul',
                date: 'Ocak 2024 - Nisan 2024',
                bullets: ['Müşteri ve tedarikçilerle İngilizce yazıştım'],
            },
            summer: {
                role: 'Stajyer (zorunlu yaz stajı)',
                company: 'Bi-Art',
                date: 'Temmuz 2023 - Eylül 2023',
            },
        },
        projects: {
            selcuk: {
                title: 'Selçuk AI Asistanı',
                badge: 'Bitirme projesi',
                description:
                    'Üniversiteyle ilgili soruları Türkçe ve İngilizce yanıtlıyor. Önce ilgili belgeleri buluyor, sonra yerelde çalışan bir dil modeliyle yanıtı yazıyor.',
                linkLabel: 'Selçuk AI Asistanı GitHub deposunu aç',
            },
            kokteyl: {
                title: 'Kokteyl Hesaplama',
                badge: 'Yayında',
                description:
                    'Karışık kuruyemişin kilo fiyatını hesaplıyor, hedef fiyat yazınca miktar öneriyor. Girilen fiyatlar yalnız o cihazda kalıyor.',
                linkLabel: 'Kokteyl Hesaplama GitHub deposunu aç',
                liveLabel: 'Kokteyl Hesaplama uygulamasını aç',
            },
            magaza: {
                title: 'Ahlat Nuts İnternet Mağazası',
                badge: 'Geliştirildi, henüz yayında değil',
                description:
                    'Bir kuruyemişçi için internet mağazası. Müşteri 250 g, 500 g ve 1 kg paketlerden ya da kendi karışımından sipariş veriyor. Depo çalışanı sipariş hazırlayıp stok girebiliyor, fiyat değiştiremiyor.',
            },
            personel: {
                title: 'Personel Giriş Çıkış',
                badge: 'Geliştirildi, henüz yayında değil',
                description:
                    'Dükkân çalışanı giriş ve çıkışını telefondan kaydediyor, müdür saatleri ayrı bir panelden takip ediyor. Sistem çalışmazsa diye yazdırılabilir bir çizelgesi var.',
            },
            pos: {
                title: 'Kuruyemiş POS',
                badge: 'Prototip',
                description:
                    'ERPNext ve POS Awesome üzerine kurulu bir satış ekranı. Tartılı barkod desteği, fiş ve raf etiketi baskısı ile Windows kurulum betiklerini ekledim.',
                linkLabel: 'Kuruyemiş POS GitHub deposunu aç',
            },
            biportal: {
                title: 'BiartBiPortal',
                badge: 'Staj ödevi',
                description: 'Bi-Art’taki stajımda yaptığım, kullanıcı rolleri olan bir raporlama portalı prototipi.',
                linkLabel: 'BiartBiPortal GitHub deposunu aç',
            },
            essenyemek: {
                title: 'EssenYemek',
                badge: 'Prototip',
                description:
                    'Haftalık yemek paketi siparişi için Flutter uygulaması. Essen Trade’de çalışırken benim fikrimdi, yayına çıkmadı.',
                linkLabel: 'EssenYemek GitHub deposunu aç',
            },
            vbds: {
                title: 'Superstore Kâr Tahmini',
                badge: 'Veri projesi',
                description:
                    'Superstore örnek satış verisini temizleyip kârı tahmin eden iki modeli karşılaştırıyor. Random forest, doğrusal regresyondan iyi sonuç verdi (R² 0,49).',
                linkLabel: 'Superstore Kâr Tahmini GitHub deposunu aç',
            },
        },
        education: {
            degree: {
                title: 'Bilgisayar Mühendisliği Lisans',
                school: 'Selçuk Üniversitesi, Teknoloji Fakültesi, Konya',
                date: '2020 - 9 Temmuz 2026',
                description: 'GANO 2,97 / 4,00. Bitirme projesi: Selçuk AI Asistanı.',
            },
            tnc: {
                title: 'Yapay Zekâ Mesleki Gelişim Programı',
                school: 'TNC Group (Social Office)',
                date: 'Temmuz - Ağustos 2026',
                description: 'Katılım sertifikası. Bitirme projesinde yapay zekâ araçlarıyla bir marka için strateji, içerik takvimi ve içerik raporu yazdım.',
            },
            canada: {
                title: 'Yaz İngilizce Programı (St. Giles)',
                school: "St. Andrew's College, Ontario, Kanada",
                date: 'Yaz 2018',
            },
            uk: {
                title: 'Yaz İngilizce Programı (St. Giles)',
                school: 'University of Nottingham kampüsü, İngiltere',
                date: 'Yaz 2017',
            },
            certTitle: 'İngilizce sonuçları',
            certificates: {
                yds: { name: 'YDS', detail: '88,75 / 100, 2026/2' },
                yokdil: { name: 'YÖKDİL Fen Bilimleri', detail: '85 / 100, 2026/1' },
                efset: { name: 'EF SET İngilizce Sertifikası', detail: 'C2, Mart 2026' },
                ismek: { name: 'İSMEK İngilizce C1 kursu', detail: '120 saat, Haziran 2026' },
            },
        },
        contact: {
            lead:
                'İstanbul’da ya da <strong>uzaktan</strong> çalışabilirim. Yapay zekâ veri işleri, raporlama ve iyi İngilizce isteyen işlerle ilgileniyorum.',
            labels: {
                email: 'E-posta',
                linkedin: 'LinkedIn',
                github: 'GitHub',
                phone: 'Telefon',
            },
            cta: 'E-posta gönder',
        },
        footer: {
            credit: '© 2026 Doğukan Balaman',
        },
    },
};

const state = {
    lang: getInitialLang(),
    menuOpen: false,
    typingTimeoutId: null,
    typingToken: 0,
};

document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initLanguageControls();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initTimelineReveal();
    initStatCounters();
    
    // Lazy init canvas when hero section is visible
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        const canvasObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    initParticleNetwork();
                    canvasObserver.disconnect();
                }
            });
        }, { threshold: 0.1 });
        canvasObserver.observe(heroSection);
    }
    
    applyLanguage(state.lang, { persist: false });
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    if (typeof prefersReducedMotion.addEventListener === 'function') {
        prefersReducedMotion.addEventListener('change', restartTypingEffect);
    }
});

function initPageLoader() {
    const loader = document.getElementById('pageLoader');
    const heroElements = document.querySelectorAll('.hero-enter');
    const startTime = performance.now();
    const compactViewport = window.innerWidth <= 900;
    const minimumDuration = prefersReducedMotion.matches ? 150 : (compactViewport ? 380 : 520);
    const fallbackDuration = prefersReducedMotion.matches ? 250 : (compactViewport ? 700 : 900);
    let hasFinished = false;

    const revealHero = () => {
        heroElements.forEach((element) => element.classList.add('visible'));
    };

    const finishLoader = () => {
        if (hasFinished) return;
        hasFinished = true;

        if (loader) {
            loader.classList.add('hidden');
            window.setTimeout(() => {
                if (loader) {
                    loader.setAttribute('hidden', '');
                }
            }, 380);
        }

        document.body.classList.remove('loading');
        window.setTimeout(revealHero, 40);
    };

    const scheduleFinish = () => {
        const elapsed = performance.now() - startTime;
        window.setTimeout(finishLoader, Math.max(0, minimumDuration - elapsed));
    };

    if (document.readyState === 'complete') {
        scheduleFinish();
    } else {
        window.addEventListener('load', scheduleFinish, { once: true });
    }

    window.setTimeout(scheduleFinish, fallbackDuration);
}

function getInitialLang() {
    return SUPPORTED_LANGS.includes(window.__INITIAL_SITE_LANG__) ? window.__INITIAL_SITE_LANG__ : 'en';
}

function getTranslation(lang, path) {
    return path.split('.').reduce((current, part) => current?.[part], translations[lang]);
}

function applyLanguage(lang, options = { persist: true }) {
    if (!SUPPORTED_LANGS.includes(lang)) return;

    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dataset.siteLang = lang;

    applyTextTranslations();
    applyAttributeTranslations();
    applyMetaTranslations();
    updateLanguageButtons();
    updateNavToggleLabel();
    refreshFinishedStats();
    restartTypingEffect();

    if (options.persist) {
        try {
            window.localStorage.setItem(SITE_LANG_STORAGE_KEY, lang);
        } catch {
            // Ignore storage failures.
        }
        updateLanguageQuery(lang);
    }
}

function applyTextTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const value = getTranslation(state.lang, element.dataset.i18n);
        if (typeof value === 'string') {
            element.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
        const value = getTranslation(state.lang, element.dataset.i18nHtml);
        if (typeof value === 'string') {
            element.innerHTML = value;
        }
    });
}

function applyAttributeTranslations() {
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        const value = getTranslation(state.lang, element.dataset.i18nAriaLabel);
        if (typeof value === 'string') {
            element.setAttribute('aria-label', value);
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
        const value = getTranslation(state.lang, element.dataset.i18nAlt);
        if (typeof value === 'string') {
            element.setAttribute('alt', value);
        }
    });
}

function applyMetaTranslations() {
    const meta = translations[state.lang].meta;
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.ogDescription);
    setMetaContent('meta[property="og:locale"]', meta.ogLocale);
    setMetaContent('#ogUrlMeta', getLocalizedSiteUrl(state.lang));
    setMetaContent('meta[property="og:image:alt"]', meta.imageAlt);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.ogDescription);

    const canonicalLink = document.getElementById('canonicalLink');
    if (canonicalLink) {
        canonicalLink.setAttribute('href', getLocalizedSiteUrl(state.lang));
    }
}

function setMetaContent(selector, value) {
    const element = document.querySelector(selector);
    if (element && typeof value === 'string') {
        element.setAttribute('content', value);
    }
}

function initLanguageControls() {
    document.querySelectorAll('.lang-btn, .lang-switch').forEach((button) => {
        button.addEventListener('click', () => {
            const nextLang = button.dataset.lang;
            if (!SUPPORTED_LANGS.includes(nextLang) || nextLang === state.lang) {
                setMenuState(false);
                return;
            }
            applyLanguage(nextLang);
            setMenuState(false);
        });
    });
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn, .lang-switch').forEach((button) => {
        const isActive = button.dataset.lang === state.lang;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
        button.setAttribute('aria-label', getTranslation(state.lang, `nav.langButtons.${button.dataset.lang}`));
    });
}

function updateLanguageQuery(lang) {
    const url = new URL(window.location.href);
    if (lang === 'en') {
        url.searchParams.delete('lang');
    } else {
        url.searchParams.set('lang', lang);
    }
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

function getLocalizedSiteUrl(lang) {
    return lang === 'tr' ? 'https://esn2k.engineer/?lang=tr' : 'https://esn2k.engineer/';
}

function restartTypingEffect() {
    const roleElement = document.getElementById('heroRole');
    const summaryElement = document.getElementById('heroRoleSummary');
    const roles = translations[state.lang].hero.roles;

    state.typingToken += 1;
    const token = state.typingToken;

    if (!roleElement || !roles.length) return;

    if (summaryElement) {
        summaryElement.textContent = translations[state.lang].hero.roleSummary;
    }

    if (prefersReducedMotion.matches) {
        roleElement.textContent = roles[0];
        return;
    }

    const triggerGlitch = () => {
        roleElement.classList.add('typing-glitch');
        setTimeout(() => {
            if (roleElement) roleElement.classList.remove('typing-glitch');
        }, 150);
    };

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const runTypewriter = async () => {
        let roleIndex = 0;
        roleElement.textContent = roles[0];
        let charIndex = roles[0].length;

        await sleep(2000);

        while (token === state.typingToken) {
            const currentRole = roles[roleIndex];

            while (charIndex > 1) {
                if (token !== state.typingToken) return;
                charIndex--;
                roleElement.textContent = currentRole.slice(0, charIndex);
                await sleep(35 + Math.random() * 20);
            }

            if (token !== state.typingToken) return;

            roleIndex = (roleIndex + 1) % roles.length;
            const nextRole = roles[roleIndex];
            triggerGlitch();

            charIndex = Math.min(1, nextRole.length);
            roleElement.textContent = nextRole.slice(0, charIndex);
            await sleep(150);

            while (charIndex < nextRole.length) {
                if (token !== state.typingToken) return;
                charIndex++;
                roleElement.textContent = nextRole.slice(0, charIndex);
                await sleep(60 + Math.random() * 40);
            }

            if (token !== state.typingToken) return;

            await sleep(2500);
        }
    };
    
    runTypewriter().catch(console.error);
}

function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.05,
            rootMargin: '0px 0px -20px 0px',
        },
    );

    const sectionMap = new Map();
    
    elements.forEach((element) => {
        const section = element.closest('section');
        const sectionId = section ? section.id : 'default';
        
        if (!sectionMap.has(sectionId)) {
            sectionMap.set(sectionId, []);
        }
        sectionMap.get(sectionId).push(element);
    });

    sectionMap.forEach((sectionElements) => {
        sectionElements.forEach((element, index) => {
            element.style.transitionDelay = `${index * 100}ms`;
            observer.observe(element);
        });
    });
}

function initTimelineReveal() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (!timelineItems.length) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
        timelineItems.forEach((item) => item.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -20px 0px',
        },
    );

    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 150}ms`;
        observer.observe(item);
    });
}

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLogo = document.querySelector('.nav-logo');
    if (!navbar) return;

    const updateNavbarState = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    };

    let ticking = false;
    window.addEventListener(
        'scroll',
        () => {
            if (ticking) return;
            window.requestAnimationFrame(() => {
                updateNavbarState();
                ticking = false;
            });
            ticking = true;
        },
        { passive: true },
    );
    updateNavbarState();

    if (!('IntersectionObserver' in window)) {
        return;
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    const setActiveLink = (id) => {
        const isHeroActive = !id || id === 'hero';
        if (navLogo) {
            navLogo.classList.toggle('active', isHeroActive);
            if (isHeroActive) {
                navLogo.setAttribute('aria-current', 'page');
            } else {
                navLogo.removeAttribute('aria-current');
            }
        }

        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.getAttribute('id'));
                }
            });
        },
        { rootMargin: '-20% 0px -70% 0px' },
    );

    sections.forEach((section) => observer.observe(section));

    if (window.scrollY < 120) {
        setActiveLink('hero');
    }

    window.addEventListener(
        'scroll',
        () => {
            if (window.scrollY < 120) {
                setActiveLink('hero');
            }
        },
        { passive: true },
    );
}

function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        setMenuState(!state.menuOpen);
    });

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
        if (!state.menuOpen) return;
        
        if (event.key === 'Escape') {
            setMenuState(false);
            toggle.focus();
            return;
        }

        if (event.key === 'Tab') {
            const focusableElements = menu.querySelectorAll('a[href], button, select');
            if (focusableElements.length === 0) return;
            
            const firstElement = toggle;
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey) { // Shift + Tab
                if (document.activeElement === firstElement || document.activeElement === menu) {
                    lastElement.focus();
                    event.preventDefault();
                }
            } else { // Tab
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    event.preventDefault();
                }
            }
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && state.menuOpen) {
            setMenuState(false);
        }
    });

    setMenuState(false);
}

function setMenuState(isOpen) {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    state.menuOpen = isOpen;
    menu.classList.toggle('open', isOpen);
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    
    // Prevent body scrolling when menu is open on mobile
    if (isOpen) {
        document.body.classList.add('menu-open');
        // Delay focus slightly to allow transition
        setTimeout(() => menu.querySelector('a')?.focus(), 100);
    } else {
        document.body.classList.remove('menu-open');
    }
    
    updateNavToggleLabel();
}

function updateNavToggleLabel() {
    const toggle = document.getElementById('navToggle');
    if (!toggle) return;
    toggle.setAttribute('aria-label', getTranslation(state.lang, state.menuOpen ? 'nav.toggleClose' : 'nav.toggleOpen'));
}

function initStatCounters() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    if (!stats.length) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
        setStatsToTargets(stats);
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target, Number(entry.target.dataset.target));
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.5 },
    );

    stats.forEach((stat) => observer.observe(stat));
}

function setStatsToTargets(stats) {
    stats.forEach((stat) => {
        stat.textContent = formatStat(stat, Number(stat.dataset.target));
        stat.dataset.done = 'true';
    });
}

function formatStat(element, value) {
    const decimals = (element.dataset.target.split('.')[1] || '').length;
    return value.toLocaleString(state.lang, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
}

function refreshFinishedStats() {
    document.querySelectorAll('.stat-number[data-done]').forEach((stat) => {
        stat.textContent = formatStat(stat, Number(stat.dataset.target));
    });
}

function animateCounter(element, target) {
    const duration = 1500;
    const start = performance.now();

    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = formatStat(element, eased * target);

        if (progress < 1) {
            window.requestAnimationFrame(update);
        } else {
            element.dataset.done = 'true';
        }
    };

    window.requestAnimationFrame(update);
}

function initParticleNetwork() {
    const canvas = document.getElementById('heroCanvas');
    const disableForMobile = window.innerWidth <= 900
        || window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    if (!canvas || prefersReducedMotion.matches || disableForMobile) {
        if (canvas) canvas.style.display = 'none';
        return;
    }

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId = null;
    let isVisible = true;

    // Mouse Interaction setup
    let mouse = { x: null, y: null, radius: 120 };
    
    window.addEventListener('mousemove', (event) => {
        const rect = canvas.getBoundingClientRect();
        if (event.clientY <= rect.bottom) {
            mouse.x = event.clientX;
            mouse.y = event.clientY - rect.top;
        } else {
            mouse.x = null;
            mouse.y = null;
        }
    });
    
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    const characters = ['+', '×', '•', '·'];
    const config = {
        particleCount: 50,
        speed: { min: 0.05, max: 0.2 },
        color: 'rgba(255, 255, 255, '
    };

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.scale(dpr, dpr);
        initParticles(rect.width, rect.height);
    }

    function initParticles(width, height) {
        particles = [];
        const count = Math.min(config.particleCount, Math.floor((width * height) / 12000));
        
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * config.speed.max,
                vy: (Math.random() - 0.5) * config.speed.max,
                char: characters[Math.floor(Math.random() * characters.length)],
                size: Math.random() > 0.5 ? 14 : 10,
                baseAlpha: 0.03 + Math.random() * 0.08
            });
        }
    }

    function draw() {
        if (!isVisible) return;
        
        const width = canvas.width / (Math.min(window.devicePixelRatio || 1, 2));
        const height = canvas.height / (Math.min(window.devicePixelRatio || 1, 2));
        
        ctx.clearRect(0, 0, width, height);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            
            let alpha = p.baseAlpha;
            
            // Mouse Interaction Logic - increase alpha near mouse
            if (mouse.x != null && mouse.y != null) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    alpha = p.baseAlpha + (1 - dist / mouse.radius) * 0.4;
                }
            }
            
            ctx.fillStyle = config.color + alpha + ')';
            ctx.font = p.size + "px var(--font-mono, monospace)";
            ctx.fillText(p.char, p.x, p.y);
        }

        animationId = requestAnimationFrame(draw);
    }

    const visibilityObserver = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !animationId) {
            draw();
        } else if (!isVisible && animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }, { threshold: 0 });

    visibilityObserver.observe(canvas);

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(resize, 150);
    }, { passive: true });

    resize();
    draw();
}
