window.PartiApp = window.PartiApp || {};

// 20 Dolarlık Açık Artırma (2 Takım Rekabeti) — 30 Efsane Tema & 360+ Benzersiz Ürün
window.PartiApp.DRAFT_DEFAULT_PACKS = [
  {
    id: 'd20-auction-default',
    name: 'Açık Artırma Ana Veritabanı (30 Tema)',
    isDefault: true,
    items: [
      {
        theme: 'Zombi İstilasında Hayatta Kalma Ekibi',
        options: [
          { name: 'Acil Cerrah Doktor', tag: 'Sağlık', desc: 'Yaralanmaları anında tedavi eder.' },
          { name: 'Eski Özel Harekatçı', tag: 'Savunma', desc: 'Taktik ve silah uzmanı.' },
          { name: 'Zırhlı Okul Otobüsü', tag: 'Araç', desc: 'Hem ulaşım hem hareketli kale.' },
          { name: 'Sınırsız Konserve Deposu', tag: 'Kaynak', desc: '1 yıllık yiyecek ve su garantisi.' },
          { name: 'İzcilik & Doğa Uzmanı', tag: 'Keşif', desc: 'Ateş yakar, tuzak kurar, yol bulur.' },
          { name: 'Eğitimli Kangal Köpeği', tag: 'Gözcü', desc: 'Zombileri 500 metre öteden sezer.' },
          { name: 'Usta Tamirci & Mühendis', tag: 'Teknik', desc: 'Jeneratör ve araç tamir eder.' },
          { name: 'Güneş Enerjili Telsiz Ağı', tag: 'İletişim', desc: 'Elektrik olmadan diğer üslerle konuş.' },
          { name: 'Süper Hızlı Parkurcu', tag: 'Yağma', desc: 'Şehre girip erzak kapıp döner.' },
          { name: 'Biyolog & Aşı Araştırmacısı', tag: 'Bilim', desc: 'Tedavi bulabilecek tek beyin.' },
          { name: 'Yüksek Duvarlı Çiftlik', tag: 'Üs', desc: 'Kendi tarlan ve su kuyun var.' },
          { name: 'Moral Veren Komedyen', tag: 'Moral', desc: 'Ekibin psikolojisini yüksek tutar.' }
        ]
      },
      {
        theme: 'Hayalindeki Mükemmel Okul & Sınıf',
        options: [
          { name: 'Sınavsız Dönem Hakkı', tag: 'Özgürlük', desc: 'Sadece proje ve sunumla geç.' },
          { name: 'Ücretsiz Sınırsız Kantin', tag: 'Yemek', desc: 'Tost, ayran, kahve hep bedava.' },
          { name: 'Haftada 3 Gün Tatil', tag: 'Zaman', desc: 'Cuma günleri okul yok!' },
          { name: '1000 Mbps Fiber Wi-Fi', tag: 'Teknoloji', desc: 'Engelsiz ve süper hızlı internet.' },
          { name: '30 Dakikalık Teneffüsler', tag: 'Mola', desc: 'Kantin sırası derdi biter.' },
          { name: 'Oyun Konsolu & Bilardo Odası', tag: 'Eğlence', desc: 'Boş derslerde turnuva zamanı.' },
          { name: 'Koltuklu Sinema Salonu', tag: 'Konfor', desc: 'Dersler dev perdede işlenir.' },
          { name: 'Klima & Yerden Isıtma', tag: 'Konfor', desc: 'Yazın serin, kışın sıcacık sınıf.' },
          { name: 'Sınırsız Geç Kalma Affı', tag: 'Kural', desc: 'İlk derse yetişme stresi sıfır.' },
          { name: 'Esprili Efsane Öğretmenler', tag: 'Kadro', desc: 'Dersler stand-up gibi geçer.' },
          { name: 'Ayda 1 Şehir Dışı Gezi', tag: 'Etkinlik', desc: 'Masraflar okuldan!' },
          { name: 'Sınıf İçi Mini Buzdolabı', tag: 'Lüks', desc: 'Soğuk içecekler hep elinin altında.' }
        ]
      },
      {
        theme: 'Issız Adada 1 Ay Hayatta Kalma',
        options: [
          { name: 'Taşınabilir Su Arıtıcı', tag: 'Hayati', desc: 'Deniz suyunu içilebilir yapar.' },
          { name: 'Su Geçirmez Çadır & Tulum', tag: 'Barınak', desc: 'Fırtınada bile kuru uyu.' },
          { name: 'Çok Amaçlı İsviçre Çakısı', tag: 'Alet', desc: 'Kesme, oyma ve tamir için şart.' },
          { name: 'Profesyonel Olta & Ağ Seti', tag: 'Yemek', desc: 'Her gün taze balık garantisi.' },
          { name: 'Su Geçirmez Magnezyum Çakmak', tag: 'Ateş', desc: 'Islakken bile kıvılcım çıkarır.' },
          { name: 'Tam Donanımlı İlk Yardım', tag: 'Sağlık', desc: 'Enfeksiyon ve böceklere karşı koruma.' },
          { name: 'Uydu Telefonu (Tek Arama)', tag: 'Kurtuluş', desc: 'İstediğin an helikopter çağır.' },
          { name: 'Güneş Enerjili Powerbank', tag: 'Enerji', desc: 'Fener ve cihazlarını şarj et.' },
          { name: '30 Metre Sağlam Halat', tag: 'Alet', desc: 'Barınak ve tırmanışta hayat kurtarır.' },
          { name: '15 Günlük Hazır Kumanya', tag: 'Yemek', desc: 'İlk haftalarda açlık derdi yok.' },
          { name: 'Şişme Kano & Kürek', tag: 'Keşif', desc: 'Çevre koyları ve resifleri gez.' },
          { name: 'Akustik Gitar & Hamak', tag: 'Keyif', desc: 'Adada tatil moduna geç.' }
        ]
      },
      {
        theme: 'Süper Güç Paketini Oluştur',
        options: [
          { name: 'Zamanı 30 Saniye Durdurma', tag: 'Zaman', desc: 'İstediğin an dünyayı dondur.' },
          { name: 'Gördüğün Yere Işınlanma', tag: 'Hız', desc: 'Trafik ve uçak bileti tarihe karışır.' },
          { name: 'Süper Uçuş (Ses Hızı)', tag: 'Hareket', desc: 'Bulutların üstünde süzül.' },
          { name: 'Tam Görünmezlik', tag: 'Gizlilik', desc: 'İstediğin an ortadan kaybol.' },
          { name: 'Zihin Okuma (Aç/Kapa)', tag: 'Zeka', desc: 'Karşındakinin niyetini anında bil.' },
          { name: 'Anında İyileşme', tag: 'Savunma', desc: 'Hiç hastalanma ve yaralanma.' },
          { name: 'Dünyadaki Tüm Dilleri Bilme', tag: 'İletişim', desc: 'Herkesle ana dili gibi konuş.' },
          { name: 'Hayvanlarla Konuşabilme', tag: 'Doğa', desc: 'Kuşlardan şehrin haberlerini al.' },
          { name: 'Telekinezi (Eşya Oynatma)', tag: 'Güç', desc: 'Kumandayı yerinden kalkmadan al.' },
          { name: 'Hiç Uyku İhtiyacı Olmama', tag: 'Enerji', desc: 'Günün 24 saati senin!' },
          { name: 'Şekilden Şekle Girme', tag: 'Gizlilik', desc: 'İstediğin kişinin kılığına bürün.' },
          { name: 'Gelecekten 1 Dakika Görme', tag: 'Öngörü', desc: 'Hata yapmadan önce engelle.' }
        ]
      },
      {
        theme: 'Hollywood Banka Soygunu Ekibi (Film)',
        options: [
          { name: 'Deha Planlamacı Lider', tag: 'Beyin', desc: 'Her ihtimale karşı B ve C planı var.' },
          { name: 'Efsane Siber Hacker', tag: 'Teknoloji', desc: 'Kameraları 10 saniyede dondurur.' },
          { name: 'Kaçış Şoförü (Drift Ustası)', tag: 'Ulaşım', desc: 'Polisi dar sokaklarda atlatır.' },
          { name: 'Kılık Değiştirme Ustası', tag: 'Sızma', desc: 'Müdür kılığında içeri girer.' },
          { name: 'Kasa & Kilit Uzmanı', tag: 'Teknik', desc: 'En zor çelik kasayı 2 dakikada açar.' },
          { name: 'Akrobat & Lazer Aşmacı', tag: 'Çeviklik', desc: 'Alarm sensörlerine hiç dokunmaz.' },
          { name: 'İçerideki Köstebek', tag: 'İstihbarat', desc: 'Güvenlik şifrelerini sızdırır.' },
          { name: 'Helikopter & Pilot', tag: 'Kaçış', desc: 'Çatıdan anında havalan!' },
          { name: 'Görünmezlik Pelerini (Film İcadı)', tag: 'Ekipman', desc: 'Güvenliğin önünden yürüyüp geç.' },
          { name: 'Sahte Polis Üniformaları', tag: 'Kamuflaj', desc: 'Kimse şüphelenmez.' },
          { name: 'EMP Sinyal Kesici', tag: 'Ekipman', desc: 'Bölgedeki tüm alarmları susturur.' },
          { name: 'İkna Ustası Diplomat', tag: 'Sosyal', desc: 'Herkesi tek cümleyle oyalar.' }
        ]
      },
      {
        theme: 'Efsane Yaz Tatili Paketi',
        options: [
          { name: '5 Yıldızlı Her Şey Dahil Otel', tag: 'Konaklama', desc: 'Açık büfe ve özel plaj.' },
          { name: 'Özel Kaptanlı Yat Turu', tag: 'Deniz', desc: 'Sadece sizin ekibe özel koylar.' },
          { name: 'En Yakın 5 Arkadaşın', tag: 'Ekip', desc: 'Eğlenceyi ikiye katlar.' },
          { name: 'Dünya Starı Konser VIP', tag: 'Müzik', desc: 'En ön sıradan sınırsız eğlence.' },
          { name: 'Dev Su Parkı Sınırsız Giriş', tag: 'Aksiyon', desc: 'Tüm kaydıraklar kuyruksuz.' },
          { name: 'Jet Ski & Parasailing', tag: 'Adrenalin', desc: 'Denizde hız ve manzara.' },
          { name: 'Ücretsiz First Class Uçuş', tag: 'Ulaşım', desc: 'Dünyanın istediğin sahiline uç.' },
          { name: 'Sınırsız Dondurma & Soğuk Kahve', tag: 'Lezzet', desc: 'Güneş altında serinlik.' },
          { name: 'Tüplü Dalış & Batık Keşfi', tag: 'Macera', desc: 'Su altı dünyasını keşfet.' },
          { name: 'Profesyonel Drone & Kamera', tag: 'Anı', desc: 'Sinematik tatil vlogu çek.' },
          { name: 'Sahilde Akşam Ateşi & Barbekü', tag: 'Akşam', desc: 'Yıldızların altında müzik.' },
          { name: 'Üstü Açık Cabrio Araba', tag: 'Araç', desc: 'Sahil yolunda rüzgarla gez.' }
        ]
      },
      {
        theme: 'Rüya Futbol / Spor Kulübü Kur',
        options: [
          { name: '99 Hızlı Süper Kanat', tag: 'Hücum', desc: 'Defans arkasında durdurulamaz.' },
          { name: 'Panter Refleksli Kaleci', tag: 'Kale', desc: 'Penaltıların %80’ini kurtarır.' },
          { name: 'Taktik Dehası Teknik Direktör', tag: 'Yönetim', desc: 'Maç içi hamleyle skoru çevirir.' },
          { name: 'Frikik & Pas Ustası 10 Numara', tag: 'Orta Saha', desc: 'Her maç asist ve gol garantisi.' },
          { name: 'Duvar Gibi Stoper İkilisi', tag: 'Defans', desc: 'Hava toplarında geçit vermez.' },
          { name: 'Bitirici Gol Makinesi Forvet', tag: 'Hücum', desc: 'Yarım pozisyondan gol çıkarır.' },
          { name: '80 Bin Kişilik Dev Stadyum', tag: 'Atmosfer', desc: 'Rakiplerin dizini titretir.' },
          { name: 'Sıfır Sakatlık Sağlık Ekibi', tag: 'Destek', desc: 'Oyuncular sezon boyu %100 formda.' },
          { name: 'Dünya Çapında Altyapı Akademisi', tag: 'Gelecek', desc: 'Her yıl yeni genç yıldız çıkarır.' },
          { name: 'Hiç Yorulmayan Dinamik Orta Saha', tag: 'Motor', desc: '90 dakika değil 120 dakika koşar.' },
          { name: 'Süper Yedek Joker', tag: 'Hamle', desc: '80. dakikada girip maçı alır.' },
          { name: 'Sınırsız Sponsor Bütçesi', tag: 'Finans', desc: 'Kulübün kasası hiç boşalmaz.' }
        ]
      },
      {
        theme: 'Unutulmaz Ev Partisi Organizasyonu',
        options: [
          { name: 'Konser Kalitesinde Ses Sistemi', tag: 'Müzik', desc: 'Baslar tüm odayı titretir.' },
          { name: 'Canlı DJ Performansı', tag: 'Müzik', desc: 'Ortama göre anlık set çalar.' },
          { name: 'Sınırsız Sıcak Pizza & Burger', tag: 'Yemek', desc: 'Kimse aç kalmaz.' },
          { name: '4 Kollu Yeni Nesil Konsol', tag: 'Oyun', desc: 'FIFA ve dövüş turnuvası!' },
          { name: 'Ertesi Gün Temizlik Robotu', tag: 'Konfor', desc: 'Parti sonrası sıfır bulaşık ve dağınıklık.' },
          { name: 'Havuzlu Villa Mekânı', tag: 'Mekân', desc: 'Komşu şikâyeti yok, kocaman alan.' },
          { name: 'Dev Projeksiyon & Karaoke', tag: 'Eğlence', desc: 'Grupça bağırarak şarkı söyle.' },
          { name: 'Buzlu Mocktail & İçecek Barı', tag: 'İçecek', desc: 'Özel barmen eşliğinde serin içecekler.' },
          { name: 'Anında Baskı Fotoğraf Kabini', tag: 'Anı', desc: 'Komik aksesuarlarla anı biriktir.' },
          { name: 'Kutu Oyunları & Masa Tenisi', tag: 'Oyun', desc: 'Sohbeti ve rekabeti ateşler.' },
          { name: 'Lazer & Neon Işık Şovu', tag: 'Atmosfer', desc: 'Odayı kulübe çevirir.' },
          { name: 'Sınırsız Atıştırmalık & Tatlı Standı', tag: 'Yemek', desc: 'Waffle, cips ve çikolata şelalesi.' }
        ]
      },
      {
        theme: 'Mars’a İlk İnsanlı Uzay Görevi',
        options: [
          { name: 'Yapay Zeka Süper Pilot', tag: 'Navigasyon', desc: 'Hatasız iniş ve rota hesaplar.' },
          { name: 'Işık Hızına Yakın İyon Motoru', tag: 'Hız', desc: '6 aylık yolu 2 haftada al.' },
          { name: 'Sınırsız Oksijen & Su Dönüştürücü', tag: 'Hayati', desc: 'Asla kaynak sıkıntısı çekme.' },
          { name: 'Uzay Serası (Taze Sebze)', tag: 'Yemek', desc: 'Mars’ta gerçek salata ve patates.' },
          { name: 'Radyasyon & Meteor Kalkanı', tag: 'Güvenlik', desc: 'Güneş fırtınalarından korur.' },
          { name: 'Yapay Yerçekimi Odası', tag: 'Sağlık', desc: 'Kas erimesini tamamen önler.' },
          { name: '10 Adet Yardımcı Droid', tag: 'İş Gücü', desc: 'Üs inşasını tek günde bitirir.' },
          { name: 'Mars Keşif Zırhlı Aracı', tag: 'Araç', desc: 'Kraterleri hızla dolaş.' },
          { name: 'Dünya ile Sıfır Gecikmeli İnternet', tag: 'İletişim', desc: 'Mars’tan canlı yayın aç!' },
          { name: '3D Ev & Parça Yazıcısı', tag: 'Üretim', desc: 'Kırılan her parçayı anında bas.' },
          { name: 'Uzay Tıbbı Kapsülü', tag: 'Sağlık', desc: 'Tüm hastalıkları otomatik tarar.' },
          { name: 'VR Sanal Doğa Odası', tag: 'Psikoloji', desc: 'Dünya özlemini azaltır.' }
        ]
      },
      {
        theme: 'Orta Çağ Kalesi Savunması',
        options: [
          { name: 'Ateş Püskürten Ejderha', tag: 'Efsane', desc: 'Düşman ordusunu tek başına dağıtır.' },
          { name: '200 Elit Uzun Yaylı Okçu', tag: 'Menzil', desc: 'Surlara yaklaşanı durdurur.' },
          { name: '10 Metre Kalın Granit Surlar', tag: 'Savunma', desc: 'Koçbaşı işlemez.' },
          { name: 'Bilge Büyücü', tag: 'Destek', desc: 'Kalkan büyüsü ve hava kontrolü.' },
          { name: '100 Ağır Zırhlı Şövalye', tag: 'Süvari', desc: 'Karşı saldırının bel kemiği.' },
          { name: 'Dev Mancınık Bataryası', tag: 'Kuşatma', desc: 'Uzaktan ağır hasar verir.' },
          { name: 'Timsahlı Derin Su Hendeği', tag: 'Tuzak', desc: 'Sura tırmanmayı imkânsız kılar.' },
          { name: '2 Yıllık Tahıl & Su Deposu', tag: 'Lojistik', desc: 'Uzun kuşatmada aç kalma.' },
          { name: 'Gizli Yer Altı Kaçış & Baskın Tüneli', tag: 'Taktik', desc: 'Düşmanı arkadan çevir.' },
          { name: 'Kraliyet Casus Ağı', tag: 'İstihbarat', desc: 'Saldırı planını 1 gün önceden öğren.' },
          { name: 'Efsane Demirci Ustası', tag: 'Üretim', desc: 'Kırılmaz kılıç ve zırh döver.' },
          { name: 'Kızgın Yağ Kazanları', tag: 'Savunma', desc: 'Kale kapısında kesin çözüm.' }
        ]
      },
      {
        theme: 'Sınav Haftası Hayatta Kalma Kiti',
        options: [
          { name: 'Hocanın Çıkacak Soru Listesi', tag: 'Altın', desc: 'Sadece çıkacak konulara çalış.' },
          { name: 'Süper Odaklanma Modu (5 Saat)', tag: 'Zihin', desc: 'Telefon hiç aklına gelmez.' },
          { name: 'Sınıf Birincisi Çalışma Arkadaşı', tag: 'Destek', desc: 'Anlamadığın her şeyi 5 dk’da anlatır.' },
          { name: 'Son 10 Yılın Çıkmış Soruları', tag: 'Kaynak', desc: 'Soru tarzını ezberle.' },
          { name: 'Sınavda +20 Dakika Ek Süre', tag: 'Zaman', desc: 'Rahat rahat kontrol et.' },
          { name: '8 Saat Deliksiz Uyku Garantisi', tag: 'Enerji', desc: 'Sınava zımba gibi gir.' },
          { name: 'Sınırsız Filtre Kahve & Çay', tag: 'İçecek', desc: 'Gece maratonunun yakıtı.' },
          { name: 'Sessiz Özel Çalışma Kabini', tag: 'Ortam', desc: 'Sıfır gürültü, tam verim.' },
          { name: 'Fotoğrafik Hafıza (1 Günlük)', tag: 'Süper', desc: 'Okuduğun sayfayı aynen hatırla.' },
          { name: 'En Kötü Soruyu Pas Geçme Jokeri', tag: 'Kural', desc: 'Tek sorudan tam puan sayılır.' },
          { name: 'Sınırsız Atıştırmalık & Çikolata', tag: 'Moral', desc: 'Beyne glikoz takviyesi.' },
          { name: 'Otomatik Özet Çıkaran Defter', tag: 'Araç', desc: '100 sayfayı 2 sayfaya indirir.' }
        ]
      },
      {
        theme: 'Kendi Video Oyunu Stüdyonu Kur',
        options: [
          { name: 'Oscarlık Hikâye Yazarı', tag: 'Senaryo', desc: 'Oyuncuları ağlatan efsane hikâye.' },
          { name: 'Açık Dünya Harita Motoru', tag: 'Dünya', desc: 'Her binaya girilebilen devasa şehir.' },
          { name: 'Sıfır Bug & 120 FPS Optimizasyon', tag: 'Kalite', desc: 'Eski bilgisayarda bile yağ gibi akar.' },
          { name: '4 Kişilik Online Co-op Modu', tag: 'Sosyal', desc: 'Arkadaşlarla sabahlara kadar oyna.' },
          { name: 'Efsane Müzik & Ses Tasarımcısı', tag: 'Atmosfer', desc: 'Unutulmaz ana tema müziği.' },
          { name: 'Full Türkçe Seslendirme & Dublaj', tag: 'Yerel', desc: 'Ünlü ses sanatçılarıyla dublaj.' },
          { name: 'Sınırsız Mod & Atölye Desteği', tag: 'Ömür', desc: 'Oyun 10 yıl boyunca yaşar.' },
          { name: 'Kusursuz Dövüş & Fizik Mekaniği', tag: 'Oynanış', desc: 'Her vuruş tatmin edici.' },
          { name: 'Ücretsiz Büyük DLC Paketleri', tag: 'Topluluk', desc: 'Oyuncular stüdyona aşık olur.' },
          { name: 'Dev Yayıncı Pazarlama Desteği', tag: 'Tanıtım', desc: 'İlk gün milyonlar izler.' },
          { name: 'Detaylı Karakter Özelleştirme', tag: 'İçerik', desc: 'Saatlerce karakter tasarla.' },
          { name: 'Gizli Paskalya Yumurtaları', tag: 'Detay', desc: 'Topluluk yıllarca sır arar.' }
        ]
      },
      {
        theme: 'Hayalindeki Oda & Setup',
        options: [
          { name: 'Canavar Oyuncu PC + Çift 4K Ekran', tag: 'Teknoloji', desc: 'Her oyunu ultra ayarda açar.' },
          { name: 'Bulut Gibi Dev Ortopedik Yatak', tag: 'Konfor', desc: 'Sabah kalkmak istemezsin.' },
          { name: 'Tam Stüdyo Ses Yalıtımı', tag: 'Huzur', desc: 'İstediğin saatte müzik aç.' },
          { name: 'Özel Balkon & Manzara', tag: 'Mekân', desc: 'Sabah kahvesi için harika.' },
          { name: 'Dolu Mini Buzdolabı & Kahve Köşesi', tag: 'Lüks', desc: 'Mutfağa yürümeye son.' },
          { name: '75 İnç OLED Duvar TV', tag: 'Sinema', desc: 'Odan özel sinema salonu.' },
          { name: 'Akıllı Sesli Ev Otomasyonu', tag: 'Akıllı', desc: 'Perdeler ve ışıklar sesle çalışır.' },
          { name: 'Özel Banyo & Yağmur Duşu', tag: 'Konfor', desc: 'Sıra beklemeden ferahlık.' },
          { name: 'Dev Koleksiyon & Kitaplık Duvarı', tag: 'Tarz', desc: 'Figürler, plaklar ve kitaplar.' },
          { name: 'Klima & Hava Temizleyici', tag: 'İklim', desc: 'Her mevsim ideal sıcaklık.' },
          { name: 'Ergonomik Masajlı Koltuk', tag: 'Sağlık', desc: 'Uzun oturmalarda sıfır bel ağrısı.' },
          { name: 'Ambiyans RGB & Neon Tasarım', tag: 'Atmosfer', desc: 'Her moda göre renk değiştir.' }
        ]
      },
      {
        theme: 'Sokak Lezzetleri Dünya Kupası',
        options: [
          { name: 'Hatay Usulü Soslu Döner', tag: 'Ana Yemek', desc: 'Çıtır lavaş ve özel sos.' },
          { name: 'Sıcak Bol Malzemeli Kumpir', tag: 'Ana Yemek', desc: 'Tereyağı ve kaşar şöleni.' },
          { name: 'Gece Yarısı Kokoreç', tag: 'Klasik', desc: 'Kekik ve pul biberli efsane.' },
          { name: 'Mersin Usulü Et Tantuni', tag: 'Ana Yemek', desc: 'Limon ve acı biber turşusuyla.' },
          { name: 'Acılı Bol Nar Ekşili Çiğ Köfte', tag: 'Hızlı', desc: 'Her saatte gider.' },
          { name: 'Taksim Islak Hamburger (3’lü)', tag: 'Efsane', desc: 'Sarımsaklı domates sosu.' },
          { name: 'Limonlu 15 Adet Midye Dolma', tag: 'Atıştırma', desc: 'Bir başlarsan duramazsın.' },
          { name: 'Çıtır Halka Tatlısı & Tulumba', tag: 'Tatlı', desc: 'Sıcak şerbetli çıtırlık.' },
          { name: 'Belçika Çikolatalı Waffle', tag: 'Tatlı', desc: 'Çilek, muz ve fındık patlaması.' },
          { name: 'Közde Mısır & Kestane', tag: 'Kış', desc: 'Yürürken sıcacık keyif.' },
          { name: 'Buz Gibi Köpüklü Yayık Ayran', tag: 'İçecek', desc: 'Her yemeğin en iyi dostu.' },
          { name: 'Sıcak Çıtır Simit & Üçgen Peynir', tag: 'Sabah', desc: 'Vazgeçilmez sokak klasiği.' }
        ]
      },
      {
        theme: 'Bir Günlük Milyoner Harcama Listesi',
        options: [
          { name: 'Özel Jetle 3 Ülke Kahvaltı Turu', tag: 'Seyahat', desc: 'Sabah Paris, akşam Roma.' },
          { name: 'Tüm Arkadaşlara Son Model Telefon', tag: 'Hediye', desc: 'Ekibin kahramanı ol.' },
          { name: 'Lunaparkı 1 Günlüğüne Kapatmak', tag: 'Eğlence', desc: 'Sıra yok, her şey senin.' },
          { name: 'Sevdiğin Sanatçıyla Özel Konser', tag: 'VIP', desc: 'Sadece arkadaşların için çalsın.' },
          { name: 'Teknoloji Mağazasında 5 Dakika Bedava', tag: 'Alışveriş', desc: 'Ne taşırsan senin!' },
          { name: 'Süper Spor Araba Konvoyu', tag: 'Araç', desc: 'Pistte hız denemesi.' },
          { name: 'Michelin Yıldızlı Şeften Ziyafet', tag: 'Yemek', desc: 'Hayatının en iyi yemeği.' },
          { name: 'Şampiyonlar Ligi Finali Loca', tag: 'Spor', desc: 'Sahaya en yakın VIP alan.' },
          { name: 'Hayvan Barınaklarına Dev Bağış', tag: 'İyilik', desc: 'Binlerce cana umut ol.' },
          { name: 'Özel Ada & Helikopter Turu', tag: 'Lüks', desc: 'Gökyüzünden manzara.' },
          { name: 'Dev Alışveriş Çeki (Kıyafet & Ayakkabı)', tag: 'Moda', desc: 'Gardırobu sıfırdan kur.' },
          { name: 'Ömür Boyu Bedava Sinema Kartı', tag: 'Kalıcı', desc: 'Mısır dahil her film ücretsiz.' }
        ]
      },
      {
        theme: 'Korku Filminde Hayatta Kalma Ekibi',
        options: [
          { name: 'Korku Filmi Kurallarını Bilen Nerd', tag: 'Bilgi', desc: '"Ayrılmayalım!" diyen tek akıllı.' },
          { name: 'Hiç Bitmeyen Dev Projektör Fener', tag: 'Ekipman', desc: 'Karanlık koridorları gündüze çevirir.' },
          { name: 'Dolu Depolu 4x4 Arazi Aracı', tag: 'Kaçış', desc: 'Anahtarı üzerinde, tek marşta çalışır.' },
          { name: 'Çekim Gücü Full Uydu Telefonu', tag: 'İletişim', desc: 'Ormanda bile polis çağırır.' },
          { name: 'Soğukkanlı Dövüş Sanatları Ustası', tag: 'Savunma', desc: 'Paniklemeden hareket eder.' },
          { name: 'Tuzak Kuran Mühendis', tag: 'Taktik', desc: 'Evde Evde Tek Başına düzeni kurar.' },
          { name: 'Hızlı Koşan Atlet', tag: 'Hız', desc: 'Asla ayağı takılıp düşmez.' },
          { name: 'Her Kapıyı Açan Maymuncuk', tag: 'Araç', desc: 'Kilitli kapı kâbusu biter.' },
          { name: 'Kötü Varlığı Sezen Kedi', tag: 'Uyarı', desc: 'Tehlikeyi 1 dakika önceden haber verir.' },
          { name: 'Zırhlı Güvenli Oda', tag: 'Barınak', desc: 'Sabaha kadar kapıyı kilitle bekle.' },
          { name: 'İlk Yardım & Adrenalin Kiti', tag: 'Sağlık', desc: 'Acil durumlarda ekip ayakta kalır.' },
          { name: 'Gündüz Vakti Eve Girme Kuralı', tag: 'Akıl', desc: 'Gece bodruma inmek yasak!' }
        ]
      },
      {
        theme: 'Korsan Gemisi & Hazine Avı',
        options: [
          { name: 'Efsane Kara İnci Tarzı Hızlı Gemi', tag: 'Gemi', desc: 'Hiçbir donanma yetişemez.' },
          { name: 'Gerçek Hazine Haritası', tag: 'İpucu', desc: 'X işaretinin tam yerini gösterir.' },
          { name: 'Karizmatik & Kurnaz Kaptan', tag: 'Lider', desc: 'Her tuzaktan sıyrılır.' },
          { name: '30 Çift Top Bataryası', tag: 'Ateş Gücü', desc: 'Deniz savaşlarında üstünlük.' },
          { name: 'Büyülü Pusula', tag: 'Araç', desc: 'En çok istediğin şeyi gösterir.' },
          { name: 'Savaşçı Mürettebat (50 Kişi)', tag: 'Ekip', desc: 'Sadık ve korkusuz denizciler.' },
          { name: 'Konuşan Casus Papağan', tag: 'Keşif', desc: 'Düşman gemisinin planını dinler.' },
          { name: 'Sis & Fırtına Oluşturan Tılsım', tag: 'Kaçış', desc: 'İstediğin an gözden kaybol.' },
          { name: 'Usta Gemi Marangozu', tag: 'Tamir', desc: 'Delinen gövdeyi anında kapatır.' },
          { name: 'Sınırsız Erzak & Temiz Su', tag: 'Lojistik', desc: 'Okyanusta aç susuz kalma.' },
          { name: 'Kraken Çağırma Borusu', tag: 'Joker', desc: 'Son çare dev deniz canavarı!' },
          { name: 'Gizli Koy & Sığınak Adası', tag: 'Üs', desc: 'Altınlarını saklayacağın yer.' }
        ]
      },
      {
        theme: 'Kendi Popüler Kafeni Aç',
        options: [
          { name: 'İtalyan Şampiyon Espresso Makinesi', tag: 'Kalite', desc: 'Şehrin en iyi kahvesi.' },
          { name: 'Viral Olan Ev Yapımı San Sebastian', tag: 'Tatlı', desc: 'Kapıda kuyruk oluşturur.' },
          { name: 'Kutu Oyunları & Langırt Köşesi', tag: 'Eğlence', desc: 'Arkadaş gruplarının buluşma noktası.' },
          { name: 'Masa Başı Priz & Hızlı Wi-Fi', tag: 'Konfor', desc: 'Öğrencilerin vazgeçilmezi.' },
          { name: 'Yeşillikli Geniş Bahçe', tag: 'Mekân', desc: 'Her mevsim ferah oturma alanı.' },
          { name: 'Sevimli 3 Kafe Kedisi', tag: 'Maskot', desc: 'Sosyal medyada herkes paylaşır.' },
          { name: 'Akşamları Canlı Akustik Müzik', tag: 'Atmosfer', desc: 'Sıcak ve samimi ortam.' },
          { name: 'Öğrenciye %30 İndirim Kartı', tag: 'Sadakat', desc: 'Tüm okul burada toplanır.' },
          { name: 'Özel Soğuk Kahve & Limonata Barı', tag: 'Yaz', desc: 'Yazın rekor satış yapar.' },
          { name: 'Instagramlık Neon Fotoğraf Duvarı', tag: 'Pazarlama', desc: 'Ücretsiz viral reklam.' },
          { name: 'Aşırı Rahat Kadife Koltuklar', tag: 'Konfor', desc: 'Saatlerce kalkmak istemezler.' },
          { name: 'Kitap Değişim Kütüphanesi', tag: 'Kültür', desc: 'Bir kitap bırak, bir kitap al.' }
        ]
      },
      {
        theme: 'Zaman Makinesiyle Geçmişe Yolculuk',
        options: [
          { name: 'Geri Dönüş Garantili Zaman Kapsülü', tag: 'Hayati', desc: 'Geçmişte mahsur kalma.' },
          { name: 'Evrensel Anlık Çevirmen Kulaklık', tag: 'İletişim', desc: 'Eski Mısır’da bile sohbet et.' },
          { name: 'Güneş Enerjili Ansiklopedi Tablet', tag: 'Bilgi', desc: 'Tüm icatlar ve tarih cebinde.' },
          { name: '1 Kilo Saf Altın Sikke', tag: 'Para', desc: 'Her çağda zengin ol.' },
          { name: 'Modern Antibiyotik & İlaç Çantası', tag: 'Sağlık', desc: 'Eski hastalıklardan korun.' },
          { name: 'Döneme Uyumlu Kıyafet Üretici', tag: 'Kamuflaj', desc: 'Uzaylı sanılmadan dolaş.' },
          { name: 'Gizli 4K Video Kamera', tag: 'Belge', desc: 'Dinozorları ve piramitleri çek.' },
          { name: 'Görünmez Kalkan Bilekliği', tag: 'Güvenlik', desc: 'Ok ve kılıçtan tam koruma.' },
          { name: 'Güneş Enerjili Elektrikli Bisiklet', tag: 'Ulaşım', desc: 'Atlılardan hızlı git.' },
          { name: 'Su Arıtma Matarası', tag: 'Sağlık', desc: 'Temiz su derdi yok.' },
          { name: '100 Adet Çakmak & Baharat', tag: 'Ticaret', desc: 'Krallarla takas yap.' },
          { name: '5 Dakika Geri Sarma Saati', tag: 'Joker', desc: 'Yanlış bir şey dersen düzelt.' }
        ]
      },
      {
        theme: 'Efsane Okul Gezisi Otobüsü',
        options: [
          { name: 'En Arka 5’li VIP Koltuk', tag: 'Konum', desc: 'Grupça eğlencenin merkezi.' },
          { name: 'Her Koltukta Priz & Powerbank', tag: 'Enerji', desc: 'Şarj %100 kalır.' },
          { name: 'Dev Atıştırmalık & Cips Sandığı', tag: 'Yemek', desc: 'Yol boyunca kesintisiz ziyafet.' },
          { name: 'Süper Bluetooth Hoparlör', tag: 'Müzik', desc: 'Otobüs içi konser havası.' },
          { name: 'Aktif Gürültü Engelleyici Kulaklık', tag: 'Huzur', desc: 'İstediğin an kendi dünyana geç.' },
          { name: 'İndirilmiş 10 Film & Dizi Tableti', tag: 'Eğlence', desc: 'İnternetsiz yol bitirici.' },
          { name: 'Eğlenceli ve İzin Veren Hoca', tag: 'Lider', desc: 'Gece odada oturmaya izin var!' },
          { name: 'Sınırsız Mola & Dinlenme Tesisi Hakkı', tag: 'Konfor', desc: 'Her tesiste tost ve çay.' },
          { name: 'Boyun Yastığı & Yumuşak Battaniye', tag: 'Uyku', desc: 'Yolda rahat uyku.' },
          { name: 'Cam Kenarı Garantisi', tag: 'Konum', desc: 'Manzaraya karşı kulaklık.' },
          { name: 'Uno & Kutu Oyunları Çantası', tag: 'Oyun', desc: 'Mola ve otel gecelerinin yıldızı.' },
          { name: 'Buzluklu Soğuk İçecek Termosu', tag: 'İçecek', desc: 'Sıcak yolda buz gibi ferahlık.' }
        ]
      },
      {
        theme: 'Kış Tatili Dağ Evi Macerası',
        options: [
          { name: 'Şömineli Lüks Ahşap Dağ Evi', tag: 'Mekân', desc: 'Camdan lapa lapa kar manzarası.' },
          { name: 'Sınırsız Skipass & Kayak Takımı', tag: 'Spor', desc: 'Zirveden özgürce kay.' },
          { name: 'Açık Hava Sıcak Su Jakuzisi', tag: 'Lüks', desc: 'Kar yağarken sıcak suda keyif.' },
          { name: 'Kar Motoru Safari Turu', tag: 'Adrenalin', desc: 'Ormanda yüksek hız.' },
          { name: 'Sucuk Ekmek & Közde Patates', tag: 'Yemek', desc: 'Karda acıkınca birebir.' },
          { name: 'Sınırsız Salep & Sıcak Çikolata', tag: 'İçecek', desc: 'Tarçınlı ve marshmallowlu.' },
          { name: 'Dev Kutu Oyunları & PlayStation', tag: 'Akşam', desc: 'Fırtınalı gecelerin kurtarıcısı.' },
          { name: 'Profesyonel Snowboard Eğitmeni', tag: 'Eğitim', desc: 'İlk günden düşmeden kay.' },
          { name: 'Kızak Yarışı Pisti', tag: 'Eğlence', desc: 'Ekipçe kahkahalı yarış.' },
          { name: 'Termal Su Geçirmez Kıyafet Seti', tag: 'Konfor', desc: 'Hiç üşümeden saatlerce kar.' },
          { name: 'Teleferikle Zirve Kafesi', tag: 'Manzara', desc: 'Bulutların üstünde fotoğraf.' },
          { name: 'Akşam Ateşi & Akustik Müzik', tag: 'Atmosfer', desc: 'Karlı gecede sıcak sohbet.' }
        ]
      },
      {
        theme: 'Mükemmel Pazar Kahvaltısı Masası',
        options: [
          { name: 'Bakır Sahanda Sıcak Menemen', tag: 'Sıcak', desc: 'Ekmek banmalık klasik.' },
          { name: 'Sucuklu Göz Yumurta', tag: 'Sıcak', desc: 'Kokusu tüm evi sarar.' },
          { name: 'Semaverde Taze Demlenmiş Çay', tag: 'İçecek', desc: 'Tavşan kanı sınırsız çay.' },
          { name: 'Fırından Yeni Çıkmış Sıcak Simit', tag: 'Hamur', desc: 'Çıtır susamlı.' },
          { name: 'Sıcacık Kabarmış Pişi', tag: 'Hamur', desc: 'Peynirle efsane gider.' },
          { name: 'Afyon Kaymağı & Karakovan Balı', tag: 'Tatlı', desc: 'Ağızda eriyen ikili.' },
          { name: 'Çıtır Patates Kızartması', tag: 'Sıcak', desc: 'Masanın ilk biten tabağı.' },
          { name: 'Su Böreği & Kol Böreği', tag: 'Hamur', desc: 'Kat kat el açması.' },
          { name: '5 Çeşit Yöresel Peynir Tabağı', tag: 'Soğuk', desc: 'Ezine, tulum, örgü ve kaşar.' },
          { name: 'Taze Sıkılmış Portakal Suyu', tag: 'İçecek', desc: 'Vitamin deposu.' },
          { name: 'Fındık Ezmesi & Çikolata Kreması', tag: 'Tatlı', desc: 'Tatlı severlerin favorisi.' },
          { name: 'Boğaz veya Doğa Manzaralı Masa', tag: 'Ortam', desc: '3 saat süren keyifli sohbet.' }
        ]
      },
      {
        theme: 'Süper Kötünün Gizli Üssünü Kur (Film)',
        options: [
          { name: 'Yanardağ İçi Gizli Kale', tag: 'Konum', desc: 'Kimsenin haritada bulamadığı yer.' },
          { name: '100 Adet Uçan Güvenlik Dronu', tag: 'Savunma', desc: 'Üssü 7/24 tarar.' },
          { name: 'Dev Lazer Savunma Sistemi', tag: 'Silah', desc: 'Klasik kötü adam klasiği.' },
          { name: 'Süper Zeki Robot Asistan', tag: 'Beyin', desc: 'Tüm sistemleri tek başına yönetir.' },
          { name: 'Hızlı Kaçış Denizaltısı', tag: 'Kaçış', desc: 'Kahramanlar gelince anında sıvış.' },
          { name: 'Dönen Deri Başkan Koltuğu', tag: 'Karizma', desc: 'Dramatik dönüşler için şart.' },
          { name: 'Köpekbalıklı Dev Akvaryum', tag: 'Dekor', desc: 'Misafirleri fazlasıyla etkiler.' },
          { name: 'Hologram Dünya Haritası', tag: 'Kontrol', desc: 'Planları anlatırken çok havalı.' },
          { name: 'Kılık Değiştiren Gizli Asansör', tag: 'Giriş', desc: 'Şelalenin arkasında saklı.' },
          { name: 'Süper Kedi (Kucakta Sevilen)', tag: 'Maskot', desc: 'Kötü adam estetiğini tamamlar.' },
          { name: 'Uydu Ağı & Sinyal Karıştırıcı', tag: 'Teknoloji', desc: 'Hiçbir radar seni göremez.' },
          { name: 'Sınırsız Kahve & Gurme Şef', tag: 'Konfor', desc: 'Dünyayı ele geçirmek aç karnına olmaz.' }
        ]
      },
      {
        theme: 'Teknoloji Start-up Şirketi Kur',
        options: [
          { name: '10x Süper Yazılım Mimarı', tag: 'Teknik', desc: 'Ürünü 1 haftada sıfırdan yazar.' },
          { name: 'Apple Seviyesi UI/UX Tasarımcı', tag: 'Tasarım', desc: 'Kullanıcılar arayüze hayran kalır.' },
          { name: '10 Milyon Dolar Melek Yatırım', tag: 'Finans', desc: 'İlk 3 yıl para derdi sıfır.' },
          { name: 'Viral Pazarlama & Sosyal Medya Dehası', tag: 'Büyüme', desc: 'İlk ayda 1 milyon kullanıcı.' },
          { name: 'Kendi Özel Yapay Zeka Modeli', tag: 'Ürün', desc: 'Rakiplerden 5 yıl ileride.' },
          { name: 'Ücretsiz Yemek & Oyunlu Modern Ofis', tag: 'Kültür', desc: 'En iyi yetenekleri çeker.' },
          { name: 'Güçlü Hukuk & Patent Ekibi', tag: 'Koruma', desc: 'Fikrini kimse kopyalayamaz.' },
          { name: 'Dev Bulut Sunucu Kredisi', tag: 'Altyapı', desc: 'Milyonlarca trafikte bile çökmez.' },
          { name: 'İkna Ustası Satış Lideri', tag: 'Gelir', desc: 'Büyük şirketlerle anlaşma bağlar.' },
          { name: '7/24 Mutlu Destek Ekibi', tag: 'Müşteri', desc: 'App Store’da 4.9 puan.' },
          { name: 'Uzaktan Çalışma & Esnek Saatler', tag: 'Verim', desc: 'Dünyanın her yerinden süper ekip.' },
          { name: 'Global Lansman Sahnesi', tag: 'Prestij', desc: 'Tüm teknoloji basını seni konuşur.' }
        ]
      },
      {
        theme: 'Gișe Rekortmeni Sinema Filmi Çek',
        options: [
          { name: 'Efsane Vizyoner Yönetmen', tag: 'Lider', desc: 'Her sahnesi ikonik olur.' },
          { name: 'Dünya Starı Başrol Oyuncusu', tag: 'Kadro', desc: 'Sırf adı için salonlar dolar.' },
          { name: 'Ters Köşeli Mükemmel Senaryo', tag: 'Hikâye', desc: 'Finali yıllarca konuşulur.' },
          { name: 'Hans Zimmer Seviyesi Film Müziği', tag: 'Ses', desc: 'Tüyleri diken diken eder.' },
          { name: 'IMAX & Gerçek Pratik Efektler', tag: 'Görsel', desc: 'Sıfır yapay CGI, tam gerçekçilik.' },
          { name: 'Gerçek Egzotik Çekim Mekânları', tag: 'Mekân', desc: 'İzlanda’dan Kapadokya’ya.' },
          { name: 'Unutulmaz Kötü Karakter Oyuncusu', tag: 'Kadro', desc: 'Kahramandan bile çok sevilir.' },
          { name: 'Kusursuz Aksiyon & Dublör Ekibi', tag: 'Aksiyon', desc: 'Nefes kesen kovalamaca sahneleri.' },
          { name: 'Sürpriz Dev Cameo Konuk', tag: 'Sürpriz', desc: 'Salonda alkış tufanı kopar.' },
          { name: 'Mükemmel Kurgu & Tempo', tag: 'Ritmik', desc: '3 saat 30 dakika gibi geçer.' },
          { name: 'Viral Fragman Kampanyası', tag: 'Tanıtım', desc: '100 milyon izlenme.' },
          { name: 'Devam Filmi İçin Post-Credit Sahnesi', tag: 'Final', desc: 'Herkes 2. filmi bekler.' }
        ]
      },
      {
        theme: 'Kıyamet Sonrası Yer Altı Sığınağı',
        options: [
          { name: 'Nükleer Enerji Mini Reaktörü', tag: 'Enerji', desc: '50 yıl kesintisiz elektrik.' },
          { name: 'Hidroponik Dev Tarım Katı', tag: 'Yemek', desc: 'Topraksız taze meyve-sebze.' },
          { name: 'Derin Yer Altı Tatlı Su Kaynağı', tag: 'Su', desc: 'Arıtmalı temiz içme suyu.' },
          { name: 'Hava Filtreleme & Oksijen Sistemi', tag: 'Hayati', desc: 'Dışarıdaki kirlilik içeri giremez.' },
          { name: 'Tam Donanımlı Hastane Odası', tag: 'Sağlık', desc: 'Cerrahi robot ve ilaç deposu.' },
          { name: 'Dünyadaki Tüm Film & Oyun Arşivi', tag: 'Eğlence', desc: 'Yıllarca sıkılmadan yaşa.' },
          { name: 'Spor Salonu & Yüzme Havuzu', tag: 'Sağlık', desc: 'Formda ve zinde kal.' },
          { name: 'Güneş Işığı Simülasyon Tavanı', tag: 'Psikoloji', desc: 'Gerçek gökyüzü hissi verir.' },
          { name: 'Kalın Titanyum Zırhlı Kapı', tag: 'Güvenlik', desc: 'Hiçbir tehdit açamaz.' },
          { name: 'Yüzey Keşif Robotları', tag: 'Keşif', desc: 'Dışarı çıkmadan dünyayı izle.' },
          { name: 'Atölye & 3D Üretim Merkezi', tag: 'Teknik', desc: 'İhtiyacın olan her eşyayı üret.' },
          { name: 'Dev Kütüphane & Müzik Odası', tag: 'Kültür', desc: 'İnsanlık kültürünü yaşat.' }
        ]
      },
      {
        theme: 'Sherlock Tarzı Dedektiflik Bürosu',
        options: [
          { name: 'Deha Baş Dedektif', tag: 'Beyin', desc: 'Ayakkabı çamurundan adresi bilir.' },
          { name: 'Adli Tıp & Laboratuvar Uzmanı', tag: 'Bilim', desc: 'Tek saç telinden DNA çözer.' },
          { name: 'Şehrin Her Yerinde Muhbir Ağı', tag: 'Bilgi', desc: 'Sokakta kuş uçsa haberi olur.' },
          { name: 'Siber İstihbarat & Kamera Erişimi', tag: 'Teknoloji', desc: 'Dijital izleri saniyede bulur.' },
          { name: 'Yalan Makinesi Gözlemcisi', tag: 'Psikoloji', desc: 'Göz kırpışından yalanı yakalar.' },
          { name: 'Kılık Değiştirme & Takip Ajanı', tag: 'Saha', desc: 'Şüpheliyi gölge gibi izler.' },
          { name: 'Eski Emniyet Müdürü Bağlantısı', tag: 'Yetki', desc: 'Kapalı dosyalara erişim sağlar.' },
          { name: 'İz Süren Süper Koku Köpeği', tag: 'Takip', desc: 'Kaybolan eşyayı ve kişiyi bulur.' },
          { name: 'Hızlı Takip Motosikleti', tag: 'Ulaşım', desc: 'Trafikte şüpheli kaçamaz.' },
          { name: 'Gizli Mikro Kamera & Dinleme Seti', tag: 'Ekipman', desc: 'Suçüstü kanıt toplar.' },
          { name: 'Dövüşçü Koruma Ortağı', tag: 'Güvenlik', desc: 'Tehlikeli anlarda arkanı kollar.' },
          { name: 'Kırmızı İpli Dev İpucu Panosu', tag: 'Estetik', desc: 'Tüm bağlantıları tek bakışta gör.' }
        ]
      },
      {
        theme: 'Doğa Kampı & Hayatta Kalma Hafta Sonu',
        options: [
          { name: '4 Mevsim Geniş Kubbe Çadır', tag: 'Barınak', desc: 'Ayakta durulabilen konfor.' },
          { name: 'Şişme Çift Kişilik Kamp Yatağı', tag: 'Uyku', desc: 'Taş üstünde yatmaya son.' },
          { name: 'Katlanır Mangal & Döküm Tava', tag: 'Yemek', desc: 'Ormanda gurme ziyafet.' },
          { name: 'Sinek & Böcek Kovucu Kalkan', tag: 'Konfor', desc: 'Gece tek ısırık bile yok.' },
          { name: 'Güneş Panelli Dev Powerbank', tag: 'Enerji', desc: 'Telefon ve ışıklar hep dolu.' },
          { name: 'Taşınabilir Espresso & Çay Ocağı', tag: 'Sabah', desc: 'Sisli ormanda sıcak kahve.' },
          { name: 'Yüksek Lümen Kafa & Kamp Feneri', tag: 'Işık', desc: 'Gece yürüyüşü güvenli.' },
          { name: 'Konforlu Katlanır Kamp Sandalyeleri', tag: 'Keyif', desc: 'Ateş başında saatlerce otur.' },
          { name: 'Gölde Kullanmalık Şişme Bot', tag: 'Aktivite', desc: 'Göl ortasında gün batımı.' },
          { name: 'Teleskop (Yıldız Gözlemi)', tag: 'Gece', desc: 'Şehir ışıklarından uzakta galaksi.' },
          { name: 'Akustik Gitar & Marshmallow', tag: 'Atmosfer', desc: 'Kamp ateşinin ruhu.' },
          { name: 'Su Geçirmez Dev Bluetooth Hoparlör', tag: 'Müzik', desc: 'Doğada keyifli arka plan.' }
        ]
      },
      {
        theme: 'Büyülü Fantastik Macera Ekibi (RPG)',
        options: [
          { name: 'Kadim Ateş & Buz Büyücüsü', tag: 'Büyü', desc: 'Alan hasarıyla orduyu durdurur.' },
          { name: 'Kırılmaz Kalkanlı Şövalye (Tank)', tag: 'Savunma', desc: 'Tüm darbeleri üzerine çeker.' },
          { name: 'Can Yenileyen Şifacı Rahip', tag: 'Destek', desc: 'Ekip asla düşmez.' },
          { name: 'Gölge Suikastçısı (Kritik Hasar)', tag: 'Gizlilik', desc: 'Boss’u tek hamlede zayıflatır.' },
          { name: 'Elf Keskin Nişancı Okçu', tag: 'Menzil', desc: '1 kilometreden hedefi vurur.' },
          { name: 'Sınırsız Can & Mana İksiri Çantası', tag: 'Eşya', desc: 'Zorlu savaşların sigortası.' },
          { name: 'Uçan Pegasus / Griffin Bineği', tag: 'Ulaşım', desc: 'Dağları ve kaleleri aş.' },
          { name: 'Efsanevi Işıltılı Kılıç', tag: 'Silah', desc: 'Karanlık yaratıklara çift hasar.' },
          { name: 'Görünmezlik Yüzüğü', tag: 'Eşya', desc: 'Ejderha inine sessizce gir.' },
          { name: 'Dev Taş Golem Muhafızı', tag: 'Çağrı', desc: 'Yıkılmaz yardımcı.' },
          { name: 'Efsane Ozan (Güçlendirme Müziği)', tag: 'Buff', desc: 'Tüm ekibin gücünü %50 artırır.' },
          { name: 'Zindan Haritası & Tuzak Dedektörü', tag: 'Keşif', desc: 'Gizli sandıkları anında bul.' }
        ]
      },
      {
        theme: 'Mükemmel Hafta Sonu Planı',
        options: [
          { name: 'Hiç Ödev & İş Olmaması', tag: 'Özgürlük', desc: 'Zihnin %100 rahat.' },
          { name: 'Öğlene Kadar Kesintisiz Uyku', tag: 'Dinlenme', desc: 'Tüm haftanın yorgunluğu gider.' },
          { name: 'Arkadaşlarla Go-Kart & Bowling', tag: 'Rekabet', desc: 'Bol kahkahalı turnuva.' },
          { name: 'VIP IMAX Sinema + Dev Mısır', tag: 'Eğlence', desc: 'Yılın en iyi filmi.' },
          { name: 'Halı Saha / Basketbol Maçı', tag: 'Spor', desc: 'Ter atıp enerji topla.' },
          { name: 'Gurme Burger & Milkshake', tag: 'Yemek', desc: 'Ödül öğünü.' },
          { name: 'Sabaha Kadar Oyun Maratonu', tag: 'Oyun', desc: 'Discord + ekip tam kadro.' },
          { name: 'Sahilde Bisiklet & Dondurma', tag: 'Açık Hava', desc: 'Gün batımında serin tur.' },
          { name: 'Yeni Dizi Sezonu & Sıcak Çikolata', tag: 'Keyif', desc: 'Battaniye altında rahatlık.' },
          { name: 'Serbest Alışveriş Bütçesi', tag: 'Ödül', desc: 'İstediğin ayakkabıyı/oyunu al.' },
          { name: 'Canlı Konser veya Stand-up', tag: 'Etkinlik', desc: 'Cumartesi gecesi zirve.' },
          { name: 'Pazar Aile/Ekip Mangalı', tag: 'Lezzet', desc: 'Hafta sonunun efsane kapanışı.' }
        ]
      }
    ]
  }
];
