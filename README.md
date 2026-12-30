## V0.24 — 30 Aralık 2026
- 255 çalıştırılabilir hazır devre: 188 doğrudan CircuitJS1 dönüşümü (+52), 26 uyarlama ve 41 özgün örnek. 373 kaynak kaydının 159'u bekliyor. Kategoriler ve zorluk filtreleri korunur.
- 215 komponent, 208 simülasyon tanımı, 7 çizim tanımı; 430 IEC/DIN–ANSI/NEMA sembol varyantı, 80 ana araç, 31 model ailesi. Sembol denetimi 34 karşılaştırılmış, 346 uyarlanmış, 50 taslak; standartlara tam uygunluk sertifikası yoktur.
- CCII±, dört kontrollü kaynak, sayısal göstergeler, sayaçlar, SPDT, elektronik röle, kondansatör ESR ve başlangıç gerilimi, batarya iç direnci; kısıtlı XML içe aktarma ve isimli ideal netler.
- Sabit Hat düğmesi Çalıştır/Durdur yanında; tekerlekle 1/3 faz seçimi. Ayrı çalışma penceresi kullanıcı tıklamasıyla açılır; engellenirse aynı pencerede devam. İşletim sistemi düzeyinde zorunlu büyütme yoktur.
- Antet: sağ alt silik küçük ön izleme, tıklayınca canlı ön izlemeli düzenleme. Seçimsiz Özellikler panelinden ve Dosya menüsünden de erişim. Çizim alanında satır ayrılmaz; simülasyon, kablolama ve sürükleme sırasında gizlenir. A4 yatay PDF/kâğıt çıktısında sağ alt teknik antet, kurum, çizim adı/no, hazırlayan, kontrol, tarih, revizyon ve sayfa. Sayfa alanı boşsa otomatik sayfa numarası. Gerçek tarayıcı PDF baskısı ayrıca doğrulanmalı.
- Sayısal regresyon ve dönüştürme testleri devrelerin çalıştırılabilirliğini sınar; tüm fiziksel dalga biçimlerinin özgün CircuitJS1 ile eşleştiğini kanıtlamaz.

## V0.23 — Manyetik nüve, elektronik kütüphane ve geniş çalışma alanı · 30 Aralık 2026
- Tek fazlı/üç fazlı doyumlu trafo ve doyumlu endüktans: karşılıklı endüktans, yumuşak tanh doyum eğrisi ve geçmişe bağlı play modeli ile basit histerezis. Sargı direnci, kuplaj, diz akımı, koersif akım ve histerezis payı ayarlanabilir. Lineer trafo modelleri korunur; doyumlu modeller elektronik zaman alanı çözücüsündedir. Üç faz modeli üç bağımsız çekirdekli bankadır; ortak çekirdek davranışı değildir.
- Özellikler panelinde akı bağlanımı (V·s), primer-referanslı mıknatıslanma akımı, doyum göstergesi ve son 240 örnekten canlı iₘ–λ grafiği. Bu grafik B-H malzeme ölçümü değildir; nüve geometrisi, frekansa bağlı kayıp ve gerçek malzeme parametreleri henüz yoktur.
- Analog elektronik anahtar (kontrol eşiği ve sonlu açık/kapalı direnç), legacy momentary mantık girişleri, lojik gösterge pull-down, elektronik direnç alt sınırı 1 mΩ, kapasitans alt sınırı 1 pF. Legacy transformatör uç eşleşmesi düzeltilmiştir; Falstad doyumlu örnekleri histerezissiz eğitim modeliyle uyarlanır.
- Hazır devreler: **203 çalıştırılabilir giriş** (136 doğrudan CircuitJS1 dönüşümü, 26 eski uyarlama, 41 yerel örnek). 40 ek dönüşüm; 96 eski dönüşüm korunur. 373 arşiv kaydının 211'i bekler. Yeni yerel örnekler doyumlu tek faz ve üç faz Y/Y trafo.
- Kütüphane: 193 komponent, 186 simülasyon modeli, 7 yalnız çizim, 386 IEC/ANSI sembol varyantı; **76 ana kütüphane aracı, 27 model ailesi**. Temel elektronik yedi, besleme ve motorlar üçer açılır alt grup. Mantık giriş/çıkışları mantık grubunda. Arama ve tümünü aç/kapat alt grupları da kapsar. Model ailesi seçip fare tekerleğini çevirerek yerleştirme hayaleti ve tipi değişir; MOSFET dört N/P enhancement/depletion modeli, JFET, diyot, SCR/TRIAC, transformatör, endüktans, flip-flop ve giriş sayılı mantık kapıları. Bağlı komponentte pin yerleşimi değişen dönüşüm engellenir.
- Başlangıçta geniş çizim modu; F4 veya panel butonuyla normal çalışma alanı. Tek tarayıcı penceresi kullanılır. Açılışta Tam ekran başlat seçeneği veya üst çubukta tam ekran düğmesi; tarayıcı güvenlik kuralları gerçek tam ekran için kullanıcı eylemi ister. Tam ekran reddedilirse mevcut geniş çalışma alanı devam eder. Yeni pencere veya sekme açılmaz.
- Limitler: kontrollü kaynakların tamamı, özel IC'ler, XML, iletim hatları, gerçek nüve kayıpları ve geniş devrelerde performans doğrulaması bekler. Tüm aktarım testleri sayısal stabilite içindir, tam devre fiziksel doğrulaması değildir. Gerçek Windows tarayıcı ve düşük donanım kabul testi yapılmamıştır.

---

