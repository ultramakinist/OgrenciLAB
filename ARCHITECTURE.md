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

# ÖğrenciLab — Mimari (V0.18)

## Mevcut çalışan yapı
Tek offline HTML çıktısı, çok kaynaklı geliştirme. HTML şablonu, CSS, JavaScript ve SVG; kaynaklar Node ile birleştirilir. Proje formatı v2 korunur. Bir komponentin fiziksel kimliği ve terminalleri standart çizim görünümünden ayrıdır.

| Katman | Kaynak | Sorumluluk |
| --- | --- | --- |
| Kütüphane | catalog.mjs, component-config.mjs, sensor-config.mjs | Fiziksel model kimliği, veri ve uçlar, aile/varyant/parametreler |
| Standart görünüm | symbols.mjs, profiles.mjs, symbol-reference.mjs, rail-template.mjs | IEC/DIN ve ANSI/NEMA bağımsız şekiller, terminaller, başlangıç konumları ve hat şablonları, denetim durumu |
| Çizim çekirdeği | wire-topology.mjs, group-edit.mjs, three-phase-wire.mjs | Kesişim, bağlantı, güzergâh ve grup düzenleme |
| Elektrik/DC | engine.mjs | İdeal DC çözümü; kontak, röle, zaman rölesi, yük, koruma ve sensör modelleri |
| Ölçüm | measurements.mjs, scope.mjs | DC ölçümleri, sınırlı zaman serisi, çift kanal grafiği |
| Görünüm | viewport.mjs | Saf viewBox, zoom, geçmişe dönüş için kullanılabilen dönüşümler, ekrana sığdırma, ızgara ölçeği |
| Çalışma alanı | workspace.mjs, workspace-ui.js, workspace-ui.css | Tercihler, panel modları, toolbar, temalar, açılış ve UI adaptörleri |
| Veri aktarımı | importer.mjs | CADe satır/alan incelemesi; gerçek dönüştürme henüz değil |
| Sunum ve komutlar | editor.html | UI, sürükle, klavye, seçim, simülasyon yönetimi ve çeviriler |
| Birleştirme | build.mjs | Dağıtım HTML dosyasını deterministik üretme |

Görünüm durumu simülasyondan ayrıdır: zoom, pan, pencere ve tema, devreyi değiştirmez ve elektrik çözümünü gereksiz yere çağırmaz. Çalışma alanı tercihleri devre dosyasına karışmaz.

## Evrensel ortak çekirdek — hedef sözleşmeler (henüz uygulanmadı)
- Domain-neutral document: componentId, typeId, moduleId, parameters, ports, connections, transform, label, symbolProfile; sürüm ve migrasyon. Mevcut v2 kayıtları migrasyon testleriyle korunur.
- Module registry: modül ve kütüphane manifesti (id, sürüm, yerelleştirmeler, türler, ikonlar, motor). Başlangıçta güvenilir yerel paketler; erişim izni olmayan eklentilere kod çalıştırma verilmez. Kütüphane veri paketleri doğrulanır. Yeni diller ayrı çeviri dosyalarına çıkarılır.
- Render adapter: sembol geometrisi, terminal bağlantıları, durum animasyonu. Semboller uluslararası teknik referanslara göre ayrı ayrı doğrulanacak; norm seçimi fizik modelinden bağımsız kalacak. IEC ve DIN/EN kabulü ile ANSI/NEMA çizim gelenekleri sadece biçim değişimi değildir.
- Simulation interface: compile(document), reset(), step(dt, inputs), snapshot(), diagnostics(), observables. Gerçek DC ideal çekirdeğini yavaş yavaş bu arayüze taşımak; her modül kendi zaman adımı ve çözücüsünü belirler. Görsel akış ve simülasyon zamanı ayrılacak, düşük donanımlarda çizim ve aktif modül dışı hesaplar azaltılacak. Büyük devrelerde worker ve olay-temelli yaklaşım ölçülerek devreye alınacak.
- Fault interface: eğitim senaryosuna fiziksel arıza ekleyen, belgeyi kalıcı değiştirmeyen ayrı katman. Açık kontak/iletken, bobin ve sensör arızaları; kısa devre ve direnç arızaları çözücü tarafından temsil edilir. Öğretmen görünümü / öğrenci görünümü ayrışır; offline dosyadaki gizleme güvenli sınav koruması değildir.
- Measurement interface: gerilim, akım, direnç, basınç, debi, konum vb. gözlem kanalları. Scope aynı zaman ekseninde kanallar; olay kayıtları ve ölçüm geçmişi.
- Process/physics: elektrik ve PLC I/O, pnömatik/hidrolik portları sanal fabrika nesnelerine bağlar. Mekanik kütle, hız, kuvvet, tork, yük, sensör ve hareket limitleri.
- Education: konu/zorluk kütüphanesi, rubrik ve tekrarlanabilir test senaryosu, gizli arıza, öğretmen dosyası ve öğrenci ileri/geri adım.
- Import/export: her format için doğrulanabilir adaptör, bilinmeyen öğeleri açık raporla; proje, SVG/PNG/PDF, antet ve animasyon; Falstad / CADe dosyaları örneklerle sınanır. Harici hazır eğitim devreleri ancak dağıtım hakkı belirlenirse dahil edilir.
- Optional online/hardware: canlı sınıf, uzak işbirliği, HIL ayrı bileşenler. Offline çalışma varsayılan; internet, sunucu ve cihaz köprüleri isteğe bağlı. Gerçek çıkışlar varsayılan olarak kapalı; ayrı emniyet tasarımı olmadan saha kontrolü yapılmayacak.

