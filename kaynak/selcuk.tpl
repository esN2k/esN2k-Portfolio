<header class="hero band project">
  {{menu}}

  <h1>[[Selçuk AI Assistant||Selçuk AI Asistanı]]</h1>
  <p class="pen">[[Graduation project, 2026. Runs on your own computer, there is no public demo.||Bitirme projesi, 2026. Kendi bilgisayarında çalışıyor, açık demosu yok.]]</p>
  <p class="lead">[[University rules and dates are spread over dozens of websites. This assistant takes a question in Turkish or English, looks for the passages that answer it, and writes a reply with the names of the source files.||Üniversitenin kuralları ve tarihleri onlarca siteye dağılmış durumda. Bu asistan Türkçe ya da İngilizce soruyu alıyor, cevabın geçtiği parçaları arıyor ve kaynak dosyaların adıyla birlikte bir yanıt yazıyor.]]</p>
  <div class="buttons"><a class="button" href="https://github.com/esN2k/SelcukAiAssistant">[[Code on GitHub||GitHub’da kodu]]</a></div>
</header>

<main id="content">
<figure class="band test">
  <h2>[[Does the search find the right passage?||Arama doğru parçayı buluyor mu?]]</h2>
  <div class="row"><b>17<small> / 40</small></b><span class="cells" style="--n:17"></span><span>[[Before the cleanup||Temizlikten önce]]</span></div>
  <div class="row"><b>25<small> / 40</small></b><span class="cells" style="--n:25"></span><span>[[After the cleanup||Temizlikten sonra]]</span></div>
  <figcaption>[[Questions whose right passage was in the first five results, December 2026||Doğru parçası ilk beş sonuçta çıkan soru sayısı, Aralık 2026]]</figcaption>
</figure>

<div class="band notes">
  <section><h2>[[My part||Benim payım]]</h2><p>[[Two of us built it. I did the server, the document search and the scripts that collected the data. My classmate built the Flutter app. I used AI coding tools heavily for the code.||İki kişi yaptık. Sunucu, belge arama ve veriyi toplayan betikler bendeydi, Flutter uygulamasını arkadaşım yaptı. Kodlamada yapay zekâ araçlarından çok yararlandım.]]</p></section>
  <section><h2>[[How it works||Nasıl çalışıyor]]</h2><ol><li>[[The question is searched by meaning (LaBSE and FAISS) and by keyword (BM25).||Soru hem anlamına göre (LaBSE ve FAISS) hem sözcüklerine göre (BM25) aranıyor.]]</li><li>[[The two lists are merged by rank.||İki liste sıralarına göre birleştiriliyor.]]</li><li>[[The best passages go to a language model running in Ollama, which writes the reply.||En iyi parçalar Ollama’da çalışan dil modeline gidiyor, yanıtı o yazıyor.]]</li></ol><p>[[The model runs locally, so questions stay on the computer. In return it has to be small enough for that computer.||Model yerelde çalıştığı için sorular bilgisayardan çıkmıyor. Karşılığında modelin o bilgisayara sığacak kadar küçük olması gerekiyor.]]</p></section>
  <section><h2>[[What the test showed||Deneme ne gösterdi]]</h2><p>[[Almost half of the 17,602 passages were no use as sources: unreadable PDF content, repeated menus and our own project reports. They are now left out, and Turkish words are split more carefully.||17.602 parçanın neredeyse yarısı kaynak olarak işe yaramıyordu: okunamayan PDF içeriği, tekrar eden menüler ve kendi proje raporlarımız. Artık aramaya girmiyorlar, Türkçe sözcükler de daha dikkatli ayrılıyor.]]</p></section>
  <section><h2>[[Limits||Sınırlar]]</h2><p>[[The search still misses 15 of the 40 questions. The questions were written from the documents, so real students may get different results. The test does not cover the final reply, which can be wrong even with the right passage. The documents are from 2025 and 2026.||Arama 40 sorunun 15’inde hâlâ doğru parçayı bulamıyor. Sorular belgelere bakılarak yazıldı, gerçek öğrencilerde sonuç farklı çıkabilir. Deneme son yanıtı ölçmüyor; doğru parça bulunsa da yanıt yanlış olabilir. Belgeler 2025 ve 2026’dan.]]</p></section>
</div>
</main>
