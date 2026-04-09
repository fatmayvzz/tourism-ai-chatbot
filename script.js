// ============================================================
//  Akdeniz Seyahat Chatbotu – script.js
//  * API anahtarı varsa OpenAI'ye bağlanır
//  * API anahtarı yoksa zengin yerel veri tabanı kullanılır
// ============================================================

// ─── VERİ TABANI ─────────────────────────────────────────────
const travelData = {
    cities: {
        adana: {
            name: "Adana",
            tagline: "Lezzetin ve tarihin başkenti",
            aliases: ["adana", "cukurova", "çukurova", "seyhan"],
            accentGradient: "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)",
            description: "Türkiye'nin 5. büyük şehri olan Adana; kebabı, köprüsü ve sıcak iklimiyle Çukurova ovasının kalbi. Eski ile yeniyi ustalıkla harmanlayan bu şehir, gastronomi ve kültür tutkunlarına zengin bir deneyim sunar.",
            historicalPlaces: [
                { name: "Taşköprü (Adana Roma Köprüsü)", description: "MS 2. yüzyılda inşa edilen ve bugün hâlâ yayalara açık olan bu köprü, dünyanın kesintisiz kullanımdaki en eski köprülerinden biridir. Seyhan Nehri üzerindeki 21 kemeriyle nefes kesici bir manzara sunar.", period: "MS 2. yüzyıl" },
                { name: "Ulu Camii", description: "Ramazanoğulları tarafından 1541'de inşa ettirilen bu cami, çini süslemeleri, mermer mihrabı ve zarif minaresiyle Adana'nın simgelerinden biridir.", period: "1541" },
                { name: "Varda (Hacıkırı) Köprüsü", description: "Toros Dağları'ndaki derin vadinin üzerinde 172 metre yükseklikte uzanan bu demiryolu köprüsü, 007 James Bond filmi 'Skyfall'da sahne aldı. Çevredeki ormanlar ve kayalık manzarayla fotoğraf cenneti.", period: "1912" },
                { name: "Tepebağ Höyüğü", description: "MÖ 6000'e uzanan Neolitik katmanlarıyla Adana tarihinin en derin belgesi. Kentte yaşam izlerinin 8.000 yıla dayandığını kanıtlayan höyük, ören yeri ve müzeyle ziyaretçiye açıktır.", period: "MÖ 6000" },
                { name: "Adana Büyükşehir Müzesi (Arkeoloji Müzesi)", description: "Hitit, Roma ve Osmanlı dönemlerine ait 30.000'i aşkın eser barındıran bu müze; mozaikler, heykeller ve sikke koleksiyonuyla bölgenin hafızasını saklıyor.", period: "Modern – antik eserler" },
                { name: "Sabancı Merkez Camii", description: "6 minaresiyle Türkiye'nin en büyük camilerinden biri olan yapı, Seyhan Nehri kıyısındaki konumuyla gün batımında büyülü bir siluet oluşturur. Kapasitesi 28.500 kişidir.", period: "1998" }
            ],
            mustSee: [
                "Seyhan Nehri kıyısındaki Atatürk Parkı'nda sabah yürüyüşü yapın; köprü ve cami manzarası muhteşemdir.",
                "Büyük Saat Kulesi çevresindeki tarihi çarşı sokaklarında kaybolun.",
                "Yumurtalık Lagünleri'nde hem denize girin hem flamingo sürülerini izleyin.",
                "Kapıkaya Kanyonu'nda doğa yürüyüşü yapın; kayalık geçitler ve şelale sizi bekliyor.",
                "Pozantı'dan geçen antik İpek Yolu rotasını takip ederek Gülek Boğazı manzarasına ulaşın.",
                "Çukurova Üniversitesi Botanik Bahçesi'nde tropikal bitkileri keşfedin.",
                "Adana'nın geleneksel çarşısı Kazancılar Çarşısı'nda el yapımı bakır ürünleri inceleyin."
            ],
            foods: [
                { name: "Adana Kebabı", description: "Kuzu kıyması, kuyruk yağı ve acı biber harmanıyla hazırlanan şiş kebap; kömür ateşinde pişirilip közlenmiş biberin yanında servis edilir. Adana kebabı, orijinal tarifini coğrafi işaretle korumaktadır." },
                { name: "Şalgam Suyu", description: "Mor havuç, salgam kökü ve tahıl ekşimesiyle fermante edilen bu siyah-bordo içecek, kebabın vazgeçilmez yanı. Acısız ve acılı çeşitleri bulunur." },
                { name: "Bici Bici", description: "Nişastadan yapılan yarı saydam küçük parçalara gül suyu ve şeker eklenip buz kırıklarıyla servis edilen bu geleneksel yaz tatlısı, sıcak Adana günlerinin simgesi." },
                { name: "Analı Kızlı Çorba", description: "Büyük topların 'ana', küçüklerin 'kız' temsil ettiği nohut köfteli, yoğurtlu bu Ramazan çorbası; hem doyurucu hem de nostaljik." },
                { name: "Kışlık Bulgur Pilavı", description: "Domates salçası ve tereyağıyla kavrulup su ile pişirilen iri bulgur pilavı; Adana mutfağının en temel yan lezzeti." },
                { name: "Sütlü Nuriye", description: "İnce tel kadayıf, fıstık dolgusu ve bol sütlü şerbetten oluşan bu tatlı; künefenin sütlü ve daha hafif versiyonu olarak tanımlanabilir." }
            ],
            practicalInfo: {
                bestTime: "Nisan–Haziran ve Eylül–Kasım. Yaz ayları 40°C'yi aşabilir.",
                transport: "Adana Havalimanı, şehir merkezine 4 km uzaklıkta. Mersin ile E-5 ve otoyolla 75 km.",
                tips: ["Kebapçıların büyük çoğunluğu sabah 11'den itibaren açılır, öğle saatlerinde dolup taşar.",
                       "Şalgam'ı fıçıdan taze içmek için eski çarşı meyhane sokağını keşfedin.",
                       "Yumurtalık'a araç kiralamak en pratik seçenek; minibüsler seyrektir."]
            }
        },

        antalya: {
            name: "Antalya",
            tagline: "Turizmde başkent, tarihte derinlik",
            aliases: ["antalya", "kaleiçi", "kaleici"],
            accentGradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
            description: "Türkiye'nin turizm başkenti; antik Roma limanından Akdeniz'e uzanan manzarasıyla, tarihi Kaleiçi sokaklarıyla ve çevresindeki antik kentleriyle yıl boyu ziyaretçi ağırlar. Torosların eteklerinde kurulan bu şehir, deniz-tarih-doğa üçlüsünü eşsiz bir biçimde bir araya getirir.",
            historicalPlaces: [
                { name: "Aspendos Tiyatrosu", description: "MS 155'te inşa edilen bu Roma tiyatrosu, dünyanın en iyi korunmuş antik tiyatrolarından biri. 15.000 kişilik kapasitesi ve akustiği bugün hâlâ opera ve bale festivalleri için kullanılıyor.", period: "MS 155" },
                { name: "Perge Antik Kenti", description: "MÖ 3000'e uzanan tarihiyle bir zamanlar 100.000 nüfuslu bu şehirde sütunlu cadde, stadyum, tiyatro ve hamamları ziyaret edebilirsiniz. Aziz Pavlus'un vaaz verdiği yer olarak da önem taşır.", period: "MÖ 3000 – MS 7. yy" },
                { name: "Side Antik Kenti", description: "Aya Pavlus'un da uğradığı bu liman kenti; Apollon Tapınağı, üç kapılı zafer takı ve plajla iç içe yaşayan antik kalıntılarıyla benzersiz. Büyük çoğunluğu hâlâ kazılmayı bekliyor.", period: "MÖ 7. yüzyıl" },
                { name: "Termessos Antik Kenti", description: "İskender'in almayı başaramadığı bu dağ kenti, 1050 metre rakımda görkemli tiyatrosu ve nekropolüyle UNESCO Dünya Mirası listesine aday. Milli park içinde yer alır.", period: "MÖ 4. yüzyıl" },
                { name: "Kaleiçi", description: "Roma, Bizans, Selçuklu ve Osmanlı katmanlarını bünyesinde taşıyan tarihi sur içi mahalle. Hadrian Kapısı, Kesik Minare ve antik liman bu mahallede.", period: "MS 2. yüzyıl – 19. yy" },
                { name: "Antalya Müzesi", description: "Sarkofajlar, heykeller ve güzel sanatlar koleksiyonuyla Türkiye'nin en zengin müzelerinden biri. 5.000'den fazla eser sergileniyor.", period: "Modern – antik eserler" }
            ],
            mustSee: [
                "Kaleiçi'ndeki yat limanında gün batımında sahil yürüyüşü yapın.",
                "Düden Şelalesi'ni sabah erken ziyaret edin; kalabalık olmadan fotoğraflayabilirsiniz.",
                "Köprülü Kanyon Milli Parkı'nda rafting ve kano yapın.",
                "Çıralı Koyu'nda gece kaplumbağa yumurtlama sezonunu (Haziran–Ağustos) takip edin.",
                "Manavgat Pazarı'nı (Salı günleri) ve şelalesini aynı günde ziyaret edin.",
                "Olimpos Teleferik'le 2365 metre yüksekteki Tahtalı Dağı'na çıkın; deniz-dağ panoraması nefes keser.",
                "Phaselis'te üç koyun arasına kurulu antik kenti gezerek denize girin."
            ],
            foods: [
                { name: "Piyaz", description: "Haşlanmış nohut, kuru soğan, domates, maydanoz ve tahin sosuyla hazırlanan bu salata; Antalya mutfağının simgesi ve kebabın en sevilen yanı. Her yerde tarif aynı değildir, ama asıl Antalya piyazı tahinden vazgeçmez." },
                { name: "Hibeş", description: "Tahin, sarımsak ve limon suyu karıştırılarak yapılan sosun üzerine kırmızı pul biber gezdirilen bu meze; pide ya da lavaşla yenilir." },
                { name: "Tandır Kebabı (Antalya Usulü)", description: "Sabahtan toprak tandıra konan kuzu eti, gece boyunca ağır ateşte pişirilir. Dışı kızgın, içi yumuşacık sonucuyla bölgenin en özgün etli yemeği." },
                { name: "Karides Güveç", description: "Manavgat ve Belek'te yaygın olan bu güveçte iri karideslere domates, biber ve sarımsak eşlik eder; üzeri eritilmiş kaşar peyniriyle kaplanır." },
                { name: "Şevket-i Bostan Yemeği", description: "Yöreye özgü bir deve dikeni türü olan şevket-i bostanın tazeleri, kuzu eti ya da zeytinyağıyla pişirilen bu nadir yemeğe yalnızca ilkbaharda ulaşılabilir." },
                { name: "Portakallı Kadayıf", description: "Antalya'nın bol portakal bahçelerinden ilham alan bu tatlıda tel kadayıf, taze portakal suyu ve kaymakla hazırlanır." }
            ],
            practicalInfo: {
                bestTime: "Nisan–Haziran ve Eylül–Kasım. Temmuz–Ağustos dolup taşar, pahalıdır.",
                transport: "Antalya Havalimanı, Avrupa'nın en yoğun havalimanlarından biri. Şehir içinde tramvay hattı mevcut.",
                tips: ["Aspendos'u öğleden önce ziyaret edin; öğle saatlerinde sıcak bunaltıcı oluyor.",
                       "Kaleiçi'nde kalacaksanız bütçeli butik oteller tarihi evin içinde konaklatıyor.",
                       "Köprülü Kanyon turları genellikle sabah 9'da başlar, önceden rezervasyon yapın."]
            }
        },

        mersin: {
            name: "Mersin",
            tagline: "Gizli koylar ve derin tarih",
            aliases: ["mersin", "icel", "içel", "tarsus", "silifke"],
            accentGradient: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
            description: "Türkiye'nin en büyük limanlarından birini barındıran Mersin; doğal koyları, Tarsus gibi köklü antik kentleri ve dünyanın sayılı kale adalarından Kızkalesi ile eşsiz bir çeşitlilik sunar. Sahil boyunca uzanan bölge, hem deniz tatilcisine hem tarih meraklısına seslenir.",
            historicalPlaces: [
                { name: "Kızkalesi", description: "Denizin ortasındaki yarım adada yükselen bu Ortaçağ kalesi, kıyıdaki Korykos Kalesi ile karşılıklı duruyor. Efsaneye göre bir kral kızını yılandan korumak için buraya kapattırmış. Yazın teknelerle kaleye ulaşmak mümkün.", period: "12. yüzyıl" },
                { name: "Kanlıdivane (Kanyteleis)", description: "22 metre derinliğindeki doğal bir çöküntünün etrafına kurulmuş bu antik kent; tapınak kalıntıları, kabartmalar ve kaya mezarlarıyla büyüleyici bir açık hava müzesi.", period: "Helenistik – Bizans" },
                { name: "Tarsus – Aziz Pavlus'un Şehri", description: "Hristiyanlığın en önemli figürlerinden Aziz Pavlus'un doğduğu şehir. Kleopatra Kapısı, Roma yolu kalıntıları, Ulu Camii ve Şelale ile birlikte tarih, inanç ve doğa iç içe.", period: "MÖ 4000 – günümüz" },
                { name: "Uzuncaburç (Diocaesarea)", description: "Olba Krallığı'nın başkenti olan bu antik kentte 5 katlı devasa kule, Zeus Tapınağı ve dönemin en iyi korunmuş Korint düzenindeki yapıları yer alıyor.", period: "MÖ 3. yüzyıl" },
                { name: "Cennet–Cehennem Obrukları", description: "Limestone zeminin çökmesiyle oluşan bu dev obruklarda Cennet'in dibinde küçük bir şapel, Cehennem'de ise derin ve karanlık bir uçurum yer alıyor. Kanyon yürüyüşleri için ideal.", period: "Doğal – Bizans yapıları" },
                { name: "Soloi-Pompeiopolis", description: "MÖ 7. yüzyılda kurulan liman kentin sütunlu caddesi, tiyatrosu ve mozaikleri günümüze ulaşmış. Kazı çalışmaları sürmektedir.", period: "MÖ 7. yüzyıl" }
            ],
            mustSee: [
                "Narlıkuyu Koyu'nda taze deniz ürünleri yiyin; ızgara balık ve karides için ünlüdür.",
                "Tisan Koyu'nun masmavi suyunda tekne turuna çıkın ya da çadır kurun.",
                "Ayas ve Susanoğlu koylarını araçla ya da tekneyle gezerek gizli plajlara ulaşın.",
                "Tarsus Şelalesi'nin başındaki çay bahçesinde Türk kahvesi için.",
                "Silifke Müzesi'ndeki özgün Roma sikkesi koleksiyonunu görün.",
                "Erdemli Narenciye Festivali'ne (Aralık) katılarak yerel ürünleri tadın.",
                "Karadedeli Yaylası'nda sabah sisini seyredin; deniz manzarasıyla yaylanın buluştuğu nokta."
            ],
            foods: [
                { name: "Tantuni", description: "İnce şeritler halinde doğranan sığır eti, demir sacda kavurulup taze dereotu, domates ve sogan ile lavaşa sarılır. Orijinal tarif yalnızca Mersin'e özgü; diğer şehirlerdeki 'tantuni' bu versiyona yaklaşamaz." },
                { name: "Cezerye", description: "Rendelenmiş havucun şeker ve Hindistan cevizini ile pişirilip kalıba döküldüğü bu geleneksel tatlı; hem ev yapımı hem de yöresel souvenir olarak satılıyor." },
                { name: "Kerebiç", description: "İrmik, un ve tereyağından yapılan, içi ceviz ya da antep fıstığıyla dolu küçük kurabiyeler; üzerine natıf (köpük şekeri) denen beyaz sostan gezdirilir." },
                { name: "Şakşuka", description: "Patlıcan, kabak, biber ve domatesi zeytinyağında önce kızartıp sonra pişiren bu meze; Mersin sofralarının vazgeçilmezi." },
                { name: "Tarsus Külbastısı", description: "Kızgın sacda pişirilen bu köy usulü et yemeğine taze süzme yoğurt ve közlenmiş domates eşlik eder." },
                { name: "İncir Uyutması", description: "Silifke yöresinde hasat edilen kuru incirlerin şekerli sütle yumuşatılıp ceviz ve tarçınla servis edildiği bu tatlı; kışın en çok yapılan ev tatlısı." }
            ],
            practicalInfo: {
                bestTime: "Nisan–Haziran su sıcaklığı mükemmel; Eylül–Ekim kalabalık azalır.",
                transport: "Adana Havalimanı'na 75 km. Mersin-Tarsus-Adana otoyolu (O-21) çok hızlı.",
                tips: ["Tantuni için akşam değil öğle tercih edin; yoğunluğu sabah açılıştan öğleye kadar.",
                       "Kızkalesi'ne tekneler Kizkalesi kasabasından kalkar, 5–10 dakika sürer.",
                       "Cennet–Cehennem'i öğle güneşini geçince gidin; serin ve gölgeli oluyor."]
            }
        },

        hatay: {
            name: "Hatay",
            tagline: "Medeniyetler sofrası",
            aliases: ["hatay", "antakya", "iskenderun", "samandağ", "reyhanlı"],
            accentGradient: "linear-gradient(135deg, #fbd786 0%, #f7797d 100%)",
            description: "İpek Yolu üzerindeki konumuyla onlarca medeniyete ev sahipliği yapan Hatay; Roma mozaikleri, ilk Hristiyan kilisesi, çok kültürlü mutfağı ve sıcakkanlı insanlarıyla Türkiye'nin en özgün şehirlerinden biri. UNESCO Gastronomi Şehri unvanını hak eden bir lezzet başkentidir.",
            historicalPlaces: [
                { name: "St. Pierre Kilisesi (Aziz Petrus Mağara Kilisesi)", description: "MÖ 1. yüzyıldan kalma bu mağara kilise, dünyanın Hz. İsa'nın ölümünden sonra inşa edilen ilk kiliselerinden biri olarak kabul ediliyor. Petrus ve Pavlus burada vaaz vermiş. Her yıl Haziran'da ayin düzenleniyor.", period: "MS 1. yüzyıl" },
                { name: "Antakya Mozaik Müzesi (Hatay Arkeoloji Müzesi)", description: "Roma dönemine ait 1.400 m² yüzey alanını kaplayan mozaiklerle dünyanın en büyük mozaik koleksiyonlarından birini barındırıyor. 35.000'den fazla eser sergileniyor.", period: "Roma dönemi" },
                { name: "Habib-i Neccar Camii", description: "Anadolu'nun ilk camilerinden biri olduğu ileri sürülen bu yapı; Hristiyanlar, Müslümanlar ve Aleviler tarafından ziyaret edilen ortak bir kutsallık mekanı.", period: "7. yüzyıl" },
                { name: "Titus Tüneli", description: "Romalılar tarafından şehri sel felaketinden korumak için kayaya oyulan bu 1.380 metrelik tünel, antik dünyanın en büyük mühendislik projelerinden biri sayılıyor.", period: "MS 1.–2. yüzyıl" },
                { name: "Beşikli Mağara Nekropolü", description: "Dağ yamacına oyulmuş yüzlerce kaya mezarından oluşan bu nekropol, Antakya'nın kuzeydoğusunda; gün batımında silueti müthiş.", period: "Helenistik – Roma" },
                { name: "Vakıflı Köyü", description: "Türkiye'nin tek Ermeni köyü; özgün mimari, ev yapımı reçeller ve Ermenice konuşan son nesille yaşayan bir kültür mirası.", period: "19.–20. yüzyıl" }
            ],
            mustSee: [
                "Uzun Çarşı'da (Antakya Çarşısı) baharat ve sabun dükkanlarını gezerek alışveriş yapın.",
                "Harbiye (Daphne) Şelaleleri'nin serin gölgesinde defne ağaçları arasında yürüyüş yapın.",
                "Samandağ sahilinde çamur banyosu yapın; mineralce zengin çamur cilde iyi geliyor.",
                "Ören'deki (Seleucia Pieria) antik liman kazısını ve Titus Tüneli'ni aynı günde görün.",
                "Bazı evlere konuk eden mahalle sofraları için yerel turları araştırın.",
                "İskenderun'dan Belen Geçidi'ni aşarak Nur Dağları'ndaki yaylaları keşfedin.",
                "Yayladağı'nda Türk-Suriyeli sınır hattı boyunca uzanan zeytin bahçelerini fotoğraflayın."
            ],
            foods: [
                { name: "Oruk (İçli Köfte)", description: "Bulgur kabuğunun içine kıyma, ceviz ve baharatla hazırlanan iç harç doldurularak şekillendirilen bu lezzet; haşlanmış veya kızartılmış versiyonlarıyla servis edilir." },
                { name: "Künefe", description: "Hatay'ın simgesi olan bu tatlı; ince tel kadayıf, tuzsuz urfa peyniri ve şerbetten oluşur. Şırdan (küçük tel kadayıf tavaları) üzerinde pişirilip fıstıkla süslenir. Antakya künefesi en özgün versiyonu." },
                { name: "Tepsi Kebabı", description: "Kıyma, soğan ve domatesi büyük tepsilerde fırında pişiren bu kebap; Hatay düğünlerinin olmazsa olmazı. Antep fıstığıyla tatlandırılır." },
                { name: "Humus", description: "Hatay usulü humusun sırrı taze haşlanmış nohut, bol tahin ve limon. Genellikle sıcak servis edilip üzerine tereyağı ve kırmızı biber gezdirilir." },
                { name: "Katıklı Ekmek (Açma)", description: "İçine siyah zeytin, peynir ya da kekik katılarak pişirilen bu ekmek; sabah kahvaltısının vazgeçilmezi." },
                { name: "Sübyeli Börek", description: "Antakya'ya özgü bu böreğin hamuruna süt ve yoğurt karıştırılır; peynirli ya da patatesli iç harcı vardır. Fırından çıkar çıkmaz yenilmesi öneriliyor." },
                { name: "Çökelek Salatası", description: "Kurutulmuş yoğurttan elde edilen çökeleğe isot (Urfa biberi), domates ve yeşil soğan katılan bu salata; her öğünün başlangıcı." }
            ],
            practicalInfo: {
                bestTime: "Ekim–Nisan. Yaz sıcak ve nemli; Şubat-Mart narenciye hasatı dönemi.",
                transport: "Hatay Havalimanı, Antakya'ya 25 km. İskenderun'dan dolmuş bağlantısı kolay.",
                tips: ["Uzun Çarşı sabah 8'den itibaren açılır; öğleden sonra kalabalık artar.",
                       "Harbiye Şelalesi'ne gitmek için midibüs ya da taksi kullanın.",
                       "Künefe için Antakya merkezdeki köklü ustalar en iyi seçenek; turistik restoranlardan kaçının."]
            }
        },

        burdur: {
            name: "Burdur",
            tagline: "Göller yöresinin sessiz hazinesi",
            aliases: ["burdur", "bucak", "tefenni", "yeşilova"],
            accentGradient: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
            description: "Göller Yöresi'nin merkezindeki Burdur; turkuaz Salda Gölü, Mars'a benzetilen kırmızı-beyaz toprak yapısı, dünyanın en iyi korunmuş Roma kentlerinden Sagalassos ve tuz gölü gibi kuş cennetiyle sürdürülebilir turizmin yükselen yıldızı.",
            historicalPlaces: [
                { name: "Sagalassos Antik Kenti", description: "Ağlasun yakınlarındaki bu görkemli antik kentte Roma dönemine ait nymhaeum (çeşme), tiyatro, agora ve Zeus Tapınağı bulunuyor. Leuven Üniversitesi ekibinin 30 yılı aşkın kazıları sayesinde mükemmel bir koruma düzeyine erişildi.", period: "MÖ 3. yüzyıl – MS 13. yüzyıl" },
                { name: "Kibyra Antik Kenti (Gölhisar)", description: "Gladyatör okulu (ludus magnus), büyük stadyum ve Odeonu ile ünlü bu kent, dört dilli (Kibyra Dili, Lidyaca, Solimce, Pisidya Dili) kitabeleriyle de dilbilim tarihi açısından önem taşıyor.", period: "MÖ 3. yüzyıl" },
                { name: "Kremna Antik Kenti", description: "Toros eteklerinde 1400 metre yükseklikte konumlanan bu küçük kent, kaya altarları ve cephe süslemeleriyle keşfedilmeyi bekliyor.", period: "MS 1.–3. yüzyıl" },
                { name: "Burdur Arkeoloji Müzesi", description: "Hacılar Höyüğü'nden çıkarılan MÖ 6000'e ait figürinler başta olmak üzere Pisidya bölgesinin ana eserlerini barındırır.", period: "Modern – MÖ 6000'den" },
                { name: "Hacılar Höyüğü", description: "MÖ 7000–5500 yıllarına tarihlenen bu höyük, Anadolu Neolitik döneminin en önemli merkezlerinden; yerleşim katları sistematik olarak kazılmıştır.", period: "MÖ 7000" }
            ],
            mustSee: [
                "Salda Gölü'nün beyaz magnezit kumullarında yürüyün; 'Türkiye'nin Maldivleri' olarak anılır.",
                "Sagalassos'u şafakta ziyaret edin; sabah sisi arasındaki tiyatro manzarası unutulmaz.",
                "İnsuyu Mağarası'nın yeraltı göllerini keşfedin; mağara içinde yüzme imkânı var.",
                "Burdur Gölü kıyısında flamingoları izleyin (Temmuz–Ağustos en yoğun dönem).",
                "Gölhisar Gölü'nde kano veya kürek çekin; etraf kaya oluşumlarıyla çevrili.",
                "Tefenni'nin kireçtaşı platosunda günbatımı yürüyüşü yapın.",
                "Düzbel Yaylası'nda tarhana ve peynir tadın; köylüler kendi ürettiklerini satıyor."
            ],
            foods: [
                { name: "Burdur Şiş Kebabı", description: "Dağ keçisi ya da kuzu etinin büyük parçaları meşe kömürü ateşinde uzun süre pişirilir; etin suyunu içine çekip dışını kızartması için acele edilmez." },
                { name: "Ceviz Ezmesi", description: "Kavrulmuş cevizin nar ekşisi ve pekmezle dövülerek hazırlandığı bu ezme; ekmek, tost veya kahvaltı tabağıyla sunulur." },
                { name: "Burdur Muhallebisi", description: "Sakız ve gül suyu aromasıyla hazırlanan bu hafif sütlü tatlı; üzerine dövme fıstık serpiştirilerek soğuk servis edilir." },
                { name: "Keşkek", description: "Buğdayın dövülerek kuzu etiyle uzun saatler pişirildiği bu yoğun lezzet; düğün ve bayram sofralarının baş yemeği." },
                { name: "Sini Böreği", description: "Yağlı yufkadan hazırlanan, üstü hafif çıtır bırakılan bu tepsi böreği; peynirli ya da kıymalı çeşitleri bulunur." }
            ],
            practicalInfo: {
                bestTime: "Mayıs–Eylül. Salda Gölü Temmuz–Ağustos dolup taşar; Haziran daha sakin.",
                transport: "Isparta Havalimanı en yakın (45 km). Burdur, Isparta ve Antalya arasında otobüs bağlantısı var.",
                tips: ["Sagalassos yokuşlu; rahat yürüyüş ayakkabısı şart.",
                       "Salda'ya sabah 08:00–10:00 arasında gelin; öğle saatleri otopark tıkanıyor.",
                       "Mağara içi serin (13°C); üst giysi bulundurun."]
            }
        },

        isparta: {
            name: "Isparta",
            tagline: "Gül bahçelerinin şehri",
            aliases: ["isparta", "ısparta", "eğirdir", "egirdir", "yalvac", "yalvaç"],
            accentGradient: "linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)",
            description: "Her yıl Haziran'da pembeleşen gül bahçeleri, güneşi yansıtan Eğirdir Gölü ve Pisidia'nın antik başkenti Antiocheia ile Isparta; gönül dinginliğini arayanların durağı. Türkiye'nin gül yağı üretiminin yüzde 60'ından fazlasını tek başına karşılıyor.",
            historicalPlaces: [
                { name: "Pisidia Antiocheia (Yalvaç)", description: "Augustus döneminde 'Kutsal Kolon' anıtıyla inşa edilen bu kent, Aziz Pavlus'un ilk vaazlarını verdiği yerlerden biri. Tapınak, cardo maximus ve kilise kalıntıları etkileyici.", period: "MS 1. yüzyıl" },
                { name: "Eğirdir Kalesi", description: "Eğirdir Gölü'nü gözleyen yarımada üzerindeki bu kale; Lidyalılar, Persler, Selevkoslar ve Selçuklular tarafından sırasıyla kullanılmış.", period: "MÖ 6. yüzyıl – Selçuklu" },
                { name: "Kremna Antik Kenti", description: "Burdur sınırına yakın Pisidya'nın yüksek dağlarında yer alan bu kent; kaya mezarları, sunak altarları ve müzik festivalleriyle dikkat çekiyor.", period: "MÖ 3. yüzyıl" },
                { name: "Sütçüler Pamphylian Vadisi", description: "Köprü Çayı üzerinde 14 metrelik tünel ve şelale içeriyor; vadideki kaya resimleri MÖ 2000'e tarihleniyor.", period: "MÖ 2000" }
            ],
            mustSee: [
                "Gülcülük (Kuyucak Köyü) gül hasadına (Mayıs–Haziran) katılarak gül toplayın.",
                "Eğirdir Gölü'nde bisiklet ya da kano kiralayın; gölün güney kıyısı çok sakindir.",
                "Davraz Dağı'na teleferikle çıkın; kış mevsiminde kayak, yazın panorama.",
                "Kovada Gölü Milli Parkı'nda nehir yürüyüşü yapın; su iltifatı çok tatlı.",
                "Yazılı Kanyon'daki doğal havuzlarda serin tutun.",
                "Yalvaç Müzesi'ni ziyaret ettikten sonra Pisidia Antiocheia'yı gün batımı ışığında gezin.",
                "Gülistan Çiftliği'nde gül yağı destilasyonunu yerinde izleyin."
            ],
            foods: [
                { name: "Kabune Pilavı", description: "Düğünlerde sunulan bu pilav; uzun taneli pirincin kemik suyu ve kızarmış bademle pişirilmesiyle hazırlanır. Isparta düğünlerine özgü gelenek." },
                { name: "Gül Reçeli", description: "Haziran hasadının taze yapraklarından yapılan bu reçel; rengi ve aromasıyla sofralarda ayrıcalıklı yer. Ev yapımı olanlar çarşı ürünlerine fark atar." },
                { name: "Fırın Kebabı", description: "Sabahın erken saatlerinde odun fırınına konan kuzu but, saatlerce ağır ağır pişirilir. Özellikle pazar sabahları Eğirdir ve Yalvaç'taki fırınlarda satılır." },
                { name: "Isparta Mücendere (Pekmezli Helva)", description: "Tahini, pekmez ve unla hazırlanan katı helva; kuruyemiş dükkanlarında blok halinde satılıyor." },
                { name: "Dövme Çorbası", description: "Dövme buğday, nohut ve et suyuyla pişen bu kalın çorba; soğuk kış gecelerinin en sıcak yanıtı." }
            ],
            practicalInfo: {
                bestTime: "Mayıs–Haziran (gül hasadı); Temmuz–Ağustos (göl), Aralık–Mart (kayak).",
                transport: "Isparta Süleyman Demirel Havalimanı şehre 40 km. Antalya'dan 2.5 saat otobüs.",
                tips: ["Gül hasatı sabah 05:00–09:00 arası yapılır; köye geç kalmayın.",
                       "Eğirdir Gölü çevresinde günlük bisiklet kiralamaları çok uygun fiyatlı.",
                       "Kovada için rehberli yürüyüş önerilir; akarsu geçişleri bilinmeyenler için karmaşık."]
            }
        },

        kahramanmaras: {
            name: "Kahramanmaraş",
            tagline: "Dondurma ve Torosların şehri",
            aliases: ["kahramanmaraş", "kahramanmaras", "maraş", "maras", "dulkadiroğlu"],
            accentGradient: "linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)",
            description: "Torosların girişindeki bu şehir; dünyaca ünlü uzayan dondurmasıyla, zengin tarihiyle ve kışın kayak imkânıyla çok yönlü bir destinasyon. Dondurma turizmi yanı sıra Yedikuyular'da kış sporları ve Döngel Mağarası'ndaki serin doğayla öne çıkıyor.",
            historicalPlaces: [
                { name: "Kahramanmaraş Kalesi", description: "İlk yapımı MÖ 2. binyıla dayanan, ardından Hititler, Asurlar, Persler ve Osmanlılar tarafından güçlendirilen bu kale; şehir panoraması için de ziyaret edilmeye değer.", period: "MÖ 2. binyıl – Osmanlı" },
                { name: "Germanicia Mozaikleri (Dulkadiroğlu Müzesi)", description: "Çevre köylerde keşfedilen Roma villalarına ait olağanüstü ayrıntılı yer mozaikleri; figür kalitesiyle Türkiye'nin en iyi örnekleri arasında yer alıyor.", period: "MS 2.–4. yüzyıl" },
                { name: "Taşhan (Dulkadiroğlu Hanı)", description: "17. yüzyıldan kalma ticaret hanı; bugün sergilere, el sanatları atölyelerine ve kültürel etkinliklere ev sahipliği yapıyor.", period: "17. yüzyıl" },
                { name: "Aslantepe Höyüğü (Malatya yakını)", description: "MÖ 4. binyıla uzanan Aslantepe, Demir Çağı sarayı ve ahşap mimari kalıntılarıyla önem taşıyor; bölgeyi anlamak için ziyaret önerilir.", period: "MÖ 4. binyıl" },
                { name: "Eshabı Kehf (Ashab-ı Kehf) Külliyesi", description: "Kuran'da bahsedilen 'Yedi Uyurlar' efsanesiyle özdeşleşmiş bu inanç mekanı; yüzlerce yıldır hac ziyareti görüyor.", period: "Bizans – Osmanlı" }
            ],
            mustSee: [
                "Uzunoluk Caddesi'ndeki dondurma ustalarının gösterisini izleyin; uzayan dondurmayla şaka yaparlar.",
                "Yedikuyular Kayak Merkezi'nde (1.800–2.450 m) kış sezonunu değerlendirin.",
                "Kapıçam Tabiat Parkı'nda çam ormanları içinde piknik yapın; gölcükler fotoğraf için harika.",
                "Döngel Mağarası'nda 8°C serin sularda yüzün; mağara içi göl oldukça büyük.",
                "Menzelet Baraj Gölü'nde tekneli gezinti yapın; Torosların arasındaki manzara nefes kesiyor.",
                "Düziçi Boğazı'ndaki yalıyar (yalçın kayalık) boyunca yürüyüş rotası izleyin.",
                "Maraş Çarşısı'nda tarhana ve isot satın alın; her ikisi de en kaliteli şekilde burada bulunur."
            ],
            foods: [
                { name: "Maraş Dondurması", description: "Keçi sütü ve salep kullanılarak yapılan bu dondurma; uzayıp gerilme ve çigneme özelliğiyle tüm dünyada tanınıyor. Uzunoluk Caddesi'ndeki köklü ustalar tarihin en saf versiyonunu sunuyor." },
                { name: "Maraş Tarhanası", description: "Çökelek peyniri, yoğurt, domates ve kırmızı biberle hazırlanıp kurutulan tarhana; Türkiye'nin en lezzetli tarhana versiyonlarından biri. Ev yapımı hediyelik olarak da popüler." },
                { name: "Maraş Biberi (İsot)", description: "Yavaş ateşte kurutulan bu koyu bordo biberin kendine özgü duman tadı ve hafif acısı var; Adana ve Urfa mutfaklarında da kullanılıyor." },
                { name: "Paça Çorbası", description: "Koyun paçasının sarımsaklı et suyuyla uzun süre kaynatıldığı bu çorba; gece yarısı sonrası yenilir ve nekahet dönemi için de önerilir." },
                { name: "Harput Köftesi", description: "Fıstıklı iç harcıyla yuvarlak biçimde şekillendirilen bu köfte; domates sosunda pişirilip üzerine tereyağı gezdirilir." }
            ],
            practicalInfo: {
                bestTime: "Aralık–Mart kayak için; Nisan–Mayıs doğa yürüyüşü için.",
                transport: "Kahramanmaraş Havalimanı şehre 15 km. İstanbul ve Ankara'dan günlük direkt sefer.",
                tips: ["Dondurma için kalabalık saatleri (öğle ve 17:00–19:00) atlayın.",
                       "Yedikuyular'a özel araç ya da günübirlik tur ile gidilmesi önerilir.",
                       "Kapıçam'ın piknik alanları hafta sonları dolup taşar; hafta içi tercih edin."]
            }
        },

        osmaniye: {
            name: "Osmaniye",
            tagline: "Torosların geçit şehri",
            aliases: ["osmaniye", "kadirli", "düziçi", "duziçi"],
            accentGradient: "linear-gradient(135deg, #36d1dc 0%, #5b86e5 100%)",
            description: "Toroslar ile Çukurova ovasının buluştuğu noktadaki Osmaniye; Hitit kabartmaları, Roma yolları ve Zorkun Yaylası'nın serin iklimiyle hem tarih hem doğa tutkunlarını çekiyor. Bölgenin en az kalabalık ama en verimli destinasyonlarından biri.",
            historicalPlaces: [
                { name: "Karatepe-Aslantaş Açık Hava Müzesi", description: "MÖ 8. yüzyıldan kalma Hititçe ve Fenike yazıtlı aslan kapıları, savaş ve avcılık sahnelerini gösteren kabartmalarıyla bu açık hava müzesi; Hiyeroglif Hititçenin çözülmesine de katkı sağlamış önemli bir site.", period: "MÖ 8. yüzyıl" },
                { name: "Kastabala Antik Kenti", description: "Pyramos Nehri (Ceyhan) kıyısındaki bu kentte 'kutsal yol' üzerinde yürürken mevsimlere göre ısınan veya soğuyan bazalt taşların gizemini yaşayabilirsiniz.", period: "MÖ 5. yüzyıl – Roma" },
                { name: "Toprakkale Kalesi", description: "İskenderun Körfezi'ni ve Çukurova'yı denetleyen stratejik konumuyla Orta Çağ'ın en önemli Ermeni kalelerinden biri; bazalt bloklardan inşa edilmiş.", period: "Haçlı-Ermeni dönemi, 11.–13. yy" },
                { name: "Hemite (Hierapolis Kastabala) Vadisi", description: "Derin vadinin içinde Roma köprüsü kalıntıları, nekropol ve nehir kıyısındaki antik yapılar var; yöre halkı 'kayalık amfitiyatro' olarak biliyor.", period: "Roma dönemi" }
            ],
            mustSee: [
                "Karatepe'yi sabah açılışında (08:30) girin; ışık açısı kabartmaları mükemmel aydınlatıyor.",
                "Zorkun Yaylası'nda (1.600 m) serinleyin; yayla evi kiralamak mümkün.",
                "Sabun Çayı'nda rafting (Mayıs–Temmuz) deneyin; nehir henüz keşfedilmemiş sayılır.",
                "Aslantaş Barajı'nda motorbot turuna çıkın; etraf ormanla çevrili.",
                "Hamidiye Köprüsü'nden Ceyhan Nehri manzarasını izleyin.",
                "Düziçi Çarşısı'nda Osmanlı dönemi çeşmeleri ve konaklarını keşfedin.",
                "Hemite Vadisi'ni günbatımı renkleriyle fotoğraflayın."
            ],
            foods: [
                { name: "Etli Kömbe", description: "Bayramlarda ve özel günlerde yapılan bu börek; kat kat yufkanın arasına baharatlı kıyma koyularak sacda ya da tandırda pişirilir." },
                { name: "Topalak Çorbası", description: "Nohut, et ve küçük buğday köftelerinden yapılan bu doyurucu çorba; kış sofralarının baş yemeği." },
                { name: "Sarıburma Tatlısı", description: "Cevizli dolguyu sararak spiral biçim verilen ince hamur; şerbetle ıslatılarak servis edilir." },
                { name: "Kadayıflı Sucuk", description: "Bölgeye özgü bu tatlıda ince kadayıf cevizle doldurularak kızartılıp üstüne koyu şeker şerbeti gezdirilir." },
                { name: "Çakıl Böreği", description: "Küçük yuvarlak biçimde kesilen yufkalar; peynirli ya da otlu iç harçla hazırlanıp sacda pişirilir." }
            ],
            practicalInfo: {
                bestTime: "Nisan–Haziran ve Eylül–Kasım. Zorkun Yaylası Temmuz-Ağustos serindir.",
                transport: "Adana Havalimanı 90 km. Osmaniye'ye otobüsle Adana'dan 1.5 saatte ulaşılır.",
                tips: ["Karatepe girişi için bilet önceden satın alın; grup turlarda yer kalmıyor.",
                       "Zorkun'a 4x4 ya da yüksek araç ile gitmeniz önerilir; yol dar ve engebeli.",
                       "Rafting için Mayıs sonunu tercih edin; kar suları maksimum debi sağlıyor."]
            }
        }
    },

    generalInfo: {
        tips: [
            "Akdeniz'i ziyaret için en ideal dönemler ilkbahar (Nisan–Haziran) ve sonbahardır (Eylül–Kasım).",
            "Yazın iç kesimlerde sıcaklık 40°C'yi aşabilir; güneş kremi, şapka ve bol su şart.",
            "Sahil beldelerinde minibüs ve dolmuş ağları yaygın; kasabadan kasabaya uygun fiyatlı ulaşım sağlanır.",
            "Yerel pazarlarda (çarşamba, cumartesi günleri sık rastlanır) nakit bulundurmak faydalıdır.",
            "Balık ve deniz ürünleri sahil şehirlerinde çok tazedir; 'balıkçı lokantası' tabelasına dikkat edin.",
            "Göller Yöresi'nde (Burdur ve Isparta) geceye kadar serin kalabilir; katmanlı giyinin.",
            "Antik kentleri öğleden önce gezerek sıcağı dağ ya da göl kenarında geçirmek ideal bir günlük plan oluşturur.",
            "Hatay ve Adana için en az iki gün ayırın; yemek kültürleri başlı başına bir deneyim.",
            "Her şehrin kendine özgü gece hayatı vardır: Antalya marina, Mersin sahil yürüyüş yolu, Adana çay bahçeleri."
        ],
        transportation: [
            "Antalya, Adana ve Hatay'a İstanbul ve Ankara'dan direkt uçuşlar günlük kalkıyor.",
            "Isparta Süleyman Demirel Havalimanı, Burdur ve Eğirdir için en yakın hava bağlantı noktası.",
            "Şehirler arası otobüs ağı iyi gelişmiş; Adana–Mersin–Hatay koridoru her saat sefer sunuyor.",
            "Kıyı boyunca araç kiralamak esneklik sağlar; ancak Temmuz–Ağustos'ta araç kıtlığı yaşanabilir.",
            "Tren: Adana–Mersin arası bölgesel tren çok ucuz ve konforlu.",
            "Kahramanmaraş Havalimanı'na İstanbul ve Ankara'dan günlük sefer mevcut.",
            "Osmaniye, Adana Havalimanı'na yaklaşık 90 dakika mesafede; ortak trafik planlaması yapılabilir."
        ],
        routeSuggestions: [
            { title: "3 Günlük Sahil Rotası", route: "Adana (1 gece) → Mersin Kızkalesi (1 gece) → Antalya Kaleiçi (1 gece)" },
            { title: "Tarih ve Antik Kentler (4 Gün)", route: "Hatay St. Pierre (1 gün) → Adana Taşköprü (yarım gün) → Mersin Kanlıdivane (1 gün) → Antalya Aspendos–Perge (1 gün)" },
            { title: "Göller ve Doğa (3 Gün)", route: "Isparta Eğirdir Gölü (1 gece) → Burdur Salda Gölü (1 gün) → Burdur Sagalassos (1 gün)" },
            { title: "Hafta Sonu Kaçamağı", route: "Kahramanmaraş Dondurma + Kapıçam (1 gün) → Osmaniye Karatepe (1 gün)" }
        ]
    }
};

