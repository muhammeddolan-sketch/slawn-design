# 8 Boyutlu Arayüz Denetim ve İyileştirme Kontrol Listesi

Her ekranda yalnızca "ne bozuk?" sorusunu değil, "bu deneyim nasıl daha net, hızlı ve zahmetsiz olur?" sorusunu da yanıtla. Her boyutun iki sütunu vardır: **Hata Avı** ve **İyileştirme Fikri**.

---

## 1. İşlevsel ve Akış Hataları
**Hata Avı:**
- Tıklandığında hiçbir şey yapmayan ölü düğmeler, kırık bağlantılar (`404` / yanlış rota).
- Form gönderiminde sessiz başarısızlık, eksik istemci/sunucu doğrulaması, hatalı alana odaklanmama veya yalnızca `submit` sonrasında patlayan form hataları (`blur`/yazma anında inline validation eksikliği).
- Boş durum (ilk kullanım, 0 arama sonucu), yükleme durumu ve hata durumu ekranlarının bozuk veya eksik olması.
- Tarayıcı geri/ileri tuşu veya sayfa yenileme (`F5`) sonrası bozulan durum, kaybolan sekme/filtre veya tekrar gönderilen form.
- Çift tıklamada yinelenen kayıt veya takılı kalan yükleme göstergesi.

**İyileştirme Fikri:**
- Akışta gereksiz ara adım, gereksiz onay kutusu veya birden fazla ekrana bölünmüş basit bir işlem var mı?
- Boş durumlar kullanıcıya "Veri yok" demek yerine ilk eyleme (CTA / örnek şablon) yönlendiriyor mu?
- Arama/filtre URL'ye yansıtılsa paylaşılabilir ve yenilemeye dayanıklı olur mu?

---

## 2. Görsel ve Yerleşim Kusurları
**Hata Avı:**
- Taşan veya kesilen metinler (`overflow: hidden` nedeniyle kırpılan başlıklar, rozetler, ikonlar, odak halkaları) veya başlıklarda son satırda tek kelimelik yetim satırlar (`widow` — `text-wrap: balance` eksikliği).
- Üst üste binen öğeler, yanlış `z-index` (dropdown'ın kart altında kalması, modal arkasında kayan sayfa, mobilde süs SVG'lerinin metin/buton üstüne binmesi).
- Hızlı kaydırmada veya `#çapa` bağlantısıyla atlayınca `opacity: 0` hâlinde gizli kalan scroll-reveal bölümleri; kaydırma ortasında açık zemin üstünde beyaz metne dönen yapışkan üst çubuklar.
- Hizasız kolonlar, düzensiz boşluk ritmi, tablo/kartlarda kayan sütunlar.
- Sekme çubuğu / segmented control içinde sağda kalan gereksiz ölü boşluk veya dikey olarak aşağı/yukarı kaymış sekme metinleri.
- Birbirine yapışık veya düzensiz aralıklı düğme grupları (`gap` eksikliği nedeniyle yatayda yakın, dikeyde sıfır boşlukla binen düğmeler) — özellikle ayarlar/detay gibi çok sekmeli modalların **tüm ikincil sekmelerinde**.
- Kırık görseller, bulanık/bozuk en-boy oranlı resimler, tutarsız ikon stilleri (dolu/çizgili karışımı, farklı boyutlar).
- **Görsel tutarlılık ve sahne sınırı çakışmaları:** Ön plandaki karakter, avatar, illüstrasyon veya etkileşimli öğelerin arka plandaki bölüm geçiş dikişi, ufuk/zemin çizgisi veya çerçeve kenarı tarafından kesilmesi; arka plan perspektifiyle uyumsuz yapay CSS efektleri (çember, çerçeve, gölge) veya aşırı soluklaştırılmış ön plan nesneleri.
- Karanlık/aydınlık tema geçişinde sabit beyaz/siyah kalan bloklar veya okunmayan metinler.
- **AI-Slop Yığılması (Pile-Up):** Aşırı `·` orta nokta ayırıcı, her kartta tekrarlı yumuşak gölge + yuvarlak renkli ikon kutusu ve jenerik hero rozetlerinin aynı ekranda birikerek şablon hissi vermesi.

