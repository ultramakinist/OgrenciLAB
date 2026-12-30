# ÖğrenciLab — Ana yol haritası ve yapılacaklar
**V0.24 · 30 Aralık 2026**  
**Proje:** M. Erdem KÜÇÜK ve ChatGPT (Dahi Şirin)  
**Hedef:** Liseden üniversiteye ücretsiz, açık kaynaklı, çevrimdışı, gerçek zamanlı öğrenme. GPL v3.

## V0.24 — 30 Aralık 2026
- 255 çalıştırılabilir hazır devre: 188 doğrudan CircuitJS1 dönüşümü (+52), 26 uyarlama ve 41 özgün örnek. 373 kaynak kaydının 159'u bekliyor. Kategoriler ve zorluk filtreleri korunur.
- 215 komponent, 208 simülasyon tanımı, 7 çizim tanımı; 430 IEC/DIN–ANSI/NEMA sembol varyantı, 80 ana araç, 31 model ailesi. Sembol denetimi 34 karşılaştırılmış, 346 uyarlanmış, 50 taslak; standartlara tam uygunluk sertifikası yoktur.
- CCII±, dört kontrollü kaynak, sayısal göstergeler, sayaçlar, SPDT, elektronik röle, kondansatör ESR ve başlangıç gerilimi, batarya iç direnci; kısıtlı XML içe aktarma ve isimli ideal netler.
- Sabit Hat düğmesi Çalıştır/Durdur yanında; tekerlekle 1/3 faz seçimi. Ayrı çalışma penceresi kullanıcı tıklamasıyla açılır; engellenirse aynı pencerede devam. İşletim sistemi düzeyinde zorunlu büyütme yoktur.
- Antet: sağ alt silik küçük ön izleme, tıklayınca canlı ön izlemeli düzenleme. Seçimsiz Özellikler panelinden ve Dosya menüsünden de erişim. Çizim alanında satır ayrılmaz; simülasyon, kablolama ve sürükleme sırasında gizlenir. A4 yatay PDF/kâğıt çıktısında sağ alt teknik antet, kurum, çizim adı/no, hazırlayan, kontrol, tarih, revizyon ve sayfa. Sayfa alanı boşsa otomatik sayfa numarası. Gerçek tarayıcı PDF baskısı ayrıca doğrulanmalı.
- Sayısal regresyon ve dönüştürme testleri devrelerin çalıştırılabilirliğini sınar; tüm fiziksel dalga biçimlerinin özgün CircuitJS1 ile eşleştiğini kanıtlamaz.

### V0.25 ve sonrası — öncelikli
- [ ] Windows gerçek tarayıcı kabul testi: pencere açılışı, antet/PDF, hat yerleştirme, temalar, yıldız-üçgen ve ekran ölçekleme.
- [ ] GitHub deposuna yükleme, kaynak atıfları ve örneklerin ayrı katkıcı/lisans kayıtlarının dağıtım öncesi incelemesi.
- [ ] Kalan 159 CircuitJS1 kaydı: 54 desteklenmeyen cihaz, 34 simülasyon testi, 31 XML, 22 model, 15 bant genişliği, 3 ölçek. Önce ortak model aileleri, sonra yeniden dönüşüm.
- [ ] Gerçek dalga biçimi karşılaştırması, Scope ve ölçüm testleri; osilatörler, özel IC, ADC/DAC, alt devre, iletim hattı ve gelişmiş nüve kayıpları.
- [ ] IEC/DIN ve ANSI/NEMA sembol doğrulaması; düşük donanım performansı.
- [ ] Asıl kapsam korunarak pnömatik/hidrolik ve PLC modülleri, ideal/saha modu, sınav ve arıza kütüphanesi.


Bu liste her teslimde güncellenir. [x] = kodlandı ve mevcut otomatik testler geçti; gerçek tarayıcı kabulü ayrı maddelerdir. [ ] = bekleyen veya henüz tamamlanmamış iş. Bir sonraki faza geçerken önce ilgili kabul testleri yapılır. Sürüm numaraları kesin taahhüt değildir.

