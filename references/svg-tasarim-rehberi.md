# SVG Tasarım & Vektör Zanaat Rehberi

Özel ikonlar, mikro-dokular, editoryal grafikler ve katmanlı illüstrasyonlar için sıfır-bağımlılıklı vektör tasarım kuralları. Hazır kütüphane: [../assets/slawn-svg.js](../assets/slawn-svg.js) · Canlı önizleme: [../assets/slawn-svg-onizleme.html](../assets/slawn-svg-onizleme.html).

---

## 1. Optik Izgara & İkon Tutarlılığı (Karma Paket Yasağı)
- **Tek ızgara, tek çizgi kalınlığı:** Bir arayüzde tüm ikonlar aynı `viewBox="0 0 24 24"`, aynı `stroke-width` (`1.5`, `1.75` veya `2.0`), aynı uç stili (`stroke-linecap="round" stroke-linejoin="round"`) ve `stroke="currentColor"` ile çizilir. Farklı ikon setlerinden (ör. biri `2px` köşeli, biri `1.2px` dolgulu) karma ikon kullanmak yasaktır.
- **Optik denge:** Daire ve üçgenler (`play`, `sun`) kareyle aynı piksel yüksekliğinde küçük görünür; `24×24` ızgarada `2–3px` güvenli kenar payı bırak, `play` üçgenini görsel merkez için `+1px` sağa kaydır.
- **Hazır kullanım:** `SlawnSVG.icon('play', { size: 16, stroke: 1.75 })` veya bildirimli `<span data-slawn-svg="icon:search" data-size="16"></span>`.

## 2. Ucuz Elips/Kutu İllüstrasyon Yasağı
- Karakter, doğa sahnesi veya ürün çiziminde ham `<circle>` + `<rect>` yığını üretme.
- **Katmanlı organik zanaat:** Kübik/kuadratik Bézier (`C`, `Q`, `S`), `linearGradient`/`radialGradient` derinliği, `clipPath` / `mask` geçişleri ve `feTurbulence` ince yüzey greni kullan.
- **Sayısal grafikler:** Donut/halka grafiklerde keskin çizgi (`stroke-linecap="butt"` veya ölçülü boşluk), `tabular-nums` merkez etiketi ve `prefers-reduced-motion` saygılı geçiş kullan → `SlawnSVG.donut(segments, opts)`.

## 3. CSP, DOM ve Erişilebilirlik Tuzakları
- **`SVGElement.hidden` tuzağı:** `<svg>` öğelerinde `svgEl.hidden = true` **çalışmaz** (`hidden` niteliğini değiştirmez). Her zaman `svgEl.toggleAttribute('hidden', bool)` veya `SlawnSVG.setHidden(el, bool)` kullan.
- **`<defs>` ID çakışması:** Aynı sayfada iki inline SVG aynı `id="grad1"` veya `id="grain"` adını paylaşırsa ikincisi görünmez olur. Her `<filter>`, `<pattern>`, `<gradient>`, `<clipPath>` için benzersiz önek (`SlawnSVG.uid('grad')`) üret.
- **Sıkı CSP (`img-src 'self'`):** `background-image: url("data:image/svg+xml,...")` sıkı CSP altında engellenebilir. Mikro-dokularda `data:` URI yerine doğrudan inline DOM `<svg>` (`SlawnSVG.texture('paper-grain')`) veya yerel `.svg` dosyası kullan.
- **Erişilebilirlik:** Süs ikonları ve arka plan dokuları mutlaka `aria-hidden="true" focusable="false"` taşır. Yalnızca ikondan oluşan düğmelerde erişilebilir ad (`aria-label`) üst `<button>` üzerinde bulunur; anlam taşıyan bağımsız grafiklerde `role="img" aria-label="..."` verilir.

## 4. Marka, Sahne & İterasyon Zanaati
- **İlk Kart Her Zaman "Mevcut (Referans)":** Mevcut bir logo, bileşen veya sahneyi yenilerken Aşama 0.5 önizlemesinde ilk kart mutlaka mevcut hâli gösterir; fotoğraf/boş içerik, koyu/açık tema ve `16px / 32px / 64px` ölçek geçişleri aynı panoda canlı test edilir.
- **Silüet DNA'sını Koru:** Çalışan bir markayı/maskotu yenilerken oranlarını daraltıp kimliğini bozma; ana silüeti koruyup değeri kırık yansıma, maske derinliği ve `<32px` optik kesim sadeleştirmesiyle yükselt.
- **Sıvı & Su Yüzeylerinde "Duvar" Etkisini Kır:** Düz `2px` çizgi + düz dikdörtgen degrade su değil duvar hissi verir. Gerçek su derinliği için yumuşak menisküs kenarı, temas noktasında koyu çene/taban gölgesi ve altında sabit `feTurbulence`/`feDisplacementMap` veya dilimli `<mask>` ile kırılan ters yansıma kullan (filtreyi her karede değiştirme; yalnızca yansıma grubunu GPU `transform` ile hafifçe sal).