const CITY_ORDER = ['adana', 'antalya', 'burdur', 'hatay', 'isparta', 'mersin', 'kahramanmaras', 'osmaniye'];

// ─── CHATBOT SINIFI ───────────────────────────────────────────
class TravelChatbot {
    constructor() {
        this.apiKey = null;        // Kullanıcının girdiği anahtar
        this.apiModel = 'gpt-4o'; // Kullanılacak model
        this.lastSentAt = 0;
        this.MIN_INTERVAL = 2000; // ms – iki mesaj arası minimum süre

        this.initElements();
        this.bindEvents();
        this.loadSavedApiKey();
        this.updateApiStatusBar();
    }

    // ── Elemanlara erişim ──────────────────────────────────────
    initElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput  = document.getElementById('messageInput');
        this.sendButton    = document.getElementById('sendButton');
        this.quickActionsContainer   = document.getElementById('quickActions');
        this.citySuggestionsContainer = document.getElementById('citySuggestions');

        // Ayarlar sekmesi
        this.apiKeyInput          = document.getElementById('apiKeyInput');
        this.saveApiKeyButton     = document.getElementById('saveApiKey');
        this.clearApiKeyButton    = document.getElementById('clearApiKey');
        this.testApiButton        = document.getElementById('testApiConnection');
        this.toggleVisibilityBtn  = document.getElementById('toggleApiKeyVisibility');
        this.apiStatus            = document.getElementById('apiStatus');
        this.apiKeySource         = document.getElementById('apiKeySource');
        this.apiKeyStatusEl       = document.getElementById('apiKeyStatus');
        this.apiTestResults       = document.getElementById('apiTestResults');
        this.testStatus           = document.getElementById('testStatus');
        this.testResponseTime     = document.getElementById('testResponseTime');
        this.testHttpCode         = document.getElementById('testHttpCode');
        this.testDetail           = document.getElementById('testDetail');
        this.rateLimitWarning     = document.getElementById('rateLimitWarning');
        this.closeRateLimitWarning = document.getElementById('closeRateLimitWarning');