## V0.23 — Manyetik nüve, elektronik kütüphane ve geniş çalışma alanı · 30 Aralık 2026
- Tek fazlı/üç fazlı doyumlu trafo ve doyumlu endüktans: karşılıklı endüktans, yumuşak tanh doyum eğrisi ve geçmişe bağlı play modeli ile basit histerezis. Sargı direnci, kuplaj, diz akımı, koersif akım ve histerezis payı ayarlanabilir. Lineer trafo modelleri korunur; doyumlu modeller elektronik zaman alanı çözücüsündedir. Üç faz modeli üç bağımsız çekirdekli bankadır; ortak çekirdek davranışı değildir.
- Özellikler panelinde akı bağlanımı (V·s), primer-referanslı mıknatıslanma akımı, doyum göstergesi ve son 240 örnekten canlı iₘ–λ grafiği. Bu grafik B-H malzeme ölçümü değildir; nüve geometrisi, frekansa bağlı kayıp ve gerçek malzeme parametreleri henüz yoktur.
- Analog elektronik anahtar (kontrol eşiği ve sonlu açık/kapalı direnç), legacy momentary mantık girişleri, lojik gösterge pull-down, elektronik direnç alt sınırı 1 mΩ, kapasitans alt sınırı 1 pF. Legacy transformatör uç eşleşmesi düzeltilmiştir; Falstad doyumlu örnekleri histerezissiz eğitim modeliyle uyarlanır.
- Hazır devreler: **203 çalıştırılabilir giriş** (136 doğrudan CircuitJS1 dönüşümü, 26 eski uyarlama, 41 yerel örnek). 40 ek dönüşüm; 96 eski dönüşüm korunur. 373 arşiv kaydının 211'i bekler. Yeni yerel örnekler doyumlu tek faz ve üç faz Y/Y trafo.
- Kütüphane: 193 komponent, 186 simülasyon modeli, 7 yalnız çizim, 386 IEC/ANSI sembol varyantı; **76 ana kütüphane aracı, 27 model ailesi**. Temel elektronik yedi, besleme ve motorlar üçer açılır alt grup. Mantık giriş/çıkışları mantık grubunda. Arama ve tümünü aç/kapat alt grupları da kapsar. Model ailesi seçip fare tekerleğini çevirerek yerleştirme hayaleti ve tipi değişir; MOSFET dört N/P enhancement/depletion modeli, JFET, diyot, SCR/TRIAC, transformatör, endüktans, flip-flop ve giriş sayılı mantık kapıları. Bağlı komponentte pin yerleşimi değişen dönüşüm engellenir.
- Başlangıçta geniş çizim modu; F4 veya panel butonuyla normal çalışma alanı. Tek tarayıcı penceresi kullanılır. Açılışta Tam ekran başlat seçeneği veya üst çubukta tam ekran düğmesi; tarayıcı güvenlik kuralları gerçek tam ekran için kullanıcı eylemi ister. Tam ekran reddedilirse mevcut geniş çalışma alanı devam eder. Yeni pencere veya sekme açılmaz.
- Limitler: kontrollü kaynakların tamamı, özel IC'ler, XML, iletim hatları, gerçek nüve kayıpları ve geniş devrelerde performans doğrulaması bekler. Tüm aktarım testleri sayısal stabilite içindir, tam devre fiziksel doğrulaması değildir. Gerçek Windows tarayıcı ve düşük donanım kabul testi yapılmamıştır.

