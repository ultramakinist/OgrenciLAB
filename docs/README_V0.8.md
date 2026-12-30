# ÖğrenciLab V0.8 · Elektrik/DC
Kurulumsuz çevrimdışı eğitim prototipi. `dist/OgrenciLab_V0.8.html` dosyasını Chrome veya Edge ile açın.

## V0.8 yenilikleri
- 134 modelin 268 IEC/DIN ve ANSI/NEMA gösterimi için ayrı referans kaydı ve görsel kontrol; 34 üretici çizimiyle karşılaştırıldı, 222 kaynak ailesinden işlevsel uyarlama, 12 tam şekil doğrulaması bekleyen. Hiçbir resmî sertifikasyon iddiası yok. Kütüphane menüsü ve özellik panelinde referans durumu görünür. Kaynaklar ve her iki normu yan yana gösteren arama/filtreli dosya `docs/Sembol_Karsilastirma_V0.8.html`, makinece okunabilir kayıtlar `docs/symbol-references.json`.
- IEC/NEMA güç kontaklarının ayrımı; zaman kontağı ve bobinleri, motor koruma, RCD ve diğer koruma devreleri, köprü doğrultucunun dört diyodu, izole transformatör, motor uçları, gösterge lambaları, temel pasif elemanlar ve tüm sensör aileleri için gözden geçirilmiş çizim.
- Hatlar düğmesiyle boş çizimde 24 V DC kumanda hatları oluşturulur. Sağ panelde Kumanda veya Güç (L1, L2, L3, N, PE) şablonu seçilir. Yalnız dokunulmamış hat şablonu norm değişiminde otomatik uyarlanır (IEC yatay kumanda beslemesi, ANSI dikey); gerçek kullanıcı devresi otomatik taşınmaz. Güç hatları iki normda yatay, AC yalnız çizim. Seçilen kablolarda normal/kumanda/güç çizim sınıfı; elektriksel solver değişmez.
- Scope araç çubuğunda V / A probu. Gerilim noktalarının V+ ve V− etiketleri ve grafik mavi; akım kablo probu ve grafik turuncu. Ortak zaman ekseni, iki ayrı ölçek, 100 ms örnekleme, 5/10/30 s. DC eğitim trendi, AC osiloskop modeli değildir.
- Sol/sağ panellerin arasındaki ayırıcıları yatay, Scope üst ayırıcısını dikey sürükleyin. Klavye ok tuşlarıyla da boyut ayarlanabilir. Ayar mevcut oturumda geçerlidir.
- Yardım → Hakkında: proje fikri, eğitim hedefi ve teknik yönlendirme M. Erdem KÜÇÜK; yazılım geliştirme ChatGPT (Dahi Şirin) ile birlikte. JavaScript, HTML5, CSS, SVG. Öğrencilere Türkçe/İngilizce motivasyon mesajı.
- 129 teknik senaryo ve genişletilmiş DOM shim UI testi başarılı. 268 gösterimin vektör çıktısı Inkscape ile rasterize edilip kontrol edildi. Bu ortamda gerçek tarayıcı çalıştırılamadı; kullanıcı cihazında Chrome/Edge fare etkileşimleri kabul testi bekliyor.

