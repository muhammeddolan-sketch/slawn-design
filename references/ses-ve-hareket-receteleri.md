# Slawn Motion Kütüphanesi, Katmanlı Ses ve Fiziksel Hareket Reçeteleri

Tek osilatörlü düz "bip" sesleri ve lineer CSS geçişleri arayüzü yapay/ucuz hissettirir. Aşağıda önce **doğrudan projeye kopyalanabilir sıfır bağımlılıklı `slawn-motion` kütüphanesi**, ardından dünya başına hareket karakteri ve en sonda **hazır ses kütüphanesi `slawn-sound`** (8 dünya × 14 olay, ölçülmüş) yer alır. Sesi elle reçeteden yazma; kütüphaneyi kopyala.

## 0. Hazır Kütüphane: `assets/slawn-motion.css` + `assets/slawn-motion.js` (v2.1.0)

Her projede aynı `translateY(6px)` solmasını veya tüm düğmelerde aynı beyaz ışık geçişini tekrarlayıp **tekdüze/robotik** animasyonlar üretme. Doğrudan `assets/slawn-motion.css` + `assets/slawn-motion.js` dosyalarını hedef projeye kopyala ve sayfanın karakterine göre **6 farklı hareket ailesinden 3–4 tamamlayıcı primitif** eşleştir:

- **5 Hareket Kişiliği (`<html data-motion="...">`):**
  - `spring` *(Glassmorphism / visionOS / Pop)*: canlı yaylı oturma.
  - `snappy` *(Linear / Braun / Teenage Engineering)*: keskin mekanik tepki + pürüzsüz açılış ritmi (tüm eğriler tek tip değil, ritim kontrastlı).
  - `silk` *(Stripe Press / Lüks / Galeri)*: yumuşak, taşmasız dingin yavaşlama.
  - `editorial` *(Dergi / Mimari / Portföy)*: perde açılışı (`curtain-wipe`) ve maskeli tipografi temposu.
  - `none` *(+ `[data-hareket="azalt"]` ve `prefers-reduced-motion: reduce`)*: tüm hareketleri otomatik sıfırlar ve gizli öğeleri anında görünür yapar. `data-motion="none"` ile `data-hareket="azalt"` eşdeğerdir; projede hangisi varsa onu kullan, ikisini birden ekleme.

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
  6. **Geri Bildirim, Durum Dönüşümü & Seçmeli Metin Hareketi:**
     - `SlawnMotion.confirmIcon(btn)` (`.sm-icon-crossfade` ile `scale(0.75) + blur(4px) → scale(1) + blur(0)` mikro ikon crossfade; hem `<i>` hem `<svg>` destekler), `SlawnMotion.spinIcon(icon)`, `.sm-item-exit`, `.sm-progress-shimmer`, `.sm-complete-flash`, `[data-slawn-theme-fade]`.
     - **Button-to-Spinner Morph (`SlawnMotion.morphButton(btn, 'loading' | 'success' | 'error' | 'idle')` + `[data-slawn-morph]`):** Ayrı bir loader açmak yerine düğmenin kendisi yükleme/onay durumuna dönüşür; yerleşik `300ms` gecikmesiyle hızlı işlemlerde spinner yanıp sönmesini önler.
     - **Paylaşımlı Öğe Geçişi / FLIP (`SlawnMotion.flip(els, mutateFn, { viewTransition })`):** Kart → detay, sıralama veya filtre geçişlerinde öğeler ışınlanmaz; ilk/son geometri arasında akıcı biçimde kayar (isteğe bağlı `View Transitions API`).
     - **Kesintiye Uğratılabilir Hareket (`Interruptible Motion`):** `SlawnMotion.openModal` / `closeModal`, sekme değişimi ve basıp çekme etkileşimleri animasyon ortasında kilitlenmez; bekleyen zamanlayıcıyı iptal edip bulunduğu konumdan tersine akar.
     - **Dokunmatik & Kaydırma Hisleri:** Yatay karusellerde `[data-slawn-snap]` (`.sm-snap-row` — `scroll-snap` kilidi), çekmece/sheet kapanışında yalnızca mesafe değil hız eşiği ve sınırda esneme (*rubber banding*) ile çalışan `SlawnMotion.attachFlingDismiss(drawer, onClose)`.
     - **Seçmeli Editoryal Metin Hareketleri (`prefers-reduced-motion` güvenli):** `[data-slawn-text="rotate"]` (`data-words="Hızlı|Sakin|Net"`), `[data-slawn-text="marker"]` (vurgulayıcı çizgisi), `[data-slawn-text="strike"]` (üstü çizilerek değişim), `[data-slawn-text="weight"]` (değişken ağırlık) ve ölçülü `SlawnMotion.scramble(el, metin)`.

