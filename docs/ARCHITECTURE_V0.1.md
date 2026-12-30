# Proje hafızası — mimari ve yol haritası
Tarih: 27.12.2026. Kullanıcı: Mehmet. Çalışma adı: Elektrik Laboratuvarı (nihai marka henüz belirlenmedi).

## Kullanıcıyla kararlaştırılan hedefler
- Meslek lisesinden üniversiteye, ileride saha teknisyenlerine yönelik eğitim odaklı mühendislik laboratuvarı.
- İlk ürün: elektrik kumanda ve güç devreleri simülatörü. CADe SIMU işlevlerini araştır, uygulamayı ve arayüzünü özgün tasarla. Falstad'daki hareketli akım yaklaşımını kendi grafik motoruyla uygula; gerçek elektron sürüklenme hızını temsil etmediğini belirt.
- Ortak çekirdekli, bağımsız kurulumsuz uygulama ailesi: elektrik; pnömatik/elektropnömatik; hidrolik/elektrohidrolik; PLC/proses; elektronik; mekanik. Gerektiğinde disiplinler arası eşzamanlı simülasyon.
- Canlı, gerçek zamanlı ve etkileşimli simülasyon P0. Yavaşlatma, duraklatma, adım ve kayıt hedefi. Doğruluğu sessizce düşürme.
- TR/EN başlangıç, harici UTF-8 dil paketleri, RTL, bölgesel formatlama ve çeviri sözlüğü. Dil, sembol standardı ve birim sistemi birbirinden bağımsız.
- IEC/DIN ve ANSI/IEEE/NEMA gösterim profilleri, hidrolik/pnömatik ISO 1219, PLC IEC 61131-3 ve GRAFCET IEC 60848. Güncel baskılar ve lisanslar resmi kaynaklardan ayrıca doğrulanacak. Standardı doğrulanmamış sembol uyumlu diye işaretlenmez.
- Modüler, sürümlü komponent kütüphanesi: kimlik, port, parametre/birim, fiziksel model, sembol varyantı, çeviri, arıza modeli, animasyon, doğrulama durumu. Başka üretici görsellerini kopyalama.
- Performans: kullanılmayan motorları, dilleri ve 3D varlıkları yükleme. Web Worker, WASM, olay tabanlı mantık ve adaptif fizik çözücü adayları. Görüntüleme ve hesaplama ayrı. Hedef 30/60 FPS, etkileşim gecikmesi ~50 ms; ölçülmeden garanti değil.
- Açık sürümlü proje biçimi ve bağımsız import/export adaptörleri; öncelik CADe SIMU ve Falstad içe aktarma, kendi JSON formatı, SVG, PDF, PNG. DXF, CSV, XLSX, SPICE, PLCopen XML, QElectroTech, FMI/FMUs gelecekte. Diğer kapalı formatlar şartları araştırılarak.
- Basit ve ileri eğitim görünümü, sanal ölçüm araçları, öğretmen senaryoları, gerçekçi arıza teşhisi, deney ve raporlar.
- Hidrolikte LS pompalar/kompanzasyon/debi paylaşımı, oransal ve servo valf, kapalı çevrim PID, basamak ve frekans cevabı, mobil hidrolik hedefi. Pnömatikte sıkıştırılabilirlik, vakum, ayrı valf ve aktüatör modelleri.
- Hazır motorlar aday: ngspice, Modelica/OpenModelica, SUNDIALS, Box2D/Rapier, OpenPLC, i18next, Konva/Canvas. Lisans, çevrimdışı çalışma, WASM ve doğruluk henüz doğrulanmadı. Üretim kabulü için test zorunlu.
- Kullanıcı bilgisayarına derleyici veya programlama ortamı kurulmayacak. Eğitimde çevrimdışı kullanım temel hedef.

## Katmanlar
1. Proje çekirdeği: sürümlü veri, komut/undo, dosya, i18n, sembol profili, paket yönetimi.
2. Editör: ortak koordinat sistemi, snap, portlar, ortogonal yönlendirme, çapraz referans, çok sayfa.
3. Domain modelleri: komponent kimliğine bağlı fizik ve mantık. Grafik varlığı modelden ayrılır.
4. Simülasyon: ortak saat, deterministik olay kuyruğu, netlist, adaptörler, solver workers, ölçüm.
5. Görselleştirme: akım/gerilim bağımsız katmanlar, akım yönü modu, akışkan yönü ve debi animasyonu. Enerjili ama akımsız iletken gösterimi.
6. Eğitim: düzey profili, rehberli deney, arıza senaryosu ve ölçüm raporu.
7. Uyumluluk: her format ayrı adaptör, bilinmeyen kaydı koru, dönüşüm raporla.

## Yol haritası (zaman sözü değildir)
- V0.1: CADe okuyucu, kod envanteri, prototip koordinat önizleme, JSON export; bu teslimat.
- V0.2: Çekirdek proje şeması + kendi komponent/port kütüphanesi; ilk alt küme L/N/DC, NO/NC, bobin, kontak, lamba, kablo, junction; doğrulanmış sembol paketleri; gerçek terminal eşleştirme.
- V0.3: Düzenlenebilir çizim + olay tabanlı gerçek zamanlı elektrik kumanda; start-stop mühürleme, ileri-geri kilitleme, zaman rölesi.
- V0.4: Güç devresi, motor, termik, koruma davranışı; fiziksel modelin kapsamı ve ölçüm sonuçları açık.
- V0.5: Gerçek akım/gerilim hesaplaması, animasyon, sanal ölçüm, arıza; olay mantığı ile fiziksel solver sınırı açık.
- V0.6: İki standart gösterim profili, TR/EN tam arayüz, genişletilebilir dil/komponent paketleri, Falstad import/export alt kümesi.
- V0.7–0.9: Büyük devre performansı, kayıt/geri dönüş, teknik çıktı, test senaryoları, eğitim paketleri ve öğretmen denemesi.
- V1.0: İlk kararlı bağımsız elektrik ürünü; kapsamı ve doğrulanmış testleri yayınla.
- Sonraki ürünler: pnömatik, hidrolik, PLC/proses ve elektronik, ortak çekirdek ile ihtiyaca göre entegre.

## İlk prototipin kararları
- Kütüphane sözlüğünde observed, tentative, visual-match, sample-match ayrımları var. Bunlar simülasyon yeterliliği değil veri eşleme durumlarıdır.
- 41 numune dosyası gerçek baytları yeniden okundu. 23 ve 24 sayısal alanlı kayıtlar var. Kayıt 20000 proje/metadata ailesi olarak tutuluyor; komponent sayımına dahil edilmiyor.
- 4000 kablo, 4001 açık bağlantı işareti. Ortak uçlar birleşir; sırf geometrik kesişim birleştirilmez. Bu kural yüklenen örneklerde test edildi; elektriksel port netlisti henüz kurulmadı.
- 9005 örneklerindeki zaman kodları 0→1 s, 1→10 s, 3→0.1 s çarpanlarıyla 0.5/5/10/25 s doğrulandı. Başka ölçekler bilinmiyor.
- NO örneklerinde yön 0/1/2, aynalama örneklerinde 4/6. Diğer kodlar tahmin edilmez.
- CADe SIMU v4.2 EXE/DLL statik üstveri düzeyinde incelendi, çalıştırılmadı; uygulama kodu/görsel varlıkları kullanılmadı.
- Sembol görselleri 20 ekran görüntüsünden yalnızca import eşleme referansı olarak değerlendirildi; görsel karışıklık ve kırpılmış kısımlar nedeniyle doğrulanmamış özel fonksiyonlar var.
