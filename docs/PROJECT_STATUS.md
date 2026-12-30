## V0.24 — 30 Aralık 2026
- 255 çalıştırılabilir hazır devre: 188 doğrudan CircuitJS1 dönüşümü (+52), 26 uyarlama ve 41 özgün örnek. 373 kaynak kaydının 159'u bekliyor. Kategoriler ve zorluk filtreleri korunur.
- 215 komponent, 208 simülasyon tanımı, 7 çizim tanımı; 430 IEC/DIN–ANSI/NEMA sembol varyantı, 80 ana araç, 31 model ailesi. Sembol denetimi 34 karşılaştırılmış, 346 uyarlanmış, 50 taslak; standartlara tam uygunluk sertifikası yoktur.
- CCII±, dört kontrollü kaynak, sayısal göstergeler, sayaçlar, SPDT, elektronik röle, kondansatör ESR ve başlangıç gerilimi, batarya iç direnci; kısıtlı XML içe aktarma ve isimli ideal netler.
- Sabit Hat düğmesi Çalıştır/Durdur yanında; tekerlekle 1/3 faz seçimi. Ayrı çalışma penceresi kullanıcı tıklamasıyla açılır; engellenirse aynı pencerede devam. İşletim sistemi düzeyinde zorunlu büyütme yoktur.
- Antet: sağ alt silik küçük ön izleme, tıklayınca canlı ön izlemeli düzenleme. Seçimsiz Özellikler panelinden ve Dosya menüsünden de erişim. Çizim alanında satır ayrılmaz; simülasyon, kablolama ve sürükleme sırasında gizlenir. A4 yatay PDF/kâğıt çıktısında sağ alt teknik antet, kurum, çizim adı/no, hazırlayan, kontrol, tarih, revizyon ve sayfa. Sayfa alanı boşsa otomatik sayfa numarası. Gerçek tarayıcı PDF baskısı ayrıca doğrulanmalı.
- Sayısal regresyon ve dönüştürme testleri devrelerin çalıştırılabilirliğini sınar; tüm fiziksel dalga biçimlerinin özgün CircuitJS1 ile eşleştiğini kanıtlamaz.

# V0.18 güncel durum
- V0.17 kullanıcı ekran görüntüsünde araç çubuğu gizlenince otomatik grid satırları kayıyor, çizim kayboluyordu. Ana grid satırları sabitlendi; otomatik odak kaldırıldı. F4 elle çalışır. START/STOP, Y/Δ ve görünüm kısayolları artık çizim içinde ayrı satır değil, ortak araç çubuğu. Özellikler panelinde konu ve temel/orta/ileri filtreli Hazır devreler (34 özgün örnek).
- Industrial DC/AC çözümleyicileri korunur. Araç çubuğunda DC/AC ↔ EL·t seçimi; ayrı zaman alanı çözümleyicisi. Eski projeler otomatik dönüştürülmez. İsteğe bağlı solver JSON alanı.
- CircuitJS1 kaynaklı üç denetlenmiş GPL-2.0-or-later dosyadan LU, PN diyot ve endüktans hesapları gerçek entegrasyon. vendor/circuitjs1 özgün kaynak ve COPYING; src/build-falstad.mjs yeniden üretim. Paul Falstad, Iain Sharp ve katkıcılara Hakkında ve THIRD_PARTY_NOTICES içinde atıf. Arayüz, örnekler, fontlar, SparseLU veya diğer bağımlılıklar alınmadı.
- Elektronik: 0,2 ms adım, gerçek anlık AC/DC, yüzer iki uçlu DC kaynak, R/C/L, diyot/LED, potansiyometre, anahtar, BJT (Ebers–Moll eğitim modeli ve β), MOSFET (kare yasa, gövde diyodu ve eşik), SCR/TRIAC (idealize tutma ve AC akım sıfır geçişinde bırakma), anlık Scope. Yarım dalga/filtreli doğrultucu, RC/RL, AC RL, NPN, MOS, DC SCR/TRIAC ve 12 V AC TRIAC örnekleri.
- Sadece seçili elektronik motor çalışır; ön derlenen bağlantı, doğrusal LU yeniden kullanımı, 100 matris bilinmeyeni, kare başına 15 ms hesap bütçesi, sınırlı Scope geçmişi. Yavaş donanımda gerçek zamandan geri kalabilir; hız yüzdesi gösterilir. Windows performans kabulü yok.
- PLC, motor/koruma, timer/röle/sensör ve gizli arıza elektronik motorunda henüz desteklenmez; açıkça reddedilir. RMS endüstriyel motoru ayrı. Tam CircuitJS1/SPICE değil; ileri model, sürücü ve Falstad hazır devrelerinin içe aktarımı bekliyor.
- 180 otomatik Node testi başarılı. 150 katalog tipi ve 300 norm gösterimi korundu. HTML yaklaşık 523 KiB. Windows gerçek ekran testi ve GitHub yayını bekliyor.

