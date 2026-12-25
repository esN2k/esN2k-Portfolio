<header class="hero band project">
  {{menu}}

  <h1>Takipte</h1>
  <p class="pen">[[A working sample, there is no real product yet||Çalışan bir örnek, gerçek ürün henüz yok]]</p>
  <p class="lead">[[Clients of small law offices call to ask what happened at the hearing. In this sample the office writes a short update and the client reads it on the phone.||Küçük hukuk bürolarının müvekkilleri duruşmada ne olduğunu sormak için arıyor. Bu örnekte büro kısa bir özet yazıyor, müvekkil telefonundan okuyor.]]</p>
</header>

<main id="content">
<figure class="band clip">
  <video controls preload="none" playsinline width="1280" height="720" poster="/assets/takipte-[[en||tr]].webp" aria-label="[[Video of the office screen and the client’s phone, 26 seconds, no sound||Büro ekranı ve müvekkil telefonunun videosu, 26 saniye, sessiz]]"><source src="/assets/takipte-[[en||tr]].mp4" type="video/mp4"></video>
  <figcaption>[[The office on the left, the client’s phone on the right. 26 seconds, no sound. People and cases are made up. The opening screen and the invitation came later, so they are only in the pictures below.||Solda büro, sağda müvekkilin telefonu. 26 saniye, sessiz. Kişiler ve dosyalar uydurma. Açılış ekranı ve davet sonradan eklendi, onlar yalnız aşağıdaki görüntülerde var.]]</figcaption>
</figure>

<figure class="band clip pair">
  <picture><source media="(max-width:760px)" srcset="/assets/takipte-acilis-dar-[[en||tr]].webp" width="780" height="1400"><img src="/assets/takipte-acilis-[[en||tr]].webp" width="1500" height="873" loading="lazy" alt="[[Opening screen that asks whose view to see, the lawyer’s or the client’s, with a link to start with an empty office||Avukat gözüyle mi müvekkil gözüyle mi bakılacağını soran açılış ekranı, altında boş büroyla başlama bağlantısı]]"></picture>
  <img src="/assets/takipte-davet-[[en||tr]].webp" width="1200" height="800" loading="lazy" alt="[[Two phone screens: the lawyer’s message with a link, then a page to choose a six-digit PIN||İki telefon ekranı: avukatın bağlantılı mesajı, ardından altı haneli PIN belirleme sayfası]]">
  <figcaption>[[The opening screen, and how a client would get in. The invitation and the PIN are sample screens: no message is sent and nothing is locked.||Açılış ekranı ve müvekkilin nasıl gireceği. Davet ve PIN yalnız örnek ekran, mesaj gitmiyor, PIN bir şeyi korumuyor.]]</figcaption>
</figure>

<div class="band notes">
  <section><h2>[[What it does||Ne yapıyor]]</h2><p>[[The client sees the next hearing, the documents the office is waiting for, the stage of the case in plain words, and how the advance was spent. A trainee can write the update, but the client sees it only after a lawyer approves it. Hearing dates can be loaded from a CSV file.||Müvekkil sıradaki duruşmayı, büronun beklediği belgeleri, davanın aşamasını sade bir dille ve avansın nereye harcandığını görüyor. Özeti stajyer yazabiliyor, müvekkil ancak avukat onaylayınca görüyor. Duruşma günleri CSV dosyasından alınabiliyor.]]</p></section>
  <section><h2>[[Starting out||Başlangıç]]</h2><p>[[Visitors choose to look as the lawyer or as the client. They can also start with an empty office, add a first case, write an update and see it on the client’s phone. The invitation text leaves out the client’s name, the case and the court, because someone else may see the phone.||Ziyaretçi avukat ya da müvekkil gözüyle bakmayı seçiyor. İsterse boş büroyla başlayıp ilk dosyayı ekliyor, özet yazıyor ve müvekkilin telefonunda görüyor. Davet metninde müvekkilin adı, dava ve mahkeme yok, çünkü telefonu başkası da görebilir.]]</p></section>
  <section><h2>[[My part||Benim payım]]</h2><p>[[I designed and built it on my own, with heavy use of AI coding tools. The interface is in Turkish and English and works on phones.||Tek başıma tasarlayıp yaptım, kodlamada yapay zekâ araçlarından çok yararlandım. Arayüz Türkçe ve İngilizce, telefonda da çalışıyor.]]</p></section>
  <section><h2>[[Who sees what||Kim neyi görüyor]]</h2><p>[[Access is given per person and per case, and case data passes one filter before it reaches a screen. A button draws each employee’s screens twice, once from all the data and once from a copy without what is closed to them. If the two differ, something leaks. To test the button I put ten leaks into the code on purpose, and it caught all ten.||Yetki kişiye ve dosyaya göre veriliyor, dosya bilgisi ekrana gelmeden tek bir süzgeçten geçiyor. Bir düğme her çalışanın ekranlarını iki kez çiziyor: bir kez bütün veriyle, bir kez o kişiye kapalı olanlar silinmiş bir kopyayla. İkisi farklıysa sızıntı var demek. Düğmeyi denemek için koda bilerek on sızıntı koydum, onunu da yakaladı.]]</p></section>
  <section><h2>[[Limits||Sınırlar]]</h2><p>[[It runs only in the browser, with no server and no accounts. A real product would need the same access rules on a server. It does not connect to UYAP, the Turkish court system, and no lawyer has checked the stage descriptions yet. The code is private.||Yalnız tarayıcıda çalışıyor, sunucusu ve hesabı yok. Gerçek üründe aynı yetki kuralları sunucuda olmalı. UYAP’a bağlanmıyor, aşama açıklamalarını da henüz bir avukat okumadı. Kodu kapalı.]]</p></section>
</div>
</main>