## V0.22 — Transformatörler ve elektronik modeller · 30 Aralık 2026
- Tek fazlı ve üç fazlı (12 uçlu, üç bağımsız çekirdekli banka) transformatör: sarım oranı, primer endüktansı, manyetik kuplaj ve sargı dirençleri. AC RMS ve elektronik zaman alanı çözücülerinde lineer karşılıklı endüktans modeli. İzole sekonderde diferansiyel gerilim ölçülebilir; primer-sekonder ortak bir toprak varsayılmaz.
- N/P JFET ve N/P depletion MOSFET; alan etkili transistörün kesim/iletim modeli.
- D ve JK flip-flop (resetli seçenekler), SR latch, dört bit ikili sayaç, üç durumlu mantık giriş/çıkışı ve davranışsal 555 zamanlayıcı.
- Elektronik kaynaklar için 20 kHz üst sınır; 200 Hz üzerindeki kaynaklara göre zaman adımı küçülür (periyot başına en az 80 adım). Scope kısa zaman ölçekleri; yüksek frekansta gerçek zaman performansı devre büyüklüğüne ve bilgisayara bağlıdır.
- Hazır devre kütüphanesi: **161 çalıştırılabilir giriş** (96 doğrudan CircuitJS1 aktarımı, 26 eski uyarlama, 39 yerel örnek); 373 arşiv kaydının 251'i bekliyor. Yeni yerel örnekler: 230/24 V trafo, üç faz Y/Y, trafo zaman alanı, D flip-flop, 555 astable. Konu ve zorluk filtreleri korunur.
- 189 komponent: 182 simülasyon modeli, 7 yalnız çizim; 378 sembol varyantı. IEC/DIN ve ANSI/NEMA çizimleri referanslı eğitim taslağıdır; sertifika iddiası yoktur.
- Limitler: çekirdek doyumu, histerezis, üç faz ortak çekirdek/ sıfır dizi, kapasitif sargı kuplajı, ayrıntılı 555/flip-flop geçiş süreleri, gerçek parça model kütüphanesi ve tam adaptif hata kontrollü zaman adımı sonraki aşamadadır. Hazır devrelerin sayısal stabilitesi, tüm çalışma noktalarının doğrulandığı anlamına gelmez. Mevcut destek dışı dosyalar çalışır olarak gösterilmez.

---

## V0.21 — Bağlantılı çizim sayfaları, mantık ve op-amp
- [x] Bağlantılar → Sayfalar arası bağlantı (NET); aynı etiketi kullanan portlar tek ağda. Etiketler boş olamaz; büyük/küçük harf duyarsız. Bağlantılar kaydedilen şema geometrisini değiştirmez.
- [x] Aynı etiketli bobin ve yardımcı kontaklar sayfalar arasında eşleşir; bağlı sayfalar simülasyon sırasında değiştirilebilir. Zaman ve önceki durum korunur. Birbirinden bağımsız sayfalar ayrı hesaplanır.
- [x] Hazır Devreler → 2 sayfa · START / STOP örneği; iki sayfada besleme, röle mühürleme ve sinyal lambası. Açmadan önce mevcut çalışma kitabını kaydedin.
- [x] 0/1 mantık girişi, çıkış göstergesi, NOT, 2/3/4 girişli AND/NAND/OR/NOR/XOR/XNOR; elektronik zaman alanı modeli.
- [x] Op-amp: açık çevrim kazancı, üst/alt çıkış sınırı ve yaklaşık 1 Ω çıkış direnci. İdeal davranışsal eğitim modeli; gerçek op-amp bant genişliği, slew rate, besleme pinleri, akım limiti ve gürültü henüz yok.
- [x] 24 yeni CircuitJS1 devresi (70 doğrudan dönüşüm + 26 eski uyarlama = 96); 34 yerel örnek ile **130 çalıştırılabilir devre**, ayrı iki sayfalı örnek de var. 373 kaynak devrenin 277'si bekliyor. Konu/seviye filtreleri korundu; yeni dönüştürmeler 500 adım/iki normda sayısal test edildi; tüm işlevlerin fiziksel doğruluğu veya tüm başlangıç durumları kanıtlanmadı.
- [x] 175 komponent (167 model, 8 yalnız çizim); IEC/DIN ve ANSI/NEMA için 350 çizim varyantı. Norm uygunluğu sertifikalı değildir.
- [ ] Kalan 277 arşiv devresi: transformatör, JFET, özel MOSFET modelleri, ternary logic, flip-flop/sayaç/555, kontrollü kaynaklar, yüksek frekans/adaptif adım ve XML okuyucu. Modeli olmayan devreler çalışır listesine alınmaz.
- [ ] Bağlantılı sayfalarda karışık elektronik/endüstriyel motorlar ve farklı AC frekansları; DC/AC karışık ağ desteği. Durdurulmuş multimetrenin sayfalar arası süreklilik ölçümü ve kapsamlı arıza sınavı senaryoları.
- [ ] Gerçek Windows tarayıcı kullanıcı kabulü, büyük ağ performans ölçümü ve GitHub dağıtımı.

# ÖğrenciLab V0.20 — Elektrik/DC, AC ve Üç Faz Laboratuvarı
**Tasarla • Simüle Et • Öğren**

İnsanlığın Başöğretmenine ithaf edilmiştir.

**Proje fikri, eğitim hedefi ve teknik yönlendirme:** M. Erdem KÜÇÜK.  
**Yazılım geliştirme:** ChatGPT (Dahi Şirin) ile birlikte.  
**Lisans:** GNU GPL v3 (GPL-3.0-only). Tam lisans LICENSE dosyasında. Ücretsiz, çevrimdışı, açık kaynaklı eğitim yazılımı.

## Çalıştırma
ZIP'i açın; dist/OgrenciLab_V0.20.html dosyasını Chrome/Edge ile açın. Bağımsız HTML de aynı uygulamadır; kurulum, Node.js veya internet gerekmez. Başlangıçta Start-Stop örneği açılır. V0.15 kaynakları, testleri ve arayüz özellikleri korunarak geliştirilmiştir. Yerel .elab.json v2 devreleri yeni sürüme açılabilir; yeni tipler/eski sürümle ileri uyumluluk garanti edilmez.

