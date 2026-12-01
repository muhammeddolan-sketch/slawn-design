# Kategori Bazlı Dünya Standardı Referanslar (Canlı İnceleme & Zanaat Haritası)

Mod B'de yeni bir tasarım kurarken veya Mod A'da iyileştirme önerirken **tüm ürünleri aynı kalıba sokma**. Aşağıdaki 5 ana web kategorisinin canlı tarayıcı (`1280×800`) incelemelerinden çıkarılmış gerçek zanaat anatomilerini referans al.

---

## 1. SaaS, Geliştirici Araçları ve Paneller
*Canlı incelenen:* **`linear.app`** · *Diğer referanslar:* `stripe.com`, `vercel.com`, `resend.com`, `supabase.com`, `raycast.com`

- **Anatomi (`linear.app` canlı ölçüm):**
  - `73px` koyu yarı-saydam üst bar (`1px` ince alt çizgi), en fazla ~8–9 temiz bağlantı.
  - Başlığın üstünde cömert boşluk (`~200px`); `h1` 2 satır, sıkı negatif harf aralığı, orta ağırlık; alt metin sol hizalı, aynı satırın sağında tek ikincil aksiyon (`New Loops →`).
  - Birincil CTA: ağır gölgesiz, net kontrastlı ters-renk hap (`32px` yükseklik).
  - Ürünü anlatmak yerine canlı ürün önizlemesi/tablo/kod ile kanıtlar; krom sessizdir (*quiet chrome*).
- **Altın kural (Vercel / Stripe):** Monokrom temel + yalnızca anlamsal durum rengi; süslü grafik yerine jilet gibi veri tablosu.

---

## 2. E-Ticaret, Marka ve Fiziksel Donanım
*Canlı incelenen:* **`teenage.engineering`**, **`daylightcomputer.com`**, **`play.date`** · *Diğer referanslar:* `aesop.com`, `rimowa.com`, `apple.com`, `nothing.tech`

- **Endüstriyel Şematik Yol (`teenage.engineering` canlı ölçüm):**
  - Saf `#000000` zemin, **sıfır yuvarlatılmış SaaS kartı**, sıfır drop-shadow.
  - 12 sütunlu orantılı teknik ızgara (`980px` gövde, `10px` oluk), ince tel-çerçeve ikonlar, yatay `1px` saç kılı çizgiler (`hairline`), teknik özellik odaklı yalın bağlantılar.
  - Donanım fotoğrafı doğrudan siyah boşluktan doğar — arka planla ürün aynı ışık dünyasındadır.
- **Sakin Dokunsal Donanım (`daylightcomputer.com` canlı ölçüm):**
  - Ekran kenarında `16px` sıcak krem çerçeve içinde tam-kanamalı sakin doğa/ürün fotoğrafı; altında sıcak kâğıt-beyazı (`~#F9F7F2`) bölüme pürüzsüz geçiş.
  - Editoryal serif `h1` (`leading-none`), tek sıcak amber CTA (`bg-amber text-night`).
- **Oyunsu 3B + Piksel Kontrastı (`play.date` canlı ölçüm):**
  - Nötr serin gri tuval üzerinde doygun marka rengi (sarı) ve tek mor hap CTA (`51×26px`); gerçek stüdyo ışıklı 3B konsol + 1-bit piksel ikonlar + kalın geometrik tipografi (`Roobert`).

---

## 3. Editoryal, Yayın ve Veri Hikâyeciliği
*Canlı incelenen:* **`stripe.press`** · *Diğer referanslar:* `pudding.cool`, `nytimes.com` (Interactive), `monocle.com`

- **Anatomi (`stripe.press` canlı ölçüm):**
  - Zemin sıcak zeytin-kömür (`#303328`), üstte yalnızca `22px` yüksekliğinde monospace yardımcı şerit + `1px` altın saç kılı çizgi.
  - Dolgusuz, köşesiz, gölgesiz parantezli monospace aksiyonlar (`OPEN BOOK [+]`, `[ CART 0 ]`).
  - Yüksek kontrastlı serif başlık + gerçek 3B ciltli kitap sırtları (kart ızgarası değil, arşiv rafı hissi).
- **Altın kural:** Uzun metinde ve yayında kutu/kart kullanma; hiyerarşiyi serif/mono eşleşmesi, italik, saç kılı çizgiler ve cömert boşlukla kur.

---

## 4. Kişisel Arşiv, Kürasyon ve Yardımcı Araçlar
*Referanslar:* `cosmos.so`, `mymind.com`, `are.na`, `literal.club`, `read.cv`, `cobalt.tools`, `amie.so`, `family.co`

- **Anatomi:**
  - **Sakin tuval, renkli içerik (`Cosmos` / `MyMind`):** Sıcak kâğıt-beyazı (`#F7F4ED`) ve çok ince kenarlıklar (`#DDD6CB`); arayüz kenara çekilir, tüm rengi kullanıcının kendi içeriği (video kapağı, görsel, kitap) verir.
  - **Radikal çıkarma (`Cobalt.tools` / `Are.na`):** Tek net giriş odağı, sıfır dekoratif gürültü, "yapıştır → bitir" netliği.

---

## 5. Yaratıcı Portfolyo ve Etkileşimli Deneyimler
*Canlı incelenen:* **`rauno.me`** · *Diğer referanslar:* `paco.me`, `emilkowal.ski`, `neal.fun`, `poolsuite.net`, `radio.garden`, `lusion.co`

- **Anatomi (`rauno.me` canlı ölçüm):**
  - Geleneksel `<header>` yok; üstte ortalanmış minimal çentik gezgini (`| | [] | | |`).
  - Açık galeri grisi paspartu üzerinde `1px` çerçeveli saf `#FFFFFF` sergi panoları (`941×565px`), ortada ince `+` kayıt nişangâhı, sıfır ağır gölge.
  - Keskin yaylı geçiş eğrisi: `cubic-bezier(.2, .8, .2, 1)`; `8px` ritmik boşluk ölçeği (`8..88px`); cesur geometrik renk blokları.
- **Tutarlı Retro / 3B Kuralı (`Poolsuite` / `Radio Garden`):** Fiziksel veya retro bir dünya kuruluyorsa ekranın **%100'ü** aynı çizim/OS dilinde veya gerçek 3B/WebGL sahnesinde yaşar — fotoğraf + düz CSS kutu kolajı yapılmaz.

---

## Evrensel Ortak Payda (Tüm 6 Canlı Siteden Çıkan Ölçüler)

1. **Ağır gölge yok:** `linear.app`, `teenage.engineering`, `stripe.press` ve `rauno.me` neredeyse tamamen `0px` gölge + `1px` ince kenarlık veya ton farkıyla çalışıyor.
2. **Sıfır kart istismarı:** Hiçbiri her paragrafı ayrı `rounded + border + shadow` kutusuna hapsetmiyor; ana hiyerarşi boşluk ve tipografi ölçeğinden geliyor.
3. **Tek gerçeklik dili:** Her site tek bir malzeme dünyasında (koyu cam, saf siyah şematik, kitap-nesnesi, sıcak kâğıt, galeri paspartusu) %100 tutarlı kalıyor.