## V0.7 yenilikleri
- **Seçim kutusu:** yukarıdan aşağı (mavi sürekli kenar) yalnız tam kapsanan komponentleri ve kablo parçalarını, aşağıdan yukarı (yeşil kesikli kenar) temas edilenleri seçer. Kutu seçiminde, kutu dışında kalan kablolar otomatik eklenmez. Komponentin çizim/hit alanı ve terminalleri kapsama hesabına dahildir.
- **Ctrl/Shift + tık:** seçime eleman ekler/çıkarır. Elle birden fazla komponent seçilirse aralarındaki kablo yolları otomatik bulunur; dış dallar seçilmez. Döngüdeki alternatif yolları ayrıca kutuyla veya kabloya tıklayarak seçebilirsiniz.
- **Grup sürükle:** seçili cihaz ve kablolar beraber hareket eder, dış bağlantı noktalarına gerektiğinde dik açılı bağlantı parçaları eklenir. Çakışma ile farklı devreye istemeden bağlantı oluşacağı algılanırsa işlem reddedilir.
- **Ctrl+sürükle / Ctrl+D:** grup kopyası. Kopyalanan cihazların kimliği, kablo güzergâh kimliği ve kopyalanmış bobin/koruma cihazının ilişkili etiketleri yenilenir. Gruba dahil olmayan bobine ait kontak bağlantısı korunur. Kopya dış kabloları kopyalamaz. Renk, kalınlık, zaman ve diğer cihaz ayarları korunur.
- **Ctrl+A:** tümünü seç. Esc seçimi iptal, Ctrl+Z tek adımda geri al. Grup dönüş/ayna işlemi henüz yoktur; ayrı cihazda kullanılabilir.
- **DC sanal ölçümler:** simülasyonu çalıştırıp sağ simülasyon panelinden Gerilim probu (kırmızı ve siyah nokta) ve Akım probu (kablo parçası) seçin. İki ölçüm aynı anda kalır, prob seçimi tamamlanınca normal kumanda moduna dönülür. Referanssız gerilimde veya geçersiz simülasyonda değer gösterilmez. Akım işareti kablonun başlangıcından bitişine doğrudur. Seri ampermetre ve paralel voltmetre de modelde mevcuttur.
- **Scope** (kâğıt altındaki düğme): tek zaman grafiği, mavi V ve turuncu A kanalı, ayrı sol/sağ ölçekler, 5/10/30 saniyelik pencere, dondurma/temizleme. 100 ms aralıkla ve kullanıcı etkileşimlerinde mevcut çözümden örnek alır; ek devre çözümü yapmaz. DC ideal eğitim amaçlı geçmiş grafiğidir, gerçek yüksek frekans osiloskobu değildir; AC, direnç probu ve gerçek multimetre modeli sonraki aşamadadır.
- **Sembol denetimi:** 134 modelin IEC/DIN ve ANSI/NEMA gösterimleri için ayrı durum. 268 gösterimden 29'u üretici belgeleriyle karşılaştırıldı, 239'u taslak olarak işaretli. Özellikle NO/NC, buton, röle/zaman rölesi, bazı koruma elemanı geometrileri revize edildi. Hiçbirine tam resmî standart uygunluğu iddiası yapılmaz. `docs/Sembol_Karsilastirma_V0.7.html` dosyasını açarak tüm modelleri iki profil yan yana inceleyin.
- Çalışma adı ÖğrenciLab; marka tescil/benzersizlik araştırması yapılmadı.

## V0.6 yenilikleri
- Kabloyu seçin; sağ özellik panelinde çizgi kalınlığını 0,5–8 çizim birimi arasında ayarlayın. Güzergâh kimliği bulunan kablonun tüm parçalarına uygulanır. Renk ve kalınlık elektriksel direnç veya kesit değildir.
- Kablo ucu mevcut bir kabloya eklenince T birleşimi otomatik oluşur ve elektriksel olarak bağlanır. İki çizginin yalnızca içten kesişmesi bağlantısız kalır; küçük bir görsel ara gösterilir. Dört yönlü birleşim için **J** (Birleşim) aracına geçip kesişime tıklayın. Dallanma noktası siyah noktayla gösterilir.
- Seçim modunda yatay kabloyu yukarı/aşağı, dikey kabloyu sağa/sola sürükleyin. Bağlı cihaz uçları ve dallar sabit kalır, gerekirse dik açılı dirsekler eklenir; aynı güzergâhtaki basit dirsekler kayabilir. Serbest uçlar kabloyla hareket eder. Kesikli önizleme, renk/kalınlık koruması ve Ctrl+Z ile geri alma vardır. Yeni temasların otomatik bağlantılara dönüşebileceğini kontrol edin.
- IEC/DIN zaman rölesi bobini: TON yan bölümünde çapraz işaret, TOF yan bölümünde siyah dolgu. ANSI/NEMA daire/TR ve TON/TOF açıklaması ayrı gösterilir. Röle simülasyon mantığı ve uçları korunur.
- Kablo topolojisi bağımsız modüle taşındı. Eski proje biçimi korunur, eski dosyalar açılırken uçların kabloyla teması normalize edilir (bağlantı davranışı bu yeni kurala göre değişebilir).

