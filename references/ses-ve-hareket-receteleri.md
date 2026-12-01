# Slawn Motion Kütüphanesi, Katmanlı Ses ve Fiziksel Hareket Reçeteleri

Tek osilatörlü düz "bip" sesleri ve lineer CSS geçişleri arayüzü yapay/ucuz hissettirir. Aşağıda önce **doğrudan projeye kopyalanabilir sıfır bağımlılıklı `slawn-motion` kütüphanesi**, ardından 4 estetik dünya için **katmanlı akustik Web Audio reçeteleri** yer alır.

## 0. Hazır Kütüphane: `assets/slawn-motion.css` + `assets/slawn-motion.js`

Kayan seçici hapları, yaylı switch'leri veya modal açılışlarını her projede sıfırdan el ile yazıp `top`/`translate3d` çakışması üretme; doğrudan `assets/slawn-motion.css` ve `assets/slawn-motion.js` dosyalarını hedef projenin `public/` (veya `vendor/`) klasörüne kopyala:

- **4 Hareket Profili (`<html data-motion="...">`):**
  - `spring` *(varsayılan — Glassmorphism / visionOS / Pop)*: yaylı oturma (`cubic-bezier(0.32, 1.28, 0.52, 1)`).
  - `snappy` *(Linear / Braun / Teenage Engineering)*: keskin mekanik tepki (`cubic-bezier(0.2, 0, 0, 1)`).
  - `silk` *(Stripe Press / Daylight / Editoryal)*: dingin yavaşlama (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - `none` *(+ `[data-hareket="azalt"]` ve `prefers-reduced-motion: reduce`)*: tüm hareketleri otomatik sıfırlar.
- **8 Çekirdek Primitif:**
  1. **2B Kayan Seçici (`data-slawn-indicator=".item"` veya `SlawnMotion.indicator(host, '.item', opts)`):** `Galeri ↔ Liste`, dikey menü, ayar sekmeleri ve satır saran platform haplarında `offsetLeft/offsetTop` ile `0px` sapmasız kayar; `ResizeObserver` ve DOM yeniden çiziminde otomatik yeniden bağlanır.
  2. **Yaylı Toggle Switch (`data-slawn-switch` + `.sm-switch-track`):** Basılı tutarken esneyen iOS/macOS press-stretch fiziği.
  3. **Yaylı Checkbox (`data-slawn-check`):** Esnek onay işareti.
  4. **Modal / Drawer / Popover (`data-slawn-modal`, `data-slawn-drawer`, `data-slawn-popover`):** Yumuşak arka plan solması + `scale(0.965) → 1` girişi.
  5. **Sekme Paneli (`data-slawn-panel`):** Sekme değişiminde `opacity + translateY(5px)` süzülmesi.
  6. **Dokunsal Basma & Yükselme (`data-slawn-press`, `data-slawn-lift`):** `:active scale` ve hover yükselmesi.
  7. **Sıralı Liste Girişi (`SlawnMotion.stagger(container, '.card', 12)`):** İlk 12 öğede hızlı `26ms` kademeli giriş.
  8. **Toast & Tema Geçişi (`data-slawn-toast`, `data-slawn-theme-fade`):** Bildirim kayması ve yumuşak tema crossfade'i.
  9. **Birincil CTA Mikro-Hareketi (`data-slawn-cta`):** Hover'da ok dürtmesi + yumuşak ışık geçişi (*sheen*).
  10. **İkon Onay Dönüşümü (`SlawnMotion.confirmIcon(btn)`):** Kopyala/Kaydet sonrası `1.2s` yaylı yeşil `✓` dönüşümü.
  11. **Tema İkon Dönüşü (`SlawnMotion.spinIcon(icon)`):** Güneş ↔ Ay geçişinde yaylı dönüş.
  12. **Yumuşak Modal Kapanışı (`SlawnMotion.closeModal(modal)`):** `145ms` çıkış solması + `scale(0.965)`.
  13. **İlerleme Akışı & Bitiş Parıltısı (`.sm-progress-shimmer`, `.sm-complete-flash`):** Aktif ilerleme çubuğu parıltısı ve tamamlanmada tek seferlik başarı vurgusu.

**Altın kurallar:**
- Varsayılan sade ve sessizdir; bu reçeteleri yalnızca kullanıcı istediğinde ve proje kuralları izin verdiğinde uygula.
- Tüm sesler kullanıcının ses ayarına (`mute` / `Ses Efektleri`) saygı gösterir ve yalnızca kullanıcı etkileşimiyle çalar.
- Düşük ses düzeyi (`gain: 0.015–0.095`) ve kısa sönüm (`40–360ms`) kullan; rahatsız edici tiz frekanslardan kaçın.
- Hareketlerde hem `prefers-reduced-motion: reduce` hem de projenin kendi hareket bayrağına (`data-hareket="azalt"` vb.) saygı göster; günde 50+ kez yapılan işleri (yazma, arama) yavaşlatma.

---

## 1. Frutiger Aero / Su & Cam Dünyası

**Hareket karakteri:** Yüzen, esnek, jöle-cam tepkili.
- **Yay eğrisi:** `cubic-bezier(0.34, 1.56, 0.64, 1)` (`180–240ms`, hafif taşmalı oturma).
- **İmza fizik:** Fare derinlik paralaksı (`translate3d`), basınca `scale(0.94)`, suya düşmede yayılan eliptik su halkası, yükselen şeffaf kabarcıklar.

**Katmanlı Ses Reçeteleri (Web Audio API):**
| Olay | Katmanlar |
|---|---|
| **Suya Düşme (`splash`)** | 1) Bandpass filtreli kısa beyaz gürültü (`900Hz → 2600Hz`, `Q: 2.4`, `110ms`, `gain: 0.075`) + 2) Ana damla sinüs rezonansı (`210Hz → 680Hz`, `150ms`, `gain: 0.095`) + 3) `+90ms` sonra ikincil küçük damla yankısı (`520Hz → 1180Hz`, `90ms`, `gain: 0.05`). |
| **Su Altı Yutma (`chomp`)** | Lowpass (`1100Hz`) arkasından `65ms` aralıklı çift yükselen sinüs (`280→610Hz`, `390→860Hz`). |
| **Cam Dokunuşu (`tap`)** | Çift harmonik sinüs (`920Hz` + `1380Hz`, `120ms` temiz sönüm, `gain: 0.055 / 0.028`). |
| **Tamamlandı (`complete`)** | 5 notalı marimba-harp majör-9 arpeji (`C5, E5, G5, B5, D6` — her nota `sine` + `%22` oktav `triangle` harmoniği, `68ms` adım, `360ms` sıcak sönüm). |

