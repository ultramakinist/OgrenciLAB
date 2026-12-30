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

# Bilinen eksikler ve sınırlar — V0.18
Önceki sürüm maddeleri tarihsel kayıt olarak saklanmıştır; V0.18 güncellemesi en alttadır.
- V0.9 HTML ve DOM olay testleri başarılı; bu yürütme ortamında Chromium ikilisi bulunmadığından gerçek tarayıcı görüntüsü, işletim sistemi davranışı veya FPS ölçümü yapılmadı.
- 24 V DC ideal eğitim çözümü; AC/üç faz/sürücü fiziği, termik geçişler ve ileri osiloskop henüz uygulanmadı. 134 modelin bazıları yalnız çizimdir.
- 268 sembolün sadece 34'ü üretici referansıyla karşılaştırılmıştır; tam IEC/DIN veya ANSI/NEMA uygunluğu için resmî kaynak ve uzman denetimi gerekir.
- Tema kontrast düzenlemeleri CSS olarak uygulanmıştır; gerçek cihaz görsel kontrolü bekliyor. Özel kablo renginin kontrastını kullanıcı seçer.
- Paneller uygulama içi yüzen pencerelerdir, ayrı tarayıcı/OS penceresi yok. Kullanıcı tercihleri aynı tarayıcı ve dosya bağlamında, yerel depolama izinliyse kalıcıdır. Yüzen konum/ölçü ve Scope yüksekliği oturum içidir. Mini harita, pinch zoom ve sekme başına ayrı viewport henüz yok.
- Proje açıldığında görünüm %100'e sıfırlanır; tüm çizime sığdırma ayrı komuttur. Ortak çekirdek modülleri ilk adımda sadece mevcut elektrik/DC'de kullanılır.
- CADe dosyaları sadece alan incelemesi. Falstad içe aktarımı, PDF/animasyon dışa aktarımı ve antet yok. Arıza laboratuvarı V0.10, potansiyometre ve hareket modelleri V0.11 ile eklendi.
- Offline yerel çalışma okul/lab örneklerini simüle eder; gerçek canlı sınıf, cihaz çıkışı veya güvenli saha kontrolü sağlanmaz.

## V0.10 ek teknik sınırlar
- 0–60 V ayarlanabilir kaynaklar ortak mutlak 0 V referanslıdır. Seri yüzer kaynaklar, kaynak iç direnci ve gerçek akım limitleri yok. V0.10 tarihsel durumunda DC motor sabit direnç eşdeğeriydi; V0.11 ile değiştirildi. AC motor ve AC sürücü çizim-only.
- Yüksek frekans RLC/elektronik çözümü değildir: yaklaşık backward-Euler, sınırlı zaman adımı ve 100 ms Scope. Tarayıcı arka planında zaman yavaşlayabilir. Kondansatör/indüktörün stop sırasında enerjisi sıfırlanır. İdeal kaynak ve kablo empedansları eğitim varsayımlarıdır. Diyot/LED PWL, güç/akım uyarısı model bilgisi; hasar, termal ve üretici eğrileri yoktur.
- Direnç/süreklilik ölçümü pasif, de-energized/disconnected-source eşdeğer; diyotlar ohm modunda açık, diyot testi 3.3V / 1k. Gerçek ölçüm cihazının hata toleransı ve güvenlik dereceleri modellenmez. 30Ω continuity eğitim eşiğidir.
- Arıza dosyasında çözüm verisi yerel JSON olarak vardır. SHA-256 öğretmen kodu sadece UI kilidi; tarayıcı Web Crypto desteğine bağlıdır. Güvenli sınav değildir. Bir hedefte bir arıza, birden çok hedef mümkün; potansiyometre ve çok kutuplu elemanda yüksek direnç her model dalına eklenir.
- V0.10 tarihsel 135 model / 270 sembol, 34 kaynak karşılaştırması, 222 uyarlama, 14 taslak. Pot sembolü iki profil için özgün draft olarak işaretli; norm sertifikasyonu yapılmadı.
- V0.10 Node/DOM shim testleri başarılı, Chromium ikilisi eksik olduğundan gerçek görsel/işletim sistemi/browser event testi yapılmadı.