## Önceki sürümden korunan kullanım
- Komponent panelinde yalnızca **48 araç** görünür; altta 134 gerçek model varyantı (117 ideal DC simülasyon destekli, 17 yalnız çizim) bulunur.
- Üç sensör aracı: **Algılama sensörü**, **Mekanik sınır anahtarı**, **Proses şalteri**. Çizime yerleştirip seçin; sağ panelden cins, optik/lazer algılama biçimi, NO/NC, uygun çıkış (ideal 2 uç, 3 telli PNP veya NPN) seçilir. Elektronik olmayan türlerde geçersiz PNP/NPN seçenekleri sunulmaz.
- Sinyal lambası tek araçtır; sağ panelde altı hazır renk ve özel renk seçimi ile yanma rengi değişir. Önizleme lambanın çalışırken nasıl görüneceğini gösterir.
- Buton, kalıcı şalter, yardımcı kontak, kontaktör ana kontakları, zaman rölesi, zaman rölesi kontağı, sigorta, otomatik sigorta ve termik yardımcı kontağı ortak araçlarda toplanır. Özellikler panelinden ilgili NO/NC, kutup sayısı, TON/TOF ve gecikme ayarlanır. Acil stop ayrı araçtır.
- Aynı uç geometrisini kullanan varyantlarda mevcut bağlantılar ve etiketler korunur. Uç yapısı değişecekse, bağlı kabloların önce ayrılması gerekir; program sessizce rastgele bağlamaz. PNP/NPN değişiminde yük bağlantısı ayrıca kontrol edilmelidir.
- **Sürükle:** taşı. **Ctrl+sürükle:** kopyala. Kopya aynı ayarları, yönü, aynayı, renkleri korur; yeni kimlik alır, olağan cihazlarda yeni cihaz etiketi verilir (yardımcı kontakların bağlı cihaz etiketi korunur). Fiziksel kablolar kopyalanmaz. Kopya, mevcut koordinat tabanlı devre kurallarına göre yerleşir.
- **Ctrl+D / Kopyala:** seçili elemanı sağa ve aşağıya kopyalar. **R:** 90° döndür. **H:** sağ-sol aynala. **V:** üst-alt aynala. Bu işlemler Düzen menüsü ve araç çubuğunda da yer alır. Döndürme/aynalama bağlantı uçlarına bağlı kabloları yeniden yönlendirmeye çalışır; karmaşık çakışmaların kullanıcı tarafından kontrolü gerekir.
- Kabloyu seçip **Kablo rengi** alanından hazır renkler, yeşil/sarı desen veya özel renk seçin. V0.5'te bir çizim işlemiyle oluşturulmuş dirsekli kablonun parçaları birlikte renklenir; eski projelerde güzergâh kimliği olmayan parçalarda sadece seçilen parça düzenlenir. Simülasyonda özel renk korunur, potansiyel halesi ve akım noktaları ayrı gösterilir. Renk, elektriksel model veya standart iletken rolü belirlemez.
- Tema seçimi: **Açık**, **Okyanus mavisi**, **Petrol yeşili**. Çizim kâğıdı her temada açıktır. Dil, tema ve norm bağımsızdır. Tarayıcı izin verirse tema yerel olarak saklanır.
- IEC/DIN ve ANSI/NEMA düğmeleri birbirinden ayrı START–STOP/sensör örneklerini ve boş çizimde besleme hattı yerleşimini destekler. Kullanıcının özel şemasında norm değiştirildiğinde kablolar ve cihaz etiketleri korunur; otomatik tüm şema yeniden düzenleme henüz yoktur.

## Teknik yapı
- `src/catalog.mjs`: sabit fiziksel model tipleri; 3 yeni proses şalteri NO/NC tamamlayıcısı.
- `src/component-config.mjs`: ortak komponent aileleri ve lamba renkleri.
- `src/sensor-config.mjs`: sensör tür/optik biçim/çıkış/kontak kombinasyonlarının var olan model tiplerine eşlenmesi; kütüphane araç düzeyi.
- `src/profiles.mjs`: IEC/DIN ve ANSI/NEMA yerleşim/etiket profilleri.
- `src/symbols.mjs`: bağımsız vektör eğitim çizimleri.
- `src/group-edit.mjs`: grup seçimi, yollar, taşımalar, etiket ve güzergâh kopyalama.
- `src/measurements.mjs`, `src/scope.mjs`: sanal problar, iki kanallı sınırlı veri geçmişi ve grafik.
- `src/wire-topology.mjs`: kablo uçlarının/bağlantı noktalarının normalizasyonu, görsel kesişim, kalınlık ve sürükleme geometrisi.
- `src/engine.mjs`: DC devre motoru, sabit model kimlikleri. Kablo rengi/güzergâh ve lamba rengi yalnız çizim metadata'sıdır.
- `src/editor.html`: editör, özellik paneli, tema ve kopyalama etkileşimi.
- `src/importer.mjs`: CADe ham inceleme; tam dönüşüm yok.
- Node.js 22+ ile derleme: `node src/build.mjs`. Test: `node --test tests/*.test.mjs`.

## Doğrulama ve sınırlar
V0.7’de 120 teknik senaryo; V0.8’de 9 yeni senaryo ile toplam 129 teknik senaryo ve genişletilmiş DOM shim UI testi başarılı. Etkileşim testleri gerçek tarayıcı yerine DOM benzetimi ile yapıldı. Gerçek Chrome/Edge görsel, tema ve fare testi bu ortamda yapılmadı. Sembol kütüphanesi bağımsız eğitim taslağıdır; tam resmî norm uygunluğu doğrulanmadı. Referans kapsamı V0.4 kaynak notlarında bulunur. AC, gerçek motor fiziği, gerçek sensör algılama alanı ve sızıntı akımları, gerçek koruma karakteristikleri henüz yok. 24 V DC ideal eğitim modelidir; gerçek tesisat tasarımı ve güvenlik doğrulaması için kullanılmaz.
