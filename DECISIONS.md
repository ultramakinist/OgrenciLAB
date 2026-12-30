# Kalıcı kararlar
- ÖğrenciLab; slogan: Tasarla • Simüle Et • Öğren. Ücretsiz resmî dağıtım, açık kaynak GPL v3, kurulum gerektirmeyen ilk sürüm. Öğrencilere erişim önce gelir.
- M. Erdem KÜÇÜK: proje fikri, eğitim hedefi ve teknik yönlendirme. ChatGPT (Dahi Şirin): yazılım geliştirme işbirliği.
- İthaf metni aynen: “İnsanlığın Başöğretmenine ithaf edilmiştir.” İsim, portre, bayrak veya siyasi sembol eklenmez; diğer dillerde anlamı korunur.
- Lise–üniversite eğitim aralığı. Türkçe/İngilizce ilk diller; diğer diller sonradan ayrı paketlenebilir.
- Elektrik/kumanda ilk modül; PLC, sayısal elektronik, pnömatik, hidrolik, mekanik süreç ileride. Tek ortak çizim, ölçüm, kullanıcı arayüzü ve dosya altyapısı; bir modülün hatası diğer modüle yayılmasın. İhtiyaca göre bağımsız dağıtımlar da mümkün.
- Teknik normlar: IEC/DIN (Alman/Avrupa geleneği) ve ANSI/NEMA (Kuzey Amerika geleneği) ayrı gösterim ve hat/çizim yöntemleri. Resmî standart referansları denetlenmeden uygunluk iddiası yok.
- Benzer programlar işlevsel referans: CADe SIMU, PC SIMU, Falstad, FluidSIM, Automation Studio. Bağımsız arayüz ve çizimler; özel görselleri kopyalamak yerine standartlar ve yetkili kaynak kullanmak.
- Öğretim önceliği: gerçek zamanlı ve gözlemlenebilir simülasyon; akım/potansiyel animasyonu, ölçüm ve Scope. Elektron yönü ile konvansiyonel akım yönü açıkça ayırt edilmeli. Gerçekçilik kademeli; desteklenmeyen fizik açıkça belirtilir.
- Sensörlerde ve ailelerde az sayıda ana araç, özellik panelinde algılama türü, NO/NC, PNP/NPN, renk ve diğer varyantlar. Kablolar düzenlenebilir, kesişim/bağlantı açık; grup seçimi, kopya/taşıma ve dönüş/ayna.
- Ekranı çizim alanına ayır: çok koyu fümeden kaçın, tüm çalışma kâğıdı/simge arka planı uyumlu, araç çubuğu kişiselleştirilebilir; paneller gizlenebilir/yüzer, antet çıktı/özelliklerde.
- Kaynak kodu, belge ve testler sürümlü tut. Geçmiş çalışan sürümler üzerine yazma. Tamamlanmayan işleri bitmiş gibi gösterme. Hazır çözücü ve motorlar ancak lisans ve uyumluluk incelemesi sonrası.
- V0.10: öğretmen arızası netlist katmanı olarak tutulur, öğrenci modu otomatik elektriksel görselleştirmeyi sınırlarken gerçek işlevsel göstergeleri ve ölçümleri açık tutar. Öğrenci raporunda cevap anahtarı bulunmaz; offline veri gizleme kurumsal sınav güvenliği değildir.
- Enerjisiz ölçümde sanal kaynaklar ayrılır ve depolanan enerji sıfırlanır. Açıkça belirlenen sanal test kaynakları kullanılır. Gerçek sahada güvenlik prosedürü yerine geçmez.
- Otomatik seri eleman yerleştirmesinde kablonun eleman içindeki kısmı kaldırılır; çakışan aktif dal/terminal varsa kesme yapılmaz, kullanıcı uyarılır. Paralel voltmetre ve çok uçlu elemanlar bu kurala dahil değildir.

- V0.11: step ve servo modelleri üreticiden bağımsız entegre sürücüler (STEP/DIR/EN ve 0–10 V CMD/EN); yalnız tam adım ve ortalama akım/konum kontrolü. Fiziksel motor sabitleri SI birimleriyle, kullanıcı ayarlanabilir. Eski motorDC r eşdeğerinden yeni sargı R/L yardımına geçiş açıkça belgelendi. AC kullanıcı kabulünden sonra.

- V0.12: Mikrostep ve PWM servo, önceki analog servo modelinin yerine geçmez; fiziksel eğitim davranışına yönelik ayrı model. Yeni şablon, norm ve antet dahil bağımsız bir belge kopyası oluşturur. Antet çizim yüzeyinde değil metadata/çıktıda.
- Sınav/ödev durumu görünür üst etiket ve sağ görev paneli ile belirtilir; çizim görevleri serbest çizim/simülasyona, gizli arıza görevleri ölçüm/teşhise izin verir. Öğretmen ve öğrenci önce çevrimdışı dosyayla çalışır; canlı sınıf, otomatik değerlendirme ve güvenli sınav ayrı sonraki faz.

- V0.13: AC için ilk aşamada kararlı durum kompleks RMS çözücü seçildi; bir frekansta doğru R/L/C, faz, güç ve üç faz eğitim davranışı. DC motorunun korunması için karma AC/DC ve anahtarlama transient modeli sonraya. Kaynak RMS farkı kompleks vektör farkı olarak hesaplanır, RMS büyüklükleri çıkarılmaz. AC bobin/TON/TOF eşdeğer direnç ve nominal çekme/bırakma eşikleriyle. Scope gerilim/akım anlık sinüsü ve avometre RMS ayrı kavramlar. 
- Çerçeve fiziksel kağıt değildir; ekranı kaplayan, zoom/pan ile koordinatları esnetmeden uyarlanan kılavuzdur. Baskı çerçevesi çizim sınırına göre bağımsız. Timer göstergeleri bobin yanında ve sağ panelde 0,1 s çözünürlükte; gerçek timer durumu kullanılır.