## V0.11 kabul sınırları
- Motor sabitleri örnek eğitim değerleri; gerçek üretici motoru veya veri sayfasıyla kalibrasyon yok. Fırçalı DC modeli sargı ve rotor dinamiği içerir. Step/servo modelleri entegre sürücüdür; ayrı transistör/H-köprü anahtarlama, mikrostep, PWM hobi servo, BLDC/PMSM/enkoder fiziksel çözümü yok. DC servo 0–10 V konum komutudur.
- Sürücü besleme akımı bir alt adım gecikmeli ortalama DC yük ile temsil edilir, geri beslenen frenleme enerjisi DC baraya modellenmez. Akım/konum uyarıları hasar ya da gerçek termik model değildir. Step çıkış açıları ve servo doğruluğu parametrelere bağlı yaklaşık modeldir. Aşırı parametreler gerçek motor verileri olarak kullanılamaz.
- Hızlı devrelerde 2.5 ms veya daha kısa alt adım ve 24 ms hesap bütçesi. Ağır devrede simülasyon zamanı gerçek zamandan geri kalabilir; tarayıcı arka planda zamanlayıcıları yavaşlatabilir. PLC kontrolü veya gerçek sürücü bağlanmaz.
- 138 katalog modeli / 276 sembol; 34 karşılaştırılmış, 222 uyarlama, 20 taslak. Yeni blok sembolleri özgün eğitim taslakları, pin dizilimi üretici standardı değildir.
- 77 otomatik Node test grubu ve DOM shim tamamlandı; gerçek Chromium çalıştırılabilir dosyası yok. Renkler, gerçek fare/slider davranışı ve Windows Chrome/Edge için kullanıcı kabul testi gerekli. AC çözümü henüz başlanmadı. DC ortak referans sınırlaması, SPICE düzeyinde yüksek frekans ve termal koruma modelleri devam listesinde.

## V0.12 açık sınırlar
- Mikrostep ve PWM konum servo eklendi; sürücü ortalama akım/konum modelidir, ayrı transistör anahtarlama, geri beslenen enerji ve üretici doğrulaması yok. Yüzer gerilim kaynağı/MNA, gerçekçi termal koruma, yüksek frekans ve AC/üç faz fizik modelleri henüz tamamlanmadı. Üç faz güç şablonu çizim amaçlıdır.
- 140 model / 280 gösterim; 34 karşılaştırılmış, 222 uyarlanmış, 24 taslak. IEC/ANSI tam norm uyumu iddia edilmez.
- Tarayıcı yerel depolaması tek dosya/sürüm ya da başka cihaz arasında kalıcı olmayabilir; şablonları dosyaya aktarın. Antet ve tarayıcı yazdır/PDF mevcut; gerçek baskı, sayfalama ve tarayıcı görünümü kabul testi bekliyor.
- 91 otomatik test (Node/DOM shim); gerçek Windows Chrome/Edge, pointer, canlı FPS ve baskı/PDF doğrulanmadı.
- Öğretmen görev dosyası ve öğrenci teslimi kullanıcı tarafından gönderilir. Canlı ağ gönderimi, otomatik değerlendirme, çoklu soru, süre, güvenli sınav ve merkezi yetkilendirme henüz yok. Yerel sınav/arıza UI sınırlamaları değiştirilebilir, kurumsal güvenlik değildir.

