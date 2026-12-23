# esn2k.engineer

Doğukan Balaman'ın iki dilli (İngilizce ve Türkçe) portfolyo sitesi. Derleme adımı yok, GitHub Pages dosyaları olduğu gibi yayınlar.

## Dosyalar

- `index.html`: bütün metinler. Her metin iki dilde yan yana durur: `<span lang="en">` ve `<span lang="tr">`
- `style.css`: görünüm. Hangi dilin gösterileceğini `html` etiketindeki `lang` belirler
- `script.js`: dil düğmeleri ve ilk ekrandaki puan tablosu
- `assets/`: görseller ve yazı tipleri (Archivo ve Shantell Sans, yalnız kullanılan harfler)
- `assets/paylasim.png`: bağlantı paylaşılınca görünen resim

## Bilgisayarda açma

```bash
python3 -m http.server 4173
```

Sonra `http://127.0.0.1:4173` adresini aç. Türkçesi `?lang=tr` ile gelir.

## Metin değiştirme

`index.html` içinde ilgili cümleyi bul, iki dildekini birlikte değiştir. Yazı tiplerinde Türkçe ve İngilizce harfler var; başka bir alfabe eklenirse dosyaların yeniden hazırlanması gerekir.