**Doğal Hareket Fiziği İlkeleri (Robotik Hissi Kırma):**
- **Yay yörüngesi (*Moving in Arcs*):** Kart/nesne taşıma ve fırlatma hareketlerinde düz mekanik çizgi yerine hafif yay eğrisi kullan.
- **Hazırlık & Takip (*Anticipation & Follow-Through*):** Büyük bir açılış/zıplama öncesi mikro hazırlık, ana gövde durunca ikincil etiketin/ikonun `20–40ms` sonra yumuşakça oturması doğallık katar.
- **Sahne Odağı (*Stage the Focus*):** Modal veya çekmece açıldığında arka katmanı (`[data-slawn-stage].sm-staged`) hafifçe sakinleştirip odağı ön katmanda topla.

**Tekdüzelik Yasağı (Eşleştirme Kuralı):**
- Aynı sayfada her şeye aynı `translateY(6px)` veya her düğmeye aynı `sheen` efektini kopyalama.
- Örnek dengeli eşleştirmeler:
  - *İsviçre / Editoryal / Mağaza:* `data-motion="editorial"` veya `snappy` + başlıkta `hero-text`, vitrin fotoğrafında `data-slawn-curtain`, ızgara ayırıcılarında `line`, fiyat hesaplayıcıda `countTo`, CTA'da `fill` veya `arrow`, filtrede `stagger({ variant: 'clip' })`.
  - *Cam / Uygulama / Dashboard:* `data-motion="spring"` + `data-slawn-indicator`, koyu/cam kartlarda `data-slawn-spotlight`, switch/modal geçişleri, kartlarda `stagger({ variant: 'blur' })`, aksiyonlarda `confirmIcon`.

**Altın kurallar:**
- **Ses efektleri** varsayılan olarak kapalıdır (yalnızca kullanıcı isterse eklenir); **zarif mikro-animasyonlar** ise arayüzün tuzu olarak varsayılan açıktır.
- Tüm sesler kullanıcının ses ayarına (`mute` / `Ses Efektleri`) saygı gösterir ve yalnızca kullanıcı etkileşimiyle çalar.
- Sesleri elle sentezleme; `assets/slawn-sound.js` kullan (kulak dostu güvenlik zinciri içinde). Yeni ses eklersen `scripts/ses-olc.mjs` 0 uyarı vermeden bitmiş sayma.
- Hareketlerde hem `prefers-reduced-motion: reduce` hem de projenin kendi hareket bayrağına (`data-hareket="azalt"` vb.) saygı göster; günde 50+ kez yapılan işleri (yazma, arama) yavaşlatma.

---

## 1. Frutiger Aero / Su & Cam Dünyası

**Hareket karakteri:** Yüzen, esnek, jöle-cam tepkili.
- **Yay eğrisi:** `cubic-bezier(0.34, 1.56, 0.64, 1)` (`180–240ms`, hafif taşmalı oturma).
- **İmza fizik:** Fare derinlik paralaksı (`translate3d`), basınca `scale(0.94)`, suya düşmede yayılan eliptik su halkası, yükselen şeffaf kabarcıklar.

**Ses:** `slawn-sound` → `<html data-sound-theme="aero">` (aşağıdaki §5).

---

## 2. Sıcak Analog / Fiziksel Aygıt (Braun, Teenage Engineering, Kaset)

**Hareket karakteri:** Tok, mekanik, sıfır abartılı yay; gerçek düğme/şalter hissi.
- **Eğri:** `cubic-bezier(0.2, 0, 0, 1)` (`90–140ms`, keskin ve kararlı).
- **İmza fizik:** Basınca `translateY(1.5px)` + alt gölge kısılması (gerçek fiziksel tuş çökmesi), çevirmeli kadran/sürgü tıklamaları.

**Ses:** `slawn-sound` → `<html data-sound-theme="analog">` (aşağıdaki §5).

---

## 3. Editoryal / Kağıt & Mürekkep

**Hareket karakteri:** Dingin, zarif, neredeyse görünmez.
- **Eğri:** `cubic-bezier(0.22, 1, 0.36, 1)` (`140–220ms`, yumuşak yavaşlama).
- **İmza fizik:** Modal girişinde `scale(0.97) → 1`, yumuşak opaklık geçişi, alt çizgi/ayraç genişlemesi; yüksek frekanslı işlerde `0ms`.

**Ses:** `slawn-sound` → `<html data-sound-theme="editoryal">` (aşağıdaki §5).

---

## 4. Oyunsu / Pop & Karakterli Dünya

**Hareket karakteri:** Canlı, enerjik, sürprizli.
- **Yay eğrisi:** `cubic-bezier(0.34, 1.68, 0.64, 1)` (`220–280ms`).
- **İmza fizik:** Jöle squash-and-stretch (`scale(1.18, 0.86) → scale(0.94, 1.08) → scale(1)`), sıralı kart girişi (`stagger: 35ms`), küçük parıltı/konfeti patlamaları.

**Ses:** `slawn-sound` → `<html data-sound-theme="pop">` (aşağıdaki §5).

---