## V0.20 — Devre arşivi, sayfalar ve çizim konforu
- Üstte **Hazır devreler** menüsü; sağ araç şeridinde sade, sabit Hat düğmesi (fare tekerleği ile 1/3 faz, R ile komponent döndürme düzeni korunur). Büyüt/F4 ve tam ekran düğmeleri araç çubuğunun sol başındadır.
- 106 çalıştırılabilir hazır devre: 34 özgün + 26 önceki eğitim uyarlaması + 46 yeni bağlantı aktarımı. Kaynak seçiminde **CircuitJS1 · tüm arşiv** seçilerek 373 kaydın tamamı konularına/zorluklarına göre aranabilir. 301 bekleyen devre, eksik model/biçim/frekans/çözüm nedeni ile ayrı görünür.
- Tek komponent sürüklenince serbest kablo kolu sabit bağlantıya kadar yeniden yönlendirilir; geri sürüklemede kısalır, çakışan parçalar ayıklanır; farklı elektrik ağlarına temas eden yerleşimler reddedilir. Karmaşık engellerde güvenli rota bulunamazsa işlem iptal edilir.
- Sayfa sekmeleri: + ile yeni sayfa, kalem ile adlandırma, × ile onaylı kapatma. 32 sayfaya kadar ayrı çizimler, düzenleme geçmişleri ve oturum içi görünüm. Kaydet tüm sayfalı projeyi tek .elab.json dosyasına yazar; eski tek sayfalı v2 dosyalar açılabilir. Tek sayfayı kaydetmek eski biçimi korur. Birden çok sayfa yeni sürüme özgü belge biçimidir. Sayfalar birbirinden bağımsız simüle edilir; sayfalar arası sinyal/net bağlantısı henüz yok, yazdırma/antet aktif sayfa içindir.
- Eski metin biçimli CircuitJS1 .txt dosyaları için sınırlı içe aktarıcı: desteklenmeyen eleman ve değerler reddedilir. Sine/kare/üçgen/testere/darbe, DC ofset, faz, görev oranı, Zener ve ideal akım kaynağı. V0.20 zaman alanı motoru frekans sınırı 200 Hz idi; V0.22: 20 kHz. Tarama devreleri sabit başlangıç frekansı uyarlaması; özgün scope, başlangıç koşulu, özel cihaz modelleri ve slider davranışları eksiksiz taşınmadı. 
- 46 yeni devrenin her biri iki sembol profilinde 500 zaman adımı (0,1 s) sonlu ve kararlı çözüm verdi; bu bire bir elektriksel eşdeğerlik/uzun süreli dinamik davranış veya gerçek Windows performansı kanıtı değildir. Osilatörlerin başlangıç davranışı bu aşamada doğrulanmayan modeller arasındadır.
- Ayrıntılı arşiv kaydı: docs/CIRCUITJS1_INVENTORY_V0.20.json. Üçüncü taraf notları: THIRD_PARTY_NOTICES.md. ÖğrenciLab GPL v3 olarak devam eder.
 
## V0.19 — Hızlı yerleştirme, çizim alanı, hazır devreler
- Tek Hat düğmesi: fare ucunda 1 veya 3 faz hayaleti; tekerlekle değiştir, ilk çizim tıklamasında faz sayısı sabitlenir. Son seçim yerel olarak saklanır (ilk varsayılan 3 faz). Ctrl + tekerlek yakınlaştırır.
- Yerleştirme hayaletinde tekerlek: zaman rölesi TON/TOF DC/AC, kontak/buton, bobin, sigorta, sensör türü, lamba, motor ve diğer tanımlı aile seçenekleri. R tuşu döndürür; ayrıntılar özellikler panelindedir.
- Hazır devreler: 34 özgün + 26 CircuitJS1 referanslı eğitim uyarlaması = 60. Konu, seviye ve kaynak filtreleri. Ayrı lisans ve örnek denetim dosyası: docs/CIRCUITJS1_ORNEK_DENETIMI_V0.19.md. Ham CircuitJS dosyası içe aktarma henüz yok.
- F4 çizim odağı, tarayıcı tam ekran simgesi ve yeniden sığdırma. Paneller daha dar ve ekran boyutuna uyumlu. Gerçek Windows ekran kabulü bekliyor.
- Elektronik motorunda ayarlanabilir 0–20 kHz sinüs kaynakları (0 = DC, sinüs genlik değeri tepe gerilimidir).

## V0.18 — Elektronik zaman alanı, hazır devreler ve çizim alanı
- V0.17 kullanıcı ekran görüntüsünde araç çubuğu gizlenince otomatik grid satırları kayıyor, çizim kayboluyordu. Ana grid satırları sabitlendi; otomatik odak kaldırıldı. F4 elle çalışır. START/STOP, Y/Δ ve görünüm kısayolları artık çizim içinde ayrı satır değil, ortak araç çubuğu. Özellikler panelinde konu ve temel/orta/ileri filtreli Hazır devreler (34 özgün örnek).
- Industrial DC/AC çözümleyicileri korunur. Araç çubuğunda DC/AC ↔ EL·t seçimi; ayrı zaman alanı çözümleyicisi. Eski projeler otomatik dönüştürülmez. İsteğe bağlı solver JSON alanı.
- CircuitJS1 kaynaklı üç denetlenmiş GPL-2.0-or-later dosyadan LU, PN diyot ve endüktans hesapları gerçek entegrasyon. vendor/circuitjs1 özgün kaynak ve COPYING; src/build-falstad.mjs yeniden üretim. Paul Falstad, Iain Sharp ve katkıcılara Hakkında ve THIRD_PARTY_NOTICES içinde atıf. Arayüz, örnekler, fontlar, SparseLU veya diğer bağımlılıklar alınmadı.
- Elektronik: 0,2 ms adım, gerçek anlık AC/DC, yüzer iki uçlu DC kaynak, R/C/L, diyot/LED, potansiyometre, anahtar, BJT (Ebers–Moll eğitim modeli ve β), MOSFET (kare yasa, gövde diyodu ve eşik), SCR/TRIAC (idealize tutma ve AC akım sıfır geçişinde bırakma), anlık Scope. Yarım dalga/filtreli doğrultucu, RC/RL, AC RL, NPN, MOS, DC SCR/TRIAC ve 12 V AC TRIAC örnekleri.
- Sadece seçili elektronik motor çalışır; ön derlenen bağlantı, doğrusal LU yeniden kullanımı, 100 matris bilinmeyeni, kare başına 15 ms hesap bütçesi, sınırlı Scope geçmişi. Yavaş donanımda gerçek zamandan geri kalabilir; hız yüzdesi gösterilir. Windows performans kabulü yok.
- PLC, motor/koruma, timer/röle/sensör ve gizli arıza elektronik motorunda henüz desteklenmez; açıkça reddedilir. RMS endüstriyel motoru ayrı. Tam CircuitJS1/SPICE değil; ileri model, sürücü ve Falstad hazır devrelerinin içe aktarımı bekliyor.
- 180 otomatik Node testi başarılı. 150 katalog tipi ve 300 norm gösterimi korundu. HTML yaklaşık 523 KiB. Windows gerçek ekran testi ve GitHub yayını bekliyor.

