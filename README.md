# 🎉 Parti Kutusu — Offline Türkçe Parti Oyunları (PWA)

> **Canlı Uygulama:** [https://esatylcn.github.io/parti-kutusu/](https://esatylcn.github.io/parti-kutusu/)

Okulda, sınıfta, kampta veya arkadaş ortamında **tek telefondan (Pass & Play)** ve **tamamen internetsiz (offline)** oynanabilen, modern koyu temalı, reklamsız, açık kaynaklı ve tamamen Türkçe **18 oyunluk Parti Oyunları PWA** uygulaması.

Tüm oyuncular, takımlar, skorlar, ayarlar ve kendi oluşturduğun özel soru paketleri yalnızca cihazının tarayıcısında (`localStorage`) saklanır; hesap açma veya harici sunucu gerektirmez.

> 🤖 **Yapay Zekâ Notu:** Bu proje, fikir geliştirme ve arayüz tasarımından (SVG ikon seti, dokunsal kaydırma fiziği ve ses sentezleyici dahil), 18 oyun modunun kodlanmasına, 1.800+'den fazla Türkçe kelime/soru/tema içeriğinin hazırlanmasına ve GitHub yayınına kadar **tamamen yapay zekâ (AI)** kullanılarak geliştirilmiştir.

---

## 🎮 18 Oyun Modu (Tek Tek Açıklamaları)

### ⚡ Hızlı & Aksiyon Oyunları
1. **Tabu (90+ Kart):** Üstteki ana kelimeyi alttaki **5 yasaklı kelimeyi** kullanmadan takımına anlat! Sağa kaydır = **Doğru (+1)**, sola kaydır = **Pas** (ayarlanabilir pas hakkı), yasaklı kelime söylenirse **Tabu (-1)** buzzer sesi çalar.
2. **Ben Kimim? — Heads Up (295+ Ünlü & 125+ Genel):** İki ayrı oyun içi mod içerir: **Sadece Ünlüler Modu** (*Karışık*, *Sadece Türk Ünlüleri* veya *Sadece Global Ünlüler* filtreleriyle 295+ ünlü) ve **Genel Karışık / Özel Paketler**. Telefonu yatay tutup alnına daya; aşağı eğ = **Doğru**, yukarı eğ = **Pas** (çift yönlü sensör kalibrasyonu + dokunmatik yedek).
3. **Sessiz Sinema (125+ Film & Eylem):** Konuşmadan sadece mimik ve hareketlerle anlat! Fizikli kaydırma destesiyle sağa kaydır = **Doğru**, sola kaydır = **Pas**, dairesel SVG geri sayım sayacı ve tur sonu özeti.
4. **Saatli Bomba — Hot Bomb (90+ Kategori):** İki ayrı oyun içi mod içerir: **Eleme Modu** (bomba elinde patlayan elenir — 1 patlama veya 2 can hakkı — kalanlarla yeni kategoriyle devam edilir ve son kişi şampiyon olur) ve **Klasik Serbest Mod**. Arka planda 15–45 saniye arasında gizli ve rastgele patlayan sayaç, hızlanan Web Audio tik-tak sesi ve kırmızı şok dalgaları eşliğinde gerilimi artırır.
5. **5 Saniye Kuralı (100+ Görev):** *"3 farklı pizza malzemesi say!"*, *"K ile başlayan 3 şehir say!"* gibi görevleri 5 saniyelik geri sayım bitmeden tamamlamaya çalış.
6. **Sadece Yanlış Cevaplar (90+ Soru):** Çok basit sorular gelir ama tek kural var: **Doğru cevabı söylemek yasak!** İsteğe bağlı 5 saniyelik hızlı sayaçla kahkaha garantili refleks oyunu.

### 🕵️ Ajan, Gizem & Blöf Oyunları
7. **Vampir Köylü (Moderatörsüz):** Anlatıcıya ihtiyaç duymadan tek telefondan oynanır! *Vampir, Köylü, Doktor ve Dedektif* rolleri **Basılı Tutarak Gör** ile dağıtılır. Gece elden ele herkes gizli hamlesini yapar (köylüler dahil, böylece rol belli olmaz), sabah telefon gece raporunu duyurur ve gündüz oylamasını yönetir.
8. **Ajan Kim? — Who's the Spy (90+ Kelime Çifti):** Telefon elden ele gezer; herkes basılı tutup gizli kelimesine bakar, 1–2 ajan ise **"AJANSIN!"** uyarısı (veya **Benzer Kelime Modu** açıksa *Çay / Kahve* gibi yakın bir kelime) görür. Tek kelimelik ipuçlarından sonra oylama ekranında ajan bulunur.
9. **Süre Ajanı — Timer Impostor (60+ Görev):** Herkese gizli bir hedef saniye gösterilir (ör. *8 sn*), ajanlar ise sayıyı bilmez. Ardından herkes sırayla gözünü kapatıp gizli kronometreyi başlatır ve içinden sayarak durdurur. Tur sonu sapma tablosundan ajanı yakalayın!
10. **Sahte Ressam — Fake Artist (85+ Çizim Kelimesi):** Ortak HTML5 dokunmatik çizim tuvali! Herkes kelimeyi görür, Sahte Ressam ise sadece kategoriyi bilir. Her oyuncu kendi kalem rengiyle tuvale sırayla **tek bir çizgi** ekler; sonunda eser üzerinden sahte ressam oylanır.

### 🎯 Kadro, Seçim & Strateji Oyunları
11. **20$ Açık Artırma — 2 Takım Rekabeti (30 Tema / 360+ Ürün):** İki takım da 20$ bütçeyle başlar. Seçilen temadan ürünler önceden listelenmeden **tek tek sahneye çıkar**; takımlar `+1$ / +2$ / +5$` butonlarıyla fiyat artırarak rekabet eder. Finalde iki kadro yan yana dizilir ve kazananı grupça siz seçersiniz!
12. **Dalga Boyu — Wavelength (80+ Spektrum):** İki zıt uç belirir (*"Aşırı Gereksiz ↔ Hayati Önemli"*). Medyum basılı tutup gizli hedef açısını görür ve tek bir ipucu verir; takım yarım daire kadranı parmağıyla çevirip hedefi tutturmaya çalışır (**Yeşil: +4, Sarı: +3, Turuncu: +2 puan**).
13. **Kör Sıralama — Blind Ranking (35 Tema / 360+ Öğe):** Seçilen temadan 5 öğe tek tek gelir; sıradakinin ne olduğunu bilmeden her birini 1'den 5'e kilitlemek zorundasın!
14. **O mu Bu mu? (90+ İkilem):** İki tartışmalı veya komik seçenek arasında seçim yapıp arkadaşlarınla savun.

### 🃏 Kart & Sohbet Oyunları
15. **Doğruluk mu Cesaret mi? (100+ Soru & Görev):** Okul ve arkadaş ortamına uygun *Hafif / Eğlenceli* ve *İddialı / Komik* seviye filtreli, ortak oyuncu listesinden sırayla veya rastgele kişi çeken klasik mod.
16. **Red Flag / Green Flag (80+ Zor & 90+ Klasik Durum):** **Zor / Gri Bölge Modu** (tartışmalı ikilemler) ve **Klasik Mod** seçenekleriyle 3 yönlü fizikli kaydırma kartı! Sola kaydır = **Red Flag**, sağa kaydır = **Green Flag**, yukarı kaydır = **Beige Flag**.
17. **En Çok Kim? (90+ Grup Sorusu):** *"Sınıfta en çok kim..."* formatında hızlı kaydırmalı grup oylama kartları.
18. **Ben Hiç Yapmadım (90+ İtiraf Kartı):** Klasik *"Ben hiç..."* kartlarıyla hızlı ve bol hikâyeli sohbet turu.

---

## ✨ Ortak Özellikler & Parti Araçları

- **Adım Adım "Nasıl Oynanır?" Rehberi:** Her oyunun girişinde açılır/kapanır kural kartı, üst barda her an ulaşılabilen `?` yardım butonu ve lobideki oyun kartlarında hızlı rehber modalı.
- **Parti Maratonu ("Ne Oynasak?" Modu):** Tek dokunuşla 3, 5 veya 7 farklı oyundan oluşan karışık turnuva başlatır ve finalde konfetili **Maraton Şampiyonu** kupası sunar.
- **Kim Başlasın? — Animasyonlu Şans Çarkı:** Ortak oyuncu listesinden veya takımlardan gerçekçi yavaşlamalı `<canvas>` çarkıyla şanslı kişiyi seçer.
- **Ortak Oyuncu & 2–4 Takım Skor Sistemi:** Oyuncu isimlerini (otomatik renkli baş harf avatarlarıyla) ve 2–4 takımı bir kez ayarla; puanlı oyunların tüm skorları üst bardaki **Skor Tablosu**na otomatik işlensin.
- **Kendi Paketlerini Oluştur + JSON Dışa/İçe Aktar:** **Paketlerim** sekmesinden her oyun moduna yeni kelime/soru ekleyebilir, *"Bizim Sınıf"* gibi özel desteler kurabilir ve tek `.json` dosyasıyla arkadaşının telefonuna aktarabilirsin.
- **Harici Dosyasız Web Audio API Ses & Titreşim:** Geri sayım bipleri, doğru "ding", Tabu buzzer, Saatli Bomba hızlanan tik-tak ve patlama efektleri tamamen tarayıcı içinde anlık sentezlenir; `navigator.vibrate` ile titreşim verir.
- **Ekranı Açık Tut (`Wake Lock API`):** Oyun oynarken telefon ekranının kendiliğinden kilitlenmesini engeller (Ayarlar'dan yönetilebilir).
- **Tekrar Etmeyen Akıllı Deste & 400×400 WebP Kapaklar:** Görülen kartlar `localStorage`'da takip edilerek deste bitmeden tekrar çıkması önlenir; 18 oyunun tamamı 400×400 px optimize WebP kapak görselleriyle (toplam ~441 KB) ve tablet/mobil akıcı kaydırma optimizasyonuyla sunulur.

---

## 📱 Telefona Uygulama Olarak Kurma (PWA)

1. [https://esatylcn.github.io/parti-kutusu/](https://esatylcn.github.io/parti-kutusu/) adresini telefon tarayıcısında açın.
2. **iPhone / iPad (Safari):** Alt menüden **Paylaş (↑)** → **"Ana Ekrana Ekle"**.
3. **Android (Chrome):** Sağ üst **⋮** → **"Uygulamayı yükle"** (veya *"Ana ekrana ekle"*).

Kurulumdan sonra tam ekran, kendi ikonuyla ve **internet bağlantısı olmadan** her yerde çalışır.

---

## 🛠 Teknik Yapı

- **Teknoloji:** Saf HTML5, CSS3 (yüksek kontrastlı koyu tema, dokunsal 3D butonlar, 60fps pointer kaydırma fiziği), Vanilla JavaScript — sıfır harici kütüphane, sıfır build adımı, %100 çevrimdışı.
- **Depolama:** Tüm ayarlar, oyuncular, takımlar, skorlar ve özel soru paketleri `localStorage` üzerinde saklanır.
- **Çevrimdışı Destek:** `manifest.json` ve önbellekleme yapan `service-worker.js`.

### Dosya Yapısı
| Dosya | Açıklama |
| :--- | :--- |
| `index.html` | Uygulama iskeleti, üst bar, yüzen alt navigasyon, modal ve katmanlar |
| `css/styles.css` | Koyu tema tasarım sistemi, oyun kutuları, kaydırma kartları, kadran ve çizim tuvali stilleri |
| `js/icons.js` | 18 oyun modu ve arayüz için özel geometrik SVG ikon seti |
| `js/app.js` | Lobi, kategori filtreleri, Parti Maratonu, Şans Çarkı, Wake Lock, kaydırma fiziği ve Skor Tablosu |
| `js/games.js` | İlk 13 oyun modu (Tabu, Ben Kimim?, Sessiz Sinema, 20$ Açık Artırma, Saatli Bomba, Süre Ajanı, Ajan Kim? vb.) |
| `js/gamesExtra.js` | 5 ek oyun modu (Dalga Boyu, Vampir Köylü, Kör Sıralama, 5 Saniye Kuralı, Sahte Ressam) |
| `js/defaultData.js` | 18 oyunun meta verileri, adım adım kuralları ve genişletilmiş Türkçe başlangıç desteleri |
| `js/tabooData.js` | 90+ kartlık Türkçe Tabu destesi |
| `js/draftData.js` | 20$ Açık Artırma için 30 temalık / 360+ ürünlük veritabanı |
| `js/extraGamesData.js` | Dalga Boyu, Vampir Köylü, Kör Sıralama, 5 Saniye Kuralı ve Sahte Ressam desteleri |
| `js/celebritiesData.js` | Ben Kimim? Sadece Ünlüler modu için 295+ Türk & Global ünlü veritabanı |
| `js/editor.js` | Paketlerim & Soru Editörü + JSON Dışa/İçe Aktar |
| `js/storage.js` | `localStorage` kalıcılığı ve sürüm geçiş yöneticisi |
| `js/audio.js` | Web Audio API ses sentezleyici ve titreşim modülü |
| `manifest.json` & `service-worker.js` | PWA kurulumu ve çevrimdışı önbellekleme |

---

## 🔒 Gizlilik & Lisans

Uygulama hiçbir sunucuya veri göndermez, takip kodu veya reklam içermez. Tüm veriler yalnızca kendi cihazında tutulur.

Bu proje **MIT Lisansı** ile açık kaynaklı olarak paylaşılmıştır — detaylar için [LICENSE](./LICENSE) dosyasına göz atabilirsiniz.