## V0.13 tarihsel açık sınırlar (motor için aşağıdaki V0.14 notları geçerlidir)
- İlk AC çözümü kararlı sinüsoidal RMS fazör, tek ortak frekans, ortak referans (kaynak N ve PE 0 V), en çok 125 bilinmeyen düğüm. Gerçek topraklama, şebeke kısa devre kapasitesi, kaynak iç empedansı, harmonikler, güç elektroniği, fiziksel transformatör, asenkron motor ve karma AC/DC yoktur. AC motorlar 11 çizim-only model içindedir. İdeal AC koruma akım eşiği; AC bobin/TON/TOF eşdeğer direnç ve nominal gerilim eşiği, gerçek üretici eğrisi değil.
- Scope AC anlık kararlı sinüs üretir, gerçek açma-kapama transientini saklamaz. AC akış animasyonu yavaşlatılmış görsel temsildir. 143 model, 286 gösterim: 34 karşılaştırılmış, 228 uyarlanmış, 24 taslak; resmî norm uygunluğu sertifikası yoktur.
- Ekran çerçevesi otomatik görünen alana uyarlanır; timer sayacı aynı modelden değer okur. Gerçek tarayıcı, zoom ve farklı ekranlar, baskı, CPU/FPS ve sayaç görsel kabulü açık. Node + DOM shim 110 otomatik test başarılı. 

## V0.14 açık sınırlar
- Üç faz asenkron motor modeli eklendi; altı uçlu motor Y/Δ dış kablolama ile çalışır. Tek faz motor, VFD ve transformatör henüz çizim amaçlı.
- Motor modeli eğitim amaçlı sekans eşdeğeri ve mekanik dinamik; anlık manyetik geçişler, gerçek enerjilendirme inrush dalgası, harmonikler, üretici testleri, sıcaklık, izolasyon ve gerçek arıza güvenliği hesaplanmaz. 0,2 s yıldız/üçgen açık geçişi örnek ayardır, gerçek saha önerisi değildir.
- Termik koruma basit birikim/soğuma, gerçek açma sınıfı değildir. Kısa devre algısı modelin güvenli simülasyon sınırını verir, gerçek akım büyüklüğü değildir. PE sembolü ve uçları gösterilir; gerçek PE güvenlik hesabı yok.
- 180 bilinmeyen düğüm sınırı ve zaman-adım bütçesi var. Daha ağır devrelerin düşük donanım performansı/gerçek zaman doğruluğu kabul gerektirir.
- Gerçek tarayıcıda çalışma/pixel ve giriş cihazı testi yapılmadı; Node testleri ve DOM shim var. GitHub Pages henüz oluşturulmadı. IEC/DIN ve ANSI/NEMA sembolleri eğitim taslağıdır; bütün kütüphane resmî norm sertifikası taşımaz.

## V0.15 açık sınırlar
- Koruma eğrileri eğitim eşdeğeridir. B/C/D eşikleri bant ortalarından temsilî, 10/20/30 sınıfı nominal tek çalışma noktasından normalize, gerçek cihaz tolerans bantları veya laboratuvar ölçümü değildir. Sigorta modeli hâlâ ideal eşiğe dayanır.
- Akım tabanlı faz kaybı ve gerilim tabanlı faz monitörü ayrıdır; gerilim monitörü kendi bağlantı noktasını ölçer. Motor geri beslemesi bir fazın gerilimini maskeleyebilir; hassasiyet ayarına göre sonuç değişir.
- Manyetik açma tek simülasyon adımındadır, gerçek milisaniye transienti değildir. Şebeke kısa devre empedansı, ark, gerçek PE güvenlik/selektivite hesabı ve sıcaklık °C hesaplanmaz. Isıl birikim normalize bir değerdir.
- 128 otomatik test başarılı; canlı sayaç gerçek duvar saatiyle DOM shim ortamında test edildi. Gerçek Windows/Chrome/Edge çizim, tıklama, renk/tema, performans ve GitHub Pages kabulü henüz yok.
- 144 model, 288 sembol gösterimi (34 karşılaştırılmış, 228 uyarlanmış, 26 taslak). Tam resmî standart uygunluğu iddia edilmez.

