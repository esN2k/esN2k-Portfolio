<header class="hero band project">
  {{menu}}

  <h1>[[Nut Mix Calculator||Kokteyl Hesaplama]]</h1>
  <p class="pen">[[Live. The app is in Turkish.||Yayında, deneyebilirsin.]]</p>
  <p class="lead">[[When a customer orders a nut mix, the products and weights keep changing, and the price per kilo changes with them. The app works it out while the seller types.||Müşteri karışık kuruyemiş isterken ürünler ve miktarlar sürekli değişiyor, kilo fiyatı da onlarla birlikte. Uygulama, satıcı yazarken fiyatı hesaplıyor.]]</p>
  <div class="buttons"><a class="button" href="https://esn2k.github.io/kokteyl-hesap/">[[Open the app||Uygulamayı aç]]</a> <a class="button plain" href="https://github.com/esN2k/kokteyl-hesap">[[Code on GitHub||GitHub’da kodu]]</a></div>
</header>

<main id="content">
<figure class="band shot">
  <img src="/assets/kokteyl.webp" width="640" height="898" alt="[[Kokteyl Hesaplama: five products, their weights and a price per kilo of 688 TL||Kokteyl Hesaplama: beş ürün, ağırlıkları ve 688 TL kilo fiyatı]]">
  <figcaption>[[Five products and the price per kilo. The prices are samples.||Beş ürün ve karışımın kilo fiyatı. Fiyatlar örnek.]]</figcaption>
</figure>

<div class="band notes">
  <section><h2>[[What it does||Ne yapıyor]]</h2><p>[[It adds up the products and gives the price per kilo. Type a target price and it suggests new amounts without dropping any product from the mix. Two more screens keep dated records of what the shop owns and owes, and of monthly costs.||Ürünleri toplayıp kilo fiyatını veriyor. Hedef fiyat yazınca, hiçbir ürünü karışımdan çıkarmadan yeni miktarlar öneriyor. İki ekran daha var: biri varlık ve borçların, öbürü aylık giderlerin tarihli kaydını tutuyor.]]</p></section>
  <section><h2>[[My part||Benim payım]]</h2><p>[[I planned it around how a nut shop works and built it on my own, with heavy use of AI coding tools. It uses no framework.||Kuruyemiş dükkânının işleyişine göre tasarladım ve tek başıma yaptım. Kodlamada yapay zekâ araçlarından çok yararlandım. Hazır bir çatı kullanmıyor.]]</p></section>
  <section><h2>[[How it works||Nasıl çalışıyor]]</h2><p>[[The whole app is one HTML file with no server. Prices are saved in the browser and never sent anywhere. The code avoids newer JavaScript, because some shop computers still run Windows 7 with older browsers.||Bütün uygulama tek bir HTML dosyası, sunucusu yok. Fiyatlar tarayıcıda saklanıyor, hiçbir yere gönderilmiyor. Bazı dükkân bilgisayarlarında hâlâ Windows 7 ve eski tarayıcılar olduğu için kodda yeni JavaScript özellikleri yok.]]</p></section>
  <section><h2>[[Limits||Sınırlar]]</h2><p>[[Records do not sync between devices. You move them with a backup file, and clearing the browser data deletes them. The calculations have automated tests, but I have not tried the app on a real Windows 7 computer.||Kayıtlar cihazlar arasında kendiliğinden eşitlenmiyor, yedek dosyasıyla taşınıyor. Tarayıcı verisi silinirse kayıtlar da silinir. Hesapların otomatik testleri var, ama uygulamayı gerçek bir Windows 7 bilgisayarda denemedim.]]</p></section>
</div>
</main>
