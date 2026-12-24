<header class="hero band project">
  {{menu}}

  <h1>[[Staff Time Tracking||Personel Giriş Çıkış]]</h1>
  <p class="pen">[[Built, not live yet (December 2026)||Geliştirildi, henüz yayında değil (Aralık 2026)]]</p>
  <p class="lead">[[Shop staff scan a code on the wall with their own phones when they arrive, take a break and leave. The manager sees who is in, who is late and who forgot to scan.||Dükkân çalışanı gelişte, molada ve çıkışta duvardaki kodu kendi telefonuyla okutuyor. Müdür kimin içeride olduğunu, kimin geç kaldığını, kimin okutmayı unuttuğunu görüyor.]]</p>
</header>

<main id="content">
<figure class="band clip pair">
  <img src="/assets/personel-bugun.webp" width="1600" height="1185" alt="[[The manager’s day: two people in, one on a break, one 17 minutes late and one request to approve||Müdürün günü: iki kişi içeride, bir kişi molada, bir kişi 17 dakika geç kalmış, onay bekleyen bir talep var]]">
  <img src="/assets/personel-telefon.webp" width="720" height="920" alt="[[An employee’s phone on a break: clocked in at 07:56, break started at 12:02||Moladaki çalışanın telefonu: 07.56’da giriş, 12.02’de mola]]">
  <figcaption>[[The manager’s panel and an employee’s phone. The app is in Turkish, and the names are made up.||Müdürün paneli ve bir çalışanın telefonu. Adlar uydurma.]]</figcaption>
</figure>

<div class="band notes">
  <section><h2>[[What it does||Ne yapıyor]]</h2><p>[[The manager plans the week and each employee sees their own shifts on the phone. When a published shift changes, the phone shows the old and the new hours. Someone who forgot to scan sends a request, and it counts only after the manager approves it. At the end of the month there is an A4 sheet per person to sign.||Müdür haftayı planlıyor, çalışan kendi vardiyasını telefonunda görüyor. Yayınlanan vardiya değişirse telefon eski ve yeni saati gösteriyor. Okutmayı unutan talep gönderiyor, müdür onaylamadan süreye eklenmiyor. Ay sonunda kişi başı imzalık bir A4 çizelge çıkıyor.]]</p></section>
  <section><h2>[[My part||Benim payım]]</h2><p>[[I planned it around how a shop works and built it with heavy use of AI coding tools. I left out location tracking, face recognition and pay on purpose. The app records hours, and the accountant does the payroll.||Dükkânın işleyişine göre tasarladım, kodlamada yapay zekâ araçlarından çok yararlandım. Konum takibi, yüz tanıma ve ücreti bilerek koymadım. Uygulama saati kaydediyor, bordroyu mali müşavir yapıyor.]]</p></section>
  <section><h2>[[How it works||Nasıl çalışıyor]]</h2><p>[[The server is written in Python with FastAPI and SQLite, and staff open it in the browser without installing anything. The plan warns about weeks over 45 hours and rest between shifts under 11 hours. A record made outside the shop’s network is marked for the manager and stays valid.||Sunucu Python, FastAPI ve SQLite ile yazıldı, çalışan bir şey kurmadan tarayıcıdan açıyor. Plan, 45 saati aşan haftayı ve iki vardiya arasında 11 saatten az dinlenmeyi uyarıyor. Dükkânın ağı dışından yapılan kayıt müdüre işaretli görünüyor, geçerliliğini koruyor.]]</p></section>
  <section><h2>[[Limits||Sınırlar]]</h2><p>[[It has been tested in browsers at phone size, not yet by staff on their own phones. The privacy notice is a draft that a lawyer has to read before launch. The code is private.||Tarayıcıda telefon boyutunda denendi, çalışanlar henüz kendi telefonlarında kullanmadı. Aydınlatma metni taslak, yayından önce bir hukukçunun okuması gerekiyor. Kodu kapalı.]]</p></section>
</div>
</main>
