window.PartiApp = window.PartiApp || {};

// Ben Kimim? — Sadece Ünlüler Modu (Türk & Global Dev Veritabanı)
window.PartiApp.CELEBRITIES_DATA = {
  turkish: [
    // Müzik (Pop, Rock, Rap, Arabesk, Efsaneler)
    'Tarkan', 'Sezen Aksu', 'Barış Manço', 'Cem Karaca', 'Müslüm Gürses',
    'İbrahim Tatlıses', 'Orhan Gencebay', 'Ferdi Tayfur', 'Ajda Pekkan', 'Hadise',
    'Mustafa Sandal', 'Kenan Doğulu', 'Yalın', 'Sertab Erener', 'Teoman',
    'Kaan Tangöze (Duman)', 'Şebnem Ferah', 'Hayko Cepkin', 'Haluk Levent', 'Ceza',
    'Sagopa Kajmer', 'Ezhel', 'Ben Fero', 'Lvbel C5', 'Blok3',
    'Semicenk', 'Mabel Matiz', 'Simge Sağın', 'Zeynep Bastık', 'Gülşen',
    'Edis', 'Aleyna Tilki', 'Murat Boz', 'Sıla', 'Oğuzhan Koç',
    'İrem Derici', 'Yıldız Tilbe', 'Neşet Ertaş', 'Aşık Veysel', 'Mahsun Kırmızıgül',
    'Selda Bağcan', 'Emre Aydın', 'Uzi', 'Çakal', 'Reynmen',
    'Sefo', 'Norm Ender', 'Gazapizm', 'Motive', 'Mert Demir',
    'Melek Mosso', 'Cem Adrian', 'Emir Can İğrek', 'Serdar Ortaç', 'Hande Yener',
    'Demet Akalın', 'Ebru Gündeş', 'Sibel Can', 'Bülent Ersoy', 'Zeki Müren',

    // Sinema, Dizi, Komedi & TV
    'Kemal Sunal', 'Şener Şen', 'Adile Naşit', 'Münir Özkul', 'Tarık Akan',
    'Türkan Şoray', 'Cüneyt Arkın', 'Kadir İnanır', 'Haluk Bilginer', 'Cem Yılmaz',
    'Ata Demirer', 'Şahan Gökbakar', 'Tolga Çevik', 'Yılmaz Erdoğan', 'Demet Akbağ',
    'Kıvanç Tatlıtuğ', 'Kenan İmirzalıoğlu', 'Çağatay Ulusoy', 'Aras Bulut İynemli', 'Kerem Bürsin',
    'Can Yaman', 'Engin Akyürek', 'Burak Özçivit', 'Mert Ramazan Demir', 'Afra Saraçoğlu',
    'Serenay Sarıkaya', 'Hande Erçel', 'Demet Özdemir', 'Beren Saat', 'Farah Zeynep Abdullah',
    'Ezgi Mola', 'Gupse Özay', 'Hasan Can Kaya', 'Doğu Demirkol', 'Feyyaz Yiğit',
    'Ahmet Kural', 'Murat Cemcir', 'İbrahim Büyükak', 'Oğuzhan Uğur', 'Beyazıt Öztürk',
    'Acun Ilıcalı', 'Müge Anlı', 'Esra Erol', 'Mehmet Şef (Yalçınkaya)', 'Somer Şef (Sivrioğlu)',
    'Danilo Şef (Zanna)', 'Nusret (Salt Bae)', 'CZN Burak', 'Vedat Milor', 'Okan Bayülgen',
    'Nejat İşler', 'Uraz Kaygılaroğlu', 'Pınar Deniz', 'Kaan Urgancıoğlu', 'Binnur Kaya',

    // Spor (Türk & Türkiye Süper Lig İkonları)
    'Arda Güler', 'Kenan Yıldız', 'Hakan Çalhanoğlu', 'Ferdi Kadıoğlu', 'Barış Alper Yılmaz',
    'Kerem Aktürkoğlu', 'Semih Kılıçsoy', 'Volkan Demirel', 'Alex de Souza', 'Fernando Muslera',
    'Mauro Icardi', 'Gheorghe Hagi', 'Fatih Terim', 'Şenol Güneş', 'Sergen Yalçın',
    'Okan Buruk', 'Eda Erdem', 'Melissa Vargas', 'Ebrar Karakurt', 'Zehra Güneş',
    'Alperen Şengün', 'Cedi Osman', 'Hidayet Türkoğlu', 'Mete Gazoz', 'Yusuf Dikeç',
    'Busenaz Sürmeneli', 'Naim Süleymanoğlu', 'Toprak Razgatlıoğlu', 'Arda Turan', 'Rüştü Reçber',

    // İnternet, YouTube, Bilim & Tarih (Türk)
    'Mustafa Kemal Atatürk', 'Fatih Sultan Mehmet', 'Mimar Sinan', 'Sabiha Gökçen', 'Aziz Sancar',
    'İlber Ortaylı', 'Celâl Şengör', 'Barış Özcan', 'Çağrı Mert Bakırcı (Evrim Ağacı)', 'Orkun Işıtmak',
    'Enes Batur', 'Ruhi Çenet', 'Elraenn (Tuğkan Gönültaş)', 'Jahrein', 'Wtcn (Ferit Karakaya)',
    'Kendine Müzisyen', 'PqueeN', 'Tolunay Ören', 'Tuna Tavus', 'Mertcan Bahar',
    'Ali Biçim', 'Mesut Can Tomay', 'Berkcan Güven', 'Danla Bilic', 'Kafalar (Bilal/Atakan/Fatih)'
  ],

  global: [
    // Spor (Global)
    'Lionel Messi', 'Cristiano Ronaldo', 'Neymar', 'Kylian Mbappé', 'Erling Haaland',
    'Lamine Yamal', 'Vinícius Júnior', 'Jude Bellingham', 'Zlatan Ibrahimović', 'Ronaldinho',
    'David Beckham', 'Diego Maradona', 'Pelé', 'Michael Jordan', 'LeBron James',
    'Kobe Bryant', 'Stephen Curry', 'Shaquille O’Neal', 'Usain Bolt', 'Mike Tyson',
    'Muhammed Ali', 'Conor McGregor', 'Khabib Nurmagomedov', 'Max Verstappen', 'Lewis Hamilton',
    'Roger Federer', 'Rafael Nadal', 'Novak Djokovic', 'Serena Williams', 'Zinedine Zidane',

    // Sinema, Dizi & Pop Kültür (Global)
    'Leonardo DiCaprio', 'Brad Pitt', 'Johnny Depp', 'Tom Cruise', 'Robert Downey Jr.',
    'Tom Holland', 'Ryan Reynolds', 'Dwayne "The Rock" Johnson', 'Keanu Reeves', 'Will Smith',
    'Morgan Freeman', 'Jackie Chan', 'Rowan Atkinson (Mr. Bean)', 'Jim Carrey', 'Scarlett Johansson',
    'Margot Robbie', 'Zendaya', 'Emma Watson', 'Daniel Radcliffe', 'Angelina Jolie',
    'Jennifer Lawrence', 'Jenna Ortega', 'Cillian Murphy', 'Timothée Chalamet', 'Ryan Gosling',
    'Pedro Pascal', 'Jason Statham', 'Vin Diesel', 'Arnold Schwarzenegger', 'Sylvester Stallone',
    'Bruce Lee', 'Charlie Chaplin', 'Christopher Nolan', 'Quentin Tarantino', 'Walt Disney',
    'Christian Bale', 'Heath Ledger', 'Hugh Jackman', 'Benedict Cumberbatch', 'Chris Hemsworth',

    // Müzik (Global)
    'Michael Jackson', 'Taylor Swift', 'The Weeknd', 'Billie Eilish', 'Eminem',
    'Drake', 'Rihanna', 'Beyoncé', 'Shakira', 'Adele',
    'Justin Bieber', 'Bruno Mars', 'Ed Sheeran', 'Dua Lipa', 'Ariana Grande',
    'Lady Gaga', 'Freddie Mercury', 'Elvis Presley', 'Bob Marley', 'Snoop Dogg',
    'Travis Scott', 'Kanye West', 'Kendrick Lamar', 'Lana Del Rey', 'Harry Styles',
    'Katy Perry', 'Selena Gomez', 'Miley Cyrus', 'Mozart', 'Beethoven',

    // Teknoloji, İnternet, Bilim & Tarih (Global)
    'Elon Musk', 'Steve Jobs', 'Bill Gates', 'Mark Zuckerberg', 'Jeff Bezos',
    'MrBeast', 'IShowSpeed', 'PewDiePie', 'Khaby Lame', 'Kai Cenat',
    'Albert Einstein', 'Nikola Tesla', 'Isaac Newton', 'Leonardo da Vinci', 'Pablo Picasso',
    'Vincent van Gogh', 'Stephen Hawking', 'Marie Curie', 'William Shakespeare', 'Napolyon',
    'Kleopatra', 'Jül Sezar', 'Gordon Ramsay', 'Oprah Winfrey', 'Kim Kardashian'
  ]
};
