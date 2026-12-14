# İnsanların Bayıldığı Arayüzlerin Püf Noktaları (UI Craft Rehberi)

Linear, Raycast, Things 3, Arc, Stripe ve Notion gibi kullanıcıların yalnızca "kullandığı" değil **sevdiği** yazılımların ortak sırrı süslü efektler değil; **bilinçli sadeleştirme, optik hassasiyet ve anında tepki veren görünmez detaylardır** (Refactoring UI, Emil Kowalski, Rauno Freiberg ilkeleri).

Bir arayüz için "daha iyi nasıl olur?" fikri üretirken **asla** "daha modern yap", "renkleri güzelleştir" gibi soyut laflar etme. Aşağıdaki somut mekanizmalardan hangisinin o ekranda eksik olduğunu tespit et ve **Önce → Sonra** şeklinde öner.

---

## 1. Ekleyerek Değil, Çıkararak Hiyerarşi Kurma (Gürültü Temizliği)

Amatör arayüzler önem belirtmek için sürekli bir şey *ekler* (kalın kenarlık, parlak rozet, ağır gölge, her satırda 6 buton). Usta arayüzler **gürültüyü çıkararak** içeriği parlatır.

- **Tekrarlı kromu (chrome) temizle:** Örneğin 50 satırlık bir listede her tamamlanmış kartta aynı anda yeşil tik + `%100` yazısı + tam dolu parlak çubuk + "Tamamlandı" rozeti varsa, göz 50 kez aynı gereksiz bilgiyi okur. Aktif olan (inen/hatalı) öğe çubuk ve renk taşısın; tamamlanan öğe sakin ve temiz kalsın.
- **Bağlamsal açılım (Progressive Disclosure — Things 3 / Notion):** Her kartta/satırda 5-6 ikon düğmesini sürekli görünür tutmak görsel çorba yaratır. Birincil aksiyonu (ör. oynat/aç) görünür bırak; ikincil aksiyonları (kopyala, klasör, ayrıntı, sil) yalnızca **hover / odak / sağ tık / `...` menüsü** ile göster.
- **"Kart Çorbası"ndan kaçın (Refactoring UI):** Her kutunun hem kalın çerçevesi hem gölgesi hem de renkli arka planı olmasın. İç içe kutu (kart içinde kart içinde kart) yerine boşluk (whitespace) veya tek bir ince ayırıcı kullan.
- **Saf ve Sade Arayüz (Boşluktan Korkma / Kalabalık Diyeti):** Modern kullanıcılar göz yoran, her santimetresi dolu ekranlardan kaçıyor. İlk ekranda (`1 viewport`) **tek ana mesaj + tek baskın odak** kur; ekranın en az `%35–45`'ini bilinçli nefes alanı (boşluk) olarak koru. Refleks olarak her başlığın üstüne `01 / KATEGORİ` eyebrow etiketi, her köşeye seri numarası/kod rozeti, hero altına 3'lü özellik şeridi, çift CTA veya gereksiz alt sekme çubuğu doldurma. İkincil düğmelerde ağır çerçeve yerine **arka plansız, hover'da kararan hayalet buton** (`data-slawn-btn="ghost"`) ve evrensel eylemlerde (kapat, sıfırla, favorile, ses, bilgi) uzun yazı yerine **animasyonlu ikon butonları** (`data-slawn-icon="..."` + `aria-label`) tercih et. **Silme testi:** Bir etiketi, çizgiyi veya ikincil bloğu sildiğinde kullanıcı ana işini hâlâ aynı netlikte yapabiliyorsa onu **sil** — saf olan her zaman daha güçlü durur.
- **İkon vs. Metin Denge Kuralı & Sakin Kontrol Çubukları:** Bir eylem evrensel ve tek bakışta tartışmasız anlaşılıyorsa (**Oynat/Duraklat `▶/⏸`, Önceki/Sonraki, Ses Aç/Kapat, Kapat `×`, Sıfırla `↺`, Favorile `♡`, Ara, Ayarlar, Ekle `+`, Sil**) butonun içine gereksiz yazı koyma; sade, animasyonlu ikon + `aria-label`/`title` kullan ve iki durumlu kontrollerde (Oynat ↔ Duraklat, Sessiz ↔ Sesli) **her durum için farklı ikon** göster. Yüzen kontrol çubuklarında ve medya/araç şeritlerinde **arka plansız (şeffaf, hover'da kararan) ikon butonlarını** tercih et; oynatma gibi ikonlara bile sahnenin önüne geçen ağır renkli kutular koyma ve tek satırda yan yana 3–4 farklı metin/ipucu yığıp kesilme (`...`) yaratma (yalnızca tek ana başlık kalsın). Buna karşılık eylem ürüne özgü, soyut veya ikonu belirsizse (*"Tadım Ayırt"*, *"Kataloğu Keşfet"*, *"Planı Yükselt"*, *"Fatura İndir"*) zorlama ikon uydurma; butonun üstünde kısa, net metin yaz.
- **Göz Kısma ve Gri Tonlama Testi:** Ekrana gözünü kısarak (veya tüm renkleri zihninde silerek) bak. İlk göze çarpan şey ana başlık ve tek birincil CTA mı? Değilse hiyerarşi kırılmıştır.

## 2. Noktalama İşareti Olarak Renk (%10 Kuralı)

- **Trafik lambası etkisini bitir:** Her kartı, her rozeti ve her ikonu parlak yeşil/mavi/kırmızıya boyama. Tuvalin %90'ı sakin ve nötr kalsın; doygun renk yalnızca **dikkat gerektiren istisna** (hata, aktif işlem) veya **tek bir birincil CTA** için kullanılsın.
- **İkincil metni geri çek:** Her yazıyı tam beyaz (`#fff`) veya tam siyah (`#000`) yapma. Koyu temada birincil metin `rgba(255,255,255,0.92)`, ikincil meta veri `rgba(255,255,255,0.58–0.65)` civarında olduğunda göz ana başlığı anında ayırt eder.
- **Yumuşak anlamsal tonlar:** Cırtlak kırmızı/yeşil rozet yerine düşük doygunluklu yarı-saydam zemin + aynı rengin okunaklı metin tonunu kullan.

## 3. Koyu Tema ve Cam (Glassmorphism) Ustalığı

Cam/bulanık arayüzler kontrolsüz bırakıldığında okunurluğu ve hiyerarşiyi hızla bozar:

- **Kontrolsüz arka plan tuzağı:** Parlak/karmaşık fotoğraf (gökyüzü, çimen, yüksek kontrastlı görsel) doğrudan şeffaf kartların arkasındaysa metin kontrastı ekranın üstünde başka, altında başka görünür ("çamurlu yığın" etkisi). Arka planı koyu bir vinyet/scrim (`rgba(10,14,18,0.55–0.75)`) ile dizginle ya da sakin, kontrollü bir degrade kullan.
- **Derinlik = Opaklık Katmanı + 1px İç Kenarlık:** Koyu temada gölgeler kaybolur; katman ayrımını **opaklık farkı** (arka plan < yan panel < kart < açılır modal) ve üstten alta sönen **1px yarı-saydam üst/iç parlama kenarlığı** (ör. `rgba(255,255,255,0.14)` → `0.04`) sağlar.
- **Cam üzerinde ince font yasağı:** Bulanık arka plan üstünde `300 (Light)` metin erir; en az `400 (Regular)` ve `500 (Medium)` kullan.
- **Temaya uyumlu, kanalsız modern scrollbar & `color-scheme`:** Koyu, cam veya sıcak tonlu bir ekranda standart beyaz Windows/Chromium kaydırma çubuğu ve okları bırakmak kalite hissini bozar. Her temada `color-scheme: light | dark` ve yalnızca fareyle tutulan modern yüzen hap çubuk (`::-webkit-scrollbar-button { display: none }`, şeffaf track, `border: 3–4px solid transparent; background-clip: content-box; border-radius: 999px;`) kullan; yuvarlatılmış modallarda/kartlarda çubuğun köşe kavisini kesmemesi için `::-webkit-scrollbar-track { margin: 14–16px 0; }` ekle. **Dikkat:** Chromium 121+ sürümlerinde `scrollbar-width` / `scrollbar-color` kuralları `::-webkit-scrollbar`'ı devre dışı bıraktığı için bunları mutlaka `@supports not selector(::-webkit-scrollbar)` içine sar.

## 4. Tipografi, Optik Hizalama ve Boşluk Ritmi

Kullanıcının bilinçaltında "bu ürün çok kaliteli" hissi yaratmasının ana kaynağı matematik değil **optik özen**dir:

- **Optik hizalama:** Üçgen oynat ikonu (`▶`) dairenin matematiksel merkezinde sola kaçık görünür; `1–2px` sağa kaydırıldığında gerçekten ortalanmış görünür. İkonları metin kutusuna değil metnin büyük harf yüksekliğine (cap-height) göre hizala.
- **Tabular sayılar (`tabular-nums`):** Yüzde, hız, dosya boyutu, sayaç ve süre gösteren tüm sayılarda `font-variant-numeric: tabular-nums` kullan; değer güncellenirken satırlar sağa-sola titreşmez ve alt alta hizalanır.
- **4/8px ritmi + Gestalt yakınlık:** Birbirine ait öğeler yakın (`4–8px`), farklı gruplar/kartlar arası belirgin biçimde geniş (`16–24px`) olsun. İç boşluk (padding) sıkışık kalırsa arayüz ucuz, dengeli nefes alırsa kaliteli görünür.
- **Segmented Control / Sekme Çubuğu Simetrisi:** Hap veya çerçeveli bir sekme çubuğu (`tabs` / `segmented control`) tam genişlik kaplayıp sağında ölü boşluk bırakamaz. Ya içindeki sekmeleri eşit dağıt (`flex: 1; justify-content: center`) ya da kabı içeriğine sıkı sar (`width: fit-content; max-width: 100%`). Sekmeler kap içinde **tam dikey ortada** (`align-items: center; height: sabit; line-height: 1; padding-top === padding-bottom`) durmalıdır; alt kenar çizgisi veya kaydırma çubuğu sekme metnini aşağı itmemelidir.
- **Düğme Grubu & İkincil Panel Boşluk Disiplini:** Hiçbir düğme grubu çıplak inline akışa bırakılmaz (bir yanda `4px`, altta `0px` yapışık düğmeler amatör görünür). Tüm yan yana veya alt alta düğmeler `display: flex; flex-wrap: wrap; gap: 8–10px; align-items: center;` kapsayıcısında, durum metinleriyle arasında net `10–12px` boşlukla durur; `hidden` düğmeler açıldığında düzeni bozmaz.
- **Çok Sekmeli Modallarda Sıfır Zıplama (Sabit Çapa Kuralı):** Farklı yükseklikteki sekmeler arasında geçerken (`Genel` uzun, `Bağlantı` kısa) modalı dikeyde ortalamak (`align-items: center`) tüm pencereyi ve sekme çubuğunu kullanıcının faresinin altından zıplatır; kaydırma çubuğu gelip gittikçe yatay kayma oluşur. Çözüm: raylı kategori/sekme barını **pencerenin dışına (üstte sabit yüzen bar olarak)** taşı, modalı üstten sabitle (`align-items: flex-start; padding-top: 40px`) ve pencereye `scrollbar-gutter: stable` ver — böylece tüm sekmelerde sekme barı `dx = 0px, dy = 0px` sabit kalır.
- **Kapatma Seçici Güvenliği:** `.close-*` mutlak konumlandırma (`position: absolute; top/right`) kurallarını asla alt satırdaki `Vazgeç/İptal` düğmeleriyle paylaşma (`:not(.btn-secondary):not(.secondary-button)` veya ayrı `.modal-close` sınıfı kullan).
- **Okunabilir satır uzunluğu, sade ağırlık ve özgün font çifti:** Gövde metni `45–75` karakter genişliğinde, satır yüksekliği `1.4–1.6`; büyük başlıklarda satır yüksekliği sıkı (`1.05–1.2`) ve harf aralığı hafif dar (`-0.02em`..`-0.04em`). Ekranda en fazla 2–3 font ağırlığı kullan (`400`, `500`, `600/700`). Başlıklarda maskeli animasyon (`overflow: hidden`) kullanırken Türkçe alt/üst uzantıların (`ç, ş, g, p, y, İ, Ğ`) kesilmemesi için `padding-bottom: 0.18em; margin-bottom: -0.18em;` güvenli pay bırak. Her projeye refleks olarak `Inter` yapıştırmak yerine seçilen estetik dünyaya uygun Türkçe (`latin-ext`) destekli özgün bir font çifti seç → [design-md-sablonu.md](./design-md-sablonu.md).
- **Tek baskın ışık kaynağı ve orantılı gölge:** Gerçekçi veya katmanlı yüzeylerde ışık tek yönden (genellikle saat 12 / üstten) gelir; gölge bulanıklığı nesnenin yükseklik algısıyla orantılı ve yüzeye hafifçe boyalı olur. Çelişen çoklu gölge + kalın beyaz çerçeve kombinasyonu amatör durur.
- **Gerçek veriyle kırılmama:** Uzun başlıklar, garip dosya adları (`[2084192246845292544]` gibi ham ID ekleri) görsel gürültü yaratır; bunları temizlemek, tek satırda zarif kısaltmak (`ellipsis`) veya ikincil meta satırına indirmek okunabilirliği dramatik artırır.
- **Yetim satır önleme, algısal renk ve güvenli alan:** Başlıklarda son satırda tek kelime (widow) kalmasını önlemek için `text-wrap: balance` (kısa paragraflarda `pretty`) kullan; algısal olarak eşit parlaklık/doygunluk gereken ton skalalarında `OKLCH` renk uzayından yararlan; mobil ve çentikli ekranlarda sabit üst/alt çubukları `env(safe-area-inset-*)` ile koru.

## 5. Hız Hissi ve Görünmez Mikro-Etkileşimler (Kowalski / Freiberg)

- **Sık yapılan işe animasyon koyma:** Günde 50+ kez açılan arama, sekme geçişi veya komut paletinde `300ms` süslü animasyon keyif değil ağırlık verir. Yüksek frekanslı eylemler **anında (`0–80ms`)** tepki vermelidir.
- **Doğal fizik (`100–250ms`):** Modal/menü girişlerinde `scale(0)` yerine `scale(0.95) → 1` ve `ease-out` kullan; açılır menüler tetiklendiği düğmeden (transform-origin) çıksın; düğmelerde `:active { transform: scale(0.97) }` anında dokunsal tepki verir.
- **Anında tepki (sıfır gecikme algısı):** Kullanıcı bir düğmeye bastığında veya URL yapıştırdığında ağ yanıtını beklemeden anında görsel durum değiştir (optimistic UI / iskelet yükleme / yapıştırır yapıştırmaz önizleme).
- **Ardışık tooltip kuralı:** İlk tooltip yanlışlıkla açılmasın diye kısa bekler (`~300ms`), ancak kullanıcı yandaki ikona geçtiğinde ikinci tooltip **sıfır gecikmeyle** anında görünmelidir.
- **Mekânsal tutarlılık:** Alttan kayarak giren bildirim alttan çıkmalı; soldan açılan çekmece sola kapanmalıdır.
- **Scroll-Reveal Atlama Güvenliği:** `IntersectionObserver` ile `opacity: 0 → 1` açılan bölümler, kullanıcı hızlı kaydırdığında veya çapa linkiyle (`#bolum`, `End`) atladığında asla görünmez kalmamalıdır. Düşük eşik (`threshold: 0.01`, `rootMargin: '0px 0px -24px 0px'`) kullan ve viewport üstünde kalmış (`rect.top < window.innerHeight`) tüm öğeleri anında görünür yap; ilk ekrandaki (hero) öğelere açılış gecikmesi koyma.
- **Yapışkan Header Kontrast Eşiği & Süs Katmanı İzolasyonu:** Açık ve koyu bölümler arasında geçiş yapan sayfalarda yapışkan üst çubuğun açık/koyu metin geçişi tam zemin renk sınırında tetiklenmelidir (açık zemin üstünde beyaz veya koyu zemin üstünde siyah metin kalmasın). Dekoratif/arka plan görselleri ve SVG'ler her zaman `pointer-events: none; z-index: 0;` taşır, etkileşimli içerik katmanı üstte (`z-index: 2`) durur ve dar ekranlarda (`375px`) metin/buton üstüne binmez.

## 6. Klavye Önceliği ve Sıfır Sürtünmeli Akış (Linear / Raycast / Arc)

- **En sık işi tek hamleye indir:** Uygulamanın ana amacı neyse (ör. URL indir, görev ekle, kayıt ara) o iş **ekstra modal açmadan** doğrudan ana ekrandan veya tek tuşla (`Ctrl+V` yapıştır → otomatik algıla, `/` → ara, `Ctrl+K` → komut paleti, `Esc` → kapat) yapılabilmeli.
- **Görüşlü (Opinionated) akıllı varsayılanlar:** Kullanıcıyı her seferinde 5 seçenekle yormak yerine en yaygın tercihi varsayılan yap, gelişmiş seçenekleri tek tıkla açılan "Gelişmiş" alanına gizle.
- **Dönüştürücü boş durumlar:** Boş ekranda sadece "Henüz öğe yok" yazmak yerine; tek cümlelik değer önerisi + doğrudan çalışan ana eylem (ör. yapıştırma/sürükle-bırak alanı veya örnek tek-tık şablon) sun.
- **Önizleme / Peek (Arc "Little Arc" yaklaşımı):** Kullanıcının bağlamını kaybetmeden hızlıca bakıp çıkabileceği işler için tam sayfa geçişi yerine hafif yan çekmece veya hızlı önizleme kullan.

---

## 0. AI Slop Kara Listesi (Bunları Önerme / Yapma)

Kullanıcılar yapay zekânın refleks olarak ürettiği tek tip, ruhsuz "AI Slop" arayüzleri saniyeler içinde tanır ve sıkıcı/yapay bulur. Aşağıdaki kalıplardan **bilinçli olarak kaçın**:

| ❌ AI Slop Klişesi | Neden Kötü? | ✅ Yerine Ne Yap? |
|---|---|---|
| Koyu zemin + mor / cyan / zümrüt neon degrade + her yere glow/aurora | Her AI çıktısı aynı görünür; ucuz, yorucu ve karaktersiz hissettirir. | Kullanıcının seçtiği karaktere uygun, bilinçli ve ölçülü renk paleti kur (sıcak kağıt, mat mürekkep, yüksek kontrast editoryal, doğal malzeme, cesur düz renk blokları vb.). |
| Kullanıcı istemedikçe refleks olarak her şeyi buzlu cam (glassmorphism) kartlara ve kalın çerçevelere boğmak | İstenmediği yerde kontrastı bozar, "şablon" kokar, içeriğin önüne geçer. | Varsayılan olarak net yüzey ayrımı, tipografi ve ton farkı kullan. Yalnızca kullanıcı cam/Aero estetiği seçtiğinde §3'teki kontrast ve opaklık kurallarıyla uygula. |
| Gereksiz `⚡`, `🚀`, `✨` ikonları ve "AI-powered / Süper Hızlı" boş sloganları | Gerçek değer yerine yapay heyecan satar. | İkonu yalnızca işlev taşıyorsa koy; kopyayı kısa, net ve insan diliyle yaz. |
| Süs olsun diye eklenen sahte/anlamsız istatistik ve doluluk çubukları | Kullanıcıya karar verdirmeyen krom gürültüsüdür. | Yalnızca kullanıcının gerçekten merak ettiği veya aksiyon alacağı bilgiyi göster. |
| Boşluk doldurma refleksi (her yere `01 / ARŞİV` seri numarası, üst üste eyebrow etiketi, hero altı 3'lü şerit, çift CTA ve ekstra sekme barı yığmak) | Görünüşte "temiz" bile olsa ilk ekranda 15–20 parça bilgi yarıştırıp gözü yorar; arayüzün saflığını bozar. | **Saf ve sakin odak:** Boşluktan korkma; ilk ekranda tek odak, tek ana eylem ve cömert nefes alanı bırak. Yalnızca gerçekten karar verdiren metni tut, kalanını sil. |
| Her ürünü tek tip Linear/Vercel/SaaS dashboard klonuna çevirmek | Müzik çalar, video arşivi, not defteri ve finans aracı aynı görünmemelidir. | Ürünün kendi ruhuna özgü, "bunu nasıl akıl etmişler!" dedirten özgün bir yerleşim ve etkileşim fikri bul. |
| Aynı iskeletin yalnızca renklerini değiştirip yeni tasarım diye sunmak (Surface Reskin) | Kullanıcı "aynısının yeşili/mavisi olmuş" der; ruh ve karakter değişmez. | Seçilen tarza göre **yerleşimi, özgün görsel/illüstrasyon sahnelerini, fiziksel animasyonları ve mikro ses tasarımını** birlikte yenile. |
| **Ontolojik Çarpışma (Fotoğraf / 3B arka plan üstüne düz 2B CSS kutu kolajı)** | Gerçekçi ahşap/oda fotoğrafı veya 3B render üstüne perspektifsiz düz HTML kartı yapıştırmak "duvar kâğıdına çıkartma" (eski iBooks tuzağı) ve amatör kolaj hissi verir. | **Tek Malzeme / Tek Gerçeklik Dili** kullan: ya baştan sona tipografik/şematik vektör (`Teenage Engineering`, `Rauno`), ya baştan sona tutarlı çizim/retro OS dili (`Poolsuite`), ya da gerçek 3B/WebGL sahnesi (`Playdate`, `Stripe Press`). İki farklı gerçeklik düzeyini karıştırma. |
| **Yığılma Etkisi (AI-Slop Pile-Up):** Aşırı orta nokta ayırıcı (`·` interpunct spam), her kartta aynı yumuşak gölge + yuvarlatılmış renkli ikon kutusu, jenerik hero rozeti + gradient başlık | Tek başına masum görünen bu öğeler aynı ekranda üst üste bindiğinde kullanıcı saniyeler içinde "AI şablonu" damgası vurur. | Öğeleri tek tek değil **birikim (pile-up)** olarak denetle; `·` ayırıcı yığını yerine temiz boşluk ve tipografi kontrastı, her kartta tekrarlı yuvarlak ikon kutusu yerine içeriğe özgü sade yerleşim kullan. |

---

## 7. Duyusal Zenginlik: Yaşayan Animasyonlar, Görseller ve Ses Tasarımı

**Ses varsayılan olarak kapalıdır (opt-in); ancak zarif mikro-animasyonlar arayüzün tuzudur ve proje kuralı kapatmadıkça varsayılan olarak AÇIKTIR.** Animasyonsuz bir arayüz ne kadar temiz olursa olsun cansız ve tatsız hissettirir; ölçü ise şudur: abartılı değil, akıcı (`120–260ms`), yüksek frekanslı işleri yavaşlatmayan ve dokununca canlı hissettiren fiziksel geçişler.

1. **Özgün Görsel Varlıklar & Sahne (Opak vs. Yarı Saydam Ayrımı):**
   - Boş durumlar, ana sahne ve hareketli nesneler için düz CSS kutusu veya basit canvas elipsi yerine ortamındaki görsel üretim aracını (veya özel SVG/kullanıcı görselini) kullan.
   - **Opak nesneler** (balık, karakter, ikon): Saf beyaz (`#FFFFFF`) gölgesiz zeminde üret, `python scripts/sprite-cutout.py` (Windows'ta `py -3`) ile dıştan flood-fill alfa kesimiyle şeffaf PNG sprite'a çevir.
   - **Yarı saydam / cam nesneler** (kristal kavanoz, su küresi, baloncuk): Dıştan flood-fill yarı saydamlığı yok edip beyaz leke bırakır! Bu nesneleri ya **CSS/SVG + tam sahne arka planı** olarak kur, ya da (yalnızca siyah görsel aynı görselin arka plan düzenlemesiyse, piksel hizalıysa) `sprite-cutout.py --black-src` ile fark-alfa çıkar; iki ayrı üretim hizalanmaz.
   - **Görsel Tutarlılık, Sahne Sınırı & Perspektif Hizası (Tüm Arayüzler İçin):** İllüstrasyon, fotoğraf, kapak görseli veya çok katmanlı arka plan içeren her arayüzde gerçek görsel sınırlar (bölüm geçiş dikişi, ufuk/zemin çizgisi, çerçeve kenarı, perspektif düzlemi) bulunur. Ön plandaki karakter, avatar, ikon, rozet veya kartları **asla** arka plandaki bölüm/zemin geçiş çizgisinin tam üstüne denk getirip kestirme (negatif margin veya ezbere konumlandırma ile dikişe oturtma). Bir öğe sahneye uymuyorsa **önce fazlalığı çıkarıp konum/netliği düzelt**; yeni CSS efekti eklemek son çare olsun. Ön plan görsellerini aşırı soluklaştıran (`saturate`/`opacity` düşüren) filtrelerle çamurlaştırma ve arka planın perspektifiyle çelişen yapay CSS efektleri (uyumsuz elips halkalar, sahneyle çelişen yapay çerçeve/küreler) ekleme; ekran görüntüsünde her ön plan öğesinin arka plan sınırları ve perspektifiyle uyumunu gözle tek tek denetle.
   - Metin binen bölgelerde okunurluğu koruyacak sakin kontrast alanı bırak.
2. **Yaşayan, Fiziksel Animasyon Koreografisi:**
   - Yay fiziği (spring), sıralı kademeli giriş (stagger) ve etkileşimli hareketler kullan; yüksek frekanslı işleri (arama, yazma) yavaşlatma.
   - Hem `prefers-reduced-motion: reduce` hem de projenin kendi hareket bayrağına (`data-hareket="azalt"` vb.) saygı göster.
3. **Mikro Ses Tasarımı (Katmanlı Akustik Sound Craft):**
   - Tek osilatörlü basit "bip" sesleri yapay ve ucuz hissettirir. Gerçekçi, keyifli mikro sesler **katmanlı sentez** ister:
     - *Su / sıçrama:* Bandpass filtrelenmiş kısa gürültü patlaması + yükselen rezonans + 80–100ms sonra küçük ikincil damla yankısı.
     - *Cam / dokunuş:* Çok kısa yüksek frekanslı tıklama transiyenti + temiz harmonik sönüm.
     - *Başarı / tamamlanma:* Yumuşak marimba/harp tınılı majör-7 veya majör-9 arpeji (düşük gain, sıcak zarf).
   - **Altın kurallar:** Her zaman kullanıcının ses ayarına saygı göster ve yalnızca kullanıcı etkileşimiyle çal.

## 8. Metaforik Etkileşim & Tema Atmosferi (Kullanıcıyı O Dünyada Hissettir)

Kullanıcı belirli bir tema veya görsel dünya seçtiğinde, bunu yalnızca `--bg` ve `--accent` renklerini değiştirmekle bırakma; kullanıcı arayüzü açtığında gerçekten **o dünyanın içindeymiş gibi** hissettiren ölçülü, sakin ortam ayrıntıları kurgula:

- **Ortam Dokusu, Işık ve Canlılık:** Seçilen dünyanın fiziksel ipuçlarını okunurluğu bozmadan arka katmana (`pointer-events: none; z-index: 0`) işle — ör. doğa/gölet/bataklık temasında ışık hüzmeleri, yükselen hafif kabarcıklar, saate/havaya göre değişen gökyüzü tonu ve su derinliği; editoryal kâğıt temasında ince kâğıt dokusu ve sıcak mürekkep kontrastı; analog stüdyo temasında sıcak masa lambası ışıltısı ve mekanik tık; deniz/akvaryum temasında nazik su kırılması.
- **Dünyaya Özgü Mikro-Kopya:** Boş durumlar, CTA'lar ve yükleme mesajları jenerik *"Veri yok / Gönder"* kalıbı yerine seçilen dünyanın doğal dilini konuşsun (ama asla netliği veya profesyonelliği feda etmesin).
- **Fısıldayan Ayrıntı Kuralı (Gürültü Yasağı):** Atmosfer ayrıntıları **fısıldamalı, bağırmamalıdır** — ana metin kontrastını, görev hızını ve görsel tutarlılığı asla gölgelemez; `prefers-reduced-motion` açıkken sakinleşir.
- **Alt Alta Liste Kalıbını Kırma:** Kullanıcı daha cesur/inovatif bir deneyim istediğinde şu soruyu sor:
  > *"Bu uygulamanın yaptığı iş, seçilen görsel dünyanın içinde fiziksel ve yaşayan bir sahneye dönüşse nasıl çalışırdı?"*
  - **Örnek (Frutiger Aero İndirici):** Alt alta 50 kart yerine ekranın merkezinde **yaşayan bir cam balık kavanozu**; yapıştırılan linkler suya yem olarak düşer, balıklar yüzüp yer, bitenler akvaryumun altında minimal cam inciler/haplar olarak durur; ayrıntı isteyen sağ tık menüsüyle veya açılır arşiv çekmecesiyle detaylara iner.
  - **Kural:** Yaratıcılık işlevi öldürmemelidir — tam arşiv, arama ve güç-kullanıcısı kısayolları tek tıkla (çekmece / sağ tık / klavye) her zaman erişilebilir kalır; ancak **ana sahne** unutulmaz, yaşayan ve temaya özgü olur.

## 9. Bilinçli Süsleme & Zanaat Cilası (Hamlık vs. Kalabalık Dengesi)

"Sade ve saf" arayüz demek **ham, çıplak, wireframe gibi bırakılmış düz kutular** demek değildir. Hiçbir dokusu, ışık kenarı veya özenli ayrıntısı olmayan ham ekranlar kullanıcıya ucuz ve yarım kalmış hissettirir. Hedef **kalabalık eklemek değil, var olan yüzeylere ince zanaat cilası işlemektir**:

- **Malzeme Dokusu (Micro-Texture):** Düz hex zeminlerin "boya kovası" gibi ölü durmaması için temaya uygun çok hafif (`%3–5` opaklıkta) ince kâğıt/film greni, fırçalanmış yüzey geçişi veya yumuşak ton derinliği ekle.
- **Işık Kenarı & Katmanlı Gölge:** Tek katmanlı sert siyah gölge yerine 2–3 katmanlı yumuşak ortam + temas gölgesi ve yükseltilmiş yüzeylerde `1px` ince üst ışık çizgisi (`inset 0 1px 0 rgba(255,255,255,0.08–0.28)`) kullan.
- **Temaya Özgü Sessiz İmza Ayrıntıları:** Ürünün dünyasına ait 1–2 zarif görsel imza (ör. radyo uygulamasında pikap kolu + vinil olukları, çay atölyesinde yumuşak pencere ışığı, editoryal sayfada ince mimari ayırıcılar, aktif sekmede küçük vurgu noktası) arayüzü anında akılda kalıcı ve "özenilmiş" kılar.
- **Sahne İçi Hayali Tipografi (Etkileşimli Sahne / 3B Görsellerde):** Tam ekran illüstrasyon veya 3B sahne üstüne metin yerleştirilmesi gerekiyorsa, metni görselin odak nesnesini kapatmayacak sakin gökyüzü/boşluk alanına **kutusuz, çerçevesiz, hafif saydam** yerleştir ve kullanıcı kamerayı/sayfayı kaydırıp başka odak noktasına geçtiğinde **yumuşakça bulanıklaşıp eriyerek (`opacity + blur + translateY`)** kaybolmasını sağla.
- **Altın Ölçü (2–3 İmza Kuralı):** Süsleme asla yeni metin bloğu, sahte metrik kutusu veya ekstra buton eklemek değildir; var olan boşluğu ve bileşeni parlatan **en fazla 2–3 sessiz zanaat dokunuşu** kullan — hamlığı öldür, ama kalabalık yaratma.

## 10. Ekran Görüntüsü Kusur Avı Protokolü

Ekran görüntüsüne tek bakışta "güzel görünüyor" deyip geçme; görüntüyü **4 ayrı bölgeye bölerek** bilinçli kusur avı yap:

1. **Üst Çubuk & Kenarlar:** Sabit başlık alttaki `<h1>` veya içeriğe dokunuyor mu? Üst çubukta gereksiz hap çerçevesi/kalabalık var mı?
2. **İlk Ekran Odak & Boşluk:** İlk bakışta göz tek bir ana başlığa ve tek birincil aksiyona mı gidiyor, yoksa rozet/ikon/çıkartma gürültüsü mü dağılıyor? `dom-audit.js`'in `tokenDrift` (köşe/font sapması) ve `aboveTheFoldDensity` uyarıları temiz mi?
3. **Görsel Tutarlılık & Malzeme Dikişleri:** 3B/fotoğraf sahne üstüne yapışık 2B düz çizim, ham düşük-poligon geometri (sivri koni, plastik tümsek), eksik birim/simge (`₺`, `%`) veya iki satıra taşan kontrol çubuğu var mı?
4. **Mobil (`375×812`) & Kırpılma:** Yatay taşma `0px` mi, başlık veya sabit oklar metinle çakışıyor mu, Türkçe harf kuyrukları (`ç, ş, ğ, y`) veya buton metinleri kırpılıyor mu?

**Zorunlu Öz-Eleştiri Kuralı:** İlk ekran görüntüsü incelemesinde kullanıcıya sunmadan önce **en az 2 somut kusur veya cilalama fırsatı** ara; gerçekten yoksa her 4 bölgenin neden temiz olduğunu kısa kanıtla doğrula.

## 11. Algı Psikolojisi, Karar Yasaları ve Hata Toleransı

İyi arayüz yalnızca göze hoş gelmez; insan algısının sınırlarıyla uyumlu çalışır:

- **Doherty Eşiği (`< 400ms`), Spinner Gecikmesi (`300ms`) & Bekleme Psikolojisi:** `300ms`'den hızlı tamamlanan işlemlerde spinner/yükleme göstergesi çıkarma (yanıp sönme gürültüsü yaratır). `400ms`'yi aşan beklemelerde çıplak dönen daire yerine **Skeleton Screen** (içeriğin iskelet silüeti), **Goal Gradient** (`%0`'da donup kalmayan, başlangıç momentumu gösteren ilerleme çubuğu) veya **Labor Illusion** (arka planda ne yapıldığını kısa adımlarla hissettirme) kullan.
- **Değişim Körlüğü (Change Blindness) & Nesne Sürekliliği (Object Constancy):** Ekranın uzak köşesinde sessizce güncellenen sayaç veya durum fark edilmez; kritik değişimi kısa bir parlama/iz veya öğe akışıyla görünür kıl. Liste/ızgara sıralandığında veya filtrelendiğinde öğeler ışınlanmamalı; yeni konumlarına akıcı biçimde kaymalıdır (FLIP / paylaşımlı geçiş).
- **Fitts Yasası & Görünenden Büyük Tıklama Alanı (Bigger Hit Areas):** Sık kullanılan hedefler yakın ve erişilebilir olmalı; görsel olarak küçük duran ikon ve bağlantıların tıklanabilir alanı padding veya `::after` pseudo-element ile büyütülmelidir (`≥ 44px` dokunma hedefi).
- **Hick & Miller Yasaları + Chunking (Parçalama):** Seçenek arttıkça karar süresi uzar; menü ve aksiyon gruplarında en sık 3–5 seçeneği öne çıkar, kalanını ikincil katmana indir. Kart numarası, telefon, IBAN veya doğrulama kodu gibi uzun dizileri tek blok yerine okunabilir gruplara böl (`Chunking`).
- **Postel & Tesler Yasaları + Satır İçi Doğrulama (Inline Validation):** *Postel:* Dağınık kullanıcı girdisini reddetmek yerine otomatik temizle/formatla (fazla boşluk, tire, büyük/küçük harf). *Tesler:* Bir alandan çıkarılabilen bilgiyi kullanıcıya tekrar yazdırma. *Inline Validation:* Form hatalarını gönder düğmesine bastıktan sonra patlatma; ilk `blur` sonrasında veya yazarken (özellikle şifre kuralları gibi kümülatif gereksinimlerde) anlık satır içi geri bildirim ver.
- **Poka-Yoke, Feedforward, Jakob & Von Restorff:** *Poka-yoke & Undo:* Geri alınabilir işlemlerde (arşivle, listeden çıkar, sıradan silme) kullanıcıyı durduran "Emin misiniz?" onay modalı yerine **anında uygula + `Geri Al (Undo)` toast'ı** kullan; ağır onay modalını yalnızca gerçekten geri alınamaz yıkıcı işlemlere (hesap silme, kalıcı sıfırlama) sakla. *Feedforward:* Hover/odak anında eylemin sonucunu küçük bir önizlemeyle sezdir. *Jakob & Recognition over Recall:* Standart kalıpları alışılmış yerlerinde tut; kısayolları ve seçenekleri ezberletme, görünür ipucuyla hatırlat. *Von Restorff:* Ekranda gerçekten öne çıkması gereken tek birincil eylemi diğerlerinden net biçimde ayrıştır.
- **Serial Position Effect (Konum Etkisi):** Navigasyon, sekme ve aksiyon listelerinde en kritik 1–2 öğeyi başa veya sona yerleştir; önemli eylemleri uzun listelerin ortasına gömme.
- **Paradox of the Active User (Bağlamsal Öğrenme):** Uzun onboarding turları veya kullanım kılavuzu modalları kurma; kullanıcı ürünü kullanırken tam o anda görünen bağlamsal (in-context) mikro ipuçları ver.
- **Peak-End Rule & Zeigarnik Effect:** Çok adımlı işlerde net ilerleme durumu göstererek yarım kalan işi görünür kıl (*Zeigarnik*); işlemin doruk/tamamlanma anına ve kapanış ekranına özenli, akılda kalıcı bir geri bildirim koy (*Peak-End*).
- **Gestalt Bütünlüğü (Benzerlik, Ortak Bölge & Yalınlık):** Benzer işlevli öğeler görsel olarak tutarlı olsun (*Similarity*), ilişkili öğeler tek bölge veya ince bir bağla birlikte okunsun (*Common Region / Uniform Connectedness*), karmaşık yapılar tek bakışta kavranacak en yalın forma indirgensin (*Prägnanz*).
- **Etkileşimli Bileşen Durum Matrisi (Tam Durum Kapsama):** Hiçbir etkileşimli bileşeni yalnızca durgun (`default`) haliyle tasarlayıp bırakma; ilgili tüm durumları sakin ve abartısız biçimde kapat:
  - *Temel 6 durum:* `Default` · `Hover` (yalnızca işaretçi cihazlarda) · `Active / Press` (anlık dokunma tepkisi) · `Focus-Visible` (net klavye odak halkası) · `Loading` (`300ms` gecikmeli, çift tıklamayı engelleyen) · `Disabled` (görsel olarak sakin ama neden devre dışı olduğu anlaşılır).
  - *Sonuç & kontrol durumları:* `Success / Error` (satır içi veya bileşen üstünde anlık geri bildirim) · `Toggle / Switch` (iki durum hem renk hem hareketle belirgin) · `Toast / Undo` (kısa, kapatılabilir, ekranı kilitlemeyen) · `Modal / Drawer` (odak tuzağı + `Esc` + yumuşak giriş/çıkış) · `Drag & Drop` (tutma yükselişi, hayalet önizleme, hedef bölge vurgusu ve bırakma oturması).

---

## İyileştirme Fikri Kalite Filtresi

Bir fikri rapora yazmadan önce şu 5 sorudan geçir; **herhangi biri "Hayır" ise fikri somutlaştır veya sil:**

1. **AI Slop testinden geçti mi?** Klişe neon glow, mor/cyan degrade, jenerik SaaS makyajı veya içi boş süs öğesi içeriyor mu? (İçeriyorsa çöpe at.)
2. **Özgül mü?** "Tasarımı modernleştir" değil; hangi öğe, hangi oran/renk/akış değişiyor belli mi?
3. **Çıkarma fırsatı arandı mı?** Sadece yeni özellik/buton eklemek yerine, hangi görsel gürültü veya gereksiz adım *kaldırılırsa* ekran rahatlar?
4. **Referans mekanizması belli mi?** Öneri somut bir ustalık ilkesine (ör. *bağlamsal açılım*, *renk tasarrufu*, *tabular-nums*, *tek hamlede akış*, *optik hizalama*) veya kullanıcının seçtiği estetik yöne dayanıyor mu?
5. **Önce → Sonra farkı net mi?** Kullanıcının gözünde veya elinde neyin hızlanacağı/netleşeceği 1 cümlede somutça anlatılıyor mu?