### Sıradaki büyük paket — V0.24 için hedef
- [ ] Birden çok ilgili özelliği tek sürümde birleştir; küçük düzeltmeleri biriktir, toplu test ve tek ZIP/HTML teslim.
- [ ] Kalan 211 devrenin engellerini model ailelerine göre çöz: kontrollü kaynaklar (VCCS/CCCS/VCVS/CCVS), CCII, analog çoklayıcı, özel op-amp, 7 segment/sayaç/ADC-DAC, SCR, elektronik röle vb.
- [ ] XML ve alt devre içe aktarma, başlangıç koşulları, osilatör davranış testi ve daha çok Falstad örneği. Desteklenmeyenleri hazır çalışan listeye ekleme.
- [ ] Ölçüm, Scope ve kontrollü/sinyal kaynaklarının deneyleri; nüve kayıpları, ortak üç faz çekirdeği, model doğruluğu ve büyük ağ performansı.
- [ ] GitHub dağıtımı ve gerçek Windows kabul testi; ücretsiz GPLv3 ve hafif modüler mimari korunacak.

## V0.22 — Transformatörler ve elektronik modeller · 30 Aralık 2026
- Tek fazlı ve üç fazlı (12 uçlu, üç bağımsız çekirdekli banka) transformatör: sarım oranı, primer endüktansı, manyetik kuplaj ve sargı dirençleri. AC RMS ve elektronik zaman alanı çözücülerinde lineer karşılıklı endüktans modeli. İzole sekonderde diferansiyel gerilim ölçülebilir; primer-sekonder ortak bir toprak varsayılmaz.
- N/P JFET ve N/P depletion MOSFET; alan etkili transistörün kesim/iletim modeli.
- D ve JK flip-flop (resetli seçenekler), SR latch, dört bit ikili sayaç, üç durumlu mantık giriş/çıkışı ve davranışsal 555 zamanlayıcı.
- Elektronik kaynaklar için 20 kHz üst sınır; 200 Hz üzerindeki kaynaklara göre zaman adımı küçülür (periyot başına en az 80 adım). Scope kısa zaman ölçekleri; yüksek frekansta gerçek zaman performansı devre büyüklüğüne ve bilgisayara bağlıdır.
- Hazır devre kütüphanesi: **161 çalıştırılabilir giriş** (96 doğrudan CircuitJS1 aktarımı, 26 eski uyarlama, 39 yerel örnek); 373 arşiv kaydının 251'i bekliyor. Yeni yerel örnekler: 230/24 V trafo, üç faz Y/Y, trafo zaman alanı, D flip-flop, 555 astable. Konu ve zorluk filtreleri korunur.
- 189 komponent: 182 simülasyon modeli, 7 yalnız çizim; 378 sembol varyantı. IEC/DIN ve ANSI/NEMA çizimleri referanslı eğitim taslağıdır; sertifika iddiası yoktur.
- Limitler: çekirdek doyumu, histerezis, üç faz ortak çekirdek/ sıfır dizi, kapasitif sargı kuplajı, ayrıntılı 555/flip-flop geçiş süreleri, gerçek parça model kütüphanesi ve tam adaptif hata kontrollü zaman adımı sonraki aşamadadır. Hazır devrelerin sayısal stabilitesi, tüm çalışma noktalarının doğrulandığı anlamına gelmez. Mevcut destek dışı dosyalar çalışır olarak gösterilmez.

### Sıradaki
- [ ] 251 bekleyen devre için kontrollü kaynaklar, özel dijital/analog entegreler, kapsamlı XML aktarıcı, başlangıç durumları ve osilatör testleri.
- [ ] Trafo doyumu/histerezis, ortak üç faz çekirdeği ve kapsamlı arıza modelleri.
- [ ] Fiziksel doğruluk (ölçüm, frekans cevabı), yüksek frekansta performans ve gerçek Windows kabul testi.
- [ ] GitHub dağıtımı; pnömatik/hidrolik modülleri ayrı yüklenebilir mimariyle ilerletme.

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

