# ÖğrenciLab V0.24 — Test raporu
30 Aralık 2026
- Tam Node.js regresyonu: 240/240 başarılı, 0 hata (67,05 s).
- Son antet kısayolu/düzenleme değişikliğinin ardından UI smoke regresyonu: 1/1 başarılı (7,97 s). DOM shim; gerçek tarayıcı görüntüsü değildir.
- 188 dönüştürülmüş devre, IEC ve ANSI profillerinde her biri 500 zaman adımı: sonlu durum/akım ve geçerli uç koordinatları. 136 önceki dönüşüm korunur ve 52 yeni dönüşüm başarılı. 26 uyarlama da 120 adım testinden geçer. Tüm fiziksel çalışma noktaları ve dalga biçimleri doğrulanmış değildir.
- Kontrollü kaynaklar, CCII, elektronik röle, başlangıç koşulları, sayaçlar, isimli netlerin voltajı, sınırlı XML içe aktarma; mevcut DC/AC, motor, röle, zamanlayıcı, ölçüm, sınav, çizim, sayfalar arası bağlantı regresyonları başarılı.
- Bağımsız pencere açma/yeniden kullanma ve engellenme durumunda geri dönüş, sabit simülasyon/hat komutları, antet ön izleme/kaydetme/çıktı yapısı, kablolama sırasında ghost gizleme doğrulandı.
- Gerçek Windows tarayıcı, düşük donanım ve PDF baskısı ayrıca test edilmelidir; Chromium çalıştırıcısı mevcut ortamda açılamadı.
