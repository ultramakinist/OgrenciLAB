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

# V0.20 — 29 Aralık 2026
- 373 CircuitJS1 katalog, 46 yeni bağlantı aktarımı; toplam 106 çalıştırılabilen örnek. 301 bekleyen kayıt gerekçeli. Sınırlı metin içe aktarma; yeni waveform, Zener ve akım kaynağı.
- Üst Hazır devreler menüsü, kompakt Hat, görünür Büyüt / tam ekran.
- Tek komponent için geri sürüklemede kısalan elastik bağlantılar ve yanlış ağ birleşimi reddi.
- 32 sayfaya kadar sekmeli çalışma, oturum içi ayrı görünüm/geçmiş, bütün sayfaları tek dosyada kaydet/aç.

# V0.19 — 29 Aralık 2026
- 26 CircuitJS1 referanslı, özgün çizimli eğitim uyarlaması; 60 hazır devre. Konu, seviye ve kaynak filtresi. Ham örnek dosyaları dağıtılmıyor.
- Tek Hat düğmesi; mono/üç faz hayaleti, tekerlekle tür seçimi ve çizim başladıktan sonra kilitleme.
- Aile bazında komponent tekerlek seçimi (timer, sensör, kontak, koruma vb.).
- Daha kompakt çalışma alanı, F4 çizim odağı, tarayıcı tam ekran ve sığdırma.
- Elektronik zaman alanı motoruna yüzer sinüs kaynağı. Ayrıntılar lisans ve test raporunda.

# V0.18 — 29 Aralık 2026
- V0.17 kullanıcı ekran görüntüsünde araç çubuğu gizlenince otomatik grid satırları kayıyor, çizim kayboluyordu. Ana grid satırları sabitlendi; otomatik odak kaldırıldı. F4 elle çalışır. START/STOP, Y/Δ ve görünüm kısayolları artık çizim içinde ayrı satır değil, ortak araç çubuğu. Özellikler panelinde konu ve temel/orta/ileri filtreli Hazır devreler (34 özgün örnek).
- Industrial DC/AC çözümleyicileri korunur. Araç çubuğunda DC/AC ↔ EL·t seçimi; ayrı zaman alanı çözümleyicisi. Eski projeler otomatik dönüştürülmez. İsteğe bağlı solver JSON alanı.
- CircuitJS1 kaynaklı üç denetlenmiş GPL-2.0-or-later dosyadan LU, PN diyot ve endüktans hesapları gerçek entegrasyon. vendor/circuitjs1 özgün kaynak ve COPYING; src/build-falstad.mjs yeniden üretim. Paul Falstad, Iain Sharp ve katkıcılara Hakkında ve THIRD_PARTY_NOTICES içinde atıf. Arayüz, örnekler, fontlar, SparseLU veya diğer bağımlılıklar alınmadı.
- Elektronik: 0,2 ms adım, gerçek anlık AC/DC, yüzer iki uçlu DC kaynak, R/C/L, diyot/LED, potansiyometre, anahtar, BJT (Ebers–Moll eğitim modeli ve β), MOSFET (kare yasa, gövde diyodu ve eşik), SCR/TRIAC (idealize tutma ve AC akım sıfır geçişinde bırakma), anlık Scope. Yarım dalga/filtreli doğrultucu, RC/RL, AC RL, NPN, MOS, DC SCR/TRIAC ve 12 V AC TRIAC örnekleri.
- Sadece seçili elektronik motor çalışır; ön derlenen bağlantı, doğrusal LU yeniden kullanımı, 100 matris bilinmeyeni, kare başına 15 ms hesap bütçesi, sınırlı Scope geçmişi. Yavaş donanımda gerçek zamandan geri kalabilir; hız yüzdesi gösterilir. Windows performans kabulü yok.
- PLC, motor/koruma, timer/röle/sensör ve gizli arıza elektronik motorunda henüz desteklenmez; açıkça reddedilir. RMS endüstriyel motoru ayrı. Tam CircuitJS1/SPICE değil; ileri model, sürücü ve Falstad hazır devrelerinin içe aktarımı bekliyor.
- 180 otomatik Node testi başarılı. 150 katalog tipi ve 300 norm gösterimi korundu. HTML yaklaşık 523 KiB. Windows gerçek ekran testi ve GitHub yayını bekliyor.