## V0.17 — Yarı iletkenler ve geniş çizim alanı
- 150 katalog tipi: 142 eğitim simülasyonu, 8 yalnız çizim. NPN/PNP transistör, N/P kanallı enhancement MOSFET, SCR ve TRIAC; özellikler panelinde eşik, tetik akımı, iletim direnci, tutma akımı (eleman türüne göre); canlı akım/gerilim ve durum.
- Laboratuvar → DC deneyleri: dört özgün NPN, MOSFET, SCR ve TRIAC anahtarlama örneği; SCR/TRIAC için kapı sinyali kalkınca akım tutma ve ana akımı keserek reset; MOSFET gövde diyodu. İdeal/parçalı doğrusal DC eğitim modeli, analog yükselteç veya şebeke faz açısı modeli değildir.
- F4 veya çizim odak düğmesi, büyük devre çalıştırıldığında otomatik odak, STOP ile geri dönüş. Güç/kumanda/motor görünümü ve kompakt sayaçlar. IEC/ANSI yıldız-üçgen örneklerinde etiketi, terminal numarasını ve sayacı boş alana yerleştirme; çok yoğun şemada isteğe bağlı okuma atlanabilir, tam değer özelliklerde kalır.
- Motor daireleri büyütüldü, terminal koordinatları korundu; yön, hareket, yavaşlama görünür. Animasyon görsel hızda sınırlandırılır (simülasyon devir değeri değişmez).
- 166 otomatik Node test grubu geçti. 300 norm gösterimi, 34 karşılaştırılmış/228 uyarlanmış/38 taslak. Yeni yarı iletken sembollerinin resmî norm doğrulaması ve gerçek Windows tarayıcı kabulü bekliyor.
- Falstad CircuitJS1 açık kaynak deposu araştırıldı (https://github.com/pfalstad/circuitjs1). Kaynak/örnekler bu sürüme alınmamıştır. Sonraki zaman alanı modülü için dosya bazında lisans uyumluluğu, atıf, dağıtım ve teknik çalışma incelenecek; mevcut RMS motoru korunacak.

## V0.16 — Üç faz kablo, yıldız-üçgen ve zaman rölesi teşhisi
- Çizimin üstünde **3 faz kablo** aracı: ilk üçlü terminal grubu veya renkli güç rayına tıklayın, hedef üçlü gruba tıklayın. L1 kahverengi, L2 siyah, L3 gri; üç fiziksel iletken, bağımsız simülasyon, ölçüm ve özellikler. Hat geometrisi önizlemede gösterilir; çakışma ve yanlış birleşme reddedilir. Boş alanda ilk iletkene tıklayarak üç paralel güzergâh da oluşturulabilir. Esc iptal eder.
- **Y / Δ · Yıldız-üçgen deneyi** → Çalıştır → START: 4 s yıldız, 0,2 s açık geçiş, ardından üçgen. Güç/kumanda/tümü görünüm düğmeleri ve canlı bağlantı durumu, sargı gerilimi, akım, devir. STOP motoru durdurur; Simülasyonu durdur simülasyonu sonlandırır. Fazlar ve kontaktörler gerçek devre topolojisi üzerinden geçer; yıldız/üçgen aynı anda kapanmaz.
- **START–STOP zaman rölesi**: START normal K1 (ANSI CR1) rölesini mühürler; ayrı zaman rölesi sağlıklı beslenir ve ayrı zamanlı kontağı üzerinden lambayı çalıştırır. AC/DC ve TON/TOF için dört yeni iki-normlu örnek. Varsayılan 5 s, virgüllü süre (0,5) kabul edilir.
- Kullanıcı tarafından bildirilen seri lamba sorunu DC ve AC testinde yeniden üretildi: varsayılan 24 V DC kaynak/120 Ω bobin/240 Ω lamba ile bobinde 8 V (18 V çekme eşiği); varsayılan 230 V AC ve eşit 2300 Ω dirençlerle bobinde 115 V (184 V eşik). Yetersiz gerilimde rölenin saymaması doğru fiziksel davranıştır. Lambayı aynı beslemeye uygun biçimde ayrı paralel kol veya zamanlı kontak üzerinden bağlamak gerekir. Gerçek bobin özellikleri farklı olabilir; bu değerler simülasyon modeline aittir.
- Zaman rölesi canlı sayaç/teşhisinde bobin gerilimi, anma gerilimi, giriş enerjisi, çıkış ve bağlı kontak durumu; yetersiz gerilimde seri yük ve anma gerilimi uyarısı. AC/DC tip seçimi kolaylaştırıldı, DC anma gerilimi ayarlanabilir.
- Yeni bir hazır devre düğmesi mevcut çizimi değiştirir; Geri Al önceki çizimi geri getirir. Üç faz aracı raydan paralel çıkış terminali gerektirir; tüm geometriler otomatik yönlendirilmez.
- **Potansiyel ve akım ayrımı:** beslemeye bir uçtan bağlı, çıkışı açık bir lamba veya direnç karanlık kalır, akım sıfırdır; ancak açık çıkış uç potansiyeli kırmızı halka ve gerilim etiketiyle görünür. Özellikler paneli bütün uçları simülasyon referansına göre gösterir. Hareketli noktalar yalnızca hesaplanan akım varsa görünür. DC 24 V ve AC 230 V testleri.
- 149 otomatik Node test grubu; gerçek tarayıcı kabulü henüz bekliyor. GitHub yayınlanmadı.

## V0.15 — Zaman röleleri, termik-manyetik koruma ve faz kaybı
- DC/AC TON ve TOF: bobin girişine göre çekme/bırakma histerezisi; gerçek zaman sayımı, 0,5/5/10/25 s testleri. IEC TON çaprazı ve TOF siyah kutusu tetiklenince kırmızı; ANSI durum göstergesi. Sayaç hem sembol yanında hem çizimin üst şeridinde ve sağ panelde. Sayaç ayarı 1 s altında iki ondalık, diğer değerlerde bir ondalıkla gösterilir.
- Laboratuvar → AC/üç faz deneyleri menüsünde dört zaman rölesi örneği (DC/AC × TON/TOF). Başlat, deneydeki kalıcı test anahtarını aç; TON enerjilenince, TOF enerji kesilince süre sayar. Anlık START düğmesini bırakmak, mühürleme yoksa TON girişini keser ve sayacı sıfırlar.
- Termik-manyetik kesici, termik röle ve motor koruma şalteri: her kutup için akım, ısıl birikim/soğuma, açma nedeni, açma akımı, sıcak durumdaki reset engeli. B/C/D için temsilî manyetik eşikler, 10/20/30 sınıfı için 7,2×In soğuk açma süresine normalize edilen eğitim modeli; ayarlanabilir manyetik açma, gecikme ve faz kaybı hassasiyeti. Sağ özellik panelinde temsilî akım-zaman eğrisi.
- Faz koruma rölesi: üç faz gerilimini kendi uçlarından ölçer; düşük/yüksek gerilim, faz sırası ve gerilim dengesizliği ayarları; açma/geri dönüş gecikmesi ve etiketle senkron NO/NC kontak. Motoru doğrudan gizlice durdurmaz; kontak üzerinden kumanda kesilir.
- Motor koruma deneyinde motor çalışırken L1/L2/L3 kesme, L2 %60 gerilim, faz sırasını ters çevirme ve rotor sıkışması; ölçüm, devir, akım ve koruma tepkisini izleyin. Kaynak veya motor arızası kaldırılabilir; mühürleme kesilmişse tekrar START gerekir. Öğretmen gizli arıza katmanı da desteklenen yeni arızaları kullanabilir.
- AC/DC korunan kısa devrede manyetik açma, son kısa devre çözümünden önce uygulanır. Korunmamış kısa devre simülasyon uyarısı verir; gerçek şebekenin kısa devre akımı hesaplanmaz.
- 144 katalog tipi (136 simülasyon, 8 yalnız çizim), 288 sembol gösterimi. 128 otomatik test başarılı. Eğitim eğrileri üretici kalibrasyonu ve gerçek cihaz uygunluğu değildir; gerçek tarayıcı kabulü henüz yapılmadı.

## V0.14 — Asenkron motorlar ve motor kumandası (tarihçe)
Laboratuvar → AC / üç faz deneyleri → Asenkron:
- **Direkt yol verme**: üç fazlı güç devresi, sigorta, kontaktör, termik, STOP/START, mühürleme ve 95–96 geri bildirimi.
- **İleri / geri**: iki kontaktör, iki fazın yer değiştirmesi, çapraz NC elektriksel kilitleme ve aynı mekanik kilit grubu. Aynı anda iki komut ilk durumda reddedilir. Yön değiştirmeden önce STOP.
- **Yıldız / üçgen**: altı sargı ucu + PE, ana/yıldız/üçgen kontaktörleri, mühürleme, TON 4 s, ek TON 0,2 s ile enerjisiz geçiş, çapraz NC ve mekanik kilit grubu. Süreler özellikler panelinden değiştirilebilir. Varsayılan sargı modelinin 400 V üçgen çalışma noktası temsilidir; gerçek motor etiketi değildir.
- IEC/DIN düşey kumanda yolları ve ANSI/NEMA yatay ladder; güç devresi her ikisinde üç paralel akım yolu. Kablolar, bobinler, yardımcı kontaklar ve sargılar gerçek şema topolojisinde çözülür.
- Motor özellikleri: 2–12 kutup, faz başına R₁/R₂′/X₁/X₂′/Xₘ, atalet, viskoz sürtünme, yük, üç uçlu motor için iç Y/Δ. Çalışırken yük sürgüsü; motor seçilince devir, senkron hız, kayma, elektromanyetik tork, yaklaşık mil gücü, RMS sargı/hat akımları ve gerilimleri, ters bileşen, tepe RMS hat akımı. Sağ panelde son yaklaşık 10 saniyenin devir (yeşil) ve akım (turuncu) eğilimi, farklı eksenler.
- V0.14 tarihçesi: AC termik röle basit I² yük birikimi/soğuma ve açma; ilgili NC/NO geri bildirimi. 250 s eğitim zaman sabiti; gerçek açma sınıfı veya IEC uyumluluk beyanı değildir. Sigorta/şalter hala ideal eşik, kısa devre halinde simülasyon durumu gösterilir.
- Pozitif/negatif/zero sequence RMS eşdeğer devresi, karmaşık düğüm matrisi ve dinamik rotor hızı: faz kaybı ve ters yön etkisi gerçek devre gerilimlerinden hesaplanır. Model doygunluk, gerilim geçişi/transient, rotor derin çubuk etkisi, salınım, PWM sürücü, kalibre üretici parametreleri veya gerçek termal/geçiş testi değildir. Motor devreleri eğitim şemalarıdır; gerçek tesisat, koruyucu cihaz seçimi veya saha uygulaması için kullanılmaz.
- AC düğüm sınırı 180; gerçek zaman mekaniği 20 ms alt adımlarla (işlem süresi sınırı dahil). Gerçek Windows tarayıcı performansı kabulü bekliyor.

### GitHub Pages için hazırlık
ZIP dosyasını açtığınızda depo kökünde **index.html** bulunur. Bu dosya çalışır uygulamadır ve dist içindeki V0.18 ile birebir aynı. Yeni bir GitHub deposuna ZIP'in içindeki dosya/klasörleri (ZIP'i değil) yükleyin; LICENSE ve src dahil olsun. GitHub Pages'i main dalının kökünden yayımlayacak şekilde yapılandırın. Yayımlama yetkisi ve hesabı kullanıcıyla birlikte seçilecek; henüz bir GitHub deposuna yüklenmemiştir. Tarayıcıdan URL ile açılır veya index.html çevrimdışı açılabilir. Uygulamanın herhangi bir sunucu, hesap veya npm paketi gerektirmemesi korunmuştur. Yeni derleme: Node.js 24+ ile `node src/build.mjs`, hem dist hem index güncellenir.

