---
name: slawn-design
description: >-
  Use when asked to explore, walk through, audit, or creatively reimagine a live
  user interface (web, desktop Tauri/Electron, or mobile/responsive) to uncover
  UI/UX bugs, visual glitches, usability friction, accessibility gaps, or bold
  anti-AI-slop design concepts with custom imagery, transparent 3D sprites,
  living animations, and layered sound craft. Trigger on requests like
  "slawn-design", "arayüzü gez", "hataları bul", "UX incelemesi yap", "daha iyi
  nasıl olur bak", "ekranları dolaş ve raporla", "arayüzü yeniden tasarla", or
  "exploratory UI audit".
---

# Slawn Design — Arayüz Keşif ve Yaratıcı Tasarım

Canlı bir arayüzü gerçek bir kullanıcı gibi gezerek **kanıtlı hata/UX raporu** çıkaran (**Mod A**) veya kullanıcının zevkine göre klişesiz, sıfır AI-slop, özel görseller, yaşayan animasyonlar ve katmanlı seslerle **arayüzü baştan kurgulayıp uygulayan** (**Mod B**) iki modlu protokol.

**Temel ilke:** Kodu okuyarak tahmin yürütme; canlı arayüzü aç, tıkla, yaz, daralt, klavyeyle gez, konsolu dinle ve yaptığın her şeyi kendi gözünle (ekran görüntüsüyle) doğrula.

## Öncelik ve Varsayılan Kuralı

1. **Öncelik sırası:** `Proje kuralları (AGENTS.md / CLAUDE.md / proje tasarım kararları) > Kullanıcı tercihi > Bu skill`. Proje animasyonları kapatıyorsa, `data-hareket="azalt"` gibi özel hareket bayrağı kullanıyorsa veya ses efektlerini reddediyorsa proje kuralı her zaman kazanır.
2. **Varsayılan kuralı (Sessiz ama Canlı):** **Ses efektleri** varsayılan olarak kapalıdır (yalnızca kullanıcı isterse eklenir). **Zarif mikro-animasyonlar (`slawn-motion`) ise varsayılan olarak AÇIKTIR** — animasyon arayüzün tuzudur; proje kuralı veya `prefers-reduced-motion` açıkça kapatmadıkça her Mod B arayüzünde kayan sekme göstergeleri, düğme/CTA basma ve hover tepkileri, yumuşak modal/panel geçişleri ve kademeli girişler kendiliğinden uygulanır (kullanıcının ayrıca istemesini bekleme). `DESIGN.md` yazılırken projede hareket tercihi (ör. `data-hareket` bayrağı, "animasyon kapalı" kararı) varsa hareket profili oradan alınır, varsayılan açık profil uygulanmaz.
3. **Çoklu ajan taşınabilirliği:** Bu protokol Antigravity, Claude Code, Cursor ve Codex'te aynı şekilde çalışır; "tarayıcı aracı", "görsel okuma aracı", "görsel üretim aracı" ve "kullanıcıya soru sorma" adımlarında bulunduğun ortamın kendi yerel araçlarını kullan.

## Mod Seçimi (İlk Karar)

| Mod | Ne zaman? | Aşama 0 Görüşmesi | Koda dokunur mu? |
|---|---|---|---|
| **Mod A — Salt-Okunur Keşif & UX Denetimi** | "Arayüzü gez, hataları bul, UX incelemesi yap" dendiğinde | ❌ **Atla** (doğrudan canlı arayüzü aç) | ❌ Hayır (tamamen salt-okunur) |
| **Mod B — Yaratıcı Yeniden Tasarım & Uygulama** | "Arayüzü yeniden tasarla / daha cesur, özgün yap" dendiğinde | ✅ **Dallanan brifing** | ✅ Konsept onaylanana kadar salt-okunur, onay sonrası yazar |

*Kullanıcı hangi modu istediğini belirtmediyse tek kısa soruyla netleştir.*

