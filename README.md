# `slawn-design`

> **Canlı arayüzlerde gerçek bir kullanıcı gibi gezerek kanıtlı hata/UX raporu çıkaran (Mod A) veya klişesiz, sıfır AI-slop, tutarlı tasarım sistemi (`DESIGN.md`), tema atmosferi, özel görseller/sprite'lar ve sıfır bağımlılıklı fiziksel hareketlerle arayüzü baştan kurgulayıp doğrulayan (Mod B) iki modlu AI ajan tasarım & denetim skill'i.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Agents](https://img.shields.io/badge/Agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Cursor%20%7C%20Codex%20%7C%20OpenCode-blue)](#kurulum)

---

## Kurulum

### 1. Tek Komutla (`skills` CLI)
```bash
npx skills add muhammeddolan-sketch/slawn-design
```

### 2. Manuel Kurulum (Antigravity / Claude Code / Cursor / Codex / OpenCode)
Depoyu ajanınızın global skill dizinine klonlayın:

```bash
# Antigravity / Genel ajan skill dizini
git clone https://github.com/muhammeddolan-sketch/slawn-design.git ~/.agents/skills/slawn-design

# veya Claude Code
git clone https://github.com/muhammeddolan-sketch/slawn-design.git ~/.claude/skills/slawn-design

# veya OpenCode (kendi skill dizini)
git clone https://github.com/muhammeddolan-sketch/slawn-design.git ~/.config/opencode/skills/slawn-design
```

> **Not:** OpenCode ayrıca `~/.claude/skills` altını da okur; aynı skill'i iki dizine kopyalamak sürüm kaymasına yol açar. Tek kopya tut.

### 3. Ön Koşullar

| Yetenek | Gerekli | Yoksa |
|---|---|---|
| Canlı gezinme + ekran görüntüsü | Playwright MCP, Chrome DevTools MCP veya Antigravity `browser` subagent | Denetim gözle doğrulanmış sayılmaz; kullanıcıdan kanıt iste |
| `scripts/sprite-cutout.py` | Python 3 + `Pillow` (`pip install pillow`); Windows'ta `python` yoksa `py -3` | Sprite adımını atla, CSS+SVG sahneye geç |
| `scripts/ses-olc.mjs` | Node ≥22 (global `WebSocket`) + Chrome/Edge | Ses ekleme; eklenirse "ölçülmedi" işaretle |
| `scripts/dom-audit.js` | Çalışan tarayıcı konsolu/CDP | Yalnızca elle kontrol listesini kullan |

Diğer tüm modüller ve `slawn-motion` kütüphanesi **sıfır bağımlılıklıdır**.

---

## İki Modlu Protokol

| Mod | Ne zaman kullanılır? | Aşama 0 Görüşmesi | Koda dokunur mu? |
|---|---|---|---|
| **Mod A — Salt-Okunur Keşif & UX Denetimi** | *"Arayüzü gez, hataları bul, UX incelemesi yap"* | ❌ Atlanır | ❌ Hayır (salt-okunur) |
| **Mod B — Yaratıcı Yeniden Tasarım & Uygulama** | *"Arayüzü yeniden tasarla / daha özgün yap"* | ✅ Dallanan brifing | ✅ Konsept onayından sonra yazar |

- **Öncelik sırası:** `Proje kuralları (AGENTS.md / CLAUDE.md) > Kullanıcı tercihi > Bu skill`.
- **Varsayılan sessiz ama canlıdır:** Ses efektleri yalnızca kullanıcı isterse eklenir; zarif mikro-animasyonlar (`slawn-motion`) ise arayüzün tuzu olarak varsayılan açıktır (`prefers-reduced-motion` tam saygılı).
- **Hedef Ortamlar:** Web (`localhost` & canlı), Masaüstü (Tauri / WebView2 / Electron — CDP), Mobil / Duyarlı (`375×812`) ve Android Emülatör.

---

## Öne Çıkan Özellikler

1. **Uyarlanabilir Brifing + Canlı Görsel Stil Önizlemesi (Aşama 0 & 0.5):** Soruları bir önceki cevaba göre dallandırır; kullanıcıya renk/font/doku seçtirirken kör metin listesi yerine [assets/slawn-stil-onizleme.html](./assets/slawn-stil-onizleme.html) ile **gerçek renk kutuları, yüklenmiş Türkçe fontlar ve mini bileşenli canlı kartlar** gösterir.
2. **Önce `DESIGN.md` Temel Tasarım Belgesi:** Mod B'de tek satır kod yazmadan önce renk token'ları, yazı fontları, tema atmosferi, scrollbar, yerleşim mimarisi ve kırmızı çizgileri sabitler.
3. **AI Slop, Kolaj & Surface Reskin Yasağı:** Klişe mor/cyan neon glow, gereksiz kart içinde kart istismarı, fotoğraf üstüne düz 2B kutu kolajı ve sadece renk değiştirip "yeni tasarım" deme refleksini engeller.
4. **Tema Atmosferi & Görsel Tutarlılık:** Seçilen temayı yalnızca renk değişkeniyle bırakmaz; okunurluğu ve hızı bozmadan ortam ışığı, doku ve dünyaya özgü mikro-kopya kurgular; ön plan öğelerinin sahne sınırlarında kesilmesini ve perspektif uyumsuzluğunu denetler.
5. **Otomatik DOM & Erişilebilirlik Tarayıcısı (`scripts/dom-audit.js`):** Yatay taşma, kırık görsel, etiketsiz düğme, tüm genişliklerde `<24px` (mobilde `<44px`) hedefler, sızan checkbox'lar, `opacity: 0` kalan scroll-reveal bölümleri, yapışkan header kontrast riski (görselli zeminlerde "elle kontrol" uyarısı), ebeveyn tarafından kırpılan metinler, dekoratif katman çakışmaları ve klavyesiz tıklanabilir öğeleri saniyeler içinde tarar.
6. **Sıfır Bağımlılıklı Hareket Kütüphanesi (`assets/slawn-motion.*` v2.1):** `spring`, `snappy`, `silk`, `editorial` ve `none` profilleri + **6 hareket ailesinde 24+ primitif** (atlama-güvenli `clip-up`/`blur`/`line`/`hero-text` scroll-reveal, `curtain` görsel açılışı, 4 farklı CTA stili, `countTo` canlı sayaç, `magnetic`/`spotlight`/`tilt`, kayan sekme göstergesi, 4 varyantlı `stagger`, `prefers-reduced-motion` tam destekli).
7. **Zorunlu Gözle Doğrulama & Sıfır Kontrolsüz Yüzey Kapısı:** Her modalı, sekmeyi, temayı ve `375×812` mobil görünümü canlı açıp ekran görüntüsünü gözle doğrulamadan "bitti" demez; `prefers-reduced-motion`, `forced-colors`, `%200` zoom ve klavye-only turlarını da aynı kapıdan geçirir.
8. **Hazır Vektör Kiti (`assets/slawn-svg.js`):** 25 UI ikonu, 4 CSP-güvenli mikro-doku ve halka grafik; `data:` URI yok, sıkı CSP altında çalışır.
9. **Geri Dönüş Disiplini:** Mod B'de silmeden önce `git` dalı/snapshot ve "önce" ekran görüntüsü alır; onaylanmayan tasarım tek komutla geri alınabilir.

---

## Dosya Yapısı

```text
slawn-design/
├── SKILL.md                               # İki modlu ana protokol, Aşama 0 ve Öz-Eleştiri Kapısı
├── README.md                              # Kurulum ve genel bakış
├── LICENSE                                # MIT Lisansı
├── assets/
│   ├── slawn-motion.css                   # Sıfır bağımlılıklı hareket & mikro-etkileşim stilleri (v2.1)
│   ├── slawn-motion.js                    # 6 hareket ailesi, atlama-güvenli reveal & canlı sayaç motoru (v2.1)
│   ├── slawn-sound.js                     # Kulak dostu ses kütüphanesi: 8 dünya × 14 olay, güvenlik zinciri (v1.0)
│   ├── slawn-ses-onizleme.html            # Sesleri dinleme ve ölçme sayfası
│   ├── slawn-svg.js                       # CSP uyumlu 25 UI ikonu, 4 inline mikro-doku ve halka grafik kiti (v1.0)
│   ├── slawn-svg-onizleme.html            # İkon, çizgi kalınlığı ve mikro-doku canlı önizleme panosu
│   └── slawn-stil-onizleme.html           # Aşama 0.5 canlı renk, gerçek font ve yüzey dokusu önizleme panosu
├── scripts/
│   ├── dom-audit.js                       # Salt-okunur canlı DOM, kontrast, reveal ve a11y tarayıcısı
│   ├── ses-olc.mjs                        # Başsız Chrome/Edge'de ses ölçümü: tepe, süre, tiz payı
│   └── sprite-cutout.py                   # Saf beyaz veya fark-alfa arka planı şeffaf PNG sprite'a çeviren araç
└── references/
    ├── 3b-sahne-rehberi.md                # Ücretsiz Blender → .glb → Three.js PBR & birinci şahıs 3B sahne rehberi
    ├── design-md-sablonu.md               # Mod B başlangıç DESIGN.md şablonu
    ├── denetim-kontrol-listesi.md         # 8 boyutlu Hata Avı + İyileştirme Fikri kontrol listesi
    ├── iyi-arayuz-puf-noktalari.md        # AI Slop kara listesi, UI Craft, scrollbar, sahne tutarlılığı & atmosfer
    ├── kategori-referanslari.md           # Kategori bazlı dünya standardı tasarım referansları
    ├── ortam-rehberi.md                   # Web, Tauri/Electron CDP, Mobil/Android bağlantı tarifleri
    ├── rapor-sablonu.md                   # Kanıtlı bulgu kartları ve Önce → Sonra fikir matrisi
    ├── ses-ve-hareket-receteleri.md       # Hareket reçeteleri ve slawn-sound kullanım kuralları
    └── svg-tasarim-rehberi.md             # Optik ızgara, CSP/DOM SVG tuzakları ve vektör zanaat kuralları
```

---

## Lisans

Bu proje [MIT Lisansı](./LICENSE) ile lisanslanmıştır. Dilediğiniz gibi kullanabilir, uyarlayabilir ve paylaşabilirsiniz.