## V0.20 — Devre içe aktarma, sayfalar ve çizim alanı
- [x] Arşivdeki 373 CircuitJS1 örneğinin konu, zorluk ve durum envanteri.
- [x] 46 yeni devre bağlantı aktarımı, 26 önceki uyarlama korunarak toplam 72 CircuitJS1 örneği / 106 çalıştırılabilir hazır devre.
- [x] Üst Hazır devreler menüsü, arama, konu/seviye/kaynak filtresi; bekleyen örnekleri açıklamalı göster.
- [x] Sınırlandırılmış eski CircuitJS .txt içe aktarma; kaynağın biçim, faz, ofset ve görev oranı; ideal akım kaynağı ve Zener.
- [x] Ön planda Büyüt/F4 ve tam ekran; yalın faz seçici Hat.
- [x] Tek komponent ileri–geri hareketinde elastik kablo kısaltma, birleşimleri ve kablo biçimini koruma.
- [x] 32 bağımsız sheet, ayrı görünüm/geri alma, çok sayfalı JSON kaydet/aç.
- [ ] 301 bekleyen CircuitJS1 devresi: yeni eleman modelleri (op-amp, lojik, transformatör, 555, kontrollü kaynaklar, alt devreler), XML, yüksek frekans, adaptif adım; özgün Scope ve dinamik doğrulama. Sırayla küçük gruplar halinde.
- [ ] Sheet'ler arası elektriksel bağlantı ve bütün sayfaları toplu PDF çıktı alma.
- [ ] Karmaşık rota engeli için gelişmiş yönlendirme; grup hareketinde gelişmiş elastik sınır bağlantıları.
- [ ] Gerçek Windows/Chrome ekran ve düşük donanım kullanıcı testi, GitHub Pages yayını.

## V0.19 — Hazır devreler ve yerleştirme
- [x] Tek Hat butonu, imleç hayaleti ve 1/3 faz tekerlek seçimi.
- [x] Zaman rölesi ve tanımlı diğer komponent ailelerinde tekerlekle tip seçimi.
- [x] F4 çizim odağı, tam ekran ve kompakt paneller.
- [x] CircuitJS1 kaynak lisansı incelemesi, 26 eğitim uyarlaması; toplam 60 örnek, konu/seviye/kaynak filtresi.
- [ ] Windows gerçek ekran ve etkileşim kabulü; FPS, düşük donanım testi.
- [ ] CircuitJS1 kalan 347 örneğin uygunluk incelemesi, desteklenen dosyalar için genel içe aktarıcı; ileri elektronik.
- [ ] GitHub Pages yayını (henüz yapılmadı).

## 1 — DC temelini koru ve kabul testlerini tamamla
- [x] DC kaynak, R/L/C, diyot/LED, üç uçlu pot, bobin–kontak, zaman rölesi, temel sensör/koruma, akım–gerilim ve hareket animasyonları.
- [x] Avometre V/A/Ω/süreklilik/diyot, iki renkli Scope, ölçüm günlüğü.
- [x] Fırçalı DC motor, analog konum servo, STEP/DIR motor sürücüsü, 1–32 mikrostep bölümü, PWM konum servo; canlı komut, yük ve hedef/gerçek açı.
- [x] Dokuz DC özgün deney; IEC/DIN ve ANSI/NEMA görünüm seçenekleri.
- [x] Çizim, kablo, ghost/R, yön değişimi, çoklu seçim/kopyalama, zoom, tema, araç çubuğu ve panel ayarları.
- [x] Kullanıcı şablonları: besleme hattı şablonları, hazır eleman/kablo, antet, aktar/kaydet/aç.
- [x] Arıza çalışması ve çizim ödevi/sınavı: kalıcı sınav etiketi, sağ görev paneli, öğretmen soru dosyası, öğrenci teslim dosyası, manuel inceleme.
- [ ] Erdem'in Windows Chrome/Edge kabulü: çalıştır/durdur, dört tema, imleç/drag, R, çoklu seçim ve yatay/düşey otomatik kablolama.
- [ ] Motor kabulü: 1/16 mikrostep; faz akımlarını ve hedef/gerçek açı farkını gözle; PWM 1/1,5/2 ms komut, besleme kesilmesi, yük; iki normda aynı elektriksel sonuç.
- [ ] Şablon kabulü: özgün 24 V, elemanlar ve antetle kaydet; uygulamayı tekrar aç; şablonu aktar ve başka bilgisayarda aç; özgün projeyi değiştirmeden yeni çizim oluştur. Baskı/PDF çıktısını gerçek tarayıcıda incele.
- [ ] Sınav kabulü: öğretmenden çizim görevi, öğrenci dosyayı açar, sağda soru ve sınav rozeti, ölçüp çizip teslim eder, öğretmen dosyayı açıp inceler. Gizli arıza deneyinde soru ve ölçüm doğrulaması.
- [ ] Yaygın çizim/norm hatalarını fotoğraflı geri bildirimle düzelt; yeni sembollerin resmî kaynak kontrolü.
- [ ] İleri DC fizik açığı: yüzer/seri bağımsız kaynaklar ve MNA, güç elektroniği anahtarlama, geri beslenen enerji, gerçekçi koruma/ısınma ve üretici verisi. Mevcut modeller eğitim yaklaşımıdır; bu maddeler DC'nin bütün fizik türlerini kapsadığı anlamına gelmez.