**Kullanma:**
- Yalnızca statik kaynak kodu incelemesinde (statik kod incelemesi için bir kod inceleme aracı kullan).
- Yalnızca tek metriğe odaklı derin performans veya bellek profillemesinde (tarayıcı performans ve bellek profilleme araçlarını kullan).

## Güvenlik Kuralları (İki Modda da Geçerli)

1. **Yazma sınırı:** Mod A tamamen salt-okunurdur. Mod B'de kullanıcı konsepti onaylamadan (veya doğrudan uygulama istemeden) koda dokunma.
2. **Canlı ortamda yıkıcı işlemlere asla tıklama.** "Hesabı sil", "Çıkış yap", "Ödeme yap", "Siparişi onayla", "Herkese yayınla/gönder", "Verileri sıfırla" düğmelerini asla tetikleme.
3. **Test verisi ve temizlik sınırı:** Canlı hesapta kayıt/mesaj oluşturma gerekiyorsa önce sor. `[TEST]` önekiyle geçici girdi açmak ve tur sonunda **yalnızca kendi açtığın o girdileri silerek temizlemek**, yalnız **yerel/izole geliştirme ortamında** serbesttir.
4. **Giriş duvarını aşmaya çalışma.** Kimlik doğrulama, 2FA veya CAPTCHA çıkarsa dur, kullanıcıdan giriş yapmasını iste.
5. **Ölçüm ve gözlem disiplini:** Her bulgu ve her doğrulama canlı kanıta (ekran görüntüsü, konsol/ağ çıktısı, yeniden üretme adımı) dayanır. Otomatik DOM betiği yalnızca **aday** üretir; ekran görüntüsüyle teyit edilmeden kesin hata yazılmaz.

---

## Aşama 0 — Uyarlanabilir (Dallanan) Tercih Görüşmesi *(Yalnızca Mod B)*

**Mod A'da bu aşamayı tamamen atla** (Mod A'da fikir istenirse görüşme açma; en fazla tek kısa yön sorusu sor). Yalnızca Mod B'de kullanıcının yönünü **bir önceki cevaba göre dallanan** kısa sorularla al:

- **Statik 4 soru yasağı:** Tüm soruları tek seferde alakasız şıklarla sorma. 1. cevabı al; 2. sorunun şıklarını **yalnızca o cevaba özel** üret.
- **Tur 1 — Görsel Dünya & Ruh (1 soru):** Hangi görsel dünya ve karakter hedefleniyor?
- **Tur 2 — Cevaba Özel Derinleştirme (1–2 soru):** Tur 1 cevabının alt-dünyasına özel şıklar sun (ör. *Frutiger Aero* seçildiyse yalnızca onun alt-dünyaları ve yerleşim seçenekleri; alakasız Brutalist/Monokrom şıklar gösterme).
- **Tur 3 — Atmosfer, Ses & Kırmızı Çizgiler (gerekirse 1 soru):** Zarif mikro-animasyonlar varsayılan olarak açıktır; ek olarak özel görsel/sprite veya Web Audio mikro ses efektlerinin istenip istenmediğini ve kırmızı çizgileri netleştir.
- **Aşama 0.5 — Canlı Görsel Stil Önizlemesi & İlk Ekran Bütçesi *(Kör Seçim Yasağı)*:** Mevcut site yenilemeleri dahil her Mod B işinde, kod yazmadan önce (1) **İlk Ekran Bütçesi**'ni kilitle (*ilk ekranda hangi 3–4 odak öğesi kalacak, hangi fazlalıklar çıkarılacak?*), (2) nadir renk paletlerini, font çiftlerini veya yüzey dokularını **yalnızca düz metinle adlandırıp kör seçim yaptırma!** [assets/slawn-stil-onizleme.html](./assets/slawn-stil-onizleme.html) şablonunu seçilen 2–3 yönle doldurup canlı önizleme sun:
  - **Sohbet içi HTML destekleyen ajanlarda (ör. Antigravity `generative_ui`):** 2–3 canlı renk/font/doku kartını doğrudan sohbet içinde etkileşimli widget olarak göster.
  - **Diğer ajanlarda (Claude Code / Cursor / Codex):** Geçici tek dosyalık `.slawn-stil-onizleme.html` üretip tarayıcıda aç (veya yan yana ekran görüntüsü göster); kullanıcı gözüyle görüp onayladıktan sonra geçici dosyayı temizle ve `DESIGN.md` + uygulamaya geç.