## 5. Hazır Ses Kütüphanesi: `assets/slawn-sound.js` (v1.0)

Tek osilatörlü "bip", filtresiz beyaz gürültü ve rampasız başlangıç (çıt) sesi ucuz ve kulak tırmalayıcı yapar; her ajanın reçeteyi farklı yorumlaması da tutarsızlık getirir. Bu yüzden ses **elle yazılmaz**: `assets/slawn-sound.js` projeye kopyalanır, dünya seçilir, olaylar işaretlenir.

**Dünyalar (`<html data-sound-theme="...">`):**

| Tema | Dünya | Karakter | Tavan | Yankı |
|---|---|---|---|---|
| `minimal` | Sakin minimal / premium | Derin, kadife çıtlar; uzun kullanımda yormaz (varsayılan) | 3,8 kHz | 0,35 sn |
| `doga` | Doğa / organik | Odun tıkı, damla, yaprak hışırtısı, kuş cıvıltısı, kalimba | 4,6 kHz | 0,5 sn |
| `retro` | Yumuşak retro / oyun | Süzgeçli kare/üçgen dalga, basamaklı notalar, kuru | 3,6 kHz | yok |
| `uzay` | Uzay / ambiyans | Yumuşak FM çanları, pad kırıntıları; koyu temaya | 4,2 kHz | 1,8 sn |
| `aero` | Su & cam (Frutiger Aero) | Kabarcık, damla, cam; marimba-arp başarı | 4,8 kHz | 0,6 sn |
| `analog` | Sıcak analog / aygıt | Şalter, kadran çentiği, Rhodes | 4,0 kHz | 0,25 sn |
| `editoryal` | Kâğıt & mürekkep | Sayfa hışırtısı, kalem tıkı, mühür; en sakin | 3,8 kHz | 0,3 sn |
| `pop` | Oyunsu pop | Jöle pop, kısa fanfar; neşeli ama tiz değil | 4,2 kHz | 0,3 sn |

**Olaylar (14):** `tap`, `hover`, `select`, `toggleOn`, `toggleOff`, `open`, `close`, `send`, `copy`, `notify`, `success`, `error`, `delete`, `loaded`.

**Kullanım:**

```html
<html data-sound-theme="doga">
<script src="/slawn-sound.js" defer></script>
<button data-slawn-sound="tap">Kaydet</button>
<button data-slawn-sound="toggle" aria-pressed="false">Bildirimler</button>  <!-- açılınca toggleOn, kapanınca toggleOff -->
<a href="#" data-slawn-sound-hover>Menü</a>                                      <!-- yalnız fareli cihazlarda -->
```

```javascript
SlawnSound.play('success');                 // koddan
SlawnSound.enable(true);                    // ses düğmesi: tercih localStorage 'slawn-sound' ('on' | 'off')
SlawnSound.setTheme('uzay'); SlawnSound.setVolume(0.6);
```

**Kulak dostu güvenlik zinciri (her ses, her tema, kapatılamaz):**
- En az `2ms` doğrusal giriş rampası (çıt yok) + üstel sönüm.
- Tema tavan filtresi (`3,6–4,8 kHz` alçak geçiren) → `3,2 kHz` üstüne `−4 dB` raf → yumuşak sınırlayıcı (`−18 dB`, `8:1`).
- Gürültüler beyaz değil **pembe**; yankı yumuşatılmış gürültüden, tiz kuyruğu yok.
- Her çalışta `±%1,5–3` perde oynaması (tekrar yorgunluğu); olay başına hız sınırı (`35ms`, `hover` `70ms`); sekme gizliyken çalmaz.
- Varsayılan **kapalı**; yalnız kullanıcı eylemine yanıt verir.

**Kurallar:**
- Dünya, `DESIGN.md`'deki görsel dünyayla aynı karakterde seçilir (cam arayüze `aero`, Braun/TE'ye `analog`, dergiye `editoryal`, koyu uzay temasına `uzay`; emin değilsen `minimal`).
- Günde 50+ kez yapılan işlere (yazma, liste gezme) ses bağlama; `hover` yalnız birkaç ana öğede.
- Yeni dünya ya da ses eklersen aynı tanım biçimini kullan (`{ k: 't'|'n'|'fm'|'p', f, f2, a, d, g, at, ... }`, açıklama dosyanın başında) ve iki adımı atlama:
  1. **Dinlet:** `assets/slawn-ses-onizleme.html` sayfasını kullanıcıya aç (dünyayı baştan sona ya da aynı olayı 8 dünyada çal). Ajan sesi duyamaz; karar kullanıcının kulağındadır.
  2. **Ölç:** `node scripts/ses-olc.mjs` → her ses çevrimdışı çizilir; tepe `−30…−12 dBFS` (hover `−44`'e kadar), tiz payı (`>3 kHz` enerji) `≤ %8`, etkileşim sesi `≤ 450ms`. Uyarı varken bitti deme.
