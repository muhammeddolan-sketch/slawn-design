# Kanıtlı Arayüz Keşif Raporu Şablonu

Keşif turu bittiğinde çıktıyı aşağıdaki yapıda sun. Uzun raporları (ör. 10+ bulgu) dosya olarak kaydet ve sohbette kısa bir yönetici özeti + dosya bağlantısı paylaş.

---

```markdown
# Arayüz Keşif ve İyileştirme Raporu — <Uygulama / Ekran Adı>

**Tarih:** YYYY-AA-GG
**Hedef:** <URL veya uygulama adı / sürümü>
**Ortamlar:** <Örn. Web 1440×900 & 375×812, Tauri masaüstü CDP, Android emülatör>
**Oturum Durumu:** <Giriş yapılmamış / Test hesabı / Kullanıcı oturumu (salt-okunur)>

---

## 1. Yönetici Özeti

- **Genel İzlenim:** <2-3 cümlelik dürüst, somut genel değerlendirme>
- **Bulgu Dağılımı:** `P0: X` · `P1: Y` · `P2: Z` · `P3: W` · `Fikir: K`

### En Kritik 3 Hata
1. **[B-01 / P1]** <Tek satırlık özet ve kullanıcı etkisi>
2. **[B-02 / P1]** <Tek satırlık özet ve kullanıcı etkisi>
3. **[B-03 / P2]** <Tek satırlık özet ve kullanıcı etkisi>

### En Yüksek Etkili 3 İyileştirme Fikri
1. **[F-01 / Etki: Yüksek · Efor: Düşük]** <Tek satırlık öneri ve beklenen kazanım>
2. **[F-02 / Etki: Yüksek · Efor: Orta]** <Tek satırlık öneri ve beklenen kazanım>
3. **[F-03 / Etki: Orta · Efor: Düşük]** <Tek satırlık öneri ve beklenen kazanım>

---

## 2. Keşif Kapsamı

| Ekran / Rota | Masaüstü | Mobil | Etkileşim Testi | Not |
|---|---|---|---|---|
| `/` (Ana Sayfa) | ✅ | ✅ | ✅ | İlk yükleme + gezinme |
| `/ayarlar` | ✅ | ✅ | ⚠️ Kısmi | "Hesabı sil" tıklanmadı (güvenlik) |
| `/odeme` | ❌ | ❌ | ❌ | Gerçek kart/ödeme duvarı (kapsam dışı) |

---

## 3. Hatalar ve Kusurlar (Öncelik Sırasıyla)

### [B-01] <Kısa, net başlık>
- **Şiddet & Kategori:** `P1` · <İşlevsel / Görsel / Duyarlı / Erişilebilirlik / Teknik>
- **Konum:** `<Rota veya ekran adı>` — `<Bileşen / alan>` (`<Viewport>`)
- **Gözlemlenen:** <Canlı arayüzde tam olarak ne oldu?>
- **Beklenen:** <Kullanıcı açısından ne olmalıydı?>
- **Yeniden Üretme:**
  1. `<Adım 1>`
  2. `<Adım 2>`
  3. `<Adım 3>`
- **Kanıt:** <Ekran görüntüsü bağlantısı veya konsol/ağ/ölçüm çıktısı>
- **Önerilen Çözüm:** <Somut, uygulanabilir düzeltme fikri>

*(Diğer bulgular `B-02`, `B-03`… sırasıyla P0 → P3 gider.)*

---

## 4. İyileştirme Fikirleri (Ürün & UX)

| ID | Başlık | Konum | Etki | Efor | Özet |
|---|---|---|---|---|---|
| F-01 | <Başlık> | <Ekran> | Yüksek | Düşük | <Tek satırlık kazanım> |
| F-02 | <Başlık> | <Ekran> | Yüksek | Orta | <Tek satırlık kazanım> |

### [F-01] <Fikir Başlığı>
- **Ustalık İlkesi:** <Örn. Bağlamsal Açılım / Renk Tasarrufu (%10 Kuralı) / Çıkararak Hiyerarşi / Tek Hamlede Akış / Koyu Cam Kontrast Kalkanı>
- **Önce (Mevcut Sürtünme/Gürültü):** <Canlı ekranda şu an tam olarak ne göz yoruyor veya kullanıcıyı yavaşlatıyor?>
- **Sonra (Somut Değişiklik):** <Tam olarak ne çıkarılacak, ne sadeleştirilecek veya nasıl çalışacak?>
- **Beklenen Kazanım:** <Kullanıcının gözünde veya elinde hissedilecek somut fark>
- **Öncelik:** `Etki: Yüksek` · `Efor: Düşük` *(Hızlı Kazanım)*

---

## 5. Teknik Sağlık Özeti
- **Konsol Hataları:** <Varsa benzersiz hata sayısı ve örnek mesajlar; yoksa "Gözlemlenmedi">
- **Başarısız Ağ İstekleri (`4xx`/`5xx`):** <Endpoint + durum kodu listesi; yoksa "Gözlemlenmedi">
- **Yatay Taşma / Kırık Görsel / Küçük Hedef:** <Hızlı teşhis betiği özeti; `overflowX`, `smallTargetsCount`, `stuckRevealCount`, `tokenDrift.warning` değerleri>
- **Tarama Kanıtı:** <`dom-audit.js` ham JSON dosyası veya en az 10 satırlık özeti; betik çalıştırılmadıysa "çalıştırılmadı" yaz>
- **Ekran Görüntüsü İndeksi:** <masaüstü / mobil / koyu tema / modal / reduced-motion karelerinin dosya adları>
- **Emülasyon Turları:** `prefers-reduced-motion` ✅/❌ · `forced-colors` ✅/❌ · `%200` zoom ✅/❌ · klavye-only ✅/❌

---

## 6. Kapsam Dışı / Elle Kontrol Gerekenler
- <Giriş duvarı, 2FA, gerçek ödeme, e-posta/SMS doğrulama, fiziksel hoparlör/mikrofon veya yıkıcı işlem onayları gibi ajanın test etmediği alanları dürüstçe listele.>
```

## Yazım İlkeleri
- **Ölçülebilir dil kullan:** "Biraz küçük" yerine "`32×28px`, 44px dokunmatik hedefinin altında"; "yavaş" yerine "tıklamadan sonra ~3 saniye hiçbir yükleme göstergesi görünmüyor".
- **Her bulgu tek bir soruna odaklansın:** Farklı kök nedenleri tek maddede birleştirme.
- **Tekrarları grupla:** Aynı bileşen 8 sayfada birden kırılıyorsa 8 ayrı madde açma; tek madde açıp etkilendiği tüm ekranları listele.