---

## Mod A Akışı — Salt-Okunur Keşif ve Kanıtlı Rapor

### 1. Hazırlık ve Bağlantı
Hedef ortama göre doğru kanalı seç → [references/ortam-rehberi.md](./references/ortam-rehberi.md):
- **Web (localhost / canlı):** Yerleşik `browser` subagent (birincil) veya Chrome DevTools MCP.
- **Masaüstü (Tauri / WebView2 / Electron):** Uzak hata ayıklama portu (CDP) üzerinden canlı pencere.
- **Mobil / Duyarlı:** `375×812` mobil emülasyon veya Android Emülatör (`android` CLI).

### 2. Yüzey Haritalama + Hızlı DOM Taraması
- Ana ekranda 5 saniyelik ilk izlenim notu al (amaç, hiyerarşi, birincil CTA, konsol/`4xx-5xx`).
- Her kritik ekranda hazır salt-okunur tarayıcıyı çalıştır: [scripts/dom-audit.js](./scripts/dom-audit.js) (yatay taşma, kırık görsel, etiketsiz düğme, `<44px` hedefler, gizli checkbox sızması, `opacity: 0` kalan scroll-reveal, yapışkan header kontrast riski, dekoratif katman çakışması ve klavyesiz tıklanabilir öğeler).

### 3. Derin Etkileşimli Gezinme (3 Katman)
Ayrıntılı maddeler: [references/denetim-kontrol-listesi.md](./references/denetim-kontrol-listesi.md).
- **Mutlu Yol:** Temel akışı baştan sona tamamla.
- **Durumlar:** Hover, klavye `Tab`/`Esc`, modal/drawer/dropdown, geri tuşu, `F5` yenileme.
- **Uç Durumlar:** Boş/hatalı form, uzun metin, boş sonuç, çift tıklama, `1440×900` + `375×812` viewport ve karanlık/aydınlık tema geçişi.

### 4. Kanıtlı Raporlama
- Bulguları [references/rapor-sablonu.md](./references/rapor-sablonu.md) biçiminde sun (`P0–P3` hatalar + `Ustalık İlkesi` ve `Önce → Sonra` içeren fikirler).
- Giriş gerektiren veya test edilemeyen alanları "Kapsam Dışı / Elle Kontrol Gerekenler" bölümüne ayır.

---

## Mod B Akışı — Yaratıcı Yeniden Tasarım ve Uygulama

### 1. Canlı Keşif + İsteğe Bağlı Akıllı Ekran Referansı
- Mevcut canlı arayüzü gez, gerçek sorunları ve bozulmaması gereken tüm işlevsel DOM/ID sözleşmelerini çıkar.
- **İsteğe bağlı Mobbin / referans adımı:** Kullanıcı belirli bir akış veya ürün kalıbı istediğinde (ve Mobbin eklentisi kuruluysa) 2–3 gerçek ekran referansı çekip yalnızca yapısal/ergonomik ilham al — **asla kopyalama ve standart SaaS şablonuna düşme**.

