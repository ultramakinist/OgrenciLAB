# ÖğrenciLab V0.24 — dağıtım hazırlığı
Proje: M. Erdem KÜÇÜK ve ChatGPT (Dahi Şirin). GPL-3.0-only.
- `index.html` tek dosyalı çevrimdışı uygulama ve statik site girişidir.
- `dist/OgrenciLab_V0.24.html` aynı uygulamanın indirilebilir sürümüdür.
- Kaynak, testler, LICENSE, THIRD_PARTY_NOTICES ve vendor dizini depoda korunmalıdır.
- Node.js 24 ile yeniden derleme: `node src/build.mjs`
- Test: `node --test tests/*.test.mjs`
- CircuitJS1 katalog üretiminde kullanıcı arşivi gerekir; dağıtılan üretilmiş katalogla uygulama internetsiz derlenebilir.
- Gerçek GitHub deposu seçilmedi; bu paket yüklenmiş bir yayın değildir. Yayından önce üçüncü taraf örnek atıfları ve lisans kayıtları denetlenmeli, Windows tarayıcı ve PDF baskısı kontrol edilmelidir.
