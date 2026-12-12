# DESIGN.md Şablonu (Arayüz Temelleri ve Tek Doğruluk Kaynağı)

Mod B'de **tek satır HTML/CSS/JS kodu yazmadan önce** hedef projenin kök dizininde `DESIGN.md` oluştur (varsa güncelle). Tüm tema, renk, logo, tipografi, yerleşim ve hareket kararları burada yaşar; sonraki her görsel düzenleme bu dosyayı referans alır.

```markdown
# <Proje Adı> — Tasarım Sistemi (DESIGN.md)

> **Son güncelleme:** YYYY-AA-GG
> **Görsel Dünya & Tek Malzeme Dili:** <ör. Refined Glassmorphism (Buzlu Cam + Gece Camı) / Editoryal Kâğıt & Zeytin / Saf Şematik Donanım>
> **Hareket Profili:** `data-motion="spring | snappy | silk | editorial | none"` (varsayılan ses: kapalı; ses açıksa `slawn-sound` teması ayrıca yazılır)

---

## 1. Marka, Logo ve İkon Dili
- **Wordmark / Logo:** <metin/SVG/ikon tanımı, konum ve boyutlar>
- **İkon Seti & Ölçü:** <ör. FontAwesome / Lucide, tek tutarlı çizgi ağırlığı, 14–16px; bölüm başlıklarında 30×30px tonlu rozet>
- **Ton & Mikro-Metin:** <ör. kısa, doğrudan Türkçe; jenerik AI sloganı ve süs emoji yok>

## 2. Renk Paleti ve Temalar

### Açık Tema (`data-theme="light"` — <Tema Adı>)
| Token | Değer | Rol |
|---|---|---|
| `--bg` | `#...` | Ana tuval / atmosferik zemin |
| `--surface` | `#...` | Birincil çalışma yüzeyi |
| `--elevated` | `#...` | Yükseltilmiş yüzey / aktif hap |
| `--ink` | `#...` | Birincil metin (yüksek kontrast) |
| `--ink-secondary` | `#...` | İkincil metin |
| `--ink-muted` | `#...` | Meta veri / pasif etiket |
| `--rule` / `--edge` | `rgba(...)` | 1px ayırıcı / üst ışık kenarı |
| `--accent` | `#...` | Tek ana vurgu / birincil CTA |
| `--danger` / `--success` | `#...` / `#...` | Anlamsal durum renkleri |

### Koyu Tema (`data-theme="dark"` — <Tema Adı>)
| Token | Değer | Rol |
|---|---|---|
| `--bg` | `#...` | Ana koyu tuval |
| `--surface` | `#...` | Koyu yüzey |
| `--elevated` | `#...` | Aktif hap / modal |
| `--ink` | `rgba(...)` | Birincil metin |
| `--accent` | `#...` | Koyu tema vurgusu |

## 3. Yazı Fontları ve Tipografi Ölçeği
- **Font Kaynağı & Lisans / CSP:** <ör. yerel `vendor/fonts/` veya Google Fonts; Türkçe `latin-ext` desteği>
- **Başlık Fontu (`--font-display` / `--font-serif`):** <font adı + yedek yığını, ağırlıklar, tracking `-0.025em`>
- **Gövde / Arayüz Fontu (`--font-sans`):** <font adı + yedek yığını, ağırlıklar `400/500/600/700`>
- **Monospace Fontu (`--font-mono`):** <sayılar, meta veriler ve kısayollar için `font-variant-numeric: tabular-nums`>
- **Ölçek:** `H1: 28–38px`, `H2: 20–24px`, `Gövde: 14px (1.5)`, `Meta: 11–12px`

## 4. Boşluk, Köşe, Işık, Zanaat Cilası ve Scrollbar
- **Ritim:** `4 / 8 / 12 / 16 / 24px`
- **Köşe Yarıçapları:** `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`
- **Işık & Zanaat Cilası (Hamlık Karşıtı):** Tek baskın üst ışık (saat 12); `1px` üst parlama kenarı (`inset 0 1px 0`), 2–3 katmanlı yumuşak gölge, `%3–5` ince malzeme dokusu/greni ve temaya özgü 1–2 sessiz görsel imza (kalabalık eklemeden özen hissi).
- **Scrollbar & `color-scheme`:** Her temada `color-scheme: light | dark` ve temaya uyumlu ince (`8px`, şeffaf kanallı) `--scroll-thumb` tanımlanır; koyu/cam yüzeyde standart beyaz sistem scrollbar'ı bırakılmaz.