## V0.13 — AC temelinin tarihçesi (V0.14 motor geliştirmesinden önce)
**Laboratuvar → AC / üç faz deneyleri**: R, RL, RC, yıldız + N, dengesiz nötrsüz yıldız, üçgen ve AC bobin kumandası olmak üzere yedi özgün devre. IEC/DIN ve ANSI/NEMA iki yerleşimi vardır; el ile değiştirilmemiş AC deneyleri norm değişiminde yeniden kurulur, düzenlenmiş devrede bağlantılar korunur.
- Tek faz kaynağı varsayılan 230 V RMS; üç faz kaynağı 400 V fazlar arası, 400/√3 ≈ 230,94 V faz–N. Kaynak özelliklerinde gerilim, 50/60 Hz ve üç faz ABC/ACB sırası. Kaynakta üç fazın aynı zaman eksenli çizimleri, faz ve hat akımları, nötr akımı, P (W), Q (var), S (VA), PF. Fazörler kompleks RMS; P/Q/S işaretleri fiziksel hesap. Kablo başına 0,02 Ω eğitim değeri sebebiyle yükte küçük gerilim düşümleri vardır.
- V~/A~ avometre RMS ve iki noktanın kompleks farkını kullanır; iki fazın RMS büyüklükleri eşit olsa bile fazlar arası fark doğru hesaplanır. Scope 40/100/200 ms, aynı grafikte anlık V(t) ve I(t). Scope fazörlerden kararlı durum sinüsünü üretir; anahtarlama transientini kaydetmez. Şemadaki akım animasyonu okunabilir yavaşlatılmış iki yönlü görselleştirme, gerçek 50/60 Hz ekranda birebir takip değildir.
- AC bobin ve AC TON/TOF, anma gerilimi (12–480 V RMS), eşdeğer direnç ve ideal çekme/bırakma; aynı etiketli kontakla çalışır. DC zaman rölesi korunur. Çalıştırınca bobinin yanında geçen/ayarlı süre (0,1 s çözünürlükte), ilerleme çubuğu ve durum; sağ Simülasyon panelinde de sayaç. TON giriş yükselince sayar ve bırakınca sıfırlar; TOF giriş düşüşünde sayar, süre bitince kontağı bırakır. Gizli arıza öğrenci görünümünde otomatik teşhis sayaçları gizlenir.
- Sağ/sol panel ve pencere boyutu değiştiğinde çizim çerçevesi gerçek görünen alanı doldurur. Kareler, semboller ve çizim koordinatları esnetilmez. Hat şablonu açılınca %100 merkez görünüm; çıktı çerçevesi ayrı çizim sınırlarına oturur. Güç hattı varsayılanında faz rengi, mavi N ve yeşil-sarı PE. Renk kullanıcı ayarıdır, tek başına norm uyumu değildir.
- AC ideal tek frekanslı ve ortak referanslı kompleks düğüm çözümü, en fazla 125 bilinmeyen düğüm. R/L/C, mekanik kontaklar, AC bobin/zaman rölesi, basit eşik koruma ve direnç yükleri. DC ve AC kaynak/bobin birlikte, frekans dönüştürücü, doğrultucu, transformatör, gerçek asenkron motor, harmonik, termal ve anahtarlama transient modeli henüz yok; desteklenmeyen devre uyarılır. PE kaynakta 0 V referanslıdır, bu gerçek topraklama veya elektrik güvenliği hesabı değildir. Sigorta/koruma ideal akım eşiğidir. Kararlı sinüs çözümü gerçek saha motor veya şebeke modeline eşdeğer değildir.
- 110 otomatik test grubu (91 önceki + 21 yeni), gerçek Windows Chrome/Edge görünümü ve animasyon kabulü bekliyor.

