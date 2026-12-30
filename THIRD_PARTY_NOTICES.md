# Lisans ve üçüncü taraf malzemeler
ÖğrenciLab için bu paket kapsamında geliştirilen program ve özgün program kaynakları GPL-3.0-only lisansı ile sunulmuştur; LICENSE dosyası tam lisans metnidir.

Bu sürüm harici npm paketi, harici yüklenen font, ticari simülasyon motoru, müzik, ses kaydı veya fotoğraf içermemektedir. HTML/JS/CSS/SVG ve tarayıcının yerleşik özellikleri kullanılır. Derlemede Node.js yerleşik modülleri kullanılır; Node dağıtımın parçası değildir.

IEC, DIN, ANSI, NEMA, üretici ve ilgili yazılım adları yalnız teknik referans/uyumluluk bağlamında geçer. Standart dokümanlar, üretici dokümanları, diğer yazılım arayüzleri, logoları ve kullanıcının sağladığı harici örnek orijinal dosyalar bu kaynak paketiyle GPL lisansına geçirilmez. Önceki kullanıcı örneklerinden çıkarılmış ham CADe analiz dosyaları bu kaynak paketine dahil edilmez. Kaynak referans kayıtları teknik karşılaştırma durumunu ve kaynak bilgilerini belgelemek içindir. Harici örnekler/varlıklar ileride açık dağıtıma dahil edilmeden önce ayrı hak ve lisans incelemesi yapılır.

## CircuitJS1 — araştırma / gelecek entegrasyon (V0.17)
- Geliştirici: Paul Falstad; tarayıcı uyarlamasında Iain Sharp ve diğer katkı sahipleri.
- Resmî proje sayfasının bağladığı kaynak: https://github.com/pfalstad/circuitjs1 ; önceki Java/GWT kaynak: https://github.com/sharpie7/circuitjs1 .
- Depo GPL-2.0 olarak işaretli; eski kaynak dosyalarının bir kısmında GPL-2.0-or-later beyanı görüldü. GPLv3 ile birleştirmeden önce seçilen kesin sürümün dosyaları, bağımlılıkları ve örnek veri lisansları tek tek doğrulanacaktır. GPL-2.0-only içeriği GPLv3 birleşik türevine alınmayacaktır (ayrı izin/uygun lisans olmadıkça).
- Kullanılan kod/örneklerin orijinal telif/lisans bildirimleri, lisans metinleri, yazar/kaynak ve değişiklik tarihleri korunur; dağıtılırsa ilgili tam kaynak kodu ve derleme talimatları sağlanır. Hakkında ekranında teşekkür ve kaynak bağlantısı bulunacaktır.
- Bu sürümde CircuitJS1 kodu/devresi/varlığı kopyalanmamış, yalnızca kaynak araştırması yapılmıştır. Doğrudan arşiv indirme erişimi zaman aşımına uğradı.