## 5. Yerleşim Mimarisi ve Kararlılık Kuralları
- **Ana Bölgeler:** <ör. Sol yüzen cam kenar rayı + 3 sütunlu galeri + altta sabit yüzen URL Dock'u>
- **Modal & Sekme Kararlılığı:** Çok sekmeli modallarda sekme çubuğu sabit konumda kalır (harici yüzen bar + üstten hizalama + `scrollbar-gutter: stable`; sekme değişiminde `dx = 0px, dy = 0px`).
- **Duyarlı Kırılımlar:** Masaüstü `1280×800`, Tablet `<= 1120px`, Mobil `<= 720px` (`375×812` sıfır taşma).

## 6. Tema Atmosferi, Hareket ve Ses (`slawn-motion`)
- **Dünyanın İçinde Hissettiren Ayrıntılar:** <seçilen temaya özgü ortam ışığı, doku, arka plan canlılığı (`z-index: 0`), hava/zaman geçişi ve dünyaya özgü mikro-kopya — metin ve hızı gölgelemeden fısıldayan ayrıntılar>
- **Kullanılan primitifler:** <ör. `SlawnMotion.indicator`, yaylı switch, modal/panel girişi, basma tepkisi>
- **Erişilebilirlik & Proje Bayrakları:** `data-hareket="azalt"` ve `data-motion="none"` tam saygılı; yüksek frekanslı işler (yazma/arama) geciktirilmez.

## 7. Kırmızı Çizgiler ve Korunacak Sözleşmeler
- **Yasaklar:** Fotoğraf + düz CSS kutu kolajı, kart içinde kart istismarı, neon AI-slop.
- **Korunacak İşlevsel ID / Kısayollar:** <bozulmaması gereken DOM ID'leri, `Esc`, `/` vb.>
```

---

## Küratörlü Yazı Fontu Eşleştirme Rehberi (OFL · Türkçe `latin-ext` Destekli)

Her projeye refleks olarak aynı `Inter` / `Roboto` / `Space Grotesk` ikilisini yapıştırma. Seçilen estetik dünyaya göre aşağıdaki ücretsiz (OFL) ve Türkçe karakter (`ğ, Ğ, ş, Ş, ı, İ, ö, Ö, ü, Ü, ç, Ç`) destekli eşleştirmelerden birini seç:

| Estetik Dünya | Başlık (`--font-display`) | Gövde (`--font-sans`) | Monospace (`--font-mono`) |
|---|---|---|---|
| **İsviçre / Donanım / Mimari** | `Bricolage Grotesque` veya `Syne` | `IBM Plex Sans` | `IBM Plex Mono` |
| **Editoryal / Kültür / Yayın** | `Fraunces` veya `Newsreader` | `Source Sans 3` | `JetBrains Mono` |
| **Modern Ürün / SaaS / Araç** | `Plus Jakarta Sans` veya `Onest` | `Plus Jakarta Sans` | `JetBrains Mono` |
| **Cam / Masaüstü / Sistem** | `Manrope` veya `DM Sans` | `Manrope` (veya sistem fontu) | `IBM Plex Mono` |
| **Doğal / Organik / Sıcak Marka** | `Lora` veya `Bricolage Grotesque` | `Atkinson Hyperlegible Next` | `JetBrains Mono` |
| **Oyunsu / Topluluk / Yaratıcı** | `Fredoka` veya `Gluten` | `Atkinson Hyperlegible Next` | `Space Mono` |
| **Yüksek Okunurluk / Belge / Finans** | `IBM Plex Sans` | `Atkinson Hyperlegible Next` | `IBM Plex Mono` |

- **Yükleme kuralı:** Normal web projelerinde Google Fonts (`&display=swap`), sıkı CSP / çevrimdışı masaüstü uygulamalarında ise aynı fontların yerel `.woff2` (`@fontsource/*` veya `vendor/fonts/`) paketlerini kullan. Canlı doğrulamada Türkçe özel karakterlerin (`İ, ı, ğ, ş`) yedek fonta düşmediğini gözle kontrol et.