## DC simülasyonu
- Ayarlanabilir 0–60 V DC ortak referanslı kaynak, eski +24 V / 0 V kaynak ve 24 V kumanda davranışları. Seri/floating bağımsız gerilim kaynakları henüz yoktur.
- Üç uçlu potansiyometre: toplam direnç ve sürgü yüzde 0–100; uç 1'den uç 3'e. IEC görselinde dikdörtgen, ANSI gösteriminde zikzak ve gerçek sürgü terminali. Simülasyon sırasında sürgüyü sağ panelde hareket ettirin; durunca kayıtlı ayara döner. Doğrusal/log/ters log direnç eğrisi, temas direnci, anma gücü, çıkış gerilimi ve sürgü akımı eklendi.
- Diyot/LED: parçalı doğrusal ileri eşik + direnç; ters durumda yaklaşık açık. LED için 20 mA nominal aşım göstergesi (hasar/ısınma modeli değil).
- Kondansatör (µF) ve endüktans (mH, sargı Ω): backward-Euler zaman adımlı yaklaşık RC/RL modeli; DC kararlı durumda C açık, L sargı direnci. Simülasyon durduğunda dinamik enerji durumu sıfırlanır. Yaklaşık 40 ms UI zamanlayıcısı; RC/RL en fazla 0.1 s adım, hareket/darbe içeren devrelerde 2.5 ms veya daha kısa alt adımlar. Ağır devre veya arka plan sekmesinde gerçek zaman garantisi yok. Scope normal 100 ms örnekleme; 0.2 s ve 1 s zaman tabanında hareket/darbe devrelerinin çözüm alt adımlarından örnekler de alınır. Yüksek frekans/transient doğruluk garantisi yok.
- 24 V bobin/kontak ideal çekme ve bırakma; röle, kontaktör ve zaman rölesi (TON/TOF). Sigorta içeren ideal düşük dirençli kısa devrede önce akım hesaplanır ve açma eşiği değerlendirilir. Gerçek termik/manyetik eğriler henüz yok.
- **Laboratuvar → DC deneyleri:** gerilim bölücü, LED, RC, RL, DC motor, step motor ve DC servo olmak üzere dokuz hazır devre (mikrostep ve PWM servo dahil). IEC/DIN ve ANSI/NEMA akım yolu yerleşimleri ayrı.
- V0.13 tarihinde 143 katalog modeli: 132 simülasyon destekli, 11 yalnız çizim. 286 norm gösterimi: 34 karşılaştırılmış, 228 uyarlanmış, 24 taslak. Tam resmî norm doğrulaması yok.