## CircuitJS1 — V0.18 entegre kaynak
Kaynak: kullanıcıdan alınan Paul Falstad deposunun circuitjs1-master.zip arşivi (https://github.com/pfalstad/circuitjs1). Arşiv SHA-256: 55e03af1216be9c177c100b84350ea49019618d459fe2edbc23aa2ada3ed45cc.
- vendor/circuitjs1/Diode.ts — 0dda456e58b2f07ce96906f7776827d1fea3e0e57bb82e39c5acf34375fb7cd5
- vendor/circuitjs1/Inductor.ts — 2256ebc668b53444995ad4680301f1530befd2922d2dc63c1413ad9d102e5794
- vendor/circuitjs1/SimulationManager.ts — 4e8c33c5fa638087d3c65194ddbd16cfccb0b19252acd3c4457ebedb1ac735f3

Her dosyada Copyright (C) Paul Falstad and Iain Sharp ve GPL version 2 or (at your option) any later version bildirimi doğrulandı. ÖğrenciLab birleşik çalışma GPLv3. Özgün dosyalar ve GPLv2 COPYING saklandı. 29 Aralık 2026 uyarlaması: SimulationManager içinden yalnız lu_factor_dense ve lu_solve_dense seçildi, UI console çağrıları kaldırıldı; Diode.ts ve Inductor.ts tip importları kaldırıldı, Diode varsayılan UI model metodu yerine açık parametre ile çalışıyor. TypeScript Node.js 24 stripTypeScriptTypes ile JavaScript'e dönüştürülür. src/build-falstad.mjs üretim, src/falstad-core.mjs üretilmiş kod, src/electronic-engine.mjs özgün adapter. BJT/MOS/SCR/TRIAC eğitim modelleri upstream kaynaklarının birebir portu değildir. Paul Falstad, Iain Sharp ve tüm katkıcılara teşekkür edilir.
Dahil edilmeyenler: CircuitJS1 arayüzü, logo, örnek devre arşivi, fontlar, SparseLU/EJML Apache kodları, dış paketler. Bunlar için gelecekte ayrı lisans denetimi gerekir. Lisans metinleri ve derleme kaynakları ZIP içindedir.

## V0.19 örnekler
Kullanıcı arşivi README.md: GPL v2 veya sonrası; COPYING.txt dosyası dağıtımda mevcut. 373 kaynak örnek dosyasından 26 standart devre topolojisi ÖğrenciLab için yeniden çizildi. Ham örnek dosyaları, orijinal yerleşimler ve metinler dağıtılmadı. Ayrı örnek katkıcı/lisans atıfları doğrulanmadığından tam arşiv aktarılmadı. Kaynak ve eşleştirmeler docs/CIRCUITJS1_ORNEK_DENETIMI_V0.19.md. Paul Falstad, Iain Sharp ve diğer CircuitJS1 katkıcılarına teşekkürler. ÖğrenciLab GPL v3 olarak devam eder.

## V0.20 örnek katalog ve bağlantı aktarımı
Kullanıcının yüklediği CircuitJS1 arşivi, README.md GPL v2 veya sonrası lisans beyanı; COPYING.txt GPL v2 ve vendor/circuitjs1 içindeki ilgili kaynaklar korunur. 373 dosyanın kısa katalog başlıkları, dosya adları, kategorileri ve 46 ek devrenin elektriksel bağlantı ve parametreleri özgün ÖğrenciLab çizim biçimine dönüştürüldü. Ham .txt arşivi, CircuitJS1 arayüzü, özel model metinleri, scope düzenleri veya grafikler paketlenmedi. Örneklerin ayrı katkıcı/lisans metadata kayıtları doğrulanmadı; GitHub yayını öncesi atıf ve dağıtım incelemesi sürdürülmelidir. Kaynak üretim betiği scripts/build-circuitjs-catalog.mjs; arşiv SHA-256 ve ön denetim docs/CIRCUITJS1_ORNEK_DENETIMI_V0.19.md. Paul Falstad, Iain Sharp ve CircuitJS1 katkıcılarına atıf korunur. ÖğrenciLab GPL v3.

### V0.21 extension
The user-supplied CircuitJS1 archive supplied legacy record layouts and example circuit topologies. The new logic and op-amp solvers and off-page linkage are independently authored behavioral implementations. CircuitJS1 example records remain credited to Paul Falstad and the CircuitJS1 contributors, under the supplied GPL-2.0-or-later terms; ÖğrenciLab distribution remains GPL-3.0. The native examples were generated from the supplied archive, not a copied CircuitJS1 user interface. The original upstream solver notices and license remain in vendor/circuitjs1.

## V0.22 ek lisans incelemesi
- Veli Tasalı'nın kullanıcı tarafından sağlanan circuitsimulator-main(1).zip arşivi yalnız araştırma referansı olarak değerlendirildi. README ve Cargo.toml GPL-3.0-or-later, COPYING AGPL-3.0 metni içerdiği için kaynakların lisans durumu kesinleştirilmeden hiçbir kod veya varlık kopyalanmadı. ÖğrenciLab'ın yeni transformatör, yarı iletken ve dijital durum modelleri kendi JavaScript koduyla geliştirildi.
- Kullanıcı tarafından sağlanan res.7z içerisindeki CADe_SIMU BMP görselleri lisans doğrulanamadığı için dağıtıma dahil edilmedi. Kütüphane sembolleri özgün vektör çizimleridir.
- CircuitJS1 GPL lisanslı önceki sayısal çekirdek ve atıf bilgileri korunur; aynı kaynak arşivden 26 yeni devre dönüştürülür, özgün kaynak dosya adı ve başlığı envanterde korunur. Falstad devrelerine ilişkin dönüştürme sınırlamaları README ve TODO dosyalarındadır.

## V0.23
Özgün manyetik çekirdek modeli (tanh doyum ve play histerezis), analog anahtar ve palet düzeni ÖğrenciLab JavaScript koduyla yazılmıştır. CircuitJS1 kullanıcı tarafından sağlanan GPL kaynak arşivi önceki sürümlerdeki atıf ve lisansla kullanılmaya devam eder. 40 yeni dönüştürülmüş devrenin adları ve kaynak dosya eşlemeleri docs/CIRCUITJS1_INVENTORY_V0.23.json içindedir; doyumlu örnekler özgün modelle uyarlanmıştır. Veli Tasalı arşivinden veya CADe_SIMU görsellerinden kod/görsel kopyalanmamıştır.

## V0.24
Önceki GPL-2.0-or-later CircuitJS1 kaynak ve atıfları korunur. Ek 52 dönüştürülmüş örneğin kaynak adları/eşlemeleri docs/CIRCUITJS1_INVENTORY_V0.24.json içinde; önceki sürümdeki ayrı örnek katkıcı/lisans kayıtlarının yayın öncesi denetim gereksinimi devam eder. Yeni kontrollü kaynak, röle ve arayüz modelleri özgün ÖğrenciLab kodudur. Veli Tasalı veya CADe_SIMU arşivlerinden kod ve görsel kopyalanmamıştır.