# V0.17 güncel durum
- 150 katalog tipi: 142 eğitim simülasyonu, 8 yalnız çizim. NPN/PNP transistör, N/P kanallı enhancement MOSFET, SCR ve TRIAC; özellikler panelinde eşik, tetik akımı, iletim direnci, tutma akımı (eleman türüne göre); canlı akım/gerilim ve durum.
- Laboratuvar → DC deneyleri: dört özgün NPN, MOSFET, SCR ve TRIAC anahtarlama örneği; SCR/TRIAC için kapı sinyali kalkınca akım tutma ve ana akımı keserek reset; MOSFET gövde diyodu. İdeal/parçalı doğrusal DC eğitim modeli, analog yükselteç veya şebeke faz açısı modeli değildir.
- F4 veya çizim odak düğmesi, büyük devre çalıştırıldığında otomatik odak, STOP ile geri dönüş. Güç/kumanda/motor görünümü ve kompakt sayaçlar. IEC/ANSI yıldız-üçgen örneklerinde etiketi, terminal numarasını ve sayacı boş alana yerleştirme; çok yoğun şemada isteğe bağlı okuma atlanabilir, tam değer özelliklerde kalır.
- Motor daireleri büyütüldü, terminal koordinatları korundu; yön, hareket, yavaşlama görünür. Animasyon görsel hızda sınırlandırılır (simülasyon devir değeri değişmez).
- 166 otomatik Node test grubu geçti. 300 norm gösterimi, 34 karşılaştırılmış/228 uyarlanmış/38 taslak. Yeni yarı iletken sembollerinin resmî norm doğrulaması ve gerçek Windows tarayıcı kabulü bekliyor.
- Falstad CircuitJS1 açık kaynak deposu araştırıldı (https://github.com/pfalstad/circuitjs1). Kaynak/örnekler bu sürüme alınmamıştır. Sonraki zaman alanı modülü için dosya bazında lisans uyumluluğu, atıf, dağıtım ve teknik çalışma incelenecek; mevcut RMS motoru korunacak.

# V0.16 güncel durum
- 144 model / 136 simülasyon / 8 çizim, 288 sembol gösterimi. 21 yeni test; toplam 149. Üç faz kablo, power strip, dört START–STOP timer örneği ve bobin gerilimi teşhisi; açık lamba uç potansiyeli ve akım ayrımı.
- Kullanıcının seri lamba tespiti DC ve AC simülasyonunda doğrulandı. Gerçek tarayıcı kabulü ve GitHub yayını açık.

# V0.15 güncel durum
- 144 model / 136 simülasyon / 8 çizim; 288 gösterim. 128 test geçti. Koruma ve zaman rölesi değişiklikleri için kök README, ROADMAP ve TEST_REPORT. Aşağıdaki kayıtlar tarihseldir.

# ÖğrenciLab V0.13
- Tek/üç faz AC RMS sinüsoidal fazör çekirdeği, R/L/C, ABC/ACB, 50/60 Hz, 230/400 V, P/Q/S, PF, yedi deney, RMS avometre ve kısa Scope.
- AC coil/TON/TOF, DC/AC canlı sayaç ve ilerleme; ekran çerçevesi gerçek görünür alana uyumlu, güç hattı renkli ve canlı AC. 
- 143 model / 132 simülasyon / 11 çizim, 286 gösterim (34 karşılaştırma, 228 uyarlama, 24 taslak).
- 110 otomatik test (Node ve DOM shim); gerçek Windows tarayıcı kabulü açık. Asenkron motor, karma AC/DC, gerçek termik/koruma ve transient sonraki iş.
- ROADMAP.md/TODO.md öncelikli işler; GPL v3; önceki kaynak ve eğitim/dosya özellikleri korunuyor.
