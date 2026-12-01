# 3B Mekânsal Sahne Rehberi (Blender → `.glb` → Three.js)

Bu rehber **yalnızca** kullanıcı 3B / mekânsal bir arayüz (ör. etkileşimli oda, ürün vitrini, çalışma masası, mimari sahne) istediğinde okunur. Tüm araçlar (%100 ücretsiz/açık kaynak: **Blender**, **Three.js**, **Poly Haven CC0**) sıfır ücretli API ile çalışır.

---

## 0. 3B vs. 2B Gerçekçilik Kapısı (Karar Öncesi)
- **Ham Prosedürel Primitif Yasağı:** Organik doğa ve atmosfer sahnelerinde (bataklık, orman, göl, oda) yalnızca çıplak silindir, düz koni ve pürüzsüz küre birleştirerek "oyuncak/düşük-poligon" görünümlü sahne çıkarma.
- **Doğru Aracı Seç:**
  - **Gerçek 3B sahne** yalnızca yüksek detaylı/heykel geometri + gerçek 2K PBR dokular (Poly Haven CC0 veya Blender bake) + doğru ışık/çevre haritasıyla inandırıcı olacaksa seçilir.
  - Hedef asıl olarak **atmosfer, derinlik ve sade odak** ise kullanıcıya önce **sanat yönetimli 2B sahne + hafif WebGL/CSS atmosferi** (yumuşak sis, ateşböceği, su halkası, fare paralaksı) seçeneğini dürüstçe öner; hem daha keskin hem daha tutarlı sonuç verir.
- **2B–3B Kolaj Yasağı:** 3B sahnenin üstüne düz 2B çizgi film çıkartması veya ağır kutu yığını yapıştırma; arayüz metni sahnenin boşluğunda nefes almalı.

---

## 1. Blender Headless (`bpy`) → `.glb` Üretimi
- Önce ortamda `blender` kurulu mu kontrol et (`Get-Command blender` veya `C:\Program Files\Blender Foundation\`).
  - **Blender varsa:** Tek bir Python betiği (`scripts/sahne_uret.py`) yazıp headless çalıştır (`blender --background --python scripts/sahne_uret.py`) ve tek parça `assets/sahne.glb` dışa aktar (`export_format='GLB'`, `export_apply=True`).
  - **Blender yoksa (taşınabilirlik):** Aynı sahneyi doğrudan Three.js prosedürel geometrisiyle kur.
- **Modelleme Kalitesi (Ham Kutu Yasağı):**
  - Her sert kenara ince pah (`BEVEL`, `segments=2`) ve silindirlere `use_smooth = True` uygula.
  - Etkileşimli parçaları anlamlı pivot adlarıyla grupla (`VinylSpinGroup`, `TonearmPivot`, `Record_1..N`) ki Three.js `Raycaster` ve animasyon döngüsü doğrudan erişebilsin.
  - Gerçekçilik gerektiğinde Blender Cycles ile `Ambient Occlusion (AO)` ve ışık haritalarını `2048×2048` dokuya pişir (bake) veya **Poly Haven (CC0)** 2K PBR dokularını (Albedo + Normal + Roughness) hedef projenin `assets/` klasörüne göm. *(Skill deposuna büyük doku/model dosyası asla konmaz.)*

---

## 2. Three.js Render & Işık Kalitesi
- **Renk Yönetimi & Çevre Yansıması:**
  - `renderer.toneMapping = THREE.ACESFilmicToneMapping;`
  - `RoomEnvironment` + `PMREMGenerator` (veya CC0 `.hdr` çevre haritası) ekle ki fırçalanmış metal, cam ve saten ahşap gerçek yansıma alsın.
- **Gölge Çizgilenmesini (Shadow Acne) Sıfırla:**
  - `PCFSoftShadowMap`, `2048×2048` gölge haritası, **`shadow.normalBias = 0.025–0.03`** ve `shadow.radius = 3.5` kullan.
- **Malzeme Dokusu (Prosedürel veya 2K PBR):**
  - Düz renk yerine ahşap damarı, eşmerkezli plak oluğu, benekli seramik veya kumaş dokusunu `map` + `bumpMap` / `normalMap` / `roughnessMap` olarak uygula.
- **Optik Işık & Partikül Özeni:**
  - `PointsMaterial` partiküllerinde (ateşböceği, toz zerresi, yıldız) asla çıplak kare piksel bırakma — mutlaka yumuşak radyal dairesel `CanvasTexture` bokeh maskesi bağla.
  - Emissive ampul, vakum tüpü veya neon ayrıntılarda istenirse ölçülü `UnrealBloomPass` kullan (aşırı parlatmadan).

---

## 3. Birinci Şahıs Kamera, 3B Yazı & Ultra-Sade HUD
- **Scroll ile Fiziksel Bakış Geçişi:** `scrollProgress (0→1)` değerini yumuşak `lerp` + hafif fare paralaksıyla (`±0.025`) kamera konumu ve `lookAt` hedefine bağla (ör. `0%` pencereden dışarı bakış → `100%` kafayı masaya eğme).
- **3B Etkileşim (`Raycaster`):** Tıklanabilir 3B nesnelerde hover'da fiziksel tepki (ör. raftaki plağın `+0.07m` yukarı kalkması + ince yüzen etiket), tıklamada anında aksiyon ver.
- **3B Dünyaya Sabitlenmiş Hayali Tipografi:** Sahne içi metinler kafayı sağa-sola çevirince gözün önünde sabit yapışık kalmamalıdır; metni `CanvasTexture` ile doğrudan 3B dünyanın içine (ör. pencere ardındaki gökyüzüne) yerleştir ki önündeki 3B çerçeve gerçek derinlik paralaksıyla kayabilsin ve scroll sırasında yumuşakça eriyip (`opacity → 0`) kaybolsun.
- **Ultra-Sade HUD:** 3B sahnenin önüne geçen ağır metin şeritleri ve dolu kutu butonlar koyma; üstte tek bakış değiştirici + ayar ikonu, altta arka plansız (`data-slawn-btn="ghost"`) transport ikonları ve kesilmeyen tek başlık yeterli.