Bir modülün arayüzde adı bulunması o motorun geliştirildiği anlamına gelmez. Bu belge hedef sözleşmeleri kayıt altına alır; V0.9 yalnız ilk tablonun çalışan unsurlarını uygular.

## V0.10 uygulanmış çekirdek genişlemeleri
- dc-models.mjs: birimli parametreler, ayarlı ortak referans kaynağı, pot 2 seri dalı, PWL diyot, RC/RL companion stamps ve dört özgün deney.
- engine.mjs: ortak buildCircuit → solveNetwork katmanı; conductance + offset stamp (I=(Va−Vb−offset)/R). Kontak/diode durumları sabitlenene kadar iterasyon; short yolu, koruma eşiği, dynamic history, güç ve kaynak ucu akımı. Gerilim kaynakları mutlak ortak referanslı, floating MNA henüz değil. Simülasyon v2 belge ve ayrı dynamic state.
- multimeter.mjs: aynı graph compiler ile enerjisiz test devresi; kaynaklar ayrılır; tel içi prob için elektriksel ayrı düğümler, çapraz tel kimliği korunur. Ω, continuity ve diode test.
- faults.mjs: doğrulanmış target → fault overlay; şema veri objesi değişmeden branch kaldırma, direnç ekleme, switch override ve sourceOff.
- lesson.mjs: version 1 exercise wrapper, yerel teacher passcode karma kontrolü, bounded ölçüm logu ve diagnosis raporu. Arıza verisi offline dosyada okunabilir, sınav güvenliği değildir.
- placement.mjs: iki uçlu seri cihazlar için profile/rotation bağımsız otomatik kablo kesme; temas/dallanma çakışmasında koruma. Kablo meta verisini korur.
- lab-ui.js/css: öğretmen/öğrenci görünümü, avometre, hazır DC devreleri, pot çalışma konumu, hayalet yerleştirme ve coil/contact link adapter.


## V0.11 hareket
- motion.mjs: hareket türleri/parametre sınırları, elektrik damgaları, sayısal DC/step/servo zaman adımı, dönüşümler.
- DC motor elektrik damgasında sargı L/R ve ters EMK + implicit mekanik/viskoz bağ; Coulomb yükü mekanik güncellemede. Step/servo şemada gerçek bus ve kontrol portları, giriş empedansları. Entegre sürücü sargı akımı/rotor dinamiği ve ortalama bir alt adım gecikmeli DC bus tüketimi.
- Pot: 2 track dalı, iç @pot düğümü ve üçüncü wiper temas direnci. Katalogdaki geometri/terminal düzeni değişmedi.
- UI: alt adım, canlı operasyon değerleri belge dışında, zaman sayacı ve bütçe, kısa Scope zaman tabanı, hareket gösterge paneli. Stop dinamik durumu sıfırlar.
- Rail template: kontrol, otomasyon ve üç faz güç; değiştirilmiş şemayı koruma ve varsayılan araç çubuğuna kontrollü göç.

## V0.12 eklemeleri
- Hareket çözücüsü: elektrik ve mekanik durumları ayrı; mikrostep açı artışı ve iki faz akım komutu, PWM yükselen/düşen kenar zaman işleme ve kapsamlı alt-adım örnekleme. Scope kısa pencereleri fiziksel simülasyon zamanını kullanır.
- title-block.mjs: belge metadata doğrulama; çizim koordinatlarından bağımsız antet.
- templates.mjs: hazır şablon üretimi, yerel sürümlü özel şablon deposu ve taşınabilir belge kopyaları (eski çizim ve şablon birbirinden bağımsız). template-ui.js/css arayüz bağlama.
- assignments.mjs: sürümlü görev ve öğrenci teslim dosyaları; eğitim oturum durumu belge ve elektrik motorundan ayrı. Offline öğretmen/öğrenci akışı ve görev paneli; güvenlik sınırı istemci arayüzüdür, sunucu kimlik doğrulaması yok.

