# ÖğrenciLab V0.9 — Elektrik / DC
**Tasarla • Simüle Et • Öğren**

İnsanlığın Başöğretmenine ithaf edilmiştir.

**Proje fikri, eğitim hedefi ve teknik yönlendirme:** M. Erdem KÜÇÜK.  
**Yazılım geliştirme:** ChatGPT (Dahi Şirin) ile birlikte.  
**Lisans:** GNU General Public License v3 (GPL-3.0-only); bkz. LICENSE ve THIRD_PARTY_NOTICES.md.

ÖğrenciLab, lise ve üniversite öğrencileri için kurulum gerektirmeyen, çevrimdışı ve ücretsiz eğitim yazılımı olarak geliştirilmektedir. Bu sürüm ilk elektrik/DC modülünün çalışma ortamını genişletir. Gerçek tesisat, ekipman seçimi ya da saha güvenliği için doğrulanmış bir mühendislik yazılımı değildir.

## Kullanım
1. ZIP'i açın; **dist/OgrenciLab_V0.9.html** dosyasını Chrome veya Edge ile açın. Alternatif olarak bağımsız HTML teslimini doğrudan açabilirsiniz.
2. Şimşek açılışını tıklayarak geçebilir, Görünüm → Çalışma alanı bölümünden sonraki açılışlar için kapatabilirsiniz.
3. Türkçe/English: Görünüm → Dil. IEC/DIN veya ANSI/NEMA gösterimi üst sıradan seçilir.
4. Dosya → Örnek, hazır start-stop devresini; Sensör örneği, sensör devrelerini; Hatlar, boş kumanda/güç şablonunu açar.
5. Komponenti tıklayıp çizime yerleştirin ya da sürükleyin; porttan porta kablo bağlayın. Seçim modu, Ctrl+sürükle kopyalama, R döndürme, H/V ayna, J kesişimde birleşim, Ctrl+A / Ctrl+D / Ctrl+Z / Ctrl+Y önceki sürümdeki gibi çalışır.
6. Çalıştır ve Durdur ile eğitim amaçlı ideal DC simülasyonunu kullanın. Çizim-only AC ve güç modelleri simülasyonu başlatmaya engel olur. Scope, aynı zaman grafiğinde V ve A kanallarını gösterir.
7. Kaydet / Aç, yerel .elab.json devre dosyalarını kullanır. V0.8 formatı değiştirilmemiştir. CADe dosya seçimi yalnız dosya içeriği inceleme aracıdır; tam düzenlenebilir içe aktarım değildir.

## V0.9 çalışma ortamı
- Fare tekerleği: imleç merkezli zoom, %10–%5000. Alt çubukta +/− ve %100, tüm çizime sığdırma, kaydırma, önceki görünüm.
- Orta fare veya Space+sol sürükleme: kaydırma. Kaydır (✥) düğmesi seçilirse sol tuşla pan; tekrar basın veya Seç/Esc kullanın.
- Görünüm → Seçilene yaklaş, Bölgeye yaklaş (dikdörtgen sürükle), Önceki görünüm. Yakınlaştırma elektrik çözümünü ve çizimin veri koordinatlarını değiştirmez.
- Açık, okyanus mavisi, petrol yeşili, kum beji temaları. Izgara, normal çizim, terminal, sembol, küçük önizleme ve Scope renkleri temaya uyarlanır; özel kablo rengi korunur.
- Çalışma alanı: Komponentler ve Özellikler panellerini sabit, otomatik gizlenen, yüzen veya gizli yapın; taraflarını değiştirin. Otomatik gizlemede üstteki panel düğmesinin üzerinde bekleyin. Yüzen panelin üst başlığından tutup sürükleyin, sağ alt köşeden boyutlandırın. Pencereler uygulamanın içindedir (ayrı işletim sistemi pencereleri henüz değil).
- Çalışma alanındaki ayırıcıları sürükleyerek sabit panel genişliği ve Scope yüksekliği değiştirilebilir. Panel modları, taraflar, sabit panel genişlikleri, dil, tema ve araç çubuğu mümkün olduğunda yerel tarayıcı belleğinde saklanır. Yüzen panel konumu ve Scope yüksekliği oturuma özeldir. Tarayıcı yerel depolamayı engellerse varsayılanlarla çalışır.
- Görünüm → Araç çubuğunu düzenle (araç çubuğu sağındaki simge de açar): komut ekleyin, kaldırın, yukarı/aşağı taşıyın; varsayılan düzeni geri yükleyin. Komutlar menülerden de erişilebilir.
- Hakkında bölümünde proje/yazılım bilgisi ve öğrenci mesajı; Yardım → GNU GPL v3 lisansı bölümünde tam lisans metni.
- Sembol katalog sayısı ve motor limitleri V0.8 ile aynı: 134 model, 268 gösterim (34 karşılaştırılmış / 222 uyarlanmış / 12 doğrulama bekleyen). Resmî standart uygunluğu iddiası yoktur. Sembol karşılaştırması docs/Sembol_Karsilastirma_V0.8.html içerisinde kullanılabilir.

## Kaynak koddan üretme ve test
Node.js 22+ ortamında, proje ana dizininde:
    node src/build.mjs
    node --test tests/*.test.mjs

Çalışan HTML için Node.js kurulması gerekmez. Derleme bağımlılıkları: Node yerleşik modülleri; ağ veya npm paketi gerekmez. Derleme kaynakları tek HTML içinde birleştirir. src/editor.html şablondur, tek başına dağıtım dosyası değildir.

## Proje hafızası
- ARCHITECTURE.md: mevcut modüller ve yeni motorların entegrasyon ilkesi.
- ROADMAP.md: kapsam ve aşamalar.
- DECISIONS.md: kalıcı teknik ve eğitim kararları.
- TODO.md: sıradaki doğrulama ve geliştirme işleri.
- KNOWN_ISSUES.md: teknik sınırlar.
- CHANGELOG.md: bu sürümde değişiklikler.
- TEST_REPORT.md: yürütülen testlerin kapsamı.
- docs/README_V0.8.md ve docs/PROJECT_STATUS.md: geçmiş teknik notlar.