## Hareket ve otomasyon deneyleri
**Laboratuvar → DC deneyleri** menüsünden deney seçin. Çizim normuna uygun yerleşim yüklenir; otomatik sığdırılır.
- **DC motor:** Çalıştır, S1'i tıkla, M1'i seç. Sargı R ve L, ters EMK K·ω, tork K·I, atalet J, viskoz sürtünme ve karşı koyan yük torku. Besleme polaritesi tersse mil ters döner; şalter açınca yük/sürtünmeyle durur. Akım anma sınırı yalnız uyarıdır, otomatik motor koruması değildir. Eski motorDC tip kimliği korunur; önceki eşdeğer r parametresinin yerine yeni windingResistance kullanılır.
- **Step motor:** entegre mikrostep akım kontrollü sürücü (1, 2, 4, 8, 16, 32 bölüm); V+, 0V, STEP, DIR, EN. 6–60 V besleme ve ortak dönüş. EN yüksekken her yükselen STEP kenarı seçili mikrostep bölümü kadar açı komutu; DIR yüksek ileri, düşük geri. Darbe üreticisi 0.5–250 Hz, %20–80 doluluk, 0–60 V; varsayılan 5 V, 20 Hz. Faz akımları ve rotor açısına bağlı tork, atalet, ters EMK, tutma torku ve yükle adım kaçırma/izleme hatası. Çalıştırıp EN, ardından DIR şalterini kullanın; frekans için G1'i durdurulmuş durumda ayarlayın.
- **DC servo:** entegre analog konum sürücüsü. V+, 0V, CMD (0–10 V), EN; 6–60 V besleme, ortak dönüş. PWM hobi servosu değildir. Konum ve hız geri beslemesi, akım ve hız sınırı, yük, tork, sargı akımı, ters EMK ve mekanik aralık. EN'i tıklayın; R1 sürgüsü gerçek CMD gerilimini değiştirir. Hedef ve gerçek açı karşılaştırılır.
- Sağ panelde M1'i seçin: anlık hız, mil açısı, tork, akım, ters EMK ve çalışırken yük torku kaydırıcısı. Step/servo hedef ve hata; step için A/B faz akımı ve komut adımları. Simülasyon panelinde motor mili göstergeleri.
- **Hatlar** araç çubuğuna geri döndü (eski varsayılan toolbar otomatik yükseltilir; özel listeler değişmez). Dosya → Besleme hatları da kullanılabilir. Boş çizimde Kumanda 24 V, Otomasyon L+/M 24 V veya AC Güç 3 faz+N+PE şablonu sağ panelden seçilir. IEC yatay besleme/düşey akım yolu; ANSI düşey ray/yatay merdiven. Boş/elle değiştirilmemiş şablon norm değişince tekrar üretilir. Çizilmiş devreyi silmez. AC şablon V0.13 ile canlı 400 V üç faz RMS beslemesidir.
- Çalıştır yeşil, Durdur kırmızı; pasif durumunda da metin ve ikon kontrastı korunur.

## V0.12 — Mikrostep, PWM servo, şablon ve sınav
- Mikrostep deneyinde varsayılan 1/16, 160 Hz; A/B faz akımları sinüs/kosinüs komutuyla, hedef açısı ve yükle izleme hatası görülebilir. 40 ms ve 100 ms Scope zaman pencereleri PWM darbelerini incelemek için eklendi. Darbe kenarları alt adımlarda ele alınır; güç transistörü anahtarlama modeli değildir.
- PWM servo (analog 0–10 V servodan ayrı): 4,5–6,5 V besleme, ortak 0 V, PWM kontrol ucu; 50 Hz örnek kaynağı ve 1–2 ms darbe genişliği canlı ayar, yaklaşık 0–180° hedef. Geçerli yeni darbe gelmezse 100 ms sonunda sürücü devreden çıkar; üreticiye özel kalibrasyon değildir.
- Araç çubuğu **Hat şablonları**: DC kumanda, otomasyon L+/M, üç fazlı güç (V0.13 ile canlı AC). **Şablonlar**: mevcut devreyi isim verip kablo, eleman, norm ve antetle sakla. Yeni çizimde kullan; eski şablon değişmez. Tarayıcının yerel saklaması sürüm/bilgisayar bazında garanti edilmez, taşımak için .elab-template.json aktarın. Maksimum 40 kullanıcı şablonu.
- **Dosya → Antet**: kurum/okul, proje ve çizim adı, çizim numarası, hazırlayan/kontrol eden, tarih, revizyon, sayfa. Çizim alanını küçültmez. Yazdır/PDF düğmesi tarayıcı yazdırma altyapısını açar.
- **Laboratuvar → Sınav / ödev**: öğretmen başlık, soru ve boş/mevcut başlangıç çizimini seçer; .elab-assignment.json görev dosyasını kaydeder ve öğrenciye dosya olarak gönderir. Öğrenci Aç ile görevi açar; üstte sınav rozeti ve sağda soru görünür. Devreyi çizer ve simüle eder; adı/açıklamasıyla .elab-answer.json teslim dosyasını oluşturur. Öğretmen Aç ile teslimi inceler. Etkin çalışma sırasında başka proje/şablon açma kısıtlanır; çıkış önceki çizimi geri getirir. Arıza çalışmasında da görev ve sınav durumu görünür. Her dosya yerel; ağ gönderimi, otomatik puanlama ve güvenli sınav henüz yok.
- ROADMAP.md ve TODO.md güncel öncelik listesi. DC kullanıcı kabulü açık; V0.13 ilk AC çekirdeği eklendi.