# V0.17 — 29 Aralık 2026
- 150 katalog tipi: 142 eğitim simülasyonu, 8 yalnız çizim. NPN/PNP transistör, N/P kanallı enhancement MOSFET, SCR ve TRIAC; özellikler panelinde eşik, tetik akımı, iletim direnci, tutma akımı (eleman türüne göre); canlı akım/gerilim ve durum.
- Laboratuvar → DC deneyleri: dört özgün NPN, MOSFET, SCR ve TRIAC anahtarlama örneği; SCR/TRIAC için kapı sinyali kalkınca akım tutma ve ana akımı keserek reset; MOSFET gövde diyodu. İdeal/parçalı doğrusal DC eğitim modeli, analog yükselteç veya şebeke faz açısı modeli değildir.
- F4 veya çizim odak düğmesi, büyük devre çalıştırıldığında otomatik odak, STOP ile geri dönüş. Güç/kumanda/motor görünümü ve kompakt sayaçlar. IEC/ANSI yıldız-üçgen örneklerinde etiketi, terminal numarasını ve sayacı boş alana yerleştirme; çok yoğun şemada isteğe bağlı okuma atlanabilir, tam değer özelliklerde kalır.
- Motor daireleri büyütüldü, terminal koordinatları korundu; yön, hareket, yavaşlama görünür. Animasyon görsel hızda sınırlandırılır (simülasyon devir değeri değişmez).
- 166 otomatik Node test grubu geçti. 300 norm gösterimi, 34 karşılaştırılmış/228 uyarlanmış/38 taslak. Yeni yarı iletken sembollerinin resmî norm doğrulaması ve gerçek Windows tarayıcı kabulü bekliyor.
- Falstad CircuitJS1 açık kaynak deposu araştırıldı (https://github.com/pfalstad/circuitjs1). Kaynak/örnekler bu sürüme alınmamıştır. Sonraki zaman alanı modülü için dosya bazında lisans uyumluluğu, atıf, dağıtım ve teknik çalışma incelenecek; mevcut RMS motoru korunacak.

# V0.16 — 29 Aralık 2026
- Bağımsız akım hesaplanan üç fazlı kablo aracı ve renkli besleme rayı bağlantısı; çizim önizlemesi ve çakışma kontrolü.
- Yıldız-üçgen hazır devresinde canlı durum, sargı gerilimi, akım/devir ve güç-kumanda odakları.
- DC/AC, TON/TOF için ayrı mühürleme ve lamba kolu olan START–STOP; ondalık virgül ve besleme tipi dönüşümü.
- Seri lambanın bobin gerilimini düşürmesi nedeniyle saymama testi; ölçülen gerilim ve teşhis.
- Açık uçta besleme potansiyeli göstergesi ve terminal referans gerilimleri; akım animasyonundan bağımsız.
- 149 otomatik test; gerçek tarayıcı kabulü ve yayın bekliyor.

# V0.15 — 29 Aralık 2026
- DC/AC TON/TOF çekme-bırakma mantığı düzeltildi; üst sayaç, kırmızı IEC tetikleme sembolleri; kalıcı anahtarlı dört deney.
- Kutup başına termik hafıza, soğuma ve reset, B/C/D termik-manyetik kesici, 10/20/30 eğitim açma sınıfı ve motor koruma.
- Faz koruma rölesi ve etiketli kontaklar, faz sırası/kaybı, düşük/yüksek gerilim, dengesizlik, gecikme.
- Yeni motor koruma deneyinde canlı faz düşmesi/kesilmesi, ters sıra, rotor sıkışması; gözlem ve koruma eğrisi.
- 128/128 otomatik test, 288 norm gösterimi; GitHub Pages kaynak paketi hazır. Gerçek tarayıcı kabulü bekliyor.

# V0.14 — 28 Aralık 2026
- Üç ve altı uçlu asenkron motor modelleri; altı uçluya ayrı PE çizim terminali. Kompleks sekans admitansları, kayma/tork ve mekanik atalet/yük.
- Direkt yol verme, ileri/geri, yıldız/üçgen devreleri IEC/DIN ve ANSI/NEMA; elektriksel/mekanik kilitleme, 0,2 s açık geçiş.
- AC termik birikim ve açma; motor özellikleri, canlı yük, devir/akım trendi ve sargı değerleri.
- GitHub Pages için kök index.html ve GPL kaynakları; henüz yayımlanmadı.

# Değişiklik günlüğü
## V0.9
- GPL v3 tam lisansı, Yardım → Lisans, kaynak kodu, kaynak paketleme ve proje hafızası.
- Beş kez yumuşak, eşzamanlı büyüme/parlama ve küçülme/sönme hareketli şimşek logosu; atlanabilen ve kapanabilen açılış; ithaf, slogan, iki dil.
- Bağımsız viewport ve workspace modülleri. %10–%5000 tekerlek zoom, pan, fit extents/selection/window, önceki görünüm ve zoom yüzdesi.
- Çizim kâğıdı, SVG sembolleri, terminal/scope ve palet tema uyumu; dördüncü tema kum beji. Özel renkler korunur.
- Kompakt üst başlık ve araç çubuğu, menüden araç düzenleme; sol/sağ panel sabit/gizli/otomatik/yüzen; yer değiştirme, sabit boyut tercihini saklama.
- Mevcut v2 belge biçimi, solver ve kütüphane korundu; çalışma alanı ayarları ayrı.
- 49 otomatik Node test grubu, V0.8 tekrar testleri ve yeni bağımsız viewport/tercih testleri ile DOM shim callback testleri. Gerçek tarayıcı testi eksik.

## V0.8 ve öncesi
Ayrıntılar: docs/PROJECT_STATUS.md, docs/README_V0.8.md ve sürüm raporları.

## V0.10
- 0–60 V ortak referanslı DC kaynak, üç uçlu potansiyometre (çalışırken ayar), LED/diyot ve RC/RL yaklaşık fizik modelleri; sigortalı ideal kısa devrede koruma trip çözümü. 4 özgün hazır devre.
- Avometre V/A, Ω, continuity (30 Ω, isteğe bağlı sanal ses), diyot testi, W/ kaynak terminali okuması; enerjisiz mekanik test ve ölçüm günlüğü.
- Öğretmen ve öğrenci arıza katmanı, 6 tip arıza; egzersiz ve teşhis JSON dosyaları, yerel kod, gizli öğrenci göstergeleri.
- Kütüphane tümünü aç/kapat, yerleştirme hayaleti ve R, yatay/dikey gerçek seri insertion. Bobin/kontak etiketi eşleştirme ve tek sahibin yeniden etiketlenmesi.
- 135 model, 270 gösterim; 34 karşılaştırma, 222 uyarlama, 14 taslak. 63 test grubu.


## V0.11
- DC motor: elektrik/mekanik dinamik, kalkış/ters EMK, akım, tork, hız, atalet, yük ve ters yön.
- Entegre step ve analog konum servo sürücüleri, DC darbe kaynağı, 3 özgün deney. Canlı yük ve konum ayarı, mil göstergeleri.
- Pot sürgü temas direnci, direnç eğrileri, anma gücü/uyarı, sürgü akımı ve gerilimi.
- Otomatik hat ve L+/M otomasyon şablonu, eski varsayılan toolbar göçü; yüksek kontrastlı start/stop.
- 77 otomatik test grubu, 14 yeni motor/pot/hat testi, genişletilmiş UI shim testi.

## V0.12
- STEP/DIR mikrostep 1/2/4/8/16/32; sin/cos faz akımları ve darbe kenarı zaman adımı; 0.5–250 Hz kaynak.
- 50 Hz, 1–2 ms komut kaynağı ve PWM servo; zaman aşımı, yük ve konum; iki yeni iki-normlu deney, Scope 40/100 ms pencereleri.
- Özelleştirilebilir kullanıcı/besleme hattı şablonları, içe/dışa aktarım, norm ve antet, çıktı önizleme/yazdır/PDF.
- Öğretmen çizim sorusu, öğrenci görevi ve teslimi; yerel dosya alışverişi, sınav rozeti ve sağ panel. Gizli arıza görev paneli.
- 140 model, 91 otomatik test grubu. Güncel yol haritası ve açık kabul maddeleri.

## V0.13
- Tek ve üç faz sinüs AC kompleks RMS düğüm çözümü (R/L/C, ideal anahtar/koruma, AC bobin ve AC TON/TOF). 230 V/400 V, 50/60 Hz, ABC/ACB. Yedi özgün AC deney; P/Q/S, PF, kaynak faz grafiği, RMS problar ve anlık Scope.
- Dengesiz nötrsüz yıldız, dengeli yıldız/üçgen, faz kaybı/arızalar, akım eşikli ideal sigorta. Gerçek AC motorlar çizim-only kalır.
- Şemada ve simülasyon panelinde canlı TON/TOF geçen/preset süre ve ilerleme; DC/AC ortak zaman durumu.
- Görünür çizim alanına göre büyüyen çerçeve, oranlı viewport ve ayrı baskı çerçevesi, hazır rayda %100 merkez; renkli üç faz hatları.
- 143 model / 132 sim / 11 yalnız çizim, 286 sembol. 110 otomatik test.