**İyileştirme Fikri:**
- Görsel hiyerarşi zayıf mı? Sayfada her şey aynı ağırlıkta bağırıyorsa birincil/ikincil ayrımı nasıl netleşir?
- Yoğun veri ekranlarında gruplama, özet kartı veya kademeli açılım (progressive disclosure) bilişsel yükü azaltır mı?

---

## 3. Etkileşim, Durum ve Geri Bildirim
**Hata Avı:**
- Etkileşimli bileşenlerin yalnızca `default` haliyle bırakılması: `cursor: pointer`, `hover`, `active/press`, `focus-visible`, `loading`, `disabled`, `success/error` (ve varsa `toggle` / `drag & drop`) durum matrisinin eksik olması; ya da tıklanmayan öğenin düğme gibi görünmesi.
- Uzun süren işlemde (`> 400ms`) yükleme/devre dışı durumu veya iskelet/momentum geri bildirimi gösterilmemesi; buna karşılık `< 300ms` hızlı işlemlerde gereksiz spinner yanıp sönmesi.
- Sıralama veya filtrelemede liste/ızgara öğelerinin ışınlanması (object constancy / FLIP eksikliği) ve animasyon ortasında tıklanamayan veya iptal edilemeyen kilitli bileşenler (non-interruptible motion).
- Kaydetme/güncelleme sonrası kullanıcının işlemin başarılı olup olmadığını anlayamaması (toast, durum rozeti veya geçiş eksikliği).
- Modal/drawer açıldığında arka planın kaymaya devam etmesi, dışarı tıklayınca veya `Esc` ile kapanmaması.
- Geri alınabilir işlemlerde kullanıcıyı bölen gereksiz "Emin misiniz?" modalı kullanılması (anında uygula + `Geri Al / Undo` toast'ı yerine), gerçekten geri alınamaz yıkıcı işlemlerde ise güvenlik onayının eksik olması; ya da kullanıcıyı yanıltan **Dark Pattern** kalıpları (gizlenen çıkış/iptal bağlantısı, önceden seçili onay kutuları, sahte aciliyet, asimetrik onay/reddet düğmeleri).

**İyileştirme Fikri:**
- Sık yapılan işlemlerde iyimser güncelleme (optimistic UI), satır içi düzenleme (inline edit) veya "Geri Al" bildirimi hız kazandırır mı?
- Çoklu öğe listelerinde toplu seçim / toplu işlem eksikliği sürtünme yaratıyor mu?

---

## 4. Bilgi Mimarisi, Kopya ve Mikro-metin
**Hata Avı:**
- Tutarsız terminoloji (bir yerde "Oluştur", başka yerde "Ekle" veya İngilizce/Türkçe karışık etiketler).
- Teknik veya muğlak hata mesajları ("Bir hata oluştu", "500 Internal Server Error", "Invalid input") — neyin yanlış olduğunu ve nasıl düzeltileceğini söylememesi.
- Kırık yer tutucular (`undefined`, `NaN`, `[object Object]`, `{{key}}`, ham tarih damgası).
- Kullanıcının nerede olduğunu anlayamaması (aktif menü vurgusu yok, breadcrumb veya sayfa başlığı eksik).

**İyileştirme Fikri:**
- Etiketler ve CTA düğmeleri eylem odaklı mı? ("Gönder" yerine "Teklifi Kaydet", "İptal" yerine "Değişikliklerden Vazgeç").
- Karmaşık ayarlar veya alanlar tek satırlık yardımcı metinle (hint) kafa karışıklığını tamamen ortadan kaldırabilir mi?

---

## 5. Duyarlı Tasarım ve Mobil / Dokunmatik Ergonomi
**Hata Avı:**
- Mobil genişlikte (`375px`) yatay kaydırma çubuğu oluşması.
- `44×44px` altında kalan veya birbirine yapışık dokunmatik hedefler (yanlışlıkla komşu düğmeye basma riski).
- Yalnızca fare hover'ı ile açılan kritik menüler/bilgiler.
- Sabit üst/alt çubukların sayfa içeriğini, form düğmelerini veya çentikli ekranlarda `env(safe-area-inset-*)` güvenli alanlarını kapatması/taşması.
- Geniş tabloların mobilde ekranı parçalaması (yatay kaydırma kabı veya kart dönüşümü eksikliği).

**İyileştirme Fikri:**
- Mobilde birincil eylemler başparmak erişim alanına (alt çubuk / sticky CTA) alınabilir mi?
- Uzun formlar mobilde uygun klavye türlerini (`type="email"`, `inputmode="numeric"`, `autocomplete`) kullanıyor mu?

---

## 6. Erişilebilirlik (A11y)
**Hata Avı:**
- `Tab` ile gezinirken odak halkasının (focus ring) görünmemesi veya odak sırasının görsel sırayla çelişmesi.
- Modal/drawer açıldığında odağın içine taşınmaması veya `Tab` ile arka plandaki öğelere kaçması (odak tuzağı eksikliği); kapanınca odağın tetikleyici düğmeye dönmemesi.
- Sadece ikon içeren düğmelerde `aria-label` / erişilebilir ad olmaması.
- Yetersiz renk kontrastı (normal metin `< 4.5:1`, büyük metin ve UI bileşenleri `< 3:1`) veya durumun yalnızca renkle anlatılması (ikon/metin desteği yok).
- Form etiketlerinin (`<label>`) girdilere bağlı olmaması; sadece `placeholder` kullanılması (yazmaya başlayınca ne istendiği kayboluyor).

**İyileştirme Fikri:**
- İleri düzey kullanıcılar için klavye kısayolları (`/` ile arama, `Esc` ile kapatma, `Ctrl/Cmd+K` komut paleti) deneyimi belirgin biçimde hızlandırır mı?

---

## 7. Algılanan Performans ve Teknik Sağlık
**Hata Avı:**
- Tarayıcı konsolunda yakalanmamış JS hataları, React hydration/key uyarıları, CSP ihlalleri.
- Arka planda dönen `4xx`/`5xx` veya gereksiz yinelenen ağ istekleri.
- Sayfa/liste yüklenirken öğelerin zıplayıp yanlış tıklamaya yol açması (**Layout Shift / CLS** adayları — görsel/banner boyutlarının, sabit rezerve alanın veya iskelet yer tutucusunun eksik olması).
- Sekme değiştirince veya geri dönünce tüm verinin baştan yavaşça yüklenmesi.

**İyileştirme Fikri:**
- Boş beyaz bekleme yerine iskelet ekran (skeleton) veya kademeli yükleme algılanan hızı iyileştirir mi?
- Ağır listelerde sayfalama, arama debounce veya sanal kaydırma (virtualization) gerekir mi?

---

## 8. Ürün ve Deneyim Sıçratma Fikirleri (UI Craft & Proaktif UX)
Ayrıntılı ustalık mekanizmaları için [iyi-arayuz-puf-noktalari.md](./iyi-arayuz-puf-noktalari.md) rehberini kullan. Her keşif turunun sonunda şu 7 soruyu özellikle sor:
1. **Saflık ve çıkararak sadeleştirme:** Bu ekrandan hangi göz yoran fazlalığı (gereksiz eyebrow/seri numarası, 3'lü dolgu şeridi, tekrarlı rozet, tamamlanmış öğede duran progress bar, her satırda açık duran 5 ikincil ikon, iç içe kutu) çıkarsak arayüz saf ve sakin bir nefes alır?
2. **Göz kısma ve renk tasarrufu (%10 kuralı):** Gözünü kıstığında ilk olarak ana eylem ve ana içerik mi öne çıkıyor, yoksa her yer aynı anda mı bağırıyor?
3. **Koyu tema / cam okunurluğu:** Arka plan görseli veya bulanıklık metin kontrastını bozuyor mu; 1px iç kenarlık ve katman opaklığı ayrımı net mi?
4. **Tek hamlede ana akış:** Kullanıcının günde 10 kez yaptığı asıl iş (ör. yapıştır-indir, ara, ekle) modal açmadan veya tek klavye kısayoluyla yapılabilir mi?
5. **Optik ve tipografik özen:** Sayılar `tabular-nums` ile hizalı mı, ham sistem ID'leri başlığı kirletiyor mu, ikonlar optik olarak ortalı mı?
6. **Anındalık ve görünmez mikro-etkileşimler:** Sık yapılan eylemler animasyon beklemeden anında tepki veriyor mu; basma/hover geri bildirimi dokunsal ve keskin mi?
7. **İlk 30 saniye ve hata toleransı:** İlk kez açan kullanıcı boş ekrandan doğrudan eyleme geçebiliyor mu; yanlışlıkla yapılan işlemi geri almak (Undo) mümkün mü?
