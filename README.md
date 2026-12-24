# esn2k.engineer

Doğukan Balaman'ın iki dilli (İngilizce ve Türkçe) portfolyo sitesi. `kaynak/` içindeki kalıplardan hazır HTML sayfaları üretilir, GitHub Pages bu sayfaları yayınlar. Ek paket gerekmez, yalnız Node.js yeter.

## Sayfalar

| İngilizce | Türkçe | Kaynak |
| --- | --- | --- |
| `/` | `/tr/` | `kaynak/anasayfa.tpl` |
| `/projects/selcuk-ai/` | `/tr/projeler/selcuk-ai/` | `kaynak/selcuk.tpl` |
| `/projects/nut-mix/` | `/tr/projeler/kokteyl/` | `kaynak/kokteyl.tpl` |
| `/projects/nut-store/` | `/tr/projeler/magaza/` | `kaynak/store.tpl` |
| `/projects/nut-shop-till/` | `/tr/projeler/kuruyemis-kasa/` | `kaynak/erp.tpl` |
| `/projects/takipte/` | `/tr/projeler/takipte/` | `kaynak/takipte.tpl` |
| `/projects/staff-time/` | `/tr/projeler/personel/` | `kaynak/personel.tpl` |

Eski `?lang=tr` bağlantıları `/tr/` adresine gider.

## Metin değiştirme

1. `kaynak/` içinde ilgili cümleyi bul. İki dil yan yana durur: `[[English||Türkçe]]` ya da `<span lang="en">` ve `<span lang="tr">`.
2. Sayfa başlığı ve açıklaması `derle.mjs` içindeki `SAYFALAR` listesinde.
3. `node derle.mjs` çalıştır ve üretilen `index.html` dosyalarını da kaydet. Sayfalar kaynakla aynı değilse yayın durur.

Üretilen `index.html` dosyalarını elle değiştirme, bir sonraki derlemede silinir.

## Bilgisayarda açma

```bash
node derle.mjs
python3 -m http.server 4173
```

Sonra `http://127.0.0.1:4173` ya da `http://127.0.0.1:4173/tr/` adresini aç.

## Diğer dosyalar

- `style.css`: görünüm
- `script.js`: ana sayfadaki puan tablosu
- `assets/`: görseller ve yazı tipleri (Archivo ve Shantell Sans, yalnız Türkçe ve İngilizce harfler)
- `assets/paylasim*.png`: bağlantı paylaşılınca görünen resimler