## V0.13 eklemeleri
- ac-models.mjs: AC elektrik motoru değil, sinüsoidal şebeke kararlı hal ağ çözücüsü; RMS kompleks düğüm gerilimi ve dal empedansı. Gerçek/imaginer blok matrisi, eski lineer çözücü, mevcut bağlantı derleyicisi ve arıza katmanı. AC fizik ayrı dal; DC motoru ve kayıtlar değişmedi. acUnsupported destek sınırlarını açıkça bildirir.
- ac-ui.js: AC kaynak ayarı, RMS ölçüm/faz grafiği, güç alanları, hazır deney komutları, timer sayaçları. Scope acWaveform fazörleri anlık zaman dalgasına dönüştürür (kararlı sinüs, transient kaydı değil).
- timerTransition, DC ve AC ortak giriş kenarı temelli TON/TOF durum makinesi, elapsed/preset/remaining/counting/completed. Görsel sayaçlar aynı fiziksel duruma bağlanır.
- viewport.mjs viewBox(view,aspect) ve viewportFrame; gerçek SVG oranı ile koordinat ölçeğini koruyan ekran çerçevesi. ResizeObserver ve resize olayları, baskıda ayrı viewBox. 

## V0.14 asenkron motor
- induction.mjs: bağımsız fazör eşdeğer devresi, simetrik bileşenler, üç port admitans matrisi, rotor torku ve mekanik integrasyon.
- ac-models.mjs: motorların bağlandığı gerçek sargı uçlarını çok portlu olarak damgalar; KCL ve kaynak gücü, akım ve tork aynı fazörlerden. AC termik dinamik ve kilit grubu kararlı röle çözümüne dahil.
- motor-examples.mjs: gerçek şema topolojili üç özgün devre, iki çizim profili. İletkenler ve kontaklar dışında gizli motor kumandası yok.
- induction-ui.js: TR/EN motor parametreleri, hız/yük okumaları ve canlı trend; öğrenci gizli arıza modunun ek otomatik sayısal teşhis erişim kısıtları korunur.
- build.mjs: dağıtım HTML ve Pages index aynı veridir.

## V0.15 koruma ve zaman rölesi
- protection.mjs: ortak DC/AC termik-manyetik durum geçişi, kutup başına normalize ısı, trip nedeni, cooldown/reset, simetrik bileşen tabanlı faz kalite/monitor durum geçişi. Fizik ve sembol ayrıdır.
- engine.mjs / ac-models.mjs: çözümde gerçek dalların akım ve gerilimiyle koruma durumunu günceller. Korumalı kısa devrede tripten sonra topoloji yeniden çözülür. Faz rölesi etiketli kontak üzerinden fiziksel kumandaya bağlanır.
- protection-ui.js: parametre, temsilî eğri ve canlı koruma izleme, motor arıza enjeksiyonu. faults.mjs: aynı arıza overlay sözleşmesi; öğrencinin gizli arızasına normal deney komutları eklenmez.
- ac-ui.js: timerInfo tek zaman durumundan okur; kağıt, panel ve bağımsız sayaç şeridini günceller. tickSimulation 40 ms UI döngüsünde gerçek saatle tetiklenir.

**V0.16:** three-phase-wire.mjs üç ayrı sıradan güzergâh üretir, mevcut v2 dosya şeması ve çözücü korunur. timer-examples.mjs DC/AC ve IEC/ANSI için ayrı mühürleme devreleri üretir. power-ui.js çalışma komutları, bobin dönüşümü ve yıldız-üçgen canlı durumuna bağlanır.

**V0.17:** annotation-layout.mjs statik geometri ve uzamsal kutularla çakışmasız aday etiketleri seçer. Çözücü veya gerçek motor açısı değişmez. semiconductors.mjs parçalı DC iletim modellerini mevcut iteratif direnç/gerilim ofseti ağına ekler; iletim ve kilit bayrakları diodes geçmişinde, ölçüler dynamic içinde. AC fazör çözücü bu türleri açıkça engeller. İleri karma AC/DC zaman alanı ayrı modül olacaktır; CircuitJS1 kaynak/lisans/arayüz denetimi tamamlanmadan kod alınmaz.

**V0.18:** electronic-engine.mjs ayrı opt-in oturum ve MNA/Norton stamp adapter; üç GPL-2.0-or-later dosyadan headless falstad-core.mjs üretimi, 0,2 ms adım ve doğrusal LU önbelleği. Anlık Scope. RMS motor/PLC/koruma ile eş çalışma yok. electronic-examples.mjs örnek kayıtları ve electronic-ui.js özellikler paneli. Grid satırları sabit, tek toolbar.