## 2 — AC ve üç faz (V0.13 başlangıç)
- [x] AC kaynak: tek faz 230 V, üç faz 400 V hat gerilimi, 50/60 Hz, ABC/ACB, kararlı sinüs R/L/C kompleks fazör çözümü ve analitik testler.
- [ ] AC anahtarlama transienti, kaynak empedansı ve ileri zaman alanı çözümü; karma AC/DC MNA.
- [x] AC avometre RMS, kısa zaman tabanlı anlık Scope (kararlı sinüs), P/Q/S, güç faktörü ve frekans; üç faz kaynak grafiği.
- [x] Yedi AC deney: R, RL, RC, yıldız+nötr, dengesiz nötrsüz yıldız, üçgen, AC bobin kumandası.
- [x] DC/AC TON/TOF şema sayacı ve sağ panel ilerleme; AC bobin & AC timer, ideal çekme/bırakma ve kontak eşleşmesi.
- [x] Ekran alanına göre büyüyen çerçeve; %100 ray başlangıcı, renkli güç hatları.
- [ ] Windows ekran/çerçeve (geniş/dar, paneller, zoom), timer sayacı 0,1/0,5/5/25 s ve AC Scope grafik kabulü.
- [x] Kontaktörlü güç/kumanda: direkt yol verme, iki yön, yıldız-üçgen, elektriksel/mekanik kilitleme; her iki normda ayrı örnek.
- [x] Üç/altı uçlu asenkron motor eşdeğer devresi ve rotor dinamiği: kayma, hız/tork/akım, kalkış, ayarlanabilir yük; varsayılan eğitim parametreleri, canlı panel ve trend; üretici doğrulaması bekliyor.
- [x] Termik-manyetik kesici, motor koruma şalteri, termik röle: her kutupta akım/ısıl hafıza, sıcak reset engeli, B/C/D ve 10/20/30 temsilî eğriler; DC/AC manyetik açma.
- [x] Faz koruma rölesi, faz sırası/kaybı/dengesizlik/gerilim, otomatik ölçüm ve fiziksel bağlı yardımcı kontak; motor deneyinde canlı faz kaybı, gerilim düşmesi, ters sıra ve rotor sıkışması.
- [x] TON/TOF gerçek saat döngüsü, kalıcı anahtarlı dört deney, üst sayaç şeridi, IEC kırmızı tetikleme göstergesi; 0,5–25 s testleri.
- [x] Üç fazlı kablo aracı: ayrı L1/L2/L3 çizim, terminal grubuna ve renkli güç rayına bağlama, güvenli güzergâh ve bağımsız akım.
- [x] Yıldız-üçgen deneyinde gerçek zamanlı yıldız/açık geçiş/üçgen durum şeridi, START/STOP ve güç/kumanda görünümü.
- [x] DC/AC START–STOP + ayrı TON/TOF örnekleri, süre alanında ondalık virgül, gerçek bobin gerilimi ve yetersiz gerilim teşhisi. Seri lamba yüzünden saymama davranışı test edildi.
- [x] Açık uç potansiyeli ile gerçek akımı ayırma; DC/AC lamba açık uç testleri ve terminal gerilimi gösterimi.
- [ ] Kullanıcının kendi devreleri ve Windows üzerinde gerçek kabul; GitHub Pages yayını öncesi test.
- [ ] Gerçek üretici eğrileri ve motor etiketiyle kalibrasyon, çeşitli motor güçleri ve özel cihaz zaman-akım toleransları.
- [ ] Gelişmiş sigorta I²t, ark/akım sınırlama, gerçek kaynak empedansı; daha geniş öğretmen arıza soru bankası ve ölçümle teşhis.
- [ ] Trafonun temel modeli; lisans/uygunluk incelemesiyle hazır çözücü değerlendirmesi.
- [x] Faz-faz/faz-N RMS, R/L/C güç, Y/Δ akım oranı, dengesiz yıldız, faz kaybı (kablo arızası), AC bobin/TON/TOF, kısa devre ve ideal sigorta testleri.
- [ ] Gerçek tarayıcı AC kabulü, ileri geçiş analizi, düşük donanımda performans; termal ve gerçek motor modelleri. V0.14 üç faz motor modeli canlıdır; tek faz AC motor, transformatör ve VFD çizim-only.

