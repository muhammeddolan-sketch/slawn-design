# Ortam Rehberi: Web, Masaüstü (CDP) ve Mobil

Keşif yapacağın hedef arayüze göre doğru bağlantı ve gözlem kanalını seç. Aynı uygulama birden fazla ortamda çalışıyorsa (ör. hem masaüstü hem mobil web) her ortam için ayrı geçiş yap.

## Ajana Göre Araç Eşleştirme (Taşınabilirlik)

| Yetenek | Antigravity | Claude Code / Codex / OpenCode / Diğer Ajanlar |
|---|---|---|
| Canlı web gezinme & ekran görüntüsü | `browser` subagent (aynı akışta mevcut `conversationId` ile devam) | Chrome DevTools MCP (`navigate_page`, `take_screenshot`, `evaluate_script`), Playwright MCP (`browser_tabs`, `browser_resize`, `browser_evaluate`, `browser_take_screenshot`) veya Playwright CLI |
| Masaüstü (Tauri / Electron) | CDP (`--remote-debugging-port=9222`) + Node/Python CDP betiği | Aynı CDP protokolü + Chrome DevTools MCP veya Node CDP betiği |
| Özel görsel / sprite üretimi | `image-generator` subagent | Ortamda varsa görsel üretim MCP/aracı; yoksa kullanıcı görseli veya el yapımı SVG/CSS sahne |
| Şeffaf PNG sprite kesimi | `python scripts/sprite-cutout.py` | Aynı komut (`Pillow` gerekir; Windows'ta `py -3`) |

## 1. Web Uygulamaları (Localhost ve Canlı Siteler)

### Kanallar (Ajanına Göre Birini Seç)
- **Antigravity:** Yerleşik `browser` subagent'ını görevlendir.
- **Claude Code / Codex / OpenCode / diğerleri:** Ortamda hangisi varsa Chrome DevTools MCP veya Playwright MCP kullan (`browser_tabs` → `browser_resize` → `browser_evaluate` → `browser_take_screenshot`). Hiçbiri yoksa canlı gezinme yapılamaz; kullanıcıdan ekran görüntüsü/konsol çıktısı iste.
- **Antigravity `browser` subagent'ı kullanıyorsan** görev prompt'unda şu 4 şeyi açıkça ver:
  1. **Hedef URL** ve gezilecek rotalar/akışlar.
  2. **Salt-okunur sınır:** Hangi düğmelere kesinlikle tıklanmayacağı (çıkış, silme, ödeme, gönderme).
  3. **Toplanacak kanıtlar:** Kritik ekranların ekran görüntüsü, konsol hataları, başarısız ağ istekleri (`>= 400`), test edilen viewport'lar (`1440×900` ve `375×812`).
  4. **Durma koşulu:** Giriş/2FA/CAPTCHA çıkarsa durup kullanıcıdan yardım istemesi.
- `browser` subagent tamamlandığında veya durakladığında, yeni bir subagent açmak yerine aynı `conversationId` ile devam et.

### Destekleyici Kanal: Chrome DevTools MCP (varsa)
- Derin ağ trafiği, hesaplanan CSS stilleri, erişilebilirlik ağacı (AXTree), performans izi (LCP/CLS) veya çerez/oturum incelemesi gerektiğinde Chrome DevTools MCP araçlarını kullan.
- Özellikle `prefers-reduced-motion: reduce`, karanlık/aydınlık renk şeması (`prefers-color-scheme`) ve klavye odak sırası incelemelerinde etkilidir.

### Standart Web Viewport Seti (Tek Standart)
| Profil | Boyut | Amaç |
|---|---|---|
| Masaüstü Geniş | `1440×900` | Varsayılan yerleşim, ızgara dengesi, gereksiz boşluklar |
| Dizüstü / Standart Pencere | `1280×800` | Üst menü kırılması, fold üstü görünürlük |
| Mobil Standart | `375×812` | Yatay taşma, dokunmatik hedefler, alt gezinme/modal sığması |
| Küçük Mobil (isteğe bağlı) | `360×640` | Dar ekran metin kırpılması ve sıkışma kontrolü |

---

## 2. Masaüstü Uygulamaları (Tauri / WebView2 / Electron)

Masaüstü kabuklarda DOM ve ekran görüntüsü okumak için Chrome DevTools Protocol (CDP) kullanılır.

### Bağlantı Hazırlığı
- **Tauri (WebView2 / Windows):**
  ```powershell
  $env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS='--remote-debugging-port=9222'
  # Ardından projeye göre geliştirme komutu (örn. npm run tauri dev)
  ```
  - İş bitince ortam değişkenini temizle: `Remove-Item Env:WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS`.
  - Eğer uygulama kamera/mikrofon açıyorsa gerçek cihazı tetiklememek için sahte medya bayraklarını (`--use-fake-device-for-media-stream --use-fake-ui-for-media-stream`) ekle; projeye özel bir CDP doğrulama skill'i varsa onun güvenlik kurallarına uy.
- **Electron:**
  ```powershell
  # Uygulamayı uzak hata ayıklama portuyla başlat
  electron . --remote-debugging-port=9222
  ```
- **Hedef listesini doğrulama:** `http://127.0.0.1:9222/json/list` üzerinden açık WebView/pencere WebSocket adresini (`webSocketDebuggerUrl`) al.

### Masaüstüne Özgü Kontroller
- **Pencere boyutlandırma:** Minimum pencere boyutuna kadar daraltıldığında üst başlık çubuğu, yan menü ve alt çubuk kırılıyor mu?
- **Özel başlık çubuğu (frameless window):** Sürükleme alanı (`-webkit-app-region: drag`) ile tıklanabilir düğmeler (`no-drag`) çakışıyor mu? Kapat/küçült/büyüt düğmeleri görünür ve çalışır mı?
- **Odak ve kısayollar:** Pencere odak dışındayken görsel durum tutarlı mı? `Esc`, `Ctrl+K`, `Alt+Left` gibi masaüstü beklentileri çalışıyor mu?
- **Sistem hareket tercihi:** Windows'ta animasyonlar kapalıysa WebView2 `prefers-reduced-motion: reduce` bildirebilir; geçiş/animasyon incelerken bunu göz önünde bulundur.
- **Ekran görüntüsü:** CDP `Page.captureScreenshot` ile gerçek piksel çıktısını al ve görsel olarak incele (DOM metrikleri `overflow: hidden` kesilmelerini tek başına göstermeyebilir).

---

## 3. Mobil / Duyarlı ve Android Emülatör

### Duyarlı Web (Mobil Emülasyon)
- `375×812` görünümde yalnızca görsele bakma; sanal dokunma akışlarını düşün:
  - Hover'a bağlı gizli menüler veya araç ipuçları (tooltip) dokunmatikte erişilemez kalıyor mu?
  - Sabit (sticky/fixed) alt çubuk veya sohbet balonu içerik/düğme üstüne biniyor mu?
  - Form girdisine odaklanınca sayfa yakınlaşıyor mu (`font-size < 16px` iOS Safari riski) veya etiket kayboluyor mu?

### Android Uygulamaları (Emülatör / Fiziksel Cihaz)
- `android` CLI / Device Hub mevcutsa:
  - Cihaz/emülatör durumunu kontrol et, ekran görüntüsü (`android screen`) ve UI hiyerarşisi (`android layout`) al.
  - Sistem geri tuşu, ekran döndürme (dikey/yatay), yazı boyutu ölçekleme ve kesik/çentik (safe area / status bar / navigation bar) çakışmalarını kontrol et.

---

## 4. Salt-Okunur Hızlı DOM Teşhis Betiği

Web veya CDP ortamında her yeni ekranda [../scripts/dom-audit.js](../scripts/dom-audit.js) betiğini çalıştırarak yatay taşma, kırık görsel, erişilebilir adı olmayan düğmeler, tüm genişliklerde `<24px` (mobilde `<44px`) hedefler, ebeveyn tarafından kırpılan metinler, toggle switch içine sızan gizli checkbox adayları ve görselli zeminde "elle ölç" uyarısı üretilen header kontrast risklerini topla.

> **Önemli teyit kuralı:** `dom-audit.js` kapalı çekmeceleri, yatay kaydırma kaplarını ve `alt` metinli `<img>` içeren linkleri otomatik eler; yine de çıktısı **aday listesidir**. Hiçbir madde ekran görüntüsü veya canlı gözle teyit edilmeden rapora kesin hata olarak yazılmaz.
