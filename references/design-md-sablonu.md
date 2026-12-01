# DESIGN.md Şablonu (Arayüz Temelleri ve Tek Doğruluk Kaynağı)

Mod B'de **tek satır HTML/CSS/JS kodu yazmadan önce** hedef projenin kök dizininde `DESIGN.md` oluştur (varsa güncelle). Tüm tema, renk, logo, tipografi, yerleşim ve hareket kararları burada yaşar; sonraki her görsel düzenleme bu dosyayı referans alır.

```markdown
# <Proje Adı> — Tasarım Sistemi (DESIGN.md)

> **Son güncelleme:** YYYY-AA-GG
> **Görsel Dünya & Tek Malzeme Dili:** <ör. Refined Glassmorphism (Buzlu Cam + Gece Camı) / Editoryal Kâğıt & Zeytin / Saf Şematik Donanım>
> **Hareket Profili:** `data-motion="spring | snappy | silk | none"` (varsayılan ses: kapalı)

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

## 4. Boşluk, Köşe, Işık, Gölge ve Scrollbar
- **Ritim:** `4 / 8 / 12 / 16 / 24px`
- **Köşe Yarıçapları:** `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`
- **Işık Kaynağı:** Tek baskın üst ışık (saat 12); `1px` üst parlama kenarı + yüksekliğe orantılı gölge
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
