# Slawn Motion Kütüphanesi, Katmanlı Ses ve Fiziksel Hareket Reçeteleri

Tek osilatörlü düz "bip" sesleri ve lineer CSS geçişleri arayüzü yapay/ucuz hissettirir. Aşağıda önce **doğrudan projeye kopyalanabilir sıfır bağımlılıklı `slawn-motion` kütüphanesi**, ardından 4 estetik dünya için **katmanlı akustik Web Audio reçeteleri** yer alır.

## 0. Hazır Kütüphane: `assets/slawn-motion.css` + `assets/slawn-motion.js` (v2.0.0)

Her projede aynı `translateY(6px)` solmasını veya tüm düğmelerde aynı beyaz ışık geçişini tekrarlayıp **tekdüze/robotik** animasyonlar üretme. Doğrudan `assets/slawn-motion.css` + `assets/slawn-motion.js` dosyalarını hedef projeye kopyala ve sayfanın karakterine göre **6 farklı hareket ailesinden 3–4 tamamlayıcı primitif** eşleştir:

- **5 Hareket Kişiliği (`<html data-motion="...">`):**
  - `spring` *(Glassmorphism / visionOS / Pop)*: canlı yaylı oturma.
  - `snappy` *(Linear / Braun / Teenage Engineering)*: keskin mekanik tepki + pürüzsüz açılış ritmi (tüm eğriler tek tip değil, ritim kontrastlı).
  - `silk` *(Stripe Press / Lüks / Galeri)*: yumuşak, taşmasız dingin yavaşlama.
  - `editorial` *(Dergi / Mimari / Portföy)*: perde açılışı (`curtain-wipe`) ve maskeli tipografi temposu.
  - `none` *(+ `[data-hareket="azalt"]` ve `prefers-reduced-motion: reduce`)*: tüm hareketleri otomatik sıfırlar ve gizli öğeleri anında görünür yapar.

- **6 Hareket Ailesi (24+ Primitif):**
  1. **Kaydırma & Sahne Koreografisi (`data-slawn-reveal="<tip>"` — atlama-güvenli `IntersectionObserver` + `revealPassed()`):**
     - `hero-text`: Maskeli satır-satır başlık yükselişi (`overflow: hidden` altından).
     - `clip-up` / `clip-left`: Editoryal perde açılışı (`clip-path: inset(...)`).
     - `blur`: Bulanıklıktan netliğe odaklanma (`blur(10px) → 0`).
     - `line`: `1px` mimari ayırıcı çizgilerin soldan sağa çizilmesi (`scaleX(0→1)`).
     - `scale` / `up`: Yaklaşarak oturma ve yumuşak yükseliş.
  2. **Görsel & Medya Hareketi:**
     - `data-slawn-curtain`: Fotoğraf/vitrin görseli perde açılışı + `scale(1.1 → 1)` sakin oturma.
     - `data-slawn-parallax="0.12"`: GPU tabanlı ince kaydırma derinliği (mobilde ve azaltılmış harekette otomatik kapalı).
     - `data-slawn-tilt="4"`: İşaretçiyi takip eden ince `±4°` 3B kart eğimi.
  3. **Etkileşimli Kontroller, Hayalet Buton & İkon Animasyonları (Tekdüzelik Yasağı!):**
     - `data-slawn-cta="sheen | fill | underline | arrow"`: Her düğmeye aynı beyaz ışık geçişini basma! Parlak cam butonlarda `sheen`, mimari/düz butonlarda soldan dolan `fill`, editoryal linklerde `underline`, ikonlu aksiyonlarda ok değişimi (`arrow` + `<span class="sm-arrow">→</span>`) kullan.
     - `data-slawn-btn="ghost"` (`.sm-btn-ghost`): **Arka plansız, hover'da kararan hayalet buton** — dururken şeffaf kalıp görsel kalabalığı sıfırlar, fare üstüne gelince yumuşakça kararır (`--sm-ghost-hover`). İkincil eylemler ve ikon butonları için idealdir.
     - `data-slawn-icon="nudge | spin | bell | bounce | close | heart"`: **İkon vs. Metin Denge Kuralı** — oynat/duraklat (`▶/⏸`), sıfırla (`spin`), kapat (`close` 90°), bildirim (`bell`), favori (`heart`), ileri (`nudge`) gibi evrensel eylemlerde metin yerine net, duruma göre değişen animasyonlu SVG ikon + `aria-label` kullan; ürüne özgü veya soyut eylemlerde ise zorlama ikon yerine kısa, net metin yaz.
     - `data-slawn-magnetic="6"`: Ana hero butonlarında işaretçiye hafif manyetik çekim.
     - `data-slawn-spotlight`: Koyu/cam kartlarda fareyi izleyen ince ışıltı (`--sm-mx`, `--sm-my`).
     - `data-slawn-indicator=".item"`, `data-slawn-switch`, `data-slawn-check`, `data-slawn-press`, `data-slawn-lift`.
  4. **Veri, Sayaç & Okuma İlerlemesi:**
     - `SlawnMotion.countTo(el, deger, { prefix: '₺', suffix: ' / hafta' })`: Fiyat, sepet tutarı veya metrik değiştiğinde sayıların akıcı biçimde yuvarlanarak güncellenmesi.
     - `data-slawn-scroll-progress`: Üst kenarda `2px` kaydırma/okuma ilerleme çizgisi.
  5. **Açılır Katmanlar & 4 Farklı Stagger Varyantı:**
     - `data-slawn-modal`, `data-slawn-drawer="bottom | right | left"`, `data-slawn-popover`, `data-slawn-panel="fade | slide | blur"`, `data-slawn-toast`, `SlawnMotion.closeModal(el)`.
     - `SlawnMotion.stagger(host, '.card', { max: 12, variant: 'up' | 'blur' | 'scale' | 'clip' })`: Liste ve filtre geçişlerinde projeye uygun stagger varyantı seç.
  6. **Geri Bildirim & Durum Dönüşümü:**
     - `SlawnMotion.confirmIcon(btn)`, `SlawnMotion.spinIcon(icon)`, `.sm-item-exit`, `.sm-progress-shimmer`, `.sm-complete-flash`, `[data-slawn-theme-fade]`.

**Tekdüzelik Yasağı (Eşleştirme Kuralı):**
- Aynı sayfada her şeye aynı `translateY(6px)` veya her düğmeye aynı `sheen` efektini kopyalama.
- Örnek dengeli eşleştirmeler:
  - *İsviçre / Editoryal / Mağaza:* `data-motion="editorial"` veya `snappy` + başlıkta `hero-text`, vitrin fotoğrafında `data-slawn-curtain`, ızgara ayırıcılarında `line`, fiyat hesaplayıcıda `countTo`, CTA'da `fill` veya `arrow`, filtrede `stagger({ variant: 'clip' })`.
  - *Cam / Uygulama / Dashboard:* `data-motion="spring"` + `data-slawn-indicator`, koyu/cam kartlarda `data-slawn-spotlight`, switch/modal geçişleri, kartlarda `stagger({ variant: 'blur' })`, aksiyonlarda `confirmIcon`.

**Altın kurallar:**
- **Ses efektleri** varsayılan olarak kapalıdır (yalnızca kullanıcı isterse eklenir); **zarif mikro-animasyonlar** ise arayüzün tuzu olarak varsayılan açıktır.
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
