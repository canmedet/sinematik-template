/* ==========================================================================
   Sinematik — örnek içerik. Kendi verinizle değiştirin.
   Görseller: assets/img/p-<id>.jpg (afiş) · assets/img/b-<id>.jpg (geniş)
   lang: "yerli" = Yerli Film · "multi" = Dublaj & Altyazı · "sub" = Türkçe Altyazı
   ========================================================================== */
window.SNM = (function () {
  'use strict';
  const GENRES = ['Aile','Aksiyon','Animasyon','Belgesel','Bilim-Kurgu','Biyografi','Dini','Dram','Fantastik','Gençlik','Gerilim','Gizem','Komedi','Korku','Macera','Mini Dizi','Müzik','Program','Romantik','Savaş','Spor','Suç','Tarih','Western'];

  // [id, başlık, orijinal ad, yıl, imdb, dil, türler, ülke, süre(dk), yönetmen, oy, izlenme, eklenme(gün önce), açıklama TR, açıklama EN]
  const F = [
    ['dune2','Dune: Çöl Gezegeni Bölüm İki','Dune: Part Two',2024,8.5,'multi','Bilim-Kurgu,Macera,Aksiyon','ABD',166,'Denis Villeneuve',612,98200,1,
      'Paul Atreides, ailesine kurulan tuzağın intikamını almak için Chani ve Fremenlerle birlikte çölde yeni bir yol çizer.',
      'Paul Atreides unites with Chani and the Fremen on a path of revenge against those who destroyed his family.'],
    ['oppenheimer','Oppenheimer','Oppenheimer',2023,8.3,'multi','Biyografi,Dram,Tarih','ABD',180,'Christopher Nolan',540,91300,2,
      'Fizikçi J. Robert Oppenheimer’ın Manhattan Projesi’ndeki yükselişini ve bu buluşun dünyayı nasıl değiştirdiğini anlatıyor.',
      'The story of physicist J. Robert Oppenheimer, the Manhattan Project and the invention that changed the world.'],
    ['romulus','Alien: Romulus','Alien: Romulus',2024,7.1,'multi','Korku,Bilim-Kurgu','ABD',119,'Fede Álvarez',388,76500,2,
      'Terk edilmiş bir uzay istasyonunu yağmalamaya giden genç koloniciler, evrendeki en ölümcül yaşam formuyla yüz yüze gelir.',
      'Young colonists scavenging a derelict space station come face to face with the most terrifying life form in the universe.'],
    ['joker','Joker: İkili Delilik','Joker: Folie à Deux',2024,5.2,'sub','Dram,Müzik,Suç','ABD',138,'Todd Phillips',301,70100,3,
      'Arkham’da yargılanmayı bekleyen Arthur Fleck, hayatına giren Lee ile birlikte kendi müziğini bulur.',
      'Awaiting trial at Arkham, Arthur Fleck finds the music that has always been inside him alongside Lee.'],
    ['sonvapur','Son Vapur','Son Vapur',2023,7.4,'yerli','Dram,Romantik','Türkiye',112,'Ece Demirtaş',148,40200,3,
      'Kadıköy’den kalkan son vapurda yıllar sonra karşılaşan iki eski dost, bir gece boyunca geçmişleriyle yüzleşir.',
      'Two old friends who meet years later on the last ferry out of Kadıköy face their past over a single night.'],
    ['abigail','Abigail','Abigail',2024,6.5,'sub','Korku,Gerilim','ABD',109,'Matt Bettinelli-Olpin',204,38800,4,
      'Bir suç çetesi, zengin bir adamın kızını kaçırır; ama küçük kızın sıradan bir çocuk olmadığını çok geç anlarlar.',
      'A crew of criminals kidnap a powerful man’s daughter, only to learn she is no ordinary little girl.'],
    ['quietplace','Sessiz Bir Yer 2','A Quiet Place Part II',2020,7.2,'multi','Korku,Gerilim,Bilim-Kurgu','ABD',97,'John Krasinski',276,52100,5,
      'Abbott ailesi evlerinin sınırlarının ötesine geçmek zorunda kalır ve sessizlikte gizlenen tek tehlikenin yaratıklar olmadığını öğrenir.',
      'The Abbott family must venture beyond their home and discover that the creatures are not the only threat.'],
    ['kayipkasaba','Kayıp Kasaba','Kayıp Kasaba',2022,6.8,'yerli','Gizem,Gerilim','Türkiye',104,'Mert Aydın',121,30400,5,
      'Bir gece yolunu kaybeden genç gazeteci, haritalarda yer almayan bir kasabada kimsenin konuşmak istemediği bir sırra ulaşır.',
      'A young journalist who loses her way one night stumbles upon a town missing from every map — and a secret no one will discuss.'],
    ['it2','O: İkinci Bölüm','It Chapter Two',2019,6.5,'multi','Korku,Fantastik','ABD',169,'Andy Muschietti',233,47800,6,
      'Kaybedenler Kulübü, verdikleri sözü tutmak ve Pennywise’la son kez yüzleşmek için 27 yıl sonra Derry’ye döner.',
      'Twenty-seven years later, the Losers Club return to Derry to keep their promise and face Pennywise one last time.'],
    ['split','Parçalanmış','Split',2016,7.3,'multi','Gerilim,Korku','ABD',117,'M. Night Shyamalan',266,50300,7,
      'Yirmi üç farklı kişiliği olan bir adam üç genç kızı kaçırır ve içindeki yirmi dördüncü kişilik uyanmak üzeredir.',
      'A man with twenty-three distinct personalities kidnaps three girls as a twenty-fourth begins to emerge.'],
    ['oldboy','İhtiyar Delikanlı','Oldboy',2003,8.3,'sub','Gizem,Gerilim,Dram','Güney Kore',120,'Park Chan-wook',198,36100,8,
      'On beş yıl boyunca nedenini bilmeden hapsedilen bir adam serbest kaldığında, kendisini buna mahkûm edeni bulmak için beş günü vardır.',
      'Imprisoned for fifteen years without explanation, a man is released and given five days to find his captor.'],
    ['killbill','Kill Bill: Vol. 1','Kill Bill: Vol. 1',2003,8.2,'multi','Aksiyon,Suç','ABD',111,'Quentin Tarantino',254,44700,9,
      'Düğün gününde vurulup komaya giren Gelin, uyandığında kendisine bunu yapanlardan tek tek hesap sormaya başlar.',
      'Shot on her wedding day, the Bride wakes from a coma and sets out to take revenge on those who betrayed her.'],
    ['dunkirk','Dunkirk','Dunkirk',2017,7.8,'multi','Savaş,Tarih,Aksiyon','İngiltere',106,'Christopher Nolan',230,41800,10,
      'İkinci Dünya Savaşı’nda Dunkirk sahiline sıkışan müttefik askerlerin karada, denizde ve havada verdiği hayatta kalma mücadelesi.',
      'Allied soldiers trapped on the beaches of Dunkirk fight to survive on land, at sea and in the air.'],
    ['her','Her','Her',2013,8.0,'sub','Romantik,Dram,Bilim-Kurgu','ABD',126,'Spike Jonze',187,29900,11,
      'Yalnız bir yazar, ihtiyaçlarını anlayan akıllı bir işletim sistemiyle beklenmedik bir ilişkiye başlar.',
      'A lonely writer develops an unlikely relationship with an operating system designed to meet his every need.'],
    ['bozkir','Bozkırda Bir Yaz','Bozkırda Bir Yaz',2024,7.1,'yerli','Komedi,Aile','Türkiye',98,'Selin Kaya',96,27600,12,
      'Şehirden köye sürgün edilen inatçı bir çocuk, dedesiyle geçirdiği bir yaz boyunca hayatın başka bir ritmini keşfeder.',
      'Sent from the city to his grandfather’s village, a stubborn boy discovers a different rhythm of life over one summer.'],
    ['imitation','Enigma','The Imitation Game',2014,8.0,'multi','Biyografi,Dram,Gerilim','İngiltere',114,'Morten Tyldum',211,33300,13,
      'Matematikçi Alan Turing ve ekibi, İkinci Dünya Savaşı’nın seyrini değiştirecek Enigma şifresini çözmek için zamana karşı yarışır.',
      'Mathematician Alan Turing and his team race against time to crack the Enigma code during World War II.'],
    ['moon','Moon','Moon',2009,7.8,'sub','Bilim-Kurgu,Dram,Gizem','İngiltere',97,'Duncan Jones',143,21800,14,
      'Ay’daki maden üssünde üç yıllık görevinin sonuna yaklaşan Sam, eve dönmeden hemen önce şaşırtıcı bir keşif yapar.',
      'Nearing the end of a three-year shift on a lunar base, astronaut Sam makes a startling discovery.'],
    ['enemy','Düşman','Enemy',2013,6.9,'sub','Gizem,Gerilim','Kanada',91,'Denis Villeneuve',132,19700,15,
      'Sıradan bir tarih öğretmeni, izlediği bir filmde kendisinin birebir aynısı olan bir oyuncu fark eder.',
      'A history teacher discovers an actor who looks exactly like him in a film he rents one evening.'],
    ['elephant','Elephant Song','Elephant Song',2014,6.7,'sub','Dram,Gizem','Kanada',100,'Charles Binamé',88,12900,16,
      'Bir psikiyatri hastanesinde kaybolan doktorun izini sürmek isteyen yönetici, zeki ve manipülatif bir hastayla zihin oyununa girer.',
      'A hospital director questions a clever, manipulative patient about the disappearance of a psychiatrist.'],
    ['musaranas','Musarañas','Musarañas',2014,6.2,'sub','Korku,Gerilim','İspanya',90,'Juanfer Andrés',74,11200,17,
      'Agorafobik bir kadının yıllardır kimseye açılmayan evine yaralı bir komşu girdiğinde karanlık bir hikâye başlar.',
      'When an injured neighbour enters the home of an agoraphobic woman, a dark story begins to unfold.'],
    ['eye','Göz','The Eye',2008,5.4,'multi','Korku,Gizem','ABD',98,'David Moreau',97,15400,18,
      'Kornea nakliyle yeniden görmeye başlayan genç kemancı, başkalarının göremediği şeyleri görmeye başlar.',
      'After a corneal transplant, a young violinist begins to see things no one else can.'],
    ['thelma','Thelma','Thelma',2017,7.0,'sub','Dram,Gizem,Romantik','Norveç',116,'Joachim Trier',81,10600,19,
      'Oslo’da üniversiteye başlayan Thelma, bir kıza duyduğu yoğun hislerle birlikte açıklanamayan güçlerini fark eder.',
      'A university student in Oslo begins to experience inexplicable powers as she falls for a classmate.'],
    ['themaster','The Master','The Master',2012,7.1,'sub','Dram','ABD',138,'Paul Thomas Anderson',90,13700,20,
      'Savaş sonrası yolunu kaybetmiş bir denizci, karizmatik bir hareketin liderinin yanında kendini bulmaya çalışır.',
      'A lost Navy veteran falls under the spell of the charismatic leader of a new movement.'],
    ['pirates1','Karayip Korsanları: Siyah İnci’nin Laneti','Pirates of the Caribbean: The Curse of the Black Pearl',2003,8.1,'multi','Macera,Fantastik,Aksiyon','ABD',143,'Gore Verbinski',322,64800,21,
      'Kaptan Jack Sparrow, kaçırılan Elizabeth’i kurtarmak için lanetli bir mürettebatın peşine düşen Will Turner’a katılır.',
      'Captain Jack Sparrow joins Will Turner to rescue Elizabeth from a crew of cursed pirates.'],
    ['pirates2','Karayip Korsanları: Salazar’ın İntikamı','Pirates of the Caribbean: Dead Men Tell No Tales',2017,6.5,'multi','Macera,Fantastik,Komedi','ABD',129,'Joachim Rønning',201,39300,22,
      'Şeytan Üçgeni’nden kaçan hayalet Kaptan Salazar, tüm korsanları ve özellikle Jack Sparrow’u yok etmeye ant içmiştir.',
      'Captain Salazar escapes the Devil’s Triangle, determined to kill every pirate at sea — Jack Sparrow first.'],
    ['alice','Alice Harikalar Diyarında','Alice in Wonderland',2010,6.4,'multi','Fantastik,Macera,Aile','ABD',108,'Tim Burton',176,31100,23,
      'On dokuz yaşındaki Alice, çocukken ziyaret ettiği büyülü dünyaya geri döner ve onu Kızıl Kraliçe’den kurtarması gerektiğini öğrenir.',
      'Nineteen-year-old Alice returns to the magical world of her childhood and learns she must end the Red Queen’s reign.'],
    ['dune1','Dune: Çöl Gezegeni','Dune',2021,8.0,'multi','Bilim-Kurgu,Macera,Dram','ABD',155,'Denis Villeneuve',498,83900,24,
      'Genç Paul Atreides, evrenin en değerli kaynağına ev sahipliği yapan tehlikeli Arrakis gezegenine gitmek zorunda kalır.',
      'Young Paul Atreides must travel to Arrakis, the most dangerous planet in the universe, home of its most precious resource.']
  ];

  // [id, başlık, orijinal ad, ilk yıl, imdb, dil, türler, ülke, yaratıcı, kanal, sezonlar [bölüm sayısı,...], son bölüm (gün önce), açıklama TR, EN]
  const S = [
    ['dahmer','Dahmer – Canavar: Jeffrey Dahmer’ın Hikâyesi','Dahmer – Monster: The Jeffrey Dahmer Story',2022,7.8,'multi','Suç,Dram,Biyografi,Mini Dizi','ABD','Ryan Murphy','Netflix',[10],0,
      'Seri katil Jeffrey Dahmer’ın suçları, kurbanlarının hikâyeleri ve polisin yıllarca görmezden geldiği uyarılar bu dizide anlatılıyor.',
      'The story of Jeffrey Dahmer’s crimes, told through the eyes of his victims and the warnings police ignored for years.'],
    ['you','You','You',2018,7.7,'multi','Suç,Gerilim,Romantik','ABD','Greg Berlanti','Netflix',[10,10],0,
      'Takıntılı bir kitapçı, aşık olduğu kadının hayatına sızmak için sosyal medyayı ve tehlikeli yöntemleri kullanır.',
      'An obsessive bookstore manager uses social media and dangerous methods to insert himself into a woman’s life.'],
    ['lastofus','The Last of Us','The Last of Us',2023,8.7,'multi','Dram,Macera,Bilim-Kurgu','ABD','Craig Mazin','HBO',[9,7],1,
      'Modern uygarlığın çöküşünden yirmi yıl sonra Joel, karantina bölgesinden Ellie’yi kaçırmakla görevlendirilir.',
      'Twenty years after modern civilization collapsed, Joel is hired to smuggle Ellie out of a quarantine zone.'],
    ['eskidefter','Eski Defter','Eski Defter',2024,7.9,'yerli','Dram,Gizem','Türkiye','Deniz Arslan','Sinematik',[8],1,
      'İzmir’de babasından kalan sahafı devralan Ela, eski bir defterin sayfalarında ailesinin gizlediği geçmişi keşfeder.',
      'Taking over her late father’s bookshop in İzmir, Ela uncovers her family’s hidden past in the pages of an old notebook.'],
    ['moneyheist','La Casa de Papel','Money Heist',2017,8.2,'multi','Aksiyon,Suç,Gerilim','İspanya','Álex Pina','Netflix',[13,9,8],2,
      'Profesör lakaplı gizemli bir adam, sekiz kişilik bir ekiple İspanya Kraliyet Darphanesi’ni soymak için kusursuz bir plan kurar.',
      'A mysterious man known as the Professor recruits eight people to carry out the perfect heist on the Royal Mint of Spain.'],
    ['nightagent','The Night Agent','The Night Agent',2023,7.5,'multi','Aksiyon,Gerilim,Suç','ABD','Shawn Ryan','Netflix',[10],2,
      'Beyaz Saray’ın bodrum katında acil hattı bekleyen FBI ajanı, gece gelen tek bir çağrıyla büyük bir komplonun içine düşer.',
      'An FBI agent manning an emergency line in the White House basement is plunged into a conspiracy after one late-night call.'],
    ['got','Game of Thrones','Game of Thrones',2011,9.2,'multi','Fantastik,Dram,Macera','ABD','David Benioff','HBO',[10,10,10],3,
      'Yedi Krallık’ın soylu aileleri Demir Taht için savaşırken, Sur’un ötesinde unutulmuş bir tehdit uyanmaktadır.',
      'Noble families wage war for the Iron Throne while an ancient enemy returns beyond the Wall.'],
    ['hotd','House of the Dragon','House of the Dragon',2022,8.3,'multi','Fantastik,Dram,Aksiyon','ABD','Ryan Condal','HBO',[10,8],3,
      'Targaryen hanedanı, Demir Taht’ın varisi konusunda ikiye bölünür ve ejderhaların dansı başlar.',
      'House Targaryen is torn apart by a succession dispute that leads to the Dance of the Dragons.'],
    ['dark','Dark','Dark',2017,8.7,'sub','Bilim-Kurgu,Gizem,Gerilim','Almanya','Baran bo Odar','Netflix',[10,8,8],4,
      'Küçük bir Alman kasabasında kaybolan iki çocuk, dört ailenin üç kuşağa yayılan karanlık sırlarını gün yüzüne çıkarır.',
      'The disappearance of two children in a small German town exposes the secrets of four families across three generations.'],
    ['billions','Billions','Billions',2016,8.4,'sub','Dram','ABD','Brian Koppelman','Showtime',[12,12],4,
      'Hırslı bir başsavcı ile milyarder bir fon yöneticisi arasında güç, para ve sadakat üzerine kurulu yüksek riskli bir savaş.',
      'A ruthless U.S. attorney and a billionaire hedge fund king wage a high-stakes battle of power and loyalty.'],
    ['chernobyl','Chernobyl','Chernobyl',2019,9.3,'multi','Mini Dizi,Tarih,Dram','İngiltere','Craig Mazin','HBO',[5],5,
      '1986 Çernobil nükleer felaketini ve dünyayı kurtarmak için hayatlarını feda eden insanların hikâyesini anlatıyor.',
      'The true story of the 1986 nuclear disaster and the people who sacrificed everything to save Europe.'],
    ['blackmirror','Black Mirror','Black Mirror',2011,8.7,'sub','Bilim-Kurgu,Gerilim,Dram','İngiltere','Charlie Brooker','Netflix',[3,3,4],6,
      'Her bölümü ayrı bir hikâye anlatan antoloji dizi, teknolojinin insan doğası üzerindeki karanlık etkilerini inceliyor.',
      'An anthology series exploring the dark side of technology and its effect on human nature.'],
    ['them','Them','Them',2021,7.3,'sub','Korku,Gerilim,Dram','ABD','Little Marvin','Prime Video',[10],6,
      '1950’lerde beyazların yaşadığı bir Los Angeles mahallesine taşınan siyahi bir aile, hem komşularının hem de doğaüstü güçlerin hedefi olur.',
      'A Black family moving to an all-white Los Angeles neighbourhood in the 1950s is terrorised by neighbours and dark forces.'],
    ['crown','The Crown','The Crown',2016,8.6,'sub','Biyografi,Dram,Tarih','İngiltere','Peter Morgan','Netflix',[10,10],7,
      'Kraliçe II. Elizabeth’in hükümdarlığı boyunca yaşanan siyasi çekişmeler ve kraliyet ailesinin özel hayatı.',
      'The political rivalries and private life of the royal family during the reign of Queen Elizabeth II.'],
    ['1899','1899','1899',2022,7.3,'sub','Gizem,Bilim-Kurgu,Tarih','Almanya','Jantje Friese','Netflix',[8],8,
      'Avrupa’dan New York’a giden bir göçmen gemisi, okyanusun ortasında kayıp bir başka gemiyle karşılaşır.',
      'An immigrant ship bound for New York encounters another vessel lost at sea for four months.'],
    ['ahs','American Horror Story','American Horror Story',2011,8.0,'sub','Korku,Gizem','ABD','Ryan Murphy','FX',[12,13],9,
      'Her sezonu farklı bir mekân ve hikâyede geçen korku antolojisi.',
      'A horror anthology where every season tells a new story in a new setting.'],
    ['ozark','Ozark','Ozark',2017,8.5,'multi','Suç,Dram,Gerilim','ABD','Bill Dubuque','Netflix',[10,10],10,
      'Bir finans danışmanı, Meksikalı bir kartel için para aklamak zorunda kalınca ailesini Ozark göllerine taşır.',
      'A financial adviser drags his family to the Ozarks after a money-laundering scheme goes wrong.'],
    ['westworld','Westworld','Westworld',2016,8.5,'multi','Bilim-Kurgu,Western,Gizem','ABD','Jonathan Nolan','HBO',[10,10],11,
      'Ziyaretçilerin her arzusunu yerine getiren yapay zekâlı androidlerin yaşadığı vahşi batı temalı bir parkta işler kontrolden çıkar.',
      'In a Wild West theme park populated by android hosts, the machines begin to question their reality.'],
    ['thestand','The Stand','The Stand',2020,6.0,'sub','Fantastik,Mini Dizi,Dram','ABD','Josh Boone','Paramount+',[9],12,
      'Ölümcül bir salgından sağ kalanlar, iyiliğin ve kötülüğün son savaşında taraf seçmek zorunda kalır.',
      'Survivors of a deadly plague are drawn into an epic battle between good and evil.'],
    ['presumed','Masum Sayılır','Presumed Innocent',2024,7.6,'sub','Suç,Dram,Gizem','ABD','David E. Kelley','Apple TV+',[8],13,
      'Bir savcı, meslektaşının vahşice öldürülmesiyle suçlanınca hem ailesini hem kariyerini korumak için mücadele eder.',
      'A prosecutor fights to keep his family and career after being charged with the murder of a colleague.']
  ];

  // Bölüm görselleri (diğer diziler geniş görseli kullanır)
  const EP_IMG = {
    dahmer: ['e-l1','e-l2','e-l3','t-dahmer1','e-l5','e-l6','ep-s1e3','t-dahmer3','t-dahmer2','e-l1'],
    you: ['d-s2e1','d-s2e2','d-s2e3','d-maybe']
  };

  const BOX = [
    ['dune','Dune Serisi',['dune1','dune2']],
    ['pirates','Karayip Korsanları Serisi',['pirates1','pirates2']],
    ['nolan','Christopher Nolan Seçkisi',['oppenheimer','dunkirk']],
    ['korku','Korku Gecesi Paketi',['romulus','quietplace','it2','abigail']],
    ['villeneuve','Denis Villeneuve Filmleri',['enemy','dune1','dune2']],
    ['yerli','Sinematik Orijinal',['sonvapur','kayipkasaba','bozkir']]
  ];

  const USERS = [
    ['Ayşe K.','av-sophia','Üye'],['Burak T.','av-james','Üye'],['Selin D.','av-sasha','Üye'],['Emre Y.','av-will','Üye'],
    ['Zeynep A.','a-kate','Üye'],['Can B.','av-mark','Üye'],['Deniz Ö.','a-lizamiller','Üye'],['Mert Ç.','a-alexd','Üye'],
    ['Sinematik','a-time','Yönetici']
  ];
  const COMMENTS = [
    ['Görüntü yönetmenliği inanılmaz, her sahne ayrı bir tablo gibi.','The cinematography is incredible, every shot looks like a painting.'],
    ['Müzikleri hâlâ kulağımda. Kesinlikle sinemada izlenmesi gereken bir yapım.','The score is still in my head. Definitely one to see on the big screen.'],
    ['Ortalarda biraz yavaşlıyor ama final her şeye değiyor.','It slows down a bit in the middle, but the ending is worth it.'],
    ['Oyunculuklar çok başarılı, özellikle başrol tek kelimeyle harika.','Great performances, especially the lead — simply brilliant.'],
    ['Sonunda ana karakterin aslında baştan beri her şeyi bildiği ortaya çıkıyor, inanamadım!','At the end it turns out the main character knew everything all along, I couldn’t believe it!',1],
    ['Altyazı zamanlaması çok iyi, emeğinize sağlık.','The subtitle timing is spot on, thanks for the effort.'],
    ['İkinci kez izliyorum, ilkinde kaçırdığım çok detay varmış.','Watching it for the second time, I missed so many details the first time.'],
    ['Beklentim yüksekti, açıkçası tam karşılamadı ama yine de keyifliydi.','My expectations were high; it didn’t fully meet them but it was still enjoyable.']
  ];

  // ---------- yardımcılar ----------
  const split = (s) => s.split(',');
  const films = F.map((a) => ({ type: 'film', id: a[0], t: a[1], o: a[2], y: a[3], imdb: a[4], lang: a[5], g: split(a[6]), c: a[7], d: a[8], dir: a[9], votes: a[10], views: a[11], ago: a[12], desc: a[13], descEn: a[14] }));
  const series = S.map((a) => {
    const s = { type: 'dizi', id: a[0], t: a[1], o: a[2], y: a[3], imdb: a[4], lang: a[5], g: split(a[6]), c: a[7], dir: a[8], net: a[9], ago: a[11], desc: a[12], descEn: a[13], seasons: [] };
    const imgs = EP_IMG[s.id];
    let k = 0, total = a[10].reduce((x, y) => x + y, 0), left = total;
    a[10].forEach((cnt, si) => {
      const eps = [];
      for (let e = 1; e <= cnt; e++) {
        left--;
        eps.push({ n: e, t: e + '. Bölüm', ago: s.ago + left * 7, img: imgs ? imgs[k++ % imgs.length] : 'b-' + s.id });
      }
      s.seasons.push({ n: si + 1, y: a[3] + si, eps: eps });
    });
    s.epCount = total; s.votes = Math.round(a[4] * 40 + total * 9); s.views = Math.round(a[4] * 9000 + total * 700);
    return s;
  });
  const all = films.concat(series);
  // İngilizce arayüzde orijinal adları göster
  if (window.I18N && window.I18N.lang === 'en') all.forEach((x) => { x.tr = x.t; x.t = x.o; });
  const byId = {}; all.forEach((x) => { byId[x.type + ':' + x.id] = x; });
  const boxsets = BOX.map((b) => ({ type: 'seri', id: b[0], t: b[1], items: b[2], y: Math.max.apply(null, b[2].map((i) => byId['film:' + i].y)), imdb: (b[2].reduce((s, i) => s + byId['film:' + i].imdb, 0) / b[2].length).toFixed(1) }));

  // Son bölümler (tüm dizilerden, en yeni önce)
  const episodes = [];
  series.forEach((s) => s.seasons.forEach((se) => se.eps.forEach((e) => episodes.push({ s: s, se: se.n, e: e }))));
  episodes.sort((a, b) => a.e.ago - b.e.ago);

  function hash(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function commentsFor(key) {
    const h = hash(key), n = 2 + (h % 3), out = [];
    for (let i = 0; i < n; i++) {
      const u = USERS[(h + i * 3) % 8], c = COMMENTS[(h + i * 5) % COMMENTS.length];
      const item = { u: u[0], av: u[1], role: u[2], tr: c[0], en: c[1], spoil: !!c[2], ago: (h >> i) % 30 * 60 + 25 + i * 90, kids: [] };
      if (i === 0 && h % 2) item.kids.push({ u: USERS[8][0], av: USERS[8][1], role: USERS[8][2], tr: 'Yorumunuz için teşekkürler, iyi seyirler!', en: 'Thanks for your comment, enjoy the show!', ago: item.ago - 20, kids: [] });
      out.push(item);
    }
    return out;
  }

  return { GENRES, films, series, all, boxsets, episodes, byId, commentsFor, hash,
    get: (type, id) => byId[type + ':' + id] || null };
})();