## V0.16
- Üç faz kablo üç ayrı iletkendir, tek bir çok damarlı kılıf objesi veya gerçek kablo kesiti/ısı modeli değildir. Renkli güç raylarına dokunarak uygun yönde üç terminal grubuna bağlanır; ray-ray bağlama, her geometrinin otomatik yönlendirilmesi ve renkleri değiştirilmiş rayların otomatik tanınması henüz desteklenmez.
- TON/TOF bobin besleme gerilimi direnç/AC fazör eğitim modeliyle hesaplanır. Seri lamba, eksik mühürleme ya da yanlış bobin anma gerilimi nedeniyle saymama doğru davranış olabilir. Teşhis bir öneridir; gerçek cihazlarda elektronik zaman rölesinin ayrı besleme/tetik uçları ve üreticiye özgü eğriler henüz genel olarak modellenmez.
- Gerçek Windows Chrome/Edge çizim ve performans testi halen açık; karma AC/DC fizik, üretici motor ve koruma kalibrasyonu tamamlanmadı. GitHub Pages henüz yayımlanmadı.

## V0.17
- Yarı iletken DC modelleri ideal eşik ve iletim direnci kullanır; BJT beta/doğrusal yükseltme, MOSFET kapı yükü/kesim altı, SCR/TRIAC AC komütasyon, faz kesme ve motor sürücüleri yoktur. AC şeması bunları içerirse fazör çözümü bloke edilir.
- Motor görsel hareketi yönü koruyarak maksimum 2 tur/s görsel hızla sınırlıdır; sayısal model devri bundan bağımsızdır. Yeni 12 sembol gösterimi taslak; tam IEC/ANSI uygunluğu kanıtlanmadı.
- Yoğun şemada boşluk bulunamayan açıklamalar gizlenebilir; her tam değer özellikler panelinde erişilebilir. Gerçek tarayıcı ekran ve etkileşim kabulü bekliyor.
- CircuitJS1 kaynak dosyaları henüz alınmadı; lisans ve entegrasyon çalışması plan.

## V0.18
- Ekran kayması düzeltildi; gerçek Windows tema/çözünürlük, F4 ve yıldız-üçgen kabulü bekliyor. DOM shim gerçek CSS motoru değildir.
- Elektronik ön sürüm: temel destekli elemanlar, 100 bilinmeyen, sabit 0,2 ms adım. SCR/TRIAC gate yaklaşık direnci/tutma, BJT Ebers–Moll, MOSFET kare-yasa yaklaşımları; yüksek frekans, üretici modelleri, AC motor, PLC, arıza modu yok. AC ölçümleri anlık, RMS değil. Akım sıfır geçişi testi var, gelişmiş faz açısı kontrolü yok.
- Karmaşık nonlineer devrede süre bütçesi simülasyonu yavaşlatabilir; oranı kontrol edin. Okul PC'si ölçümü ve worker optimizasyonu yapılmadı.
- Falstad örnek aktarımı henüz yok; Hazır Devreler listesi özgün 34 örnek.

## V0.19 güncel sınırlar
- CircuitJS1 hazır devreler bire bir dosya dönüşümü değil; 26 uyarlama, 347 henüz bekliyor. Frekans taraması ve yüksek frekans deneyleri genelleştirilmedi; elektronik sinüs 200 Hz ile sınırlı.
- Gerçek Windows tarayıcı ve düşük donanım performans kabulü bekliyor; DOM ve matematik testleri ekran görüntüsü testi değildir.

## V0.20 güncel sınırlar
- 301 CircuitJS1 kaydı bekliyor; XML ve özel model aktarımı tamamlanmadı. 46 yeni devre kısa zaman adımı/yakınsama testi görmüştür; orijinal dinamik doğrulama ve gelişmiş Scope eşlemesi yoktur. Yüksek frekans (200 Hz üstü) ve yüksek boyutlu devreler sınırlandırılır.
- Sheet'ler bağımsızdır; sayfalar arası bağlantı/simülasyon yoktur. Aktif sayfa yazdırılır. Görünüm ve geri alma geçmişleri oturum içindedir.
- Elastik tek komponent hareketi en yakın sabit bağlantı üzerinden çalışır. Farklı ağ ile kısa devre riski olan değişiklik reddedilir; engel etrafında genel amaçlı otomatik rota çözümü henüz yoktur. Grup hareketi eski algoritmayı koruyor.
- Gerçek Windows tarayıcı görsel ve performans kabulü, GitHub Pages yayını bekliyor.