---

## 2. Sıcak Analog / Fiziksel Aygıt (Braun, Teenage Engineering, Kaset)

**Hareket karakteri:** Tok, mekanik, sıfır abartılı yay; gerçek düğme/şalter hissi.
- **Eğri:** `cubic-bezier(0.2, 0, 0, 1)` (`90–140ms`, keskin ve kararlı).
- **İmza fizik:** Basınca `translateY(1.5px)` + alt gölge kısılması (gerçek fiziksel tuş çökmesi), çevirmeli kadran/sürgü tıklamaları.

**Katmanlı Ses Reçeteleri:**
| Olay | Katmanlar |
|---|---|
| **Mekanik Şalter (`switch`)** | 1) Çok kısa highpass tıklama gürültüsü (`1800Hz`, `18ms`, `gain: 0.06`) + 2) Tok gövde rezonansı (`160Hz → 95Hz` triangle, `45ms`, `gain: 0.07`). |
| **Kadran Çentiği (`detent`)** | `12ms` bandpass gürültü (`1200Hz`, `Q: 3.5`, `gain: 0.035`) — her adımda mikro tık. |
| **Tamamlandı (`chime`)** | Sıcak Rhodes/elektrik piyano hissi: `F4 + A4 + C5` aynı anda (`sine` + hafif detune `+3Hz`, `420ms` yumuşak sönüm). |

---

## 3. Editoryal / Kağıt & Mürekkep

**Hareket karakteri:** Dingin, zarif, neredeyse görünmez.
- **Eğri:** `cubic-bezier(0.22, 1, 0.36, 1)` (`140–220ms`, yumuşak yavaşlama).
- **İmza fizik:** Modal girişinde `scale(0.97) → 1`, yumuşak opaklık geçişi, alt çizgi/ayraç genişlemesi; yüksek frekanslı işlerde `0ms`.

**Katmanlı Ses Reçeteleri (Varsayılan Sessiz / İsteğe Bağlı):**
| Olay | Katmanlar |
|---|---|
| **Sayfa / Çekmece (`page`)** | Çok kısık bandpass pembe/beyaz gürültü hışırtısı (`600Hz → 1400Hz`, `80ms`, `gain: 0.02`). |
| **Mühür / Kaydet (`stamp`)** | Yumuşak ahşap tık (`240Hz → 140Hz` sine, `55ms`, `gain: 0.04`). |

---

## 4. Oyunsu / Pop & Karakterli Dünya

**Hareket karakteri:** Canlı, enerjik, sürprizli.
- **Yay eğrisi:** `cubic-bezier(0.34, 1.68, 0.64, 1)` (`220–280ms`).
- **İmza fizik:** Jöle squash-and-stretch (`scale(1.18, 0.86) → scale(0.94, 1.08) → scale(1)`), sıralı kart girişi (`stagger: 35ms`), küçük parıltı/konfeti patlamaları.

**Katmanlı Ses Reçeteleri:**
| Olay | Katmanlar |
|---|---|
| **Jöle Pop (`pop`)** | Hızlı yukarı kayan sinüs (`360Hz → 980Hz`, `75ms`, `gain: 0.06`). |
| **Başarı (`fanfare`)** | Neşeli 3'lü kısa sıçrama (`G5 → B5 → D6`, `55ms` aralık, `triangle` + yumuşak lowpass `2600Hz`). |

---

## Kısa Başlangıç Kalıbı (Web Audio Gürültü Tamponu)

```javascript
let _ctx = null, _noise = null;
function getAudio() {
  if (localStorage.getItem('sfx_enabled') === 'false') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!_ctx) _ctx = new Ctx();
  if (_ctx.state === 'suspended') _ctx.resume().catch(() => {});
  return _ctx;
}
function getNoise(ctx) {
  if (_noise && _noise.sampleRate === ctx.sampleRate) return _noise;
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return (_noise = buf);
}
```