### 2. Konsept Önerisi ve Onay (AI Slop, Kolaj & Reskin Yasağı)
Öneri üretmeden önce [references/iyi-arayuz-puf-noktalari.md](./references/iyi-arayuz-puf-noktalari.md) ve [references/kategori-referanslari.md](./references/kategori-referanslari.md) ilkelerini uygula:
- **AI Slop, Kalabalık & Kart İstismarı yasağı:** Refleks olarak mor/cyan neon degrade, her yere aurora/glow, süs `⚡/🚀/✨`, içi boş metrik kutuları, her başlığa `01 / ETİKET` ve 3'lü dolgu şeridi yığma, her paragrafı ayrı çerçeveli karta sarma ("card abuse") ve tek tip SaaS klonu yasaktır. **Saf ve sade arayüz esastır:** boşluktan korkma, ilk ekranda tek odak bırak, sildiğinde işlevi bozmayan her fazlalığı çıkar.
- **Tek Malzeme / Tek Gerçeklik Dili kuralı:** Fotogerçekçi arka plan (ahşap, oda, manzara) veya 3B render üstüne düz 2B CSS kutu/kart yapıştırma (ontolojik çarpışma / kolaj hissi). Ya tamamen tipografik/şematik vektör, ya tamamen tutarlı çizim/retro OS dili, ya da gerçek 3B/WebGL sahnesi seç.
- **Reskin yasağı:** Aynı iskeletin yalnızca rengini değiştirmek veya eski CSS'in üstüne küçük bir `override.css` yaması koyup HTML yerleşimini aynı bırakmak yasaktır; "sıfırdan tasarla" dendiğinde eski layout CSS'ini kaldır, yerleşim mimarisini ve bileşen yapısını baştan kur.
- Konsepti kısa ve somutça sun, kullanıcı onaylayınca uygula.