## Bobin/kontak ve çizim
- Bobin ve yardımcı/ana kontak aynı cihaz etiketiyle senkronize olur (IEC K1/KM1, ANSI CR1 gibi). Özellikler panelindeki **Bobin / kontak eşleşmesi** alanı bağlantı sayısını gösterir, kontakta mevcut sahip etiketi seçilebilir. Tek bir bobin veya tek bir koruma elemanının etiketi değişince ilişkili kontak etiketleri de aynı işlemde güncellenir. Birden çok aynı etiketli sahip durumunda otomatik yeniden adlandırma yapılmaz.
- Komponent kütüphanesinde **Tümünü kapat / Tümünü aç**. Tümünü kapat arama filtresini temizler ve kategorileri kapatır.
- Palette bir komponent seçince imleçte gerçek SVG hayalet/terminal önizlemesi. **R** ile yerleştirmeden önce 90° döndürme. Tıkla yerleştir; Esc seçim moduna dön.
- Yatay/dikey kabloya seri eleman bırakma: iki terminal aynı kolon/satırda ve tam kablo üzerinde ise otomatik yönlenir, sembolün içinden geçen iletken kaldırılır ve kablo uçları ayrı kalır. R ile elle verilen yön önceliklidir. Dal ya da başka komponent terminali kesilecekse işlem engellenir. Voltmetre paralel cihaz olduğundan otomatik kesme yapmaz. Üç uçlu ve çok kutuplu cihazlar elle bağlanır. Otomatik kesmede eski güzergâh rengi, kalınlığı, rolü ve dış parçalar korunur.
- V0.9 zoom/pan, tema, grup taşıma/kopyalama, bağlantı noktası, paneller, özelleştirilebilir toolbar ve TR/EN desteği devam eder.

## Avometre ve Scope
Sağ panelde Simülasyon → Avometre (veya Simülasyon menüsü / toolbar Avometre).
- **V DC:** çalışırken iki noktayı sırayla seçin (kırmızı +, mavi −). **A DC:** çalışırken bir kablo parçası seçin; işaret kablo yönüne bağlıdır. Scope mavi gerilim ve turuncu akımı aynı zaman grafiğinde gösterir. Seçilen cihazın gücü, akımı ve gerilimi normal çalışma özelliklerinde görülebilir.
- **Ω / süreklilik:** simülasyonu durdurun. Kaynakları ayrılmış, kapasitörleri boşalmış kabul eden pasif eşdeğer devre üzerinde iki prob. Direnç testinde 100 mV lineer test; diyotlar direnç modunda açık varsayılır. Süreklilik eşiği eğitim modeli için 30 Ω; gerçek cihazlar farklı olabilir. “Süreklilik sesi” seçeneği kısa sentezlenmiş test sinyali çalar. Kontak mekanik durumunu enerjisiz test etmek için şalter/butonu seçip özelliklerdeki **Enerjisiz mekanik test** düğmesini kullanın.
- **Diyot testi:** enerjisiz sanal 3.3 V / 1 kΩ test kaynağı; ileri yönde yaklaşık gerilim düşümü, ters/ açık durumda OL. Devre içi ölçüm paralel yolları da içerir.
- OL = açık ölçüm yolu; — = geçersiz/eksik ölçüm veya model sınırı. İki prob tamamlanınca ölçüm günlüğüne alınır; tekrar okuma için **Ölçümü kaydet**. Eğitim senaryosunda günlük öğrenci raporuna girer.
- Bunlar sanal ölçüm araçlarıdır; gerçek elektrik tesisatı ölçmek veya çalışma izni oluşturmak için kullanılamaz.

## Öğretmen ve öğrenci arıza laboratuvarı
1. Bir devre hazırlayın, durdurun. **Laboratuvar → Arıza laboratuvarı → Bu devreyle arıza çalışması hazırla**. Başlık/görev girin.
2. Hedefi ve arızayı seçin: kablo kopukluğu, ek yüksek direnç, kontak açık/kapalı takılı, cihaz açık/kısa devre, besleme kesik. Aynı hedefte bir arıza; birden çok hedef eklenebilir.
3. Öğretmen görünümünde işaretler ve liste var. Motor arıza katmanıyla çalışır; şemadan cihaz/kablo silinmez. Arıza çalışması sırasında şema düzenleme kilitlidir; ölçümler, kumanda, scope ve çalışan potansiyometre kullanılabilir.
4. Öğretmen kodu girip **Öğrenci deney dosyasını kaydet**. .elab-fault.json dosyasını öğrenci Aç komutuyla açabilir. Öğretmen kendi bilgisayarında **Öğrenci moduna geç** ile önizleyebilir. Öğrenci çizimde konumu gösteren arıza işaretlerini, otomatik potansiyel/akım animasyonunu ve otomatik ayrıntılı elektriksel okumaları görmez; gerçek durumdaki lambalar/bobinler ve ölçüm ekranı kullanılabilir.
5. **Laboratuvar → Hazır arıza deneyi** hemen test edilebilir. Hazır tanıtım deneyinde öğretmen kodu yoktur; kullanıcı kendi deneyini kodla kilitleyebilir. Öğrenci adı/teşhis/gerekçe ve son 250 ölçümle JSON raporu kaydedilebilir.
6. Öğretmen görünümü için kod girin. Uygulama yerel SHA-256 karma değeri kullanır; dosyada arıza verileri açıktır. Bu yalnız eğitim amaçlı arayüz kilididir, güvenli sınav/değerlendirme koruması veya şifreli içerik değildir. Kod için Web Crypto desteği gerekir. Çalışmadan çıkarken önceki çizim geri gelir.

## Geliştirici
    node src/build.mjs
    node --test tests/*.test.mjs

Node 22+ önerilir, npm bağımlılığı yoktur. 110 otomatik test grubu, önceki senaryolar, yeni DC/fault/measurement matematik testleri ve DOM shim kullanıcı etkileşimleri. Gerçek Chromium ikilisi ortamda yok; Chrome/Edge görsel doğrulaması bekliyor. Proje hafızası ARCHITECTURE.md, ROADMAP.md, DECISIONS.md, TODO.md, KNOWN_ISSUES.md, CHANGELOG.md, TEST_REPORT.md dosyalarında.