        // Tab sistemi
        this.tabButtons  = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');

        this.renderQuickActions();
        this.renderCityCards();
    }

    // ── LocalStorage'dan API anahtarını yükle ──────────────────
    loadSavedApiKey() {
        const stored = localStorage.getItem('openai_api_key');
        if (stored && stored.startsWith('sk-')) {
            this.apiKey = stored;
            if (this.apiKeyInput) this.apiKeyInput.value = stored;
            this.setKeyInfo('LocalStorage', 'Aktif');
        } else {
            this.setKeyInfo('Yok', 'Ayarlanmadı');
        }
    }

    setKeyInfo(source, status) {
        if (this.apiKeySource)    this.apiKeySource.textContent = source;
        if (this.apiKeyStatusEl)  this.apiKeyStatusEl.textContent = status;
        const active = status === 'Aktif';
        if (this.apiKeySource)   this.apiKeySource.className   = `info-value ${active ? 'active' : 'inactive'}`;
        if (this.apiKeyStatusEl) this.apiKeyStatusEl.className = `info-value ${active ? 'active' : 'inactive'}`;
    }

    updateApiStatusBar() {
        if (!this.apiStatus) return;
        if (this.apiKey) {
            this.apiStatus.textContent = '🤖 GPT AI aktif – Gelişmiş yanıtlar alınıyor';
            this.apiStatus.className = 'status-text connected';
        } else {
            this.apiStatus.textContent = '📚 Yerel veri modu – Tüm temel özellikler çalışıyor';
            this.apiStatus.className = 'status-text';
        }
    }

    // ── Hızlı butonlar ────────────────────────────────────────
    renderQuickActions() {
        if (!this.quickActionsContainer) return;
        const frag = document.createDocumentFragment();

        this.orderedCityKeys().forEach(key => {
            const city = travelData.cities[key];
            const btn = this.makeBtn('quick-btn', `${city.name} hakkında bilgi ver`, city.name);
            frag.appendChild(btn);
        });

        [
            { label: 'Tarihi Yerler', query: 'Akdeniz bölgesinin önemli tarihi yerleri' },
            { label: 'Yerel Lezzetler', query: 'Akdeniz mutfağının en meşhur yemekleri' },
            { label: 'Rota Önerisi', query: 'Akdeniz için 3 günlük rota öner' },
            { label: 'Pratik Bilgiler', query: 'Akdeniz seyahati için pratik ipuçları' }
        ].forEach(item => {
            const btn = this.makeBtn('quick-btn general', item.query, item.label);
            frag.appendChild(btn);
        });

        this.quickActionsContainer.innerHTML = '';
        this.quickActionsContainer.appendChild(frag);
    }

    makeBtn(cls, query, label) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cls;
        btn.dataset.query = query;
        btn.textContent = label;
        btn.addEventListener('click', () => this.attemptSend(query));
        return btn;
    }

    // ── Şehir kartları ────────────────────────────────────────
    renderCityCards() {
        if (!this.citySuggestionsContainer) return;
        const frag = document.createDocumentFragment();

        this.orderedCityKeys().forEach(key => {
            const city = travelData.cities[key];
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'city-card';
            card.dataset.query = `${city.name} için detaylı gezi planı öner`;
            card.style.backgroundImage = city.accentGradient;
            card.setAttribute('aria-label', `${city.name} için öneri al`);
            card.innerHTML = `
                <div class="city-card-content">
                    <div class="city-card-header">
                        <span class="city-name">${city.name}</span>
                        ${city.tagline ? `<span class="city-tag">${city.tagline}</span>` : ''}
                    </div>
                    <div class="city-card-meta">
                        <span class="city-chip"><i class="fas fa-location-dot"></i>${city.mustSee[0].substring(0, 35)}…</span>
                        <span class="city-chip"><i class="fas fa-utensils"></i>${city.foods[0].name}</span>
                    </div>
                </div>`;
            card.addEventListener('click', () => this.attemptSend(card.dataset.query));
            frag.appendChild(card);
        });

        this.citySuggestionsContainer.innerHTML = '';
        this.citySuggestionsContainer.appendChild(frag);
    }

    // ── Yardımcılar ───────────────────────────────────────────
    orderedCityKeys() {
        const all = Object.keys(travelData.cities);
        return [...CITY_ORDER.filter(k => all.includes(k)), ...all.filter(k => !CITY_ORDER.includes(k))];
    }

    normalize(text = '') {
        return text.toLowerCase()
            .replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ı/g,'i')
            .replace(/ç/g,'c').replace(/ö/g,'o').replace(/ü/g,'u')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
    }

    // ── Olay bağlama ──────────────────────────────────────────
    bindEvents() {
        this.sendButton.addEventListener('click', () => this.attemptSend());
        this.messageInput.addEventListener('keypress', e => {
            if (e.key === 'Enter') { e.preventDefault(); this.attemptSend(); }
        });

        if (this.saveApiKeyButton)       this.saveApiKeyButton.addEventListener('click', () => this.saveApiKey());
        if (this.clearApiKeyButton)      this.clearApiKeyButton.addEventListener('click', () => this.clearApiKey());
        if (this.testApiButton)          this.testApiButton.addEventListener('click', () => this.runApiTest());
        if (this.toggleVisibilityBtn)    this.toggleVisibilityBtn.addEventListener('click', () => this.toggleKeyVisibility());
        if (this.closeRateLimitWarning)  this.closeRateLimitWarning.addEventListener('click', () => {
            this.rateLimitWarning.style.display = 'none';
        });

        this.tabButtons.forEach(btn => btn.addEventListener('click', e => {
            this.switchTab(e.currentTarget.dataset.tab);
        }));
    }

    switchTab(name) {
        this.tabButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === name));
        this.tabContents.forEach(c => c.classList.toggle('active', c.id === `${name}Tab`));
    }

    toggleKeyVisibility() {
        const inp  = this.apiKeyInput;
        const icon = this.toggleVisibilityBtn.querySelector('i');
        if (inp.type === 'password') { inp.type = 'text';     icon.className = 'fas fa-eye-slash'; }
        else                         { inp.type = 'password'; icon.className = 'fas fa-eye'; }
    }

    // ── API anahtarı kaydet / sil ─────────────────────────────
    saveApiKey() {
        const key = (this.apiKeyInput.value || '').trim();
        if (!key)               return this.showStatus('API anahtarı boş olamaz!', 'error');
        if (!key.startsWith('sk-')) return this.showStatus("Geçersiz format; 'sk-' ile başlamalı.", 'error');
        if (key.length < 30)    return this.showStatus('Anahtar çok kısa!', 'error');

        this.apiKey = key;
        localStorage.setItem('openai_api_key', key);
        this.setKeyInfo('LocalStorage', 'Aktif');
        this.updateApiStatusBar();
        this.showStatus('✓ API anahtarı kaydedildi! Bağlantı test ediliyor…', 'connected');

        // Otomatik bağlantı testi
        setTimeout(() => this.runApiTest(), 400);
    }

    clearApiKey() {
        if (!confirm('API anahtarını silmek istediğinizden emin misiniz?\nYerel veri moduna geçilecek.')) return;
        localStorage.removeItem('openai_api_key');
        this.apiKey = null;
        if (this.apiKeyInput) this.apiKeyInput.value = '';
        this.setKeyInfo('Yok', 'Ayarlanmadı');
        this.updateApiStatusBar();
        this.showStatus('Anahtar silindi. Yerel veri modu aktif.', 'default');
    }

    showStatus(msg, type = 'default') {
        if (!this.apiStatus) return;
        this.apiStatus.textContent = msg;
        this.apiStatus.className = `status-text ${type}`;
    }

    // ── Mesaj gönderme ────────────────────────────────────────
    attemptSend(prefill = null) {
        if (prefill) this.messageInput.value = prefill;
        const now = Date.now();
        const wait = this.MIN_INTERVAL - (now - this.lastSentAt);
        if (wait > 0) {
            this.showStatus(`Lütfen ${Math.ceil(wait/1000)} saniye bekleyin…`, 'error');
            return;
        }
        if (!this.messageInput.value.trim()) return;
        this.lastSentAt = now;
        this.sendMessage();
    }

    sendMessage() {
        const text = this.messageInput.value.trim();
        if (!text) return;
        this.addMessage(text, 'user');
        this.messageInput.value = '';
        this.showTyping();

        setTimeout(async () => {
            this.hideTyping();
            const reply = await this.generateResponse(text);
            this.addMessage(reply, 'bot');
        }, 800 + Math.random() * 600);
    }

    addMessage(html, sender) {
        const wrap = document.createElement('div');
        wrap.className = `message ${sender}-message`;
        wrap.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i>
            </div>
            <div class="message-content"><p>${html}</p></div>`;
        this.chatMessages.appendChild(wrap);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    showTyping() {
        const el = document.createElement('div');
        el.id = 'typingIndicator';
        el.className = 'message bot-message';
        el.innerHTML = `
            <div class="message-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span>Yazıyor</span>
                    <div class="typing-dots"><span></span><span></span><span></span></div>
                </div>
            </div>`;
        this.chatMessages.appendChild(el);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    // ── Yanıt üretimi ─────────────────────────────────────────
    async generateResponse(message) {
        // API anahtarı varsa önce OpenAI'yi dene
        if (this.apiKey) {
            try {
                const reply = await this.callOpenAI(message);
                if (reply) {
                    this.showStatus('🤖 GPT AI aktif', 'connected');
                    return reply;
                }
            } catch (err) {
                const msg = err.message || '';
                if (msg.includes('429')) {
                    this.showStatus('⚠️ API limiti aşıldı; yerel veriye geçildi.', 'error');
                    if (this.rateLimitWarning) this.rateLimitWarning.style.display = 'flex';
                } else if (msg.includes('401')) {
                    this.showStatus('❌ API anahtarı geçersiz; yerel veriye geçildi.', 'error');
                } else {
                    this.showStatus('⚠️ API hatası; yerel veriye geçildi.', 'error');
                }
                console.warn('OpenAI hata, yerel veriye geçiliyor:', msg);
            }
        }

        // Yerel veri tabanı
        return this.localResponse(message);
    }

    // ── OpenAI API çağrısı ────────────────────────────────────
    async callOpenAI(userMessage) {
        const systemPrompt = `Sen Türkiye'nin Akdeniz bölgesi için uzman bir seyahat asistanısın.
Desteklediğin şehirler: Adana, Antalya, Burdur, Hatay, Isparta, Mersin, Kahramanmaraş, Osmaniye.
Görevin; tarihi yerler, gezilecek noktalar, yerel yemekler, pratik ulaşım bilgileri ve rota önerileri vermek.
- Her zaman Türkçe yaz.
- Kısa paragraflar ve emoji kullan.
- Somut, uygulanabilir öneriler ver (saat, mesafe, ipucu).
- Konu dışı sorularda nazikçe geri yönlendir.`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.apiModel,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userMessage }
                ],
                max_tokens: 600,
                temperature: 0.7
            })
        });

        if (response.status === 429) throw new Error('429');
        if (response.status === 401) throw new Error('401');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        return data.choices?.[0]?.message?.content || null;
    }

    // ── Yerel veri tabanı yanıtı ──────────────────────────────
    localResponse(message) {
        const q = this.normalize(message);

        // Şehir eşleşmesi
        for (const key of this.orderedCityKeys()) {
            const city = travelData.cities[key];
            const aliases = [key, city.name, ...(city.aliases || [])].map(a => this.normalize(a));
            if (aliases.some(a => q.includes(a))) {
                return this.buildCityResponse(city);
            }
        }

        // Genel kategoriler
        if (/tarih|antik|kale|müze|kazı|arkeoloji/.test(q))      return this.buildHistoryResponse();
        if (/yemek|yiyecek|lezzet|mutfak|kebap|tatlı|içecek/.test(q)) return this.buildFoodResponse();
        if (/gezilecek|görülecek|aktivite|nerede|ne yap|plaj/.test(q)) return this.buildMustSeeResponse();
        if (/rota|plan|program|tur|gün/.test(q))                  return this.buildRouteResponse();
        if (/ulaşım|ulaşim|nasıl gidilir|otobüs|uçuş|araç/.test(q)) return this.buildTransportResponse();
        if (/ipucu|tavsiye|öneri|bilgi|en iyi zaman|ne zaman/.test(q)) return this.buildTipsResponse();
        if (/yardım|yardim|help|nasıl/.test(q))                   return this.buildHelpResponse();

        return this.buildDefaultResponse();
    }

    buildCityResponse(city) {
        let r = `<strong>📍 ${city.name}</strong>`;
        if (city.tagline) r += ` — <em>${city.tagline}</em>`;
        r += `<br><br>${city.description}<br><br>`;

        r += `<strong>🏛️ Tarihi Yerler:</strong><br>`;
        city.historicalPlaces.forEach(p => {
            r += `• <strong>${p.name}</strong> <em>(${p.period})</em>: ${p.description}<br>`;
        });

        r += `<br><strong>👀 Mutlaka Görülmesi Gerekenler:</strong><br>`;
        city.mustSee.forEach(m => { r += `• ${m}<br>`; });

        r += `<br><strong>🍽️ Yerel Lezzetler:</strong><br>`;
        city.foods.forEach(f => { r += `• <strong>${f.name}</strong>: ${f.description}<br>`; });

        if (city.practicalInfo) {
            const pi = city.practicalInfo;
            r += `<br><strong>💡 Pratik Bilgiler:</strong><br>`;
            if (pi.bestTime)   r += `• <strong>En İyi Zaman:</strong> ${pi.bestTime}<br>`;
            if (pi.transport)  r += `• <strong>Ulaşım:</strong> ${pi.transport}<br>`;
            if (pi.tips)       pi.tips.forEach(t => { r += `• ${t}<br>`; });
        }
        return r;
    }

    buildHistoryResponse() {
        let r = `<strong>🏛️ Akdeniz Bölgesi'nin Önemli Tarihi Yerleri:</strong><br><br>`;
        this.orderedCityKeys().forEach(key => {
            const city = travelData.cities[key];
            r += `<strong>${city.name}:</strong><br>`;
            city.historicalPlaces.forEach(p => {
                r += `• ${p.name} <em>(${p.period})</em><br>`;
            });
            r += `<br>`;
        });
        return r;
    }

    buildFoodResponse() {
        let r = `<strong>🍽️ Akdeniz Bölgesi'nin Meşhur Lezzetleri:</strong><br><br>`;
        this.orderedCityKeys().forEach(key => {
            const city = travelData.cities[key];
            r += `<strong>${city.name}:</strong><br>`;
            city.foods.forEach(f => { r += `• <strong>${f.name}</strong>: ${f.description}<br>`; });
            r += `<br>`;
        });
        return r;
    }

    buildMustSeeResponse() {
        let r = `<strong>👀 Akdeniz'de Mutlaka Yapılacaklar:</strong><br><br>`;
        this.orderedCityKeys().forEach(key => {
            const city = travelData.cities[key];
            r += `<strong>${city.name}:</strong><br>`;
            city.mustSee.slice(0, 4).forEach(m => { r += `• ${m}<br>`; });
            r += `<br>`;
        });
        return r;
    }

    buildRouteResponse() {
        const routes = travelData.generalInfo.routeSuggestions;
        let r = `<strong>🗺️ Hazır Rota Önerileri:</strong><br><br>`;
        routes.forEach(rt => {
            r += `<strong>${rt.title}</strong><br>`;
            r += `${rt.route}<br><br>`;
        });
        r += `<br>Daha kişiselleştirilmiş bir rota için kaç gününüz olduğunu ve ilginizi çeken konuyu (tarih, doğa, gastronomi) belirtin! 😊`;
        return r;
    }

    buildTransportResponse() {
        let r = `<strong>🚌 Akdeniz Bölgesi'nde Ulaşım:</strong><br><br>`;
        travelData.generalInfo.transportation.forEach(t => { r += `• ${t}<br>`; });
        return r;
    }

    buildTipsResponse() {
        let r = `<strong>💡 Seyahat İpuçları:</strong><br><br>`;
        travelData.generalInfo.tips.forEach(t => { r += `• ${t}<br>`; });
        return r;
    }

    buildHelpResponse() {
        const cities = this.orderedCityKeys().map(k => travelData.cities[k].name).join(', ');
        return `<strong>🤖 Size Nasıl Yardımcı Olabilirim?</strong><br><br>
• <strong>Şehir adı</strong> yazın → Tarihi yerler, aktiviteler, yemekler<br>
• <strong>"Tarihi yerler"</strong> → Tüm bölgedeki antik kentler ve müzeler<br>
• <strong>"Yemekler"</strong> veya <strong>"mutfak"</strong> → Her şehrin lezzetleri<br>
• <strong>"Gezilecek yerler"</strong> → Aktivite önerileri<br>
• <strong>"Rota öner"</strong> veya <strong>"plan"</strong> → Hazır seyahat rotaları<br>
• <strong>"Ulaşım"</strong> → Havalimanı ve şehirlerarası bilgiler<br>
• <strong>"İpuçları"</strong> → Pratik seyahat tavsiyeleri<br><br>
<strong>Desteklenen şehirler:</strong> ${cities}<br><br>
💡 <em>OpenAI API anahtarınızı "API Ayarları" sekmesinden eklerseniz çok daha gelişmiş ve kişiselleştirilmiş yanıtlar alabilirsiniz!</em>`;
    }

    buildDefaultResponse() {
        const cities = this.orderedCityKeys().map(k => travelData.cities[k].name).join(', ');
        return `Merhaba! 🌊 Akdeniz bölgesi seyahat asistanınım.<br><br>
<strong>Şu konularda yardımcı olabilirim:</strong> tarihi yerler, gezilecek noktalar, yerel lezzetler, ulaşım, rota önerileri.<br><br>
<strong>Desteklenen şehirler:</strong> ${cities}<br><br>
Örnek olarak <em>"Hatay hakkında bilgi ver"</em> veya <em>"3 günlük rota öner"</em> yazabilirsiniz.`;
    }

    // ── API Test Modülü ───────────────────────────────────────
    async runApiTest() {
        if (!this.apiTestResults) return;
        if (this.testApiButton) {
            this.testApiButton.disabled = true;
            this.testApiButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Test Ediliyor…</span>';
        }
        this.apiTestResults.style.display = 'block';
        this.testStatus.textContent = 'Test ediliyor…';
        this.testStatus.className = 'test-value testing';
        this.testResponseTime.textContent = '-';
        this.testHttpCode.textContent = '-';
        this.testDetail.textContent = 'Lütfen bekleyin…';

        const t0 = Date.now();
        try {
            if (!this.apiKey) throw new Error('NO_KEY');

            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: this.apiModel,
                    messages: [{ role: 'user', content: 'Merhaba' }],
                    max_tokens: 10
                })
            });

            const ms = Date.now() - t0;
            this.testHttpCode.textContent = res.status;
            this.testResponseTime.textContent = `${ms} ms`;

            if (res.status === 401) throw new Error('401');
            if (res.status === 429) throw new Error('429');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            if (data.choices?.[0]?.message) {
                this.testStatus.textContent = 'Başarılı ✓';
                this.testStatus.className = 'test-value success';
                this.testDetail.textContent = `Bağlantı tamam. Model: ${this.apiModel}. Token: ${data.usage?.total_tokens || '–'}`;
                this.showStatus('✓ GPT API bağlantısı başarılı!', 'connected');
                this.updateApiStatusBar();
            }
        } catch (err) {
            const ms = Date.now() - t0;
            this.testResponseTime.textContent = `${ms} ms`;
            this.testStatus.textContent = 'Başarısız ✗';
            this.testStatus.className = 'test-value error';

            const m = err.message;
            if (m === 'NO_KEY')        this.testDetail.textContent = 'API anahtarı girilmedi. Önce kaydedin.';
            else if (m === '401')      this.testDetail.textContent = 'Geçersiz API anahtarı. OpenAI hesabınızı kontrol edin.';
            else if (m === '429')      this.testDetail.textContent = 'Rate limit aşıldı. Birkaç dakika bekleyin.';
            else                       this.testDetail.textContent = `Hata: ${m}`;
            this.showStatus('API bağlantısı başarısız.', 'error');
        } finally {
            if (this.testApiButton) {
                this.testApiButton.disabled = false;
                this.testApiButton.innerHTML = '<i class="fas fa-plug"></i> <span>Test</span>';
            }
        }
    }
}

// ── Başlat ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => { new TravelChatbot(); });