### 2.5. Önce `DESIGN.md` Temel Tasarım Belgesini Oluştur *(Zorunlu)*
**Tek satır HTML/CSS/JS kodu yazmadan önce** hedef projenin kök dizininde `DESIGN.md` dosyasını oluştur (varsa güncelle) → şablon: [references/design-md-sablonu.md](./references/design-md-sablonu.md).
- Renk paletleri (açık/koyu tema token'ları), marka/logo ve ikon dili, tipografi ölçeği, boşluk/köşe/ışık sistemi, yerleşim mimarisi, **seçilen temanın içinde hissettiren ortam ayrıntıları** (ışık, doku, arka plan canlılığı, mikro-kopya), `slawn-motion` hareket profili ve kırmızı çizgiler önce burada sabitlenir.
- Sonraki tüm tasarım ve bileşen değişiklikleri bu `DESIGN.md` dosyasına sadık kalır; tasarım kararı değişirse `DESIGN.md` de aynı işlemde güncellenir.

### 3. Hareket, Görsel ve Duyusal Uygulama
- **Fiziksel Mikro-Hareket (`slawn-motion` v2.1 — Varsayılan Açık, Tekdüzelik Yasak):** Proje kuralları yasaklamadığı sürece her Mod B tasarımında **arayüzün tuzu olarak mutlaka uygula**. Hazır [assets/slawn-motion.css](./assets/slawn-motion.css) + [assets/slawn-motion.js](./assets/slawn-motion.js) kütüphanesini projeye kopyalayıp seçilen dünyaya uygun profili (`spring | snappy | silk | editorial`) seç. **Tekdüzelik yasağı:** Her bölüme aynı `translateY` solmasını veya tüm düğmelere aynı beyaz `sheen` parlamasını kopyalama; 6 hareket ailesinden (`hero-text`, `clip-up`/`line`/`blur` atlama-güvenli scroll-reveal, `data-slawn-curtain`, `fill`/`underline`/`arrow`/`sheen` CTA çeşitleri, `countTo`, `magnetic`/`spotlight`/`tilt`, 4 varyantlı `stagger`, `flip` paylaşımlı geçiş, `morphButton` 300ms gecikmeli durum dönüşümü, `attachFlingDismiss`, kesintiye uğratılabilir overlay ve seçmeli metin efektleri) sayfaya yakışan 3–4 tamamlayıcı primitif eşleştir → [references/ses-ve-hareket-receteleri.md](./references/ses-ve-hareket-receteleri.md). Yüksek frekanslı işleri yavaşlatma; `prefers-reduced-motion` ve `data-hareket="azalt"` bayrağına tam saygı göster.
- **Katmanlı Ses *(İsteğe Bağlı / Opt-in)*:** Yalnızca kullanıcı istediğinde ve proje kuralları izin verdiğinde uygula. Sesi elle sentezleme: hazır [assets/slawn-sound.js](./assets/slawn-sound.js) kütüphanesini kopyala, görsel dünyaya uygun temayı seç (`minimal | doga | retro | uzay | aero | analog | editoryal | pop`), olayları `data-slawn-sound` ile işaretle. Yeni ses eklersen kullanıcıya [assets/slawn-ses-onizleme.html](./assets/slawn-ses-onizleme.html) ile dinlet ve `node scripts/ses-olc.mjs` 0 uyarı verene kadar bitti deme → [references/ses-ve-hareket-receteleri.md](./references/ses-ve-hareket-receteleri.md) §5.
- **Özel Görseller, 3B Sahneler & Şeffaf Sprite'lar *(Gerektiğinde)*:** 3B / mekânsal bir arayüz istendiğinde (Blender → `.glb` → Three.js + PBR/AO + birinci şahıs kamera) [references/3b-sahne-rehberi.md](./references/3b-sahne-rehberi.md) rehberini uygula. 2B sahnelerde düz CSS/canvas elipsi yerine ortamındaki görsel üretim aracını (mevcut görsel aracı, kullanıcı görseli veya özel SVG) kullan:
  - **Opak nesneler** (balık, karakter, ikon) → saf beyaz (`#FFFFFF`) zeminli üret, dıştan flood-fill ile kes:
    ```powershell
    python scripts/sprite-cutout.py <girdi.jpg> <cikti.png> --max-size 360 --tol 24
    ```
  - **Yarı saydam / cam nesneler** (kavanoz, su küresi, baloncuk) → düz beyaz flood-fill yarı saydamlığı bozar! **Önce CSS+SVG veya tam sahne arka planı** kullan. Fark-alfa (`--black-src`) yalnızca siyah görsel, beyaz görselin *arka plan düzenlemesiyle* (aynı nesne, piksel hizalı) elde edildiyse çalışır; iki ayrı üretim hizalanmaz ve betik bunu reddeder:
    ```powershell
    python scripts/sprite-cutout.py <beyaz.jpg> <cikti.png> --black-src <siyah.jpg> --max-size 512
    ```
- **Mevcut işlevselliği koru:** Tüm mevcut buton ID'leri, klavye kısayolları, tema geçişi, i18n ve backend akışları çalışır kalsın.

### 4. Zorunlu Tam Kapsamlı Doğrulama & Öz-Eleştiri Kapısı
**Kullanıcıya "bitti" demeden önce ZORUNLUDUR — hiçbir açılır yüzeyi kontrol etmeden geçme:**
1. Değişiklikleri canlı tarayıcıda (cache-bypass hard reload ile) aç, konsol/ağ hatalarını (`0` olmalı) ve [scripts/dom-audit.js](./scripts/dom-audit.js) çıktısını (`tokenDrift`, `headerOverlapCandidates`, `textClipCandidates`, `aboveTheFoldDensity` dahil) kontrol et.
2. **Sıfır Kontrolsüz Yüzey Kuralı:** Yalnızca ana ekrana bakıp durma! Sayfada erişilebilir olan **HER modalı** (`+ Yeni`, `Ayarlar`, `Kurulum/Yardım`, `Detay`), çok sekmeli modalların **HER sekmesini**, her görünüm modunu (`Izgara/Liste`), her kayan seçiciyi (`segmented control`), her temayı (`Açık/Koyu`) ve mobil genişliği (`375×812`) tek tek açıp öğelerin üst üste binmediğini, kaçan/ışınlanan düğme olmadığını ve hizalamaların `0px` oturduğunu doğrula.
3. Son ekran görüntüsünü dosya/görsel okuma aracınla **kendi gözünle aç** (bakmadan asla "düzeldi/bitti" deme!), [Ekran Görüntüsü Kusur Avı Protokolü](./references/iyi-arayuz-puf-noktalari.md#10-ekran-görüntüsü-kusur-avı-protokolü) ile 4 bölgede tara ve şu 7 sorudan geçir:
   - **Tek malzeme dili & görsel tutarlılık:** Fotoğraf/illüstrasyon arka plan üstüne yapıştırılmış düz 2B CSS kutusu, arka plan perspektifini bozan yapay efekt veya bölüm geçiş dikişi / ufuk-zemin çizgisi tarafından kesilen bir ön plan öğesi/avatarı var mı? Ön plan öğeleri soluklaşmadan net ve tüm arayüz diliyle tutarlı mı?
   - **Saflık vs. Hamlık Dengesi (Silme + Zanaat Cilası Testi):** Gözü yoran gereksiz eyebrow etiketi, seri numarası, 3'lü dolgu şeridi veya ikincil rozet kalabalığı var mı? (*"3 öğe çıkarsam daha saf olur mu?"*) **Diğer yandan ekran çok ham/çıplak (wireframe gibi) mı kalmış?** İnce malzeme dokusu, `1px` ışık kenarı, katmanlı gölge ve temaya özgü 1–2 sessiz görsel imza ile "özenilmiş ürün" hissi veriyor mu?
   - **Görsel kalite & kart istismarı:** Ucuz vektör/elips, sprite etrafında beyaz kenar kutusu veya gereksiz "kutu içinde kutu" gürültüsü var mı?
   - **Kontrast, kaydırma & sızma:** Tüm metinler net okunuyor mu; modal/cam arkasından yazı sızıyor mu; kaydırırken yapışkan üst çubuk açık zemin üstünde beyaz metne dönüyor mu; hızlı kaydırmada veya `#çapa` ile atlayınca `opacity: 0` kalan scroll-reveal bölümü var mı?
   - **Yerleşim, mikro-geometri & kararlılık:** Sıkışan kart, taşan öğe, kırpılan başlık, toggle switch içinde görünür kalan gizli checkbox, sekme çubuğunda sağda ölü boşluk / dikey kayma, sekme değişiminde zıplayan modal (`dx/dy ≠ 0`), `×` üzerine ışınlanan `Vazgeç` düğmesi veya yapışık düğme grubu var mı? (Çok sekmeli modalların **tüm sekmelerini** tek tek açıp kontrol et.)
   - **Etkileşim, hareket & tema:** Arayüz dokununca yaşıyor mu? Sekme/filtre geçişleri, düğme/CTA hover-basma tepkisi ve modal girişlerinde ölçülü mikro-hareket (`slawn-motion`) var mı, yoksa tamamen statik ve tatsız mı kalmış? Aydınlık/koyu tema geçişleri temiz mi?
   - **"Gerçek site yanında durur mu?" testi:** Bu ekranı [references/kategori-referanslari.md](./references/kategori-referanslari.md) içindeki referansların (`Linear`, `Teenage Engineering`, `Stripe Press`, `Daylight`, `Rauno` vb.) yanına koysam amatör/kolaj değil, bilinçli ve zamansız zanaat gibi duruyor mu?
4. Herhangi bir kusur yakalarsan kullanıcıya sunmadan önce **1 tur kendin cilala ve tekrar doğrula**.

---

## Bulgu Sınıflandırması (Mod A)

| Kod | Tür | Anlamı |
|---|---|---|
| **P0** | Engelleyici Hata | Çökme, beyaz ekran, temel akışın kilitlenmesi, veri kaybı riski. |
| **P1** | Ciddi Hata / UX Bozulması | Bozuk düğme/form, okunmaz kontrast, arka plan sızması, ağır erişilebilirlik engeli. |
| **P2** | Orta Kusur / Sürtünme | Hizalama/kırpılma, karışık dil/mikro-metin, tekrarlı görsel gürültü, tutarsız durum. |
| **P3** | Küçük Cilalama | İnce boşluk/tipografi pürüzü. |
| **FİKİR** | İyileştirme Önerisi | `Ustalık İlkesi` + `Önce → Sonra` + `Etki × Efor` ile somut tasarım/akış fikri. |

## Sık Yapılan Hatalar

| Hata | Doğrusu |
|---|---|
| Tüm soruları tek seferde statik şıklarla sormak | Aşama 0'ı dallandır: 1. cevabı al, 2. sorunun şıklarını o cevaba özel üret. |
| Aynı iskeletin sadece renklerini değiştirmek (reskin) | Yerleşimi, metaforu, özel görselleri/sprite'ları ve katmanlı sesleri birlikte kurgula. |
| AI Slop klişeleri üretmek (mor/cyan neon glow, süs `⚡/✨`, boş metrik kutuları) | Seçilen dünyaya özgü, zamansız ve klişesiz estetik kur. |
| Mod B'de kullanıcı özel görsel seçtiği hâlde düz canvas elipsiyle karakter/sahne çizmek | Opak nesneyi görsel üretim aracı + `python scripts/sprite-cutout.py` ile şeffaf sprite yap; cam nesneyi CSS/SVG ile kur. |
| Ekran görüntüsüne gözle bakmadan "bitti" demek | Mod B'nin 7 maddelik Öz-Eleştiri Kapısı'ndan geçirip kusur varsa 1 tur cilala. |

## Referans Dosyaları ve Araçlar

- Ortam bazlı bağlantı ve ölçüm tarifleri: [references/ortam-rehberi.md](./references/ortam-rehberi.md)
- 8 boyutlu denetim ve fikir kontrol listesi: [references/denetim-kontrol-listesi.md](./references/denetim-kontrol-listesi.md)
- UI craft, AI Slop kara listesi ve metaforik tasarım: [references/iyi-arayuz-puf-noktalari.md](./references/iyi-arayuz-puf-noktalari.md)
- Kategori bazlı canlı incelenmiş dünya standardı referanslar: [references/kategori-referanslari.md](./references/kategori-referanslari.md)
- Hareket reçeteleri ve ses kütüphanesi kullanımı: [references/ses-ve-hareket-receteleri.md](./references/ses-ve-hareket-receteleri.md)
- Hazır kulak dostu ses kütüphanesi (8 dünya × 14 olay): [assets/slawn-sound.js](./assets/slawn-sound.js) · dinleme sayfası [assets/slawn-ses-onizleme.html](./assets/slawn-ses-onizleme.html) · ölçüm [scripts/ses-olc.mjs](./scripts/ses-olc.mjs)
- Standart kanıtlı rapor şablonu: [references/rapor-sablonu.md](./references/rapor-sablonu.md)
- Mod B başlangıç `DESIGN.md` tasarım sistemi şablonu: [references/design-md-sablonu.md](./references/design-md-sablonu.md)
- Hazır şeffaf PNG sprite kesici: [scripts/sprite-cutout.py](./scripts/sprite-cutout.py)
- Hazır salt-okunur DOM/kontrast/taşma tarayıcısı: [scripts/dom-audit.js](./scripts/dom-audit.js)
- Hazır sıfır-bağımlılıklı animasyon kütüphanesi: [assets/slawn-motion.css](./assets/slawn-motion.css) · [assets/slawn-motion.js](./assets/slawn-motion.js)
- Hazır CSP uyumlu SVG ikon, mikro-doku ve halka grafik kütüphanesi: [assets/slawn-svg.js](./assets/slawn-svg.js) · önizleme [assets/slawn-svg-onizleme.html](./assets/slawn-svg-onizleme.html) · rehber [references/svg-tasarim-rehberi.md](./references/svg-tasarim-rehberi.md)
- Hazır canlı görsel stil önizleme panosu (Aşama 0.5): [assets/slawn-stil-onizleme.html](./assets/slawn-stil-onizleme.html)
- 3B Blender → `.glb` → Three.js mekânsal sahne rehberi: [references/3b-sahne-rehberi.md](./references/3b-sahne-rehberi.md)