### V0.17 — Elektronik ve çizim iyileştirme
- [x] NPN/PNP, N/P kanal enhancement MOSFET, SCR/TRIAC; DC eğitim anahtarlama, iletim eşiği/direnci, gate/base ve tutma akımı, MOSFET gövde diyodu, dört hazır DC deney; iki normda test.
- [x] Çakışmayı azaltan etiket/sayaç yerleşimi, kompakt sayaç, F4 çizim odağı, motor görünümü ve daha canlı yön/hareket animasyonu; model devir sayısı korunur.
- [ ] V0.17 Windows/Chrome/Edge görsel kabul: büyük devre, motor yönü, sayaç/etiket okunabilirliği ve F4; yoğun şemada atlanan etiketleri değerlendirme.
- [ ] CircuitJS1 kaynak (https://github.com/pfalstad/circuitjs1) ve örnek lisanslarının dosya bazında denetimi; GPLv3 uyumluluğu, yazar ve telif bildirimleri, kaynak sürümü, değişiklik kaydı. Kaynak arşivi şu an indirilmedi; V0.17 özgün model.
- [ ] Ayrı zaman alanı elektronik çözümleyici prototipi: CircuitJS1 uygun çekirdekten yararlanma olasılığı, karma AC/DC ve MNA, doğrusal olmayan analog BJT/MOSFET, kapasitans/çığ vb.; zaman adımı ve Scope; desteklenen dosya aktarımına izinli devre örnekleri.
- [ ] SCR/TRIAC faz açısı, sıfır geçiş, kontrollü doğrultucu/soft-start, PWM ve AC motor sürücü devreleri; kararlı RMS motor ile zaman alanı köprülemesi, analitik test ve kaynak denetimi.

### V0.18 — CircuitJS1 çekirdeği ve çizim
- [x] CircuitJS1 ZIP alındı; üç kaynak dosyada GPL-2.0-or-later doğrulandı; kaynak, COPYING, telif, uyarlama, Hakkında atfı eklendi. Diğer varlıklar ve tam örnek arşivi alınmadı.
- [x] V0.17 ekran kayması için açık grid satırları, otomatik odak kaldırma, elle F4, güç/örnek kısayolları ortak araç çubuğunda (DOM regresyonu).
- [ ] Windows gerçek Y/Δ kabulü: Çalıştır → START → yıldız → geçiş → üçgen → STOP → F4; çizim kaybolmamalı.
- [x] Özellikler panelinde konu/seviye ile 34 özgün hazır devre.
- [x] Ayrı elektronik motoru: GPL uyumlu LU/PN diyot/endüktans; karma AC/DC anlık zaman alanı, RC/RL, yüzer kaynak, BJT/MOS eğitim modelleri, SCR/TRIAC kilit ve AC sıfır geçişi, ölçüm ve Scope. İki normda test.
- [x] 0,2 ms adım, 100 matris bilinmeyeni, doğrusal LU önbelleği, 15 ms kare bütçesi, hız oranı.
- [ ] Düşük donanımlı PC ölçümü, worker / uyarlamalı adım / seyrek LU ve yoğun elektronik performansı.
- [ ] Falstad örnek lisans ve dosya biçimi inceleme, içe aktarma; ileri analog/IC, faz açısı, köprü doğrultucu, motor/sürücü bağlantısı.
- [ ] Elektronik arıza, AC RMS/ortalama/tepe ölçümleri, daha geniş Scope ve model doğrulama.

## 3 — Eğitim / sınav modülü (temeli V0.10–0.12, her aşamada gelişir)
- [x] Öğretmen/öğrenci gizli arıza dosyası, ölçüm ve teşhis raporu.
- [x] Öğretmenin “Şu devreyi çiziniz” gibi serbest metin görevini başlangıç sayfasıyla dosyaya kaydetmesi; öğrenci açınca sağ kenarda soru ve görünür sınav durumu; çizim ve yanıt teslimi.
- [ ] Bir sınavda çoklu soru, ileri/geri, soru numarası ve süre; kaydedip devam etme/teslim kilidi, puan ve öğretmen geribildirimi.
- [ ] Rubrik; bağlantı/topoloji, bobin/kontak/PLC davranış testi, toleranslı ölçüm, arıza teşhisi ve açık uçlu manuel değerlendirme.
- [ ] Öğretmen soru bankası; konu, kazanım, yaş/seviye (temel–orta–ileri); özgün örnek devre ve çözüm sayfası, ders/ödev/sınav ayrımı.
- [ ] Öğrenci/öğretmen kılavuzları, erişilebilirlik ve çoklu dil; sonuç raporu ve PDF.
- [ ] İsteğe bağlı okul ağı/canlı sınıf: oturum, öğretmence soru gönderme, cevap teslim takibi ve izinler. Çevrimdışı çalışma korunur. Mevcut yerel dosya sistemi otomatik gönderim veya güvenli sınav koruması değildir.

## 4 — PLC / dijital otomasyon
- [ ] PLC tarama döngüsü, giriş/çıkış ve bellek; Ladder, zamanlayıcı/sayaç, kenar algılama, hata/ilk tarama.
- [ ] FBD/Logic ve GRAFCET; manuel/otomatik, adım adım, I/O eşleştirme; saha devresiyle ortak simülasyon.
- [ ] Dijital/analog sinyaller, PWM ve enkoder eğitim modelleri; sanal PLC ve donanım arayüzü ayrımı.
- [ ] Lisansları uygun sürücüler/motorlar ve simülasyon çekirdeği araştırması.

## 5 — Pnömatik ve elektro-pnömatik
- [ ] ISO 1219 temelli, kaynakları denetlenmiş sembol kütüphanesi; 3/2, 5/2, 5/3 valf, silindir, şartlandırma, akış kontrol, sensör.
- [ ] Basınç/debi, sıkıştırılabilir hava, hat hacmi, piston konumu/yük ve limitler; elektrik/PLC ile bağlantı.
- [ ] Ölçüm manometresi, debimetre, basınç grafiği, yük ve arızalar.

## 6 — Hidrolik ve elektro-hidrolik
- [ ] Pompa, tank, filtre, çekvalf, basınç/debi ve yön kontrol valfleri, silindir ve motor; güç, hat basıncı, kaçak ve yük.
- [ ] Load sensing, basınç kompanzasyonu, değişken deplasmanlı pompa, oransal valf ve servo valf; pilot/LS/kumanda hatlarının ayrımı.
- [ ] Mobil hidrolik, kule dönüşü/palet, servo geri besleme; gerçek zaman ve sayısal doğrulama, ölçüm ve arıza eğitimleri.

## 7 — Sanal atölye ve mekanik süreç
- [ ] Sanal makine/konveyör, asansör, tank, kapı, pres; kütle, ataletsel yük, hareket sınırları ve sensörler; ortak I/O.
- [ ] İdeal/atölye/saha gerçekçilik: ark, kontak sıçraması/direnci, yaşlanma, termik dinamik ve isteğe bağlı olay bazlı ses.
- [ ] Sanal mekanik yapıların kullanıcı tarafından kurulması; gerekirse bağımsız mühendislik uygulaması.

## Sürekli paralel işler
- [ ] IEC/DIN ve ANSI/NEMA her sembol ve çizim felsefesi kaynak denetimi; doğrulanmış/uyarlanmış/taslak ayrımı; ayrı kütüphane paketleri.
- [ ] TR/EN çeviri kapsaması + yeni dünya dilleri için modüler çeviri dosyaları.
- [x] GPL v3, sürümlü kaynak paketleri, proje hafızası, çevrimdışı tek HTML.
- [x] Antet önizleme ve yazdır/PDF (tarayıcı yazdırma altyapısı üzerinden; gerçek baskı kabulü bekliyor).
- [ ] Doğrudan SVG/PNG/PDF/animasyon çıktısı; çıktı seçenekleri, sayfalar, ölçek, antet.
- [ ] Falstad/CADe içe aktarma: dosya örnekleriyle doğru topoloji, desteklenmeyen eleman raporu; hazır devreleri yalnız izinli lisansla taşı ve konu/zorluğa ayır.
- [ ] Ortak modül kayıt sistemi, eklenti/kütüphane sürüm göçü; hafif ve bağımsız modüller, worker/olay tabanlı simülasyon ve sınırlı history, performans testleri.
- [ ] Bağımsız OS/ikinci ekran paneli ve Scope, mini harita, dokunmatik zoom, sekme başına görünüm.
- [ ] İsteğe bağlı gerçek donanım/HIL: Arduino/ESP32/PLC; ayrı güvenli yerel köprü, varsayılan kapalı çıkışlar. Güvenlik ve lisans denetimi.

## 8 — GitHub Pages deneme yayını (29 Aralık)
- [x] Depo kökünde bağımsız index.html, GPL v3 kaynakları ve derleme komutu; kaynak ZIP hazır.
- [ ] Erdem ile GitHub hesabı/deposu seçme, kaynak paketi yükleme ve GitHub Pages'i açma; canlı URL'yi doğrulama.
- [ ] Tarayıcı kabulü: TON/TOF canlı sayaç ve renk; DC, DOL, ileri/geri, Y/Δ, yük, faz kaybı, termik-manyetik, reset ve ölçümler.
- [ ] Lisans ve standart doğrulama açıklarını işaretleyerek ilk açık kaynak önizleme yayını.

**Şimdi sırada:** V0.21 kullanıcı kabulü ve GitHub Pages → kalan devre modelleri, ileri elektronik / performans → transformatör, tek faz AC motor, sürücüler → PLC. PLC, hidrolik ve pnömatik planı korunuyor.

## ÖğrenciLab sonrası ayrı proje
- [ ] Öğrenciler için özgün, ücretsiz 2D fizik laboratuvarı: cisimler, eklemler, kuvvet, çarpışma, sürtünme, sarkaç, yay, mekanik ve ölçüm grafikleri. Algodoo işlevsel referans; özgün arayüz ve açık kaynaklı fizik motoru seçimi. ÖğrenciLab'ın hafif proje/dil/tema mimarisi uygun kısımlarda yeniden kullanılabilir.
