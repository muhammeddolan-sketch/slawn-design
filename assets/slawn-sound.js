/*! slawn-sound v1.0.0 — sıfır bağımlılıklı, tematik ve kulak dostu arayüz ses efektleri (Web Audio). MIT
 *
 * Kullanım:
 *   <html data-sound-theme="minimal">            tema (8 dünya, aşağıda TEMALAR)
 *   <button data-slawn-sound="tap">               tıklayınca çalar
 *   <button data-slawn-sound="toggle" aria-pressed="false">   açılınca toggleOn, kapanınca toggleOff
 *   <a data-slawn-sound-hover="hover">            üstüne gelince (yalnız fareli cihazlarda)
 *   SlawnSound.play('success')                    koddan
 *   SlawnSound.enable(true) / .setTheme('doga') / .setVolume(0.6)
 *
 * Varsayılan KAPALI (skill kuralı): kullanıcı ses düğmesiyle açana kadar hiçbir şey çalmaz; tercih
 * localStorage 'slawn-sound' anahtarında ('on' | 'off'). Yalnız kullanıcı eylemine yanıt verir.
 *
 * Kulak dostu güvenlik zinciri (her ses, her tema): en az 2 ms giriş rampası (çıt yok) → üstel sönüm →
 * tema tavan filtresi (3,8–5 kHz alçak geçiren) → 3,2 kHz üstüne −4 dB raf → yumuşak sınırlayıcı.
 * Gürültüler beyaz değil pembe; her çalışta ±%2 perde oynaması (tekrar yorgunluğu); olay başına hız sınırı.
 */
(function (kok) {
  'use strict';

  // ---- Nota → Hz ('A4' = 440, 'C#5', 'Bb3' ya da doğrudan sayı) ----
  const ADIM = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
  function hz(n) {
    if (typeof n === 'number') return n;
    const m = /^([A-G])(#|b)?(\d)$/.exec(n);
    if (!m) throw new Error('slawn-sound: nota anlaşılmadı: ' + n);
    const yari = ADIM[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (Number(m[3]) - 4) * 12;
    return 440 * Math.pow(2, yari / 12);
  }
  // Notaları sırayla çalan ses dizisi: arp(['C5','E5'], 0.06, { k: 't', d: .2, g: .05 })
  const arp = (notalar, adim, v) => notalar.map((f, i) => Object.assign({}, v, { f, at: (v.at || 0) + i * adim }));

  /* ---- Ses tanımı (her olay bir ses listesi) ----
   * k: 't' ton | 'n' gürültü | 'fm' çan | 'p' tel (pluck)
   * f / f2: başlangıç / bitiş frekansı (glide) · w: dalga (sine|triangle|square) · a: giriş (sn) · d: sönüm (sn)
   * g: tepe kazanç · at: gecikme (sn) · lp: bu sese özel alçak geçiren · h: [[oran, kazanç oranı], ...] harmonik
   * q: gürültü süzgeci Q · r / i: FM oranı / indeksi · parlak: tel parlaklığı (f'nin katı)
   */
  const TEMALAR = {
    // 1) Sakin minimal / premium — derin, kadife, neredeyse duyulmayan; uzun kullanımda yormaz
    minimal: {
      ad: 'Sakin minimal', tavan: 3800, seviye: 0.9, oynama: 0.015, yanki: { sure: 0.35, karisim: 0.07 },
      olaylar: {
        tap: [{ k: 't', f: 520, f2: 470, a: .003, d: .055, g: .085, h: [[2, .15]] }],
        hover: [{ k: 't', f: 690, a: .006, d: .03, g: .02 }],
        select: [{ k: 't', f: 600, f2: 650, a: .003, d: .07, g: .075 }],
        toggleOn: [{ k: 't', f: 440, f2: 560, a: .004, d: .08, g: .075 }, { k: 't', f: 880, at: .035, a: .004, d: .06, g: .025 }],
        toggleOff: [{ k: 't', f: 560, f2: 420, a: .004, d: .08, g: .065 }],
        open: [{ k: 't', f: 330, f2: 520, a: .012, d: .16, g: .065 }, { k: 'n', f: 700, f2: 1100, q: .8, a: .02, d: .12, g: .018 }],
        close: [{ k: 't', f: 520, f2: 320, a: .006, d: .13, g: .055 }],
        send: [{ k: 't', f: 470, f2: 740, a: .006, d: .12, g: .065 }, { k: 't', f: 940, at: .05, a: .005, d: .08, g: .018 }],
        copy: [{ k: 't', f: 760, a: .003, d: .035, g: .045 }, { k: 't', f: 1010, at: .045, a: .003, d: .04, g: .035 }],
        notify: [{ k: 'fm', f: 'E5', r: 2, i: .8, a: .004, d: .45, g: .05 }, { k: 'fm', f: 'A5', r: 2, i: .6, at: .09, a: .004, d: .55, g: .04 }],
        success: arp(['G4', 'D5', 'G5'], .025, { k: 't', a: .012, d: .45, g: .038, h: [[2, .1]] }),
        error: [{ k: 't', f: 330, w: 'triangle', lp: 1200, a: .005, d: .12, g: .07 }, { k: 't', f: 247, w: 'triangle', lp: 1100, at: .1, a: .005, d: .16, g: .065 }],
        delete: [{ k: 't', f: 300, f2: 150, a: .004, d: .14, g: .075 }, { k: 'n', f: 500, q: 1, a: .004, d: .06, g: .02 }],
        loaded: arp(['E5', 'B5'], .07, { k: 't', a: .006, d: .3, g: .042 })
      }
    },

    // 2) Doğa / organik — odun tıkı, damla, yaprak hışırtısı, kuş cıvıltısı, kalimba
    doga: {
      ad: 'Doğa', tavan: 4600, seviye: 0.9, oynama: 0.025, yanki: { sure: 0.5, karisim: 0.09 },
      olaylar: {
        tap: [{ k: 't', f: 380, f2: 300, w: 'triangle', lp: 1400, a: .002, d: .045, g: .09 }, { k: 'n', f: 1500, q: 3, a: .002, d: .015, g: .03 }],
        hover: [{ k: 'n', f: 620, q: .7, a: .02, d: .06, g: .075 }],
        select: [{ k: 't', f: 600, f2: 1080, a: .002, d: .07, g: .06 }],
        toggleOn: [{ k: 't', f: 420, w: 'triangle', lp: 1500, a: .002, d: .04, g: .08 }, { k: 't', f: 530, w: 'triangle', lp: 1600, at: .055, a: .002, d: .05, g: .075 }],
        toggleOff: [{ k: 't', f: 530, w: 'triangle', lp: 1600, a: .002, d: .04, g: .075 }, { k: 't', f: 400, w: 'triangle', lp: 1400, at: .055, a: .002, d: .05, g: .07 }],
        open: [{ k: 'n', f: 700, f2: 1200, q: .9, a: .04, d: .18, g: .12 }, { k: 't', f: 700, f2: 1000, at: .08, a: .002, d: .06, g: .03 }],
        close: [{ k: 'n', f: 640, f2: 400, q: 1.1, a: .02, d: .14, g: .26 }],
        send: [{ k: 't', f: 1100, f2: 1550, a: .004, d: .05, g: .03 }, { k: 't', f: 1250, f2: 1700, at: .07, a: .004, d: .05, g: .022 }],
        copy: [{ k: 't', f: 700, f2: 1200, a: .002, d: .055, g: .05 }, { k: 't', f: 900, f2: 1400, at: .06, a: .002, d: .055, g: .04 }],
        notify: [{ k: 't', f: 1050, f2: 1400, a: .004, d: .06, g: .03 }, { k: 't', f: 1150, f2: 1500, at: .09, a: .004, d: .07, g: .028 }, { k: 'p', f: 'G5', at: .2, d: .4, g: .04 }],
        success: arp(['C5', 'E5', 'G5'], .085, { k: 'p', d: .55, g: .06 }),
        error: [{ k: 't', f: 220, f2: 190, w: 'triangle', lp: 900, a: .002, d: .07, g: .09 }, { k: 't', f: 210, f2: 180, w: 'triangle', lp: 900, at: .1, a: .002, d: .09, g: .08 }],
        delete: [{ k: 'n', f: 900, q: 1.2, a: .004, d: .1, g: .03 }, { k: 't', f: 200, f2: 150, w: 'triangle', lp: 800, a: .002, d: .06, g: .07 }],
        loaded: [{ k: 't', f: 650, f2: 1100, a: .002, d: .06, g: .045 }, { k: 'p', f: 'G5', at: .08, d: .45, g: .05 }]
      }
    },

    // 3) Yumuşak retro / oyun — 8-bit ruhu, kare dalga süzgeçli; basamaklı notalar, kısa
    retro: {
      ad: 'Yumuşak retro', tavan: 3600, seviye: 0.85, oynama: 0, yanki: null,
      olaylar: {
        tap: [{ k: 't', f: 'E5', w: 'square', lp: 1600, a: .002, d: .045, g: .065 }],
        hover: [{ k: 't', f: 'A5', w: 'triangle', a: .003, d: .025, g: .02 }],
        select: arp(['G5', 'C6'], .04, { k: 't', w: 'triangle', a: .002, d: .045, g: .05 }),
        toggleOn: arp(['C5', 'G5'], .05, { k: 't', w: 'square', lp: 1700, a: .002, d: .05, g: .03 }),
        toggleOff: arp(['G5', 'C5'], .05, { k: 't', w: 'square', lp: 1500, a: .002, d: .05, g: .03 }),
        open: arp(['G4', 'C5', 'E5'], .04, { k: 't', w: 'triangle', a: .002, d: .06, g: .055 }),
        close: arp(['E5', 'C5', 'G4'], .04, { k: 't', w: 'triangle', a: .002, d: .06, g: .05 }),
        send: [{ k: 't', f: 400, f2: 900, w: 'square', lp: 1600, a: .003, d: .1, g: .065 }],
        copy: arp(['C6', 'E6'], .04, { k: 't', w: 'triangle', a: .002, d: .035, g: .04 }),
        notify: [{ k: 't', f: 'B5', w: 'square', lp: 2000, a: .002, d: .06, g: .03 }, { k: 't', f: 'E6', w: 'square', lp: 2200, at: .08, a: .002, d: .14, g: .028 }],
        success: arp(['C5', 'E5', 'G5', 'C6'], .06, { k: 't', w: 'triangle', a: .002, d: .12, g: .055 }),
        error: [{ k: 't', f: 'A3', w: 'square', lp: 800, a: .002, d: .1, g: .045 }, { k: 't', f: 'F3', w: 'square', lp: 700, at: .11, a: .002, d: .16, g: .045 }],
        delete: [{ k: 'n', f: 900, q: .7, a: .002, d: .08, g: .03 }, { k: 't', f: 300, f2: 120, w: 'triangle', a: .002, d: .12, g: .06 }],
        loaded: arp(['G5', 'C6'], .07, { k: 't', w: 'triangle', a: .002, d: .1, g: .05 })
      }
    },

    // 4) Uzay / ambiyans — yumuşak FM çanları ve pad kırıntıları, uzun yankı; koyu temaya uygun
    uzay: {
      ad: 'Uzay', tavan: 4200, seviye: 0.9, oynama: 0.02, yanki: { sure: 1.8, karisim: 0.28 },
      olaylar: {
        tap: [{ k: 't', f: 420, a: .006, d: .09, g: .06 }, { k: 'fm', f: 840, r: 1.5, i: .4, a: .006, d: .12, g: .012 }],
        hover: [{ k: 't', f: 620, a: .02, d: .12, g: .012 }],
        select: [{ k: 'fm', f: 660, r: 1.5, i: .8, a: .005, d: .25, g: .05 }],
        toggleOn: [{ k: 't', f: 300, f2: 600, a: .02, d: .2, g: .05 }],
        toggleOff: [{ k: 't', f: 600, f2: 300, a: .02, d: .2, g: .045 }],
        open: [{ k: 't', f: 220, a: .08, d: .5, g: .03 }, { k: 't', f: 330, a: .08, d: .5, g: .025 }, { k: 'n', f: 600, f2: 1200, q: .6, a: .1, d: .4, g: .012 }],
        close: [{ k: 't', f: 330, f2: 220, a: .03, d: .35, g: .03 }, { k: 't', f: 220, f2: 165, a: .03, d: .35, g: .025 }],
        send: [{ k: 't', f: 400, f2: 1000, a: .01, d: .25, g: .04 }, { k: 'fm', f: 1000, r: 2, i: .5, at: .1, a: .005, d: .3, g: .025 }],
        copy: [{ k: 'fm', f: 880, r: 2.01, i: .5, a: .004, d: .2, g: .06 }],
        notify: [{ k: 'fm', f: 'C5', r: 3.5, i: 1.2, a: .005, d: .9, g: .045 }, { k: 'fm', f: 'G5', r: 3.5, i: 1, at: .12, a: .005, d: .9, g: .035 }],
        success: arp(['A4', 'C#5', 'E5', 'A5'], .045, { k: 'fm', r: 2, i: .6, a: .008, d: 1, g: .028 }),
        error: [{ k: 't', f: 196, a: .01, d: .4, g: .04 }, { k: 't', f: 207, a: .01, d: .4, g: .035 }],
        delete: [{ k: 't', f: 500, f2: 80, a: .005, d: .3, g: .05 }],
        loaded: arp(['E5', 'B5'], .09, { k: 'fm', r: 2, i: .5, a: .005, d: .7, g: .035 })
      }
    },

    // 5) Su & cam (Frutiger Aero; eski reçetenin temizlenmiş hali) — kabarcık, damla, cam
    aero: {
      ad: 'Su & cam', tavan: 4800, seviye: 0.9, oynama: 0.02, yanki: { sure: 0.6, karisim: 0.1 },
      olaylar: {
        tap: [{ k: 't', f: 740, a: .003, d: .1, g: .05, h: [[1.5, .4]] }],
        hover: [{ k: 't', f: 500, f2: 800, a: .003, d: .03, g: .015 }],
        select: [{ k: 't', f: 400, f2: 900, a: .002, d: .06, g: .06 }],
        toggleOn: [{ k: 't', f: 350, f2: 800, a: .002, d: .06, g: .055 }, { k: 't', f: 500, f2: 1100, at: .05, a: .002, d: .06, g: .04 }],
        toggleOff: [{ k: 't', f: 800, f2: 350, a: .002, d: .07, g: .055 }],
        open: [{ k: 'n', f: 700, f2: 1400, q: 1.5, a: .006, d: .1, g: .02 }, { k: 't', f: 260, f2: 620, a: .003, d: .14, g: .07 }],
        close: [{ k: 't', f: 620, f2: 300, a: .003, d: .1, g: .06 }, { k: 'n', f: 1200, f2: 600, q: 1.2, a: .005, d: .08, g: .014 }],
        send: [{ k: 'n', f: 500, f2: 1500, q: .8, a: .03, d: .12, g: .018 }, { k: 't', f: 300, f2: 900, a: .004, d: .12, g: .05 }],
        copy: [{ k: 't', f: 880, a: .003, d: .07, g: .035 }, { k: 't', f: 1175, at: .05, a: .003, d: .07, g: .03 }],
        notify: [{ k: 't', f: 'F5', a: .003, d: .3, g: .04, h: [[2, .2]] }, { k: 't', f: 'C6', at: .09, a: .003, d: .4, g: .032, h: [[2, .15]] }],
        success: arp(['C5', 'E5', 'G5', 'B5', 'D6'], .068, { k: 't', a: .004, d: .36, g: .036, h: [[2, .22]] }),
        error: [{ k: 't', f: 300, f2: 200, a: .003, d: .12, g: .06 }, { k: 't', f: 280, f2: 180, at: .12, a: .003, d: .14, g: .055 }],
        delete: [{ k: 't', f: 500, f2: 160, a: .003, d: .14, g: .065 }, { k: 'n', f: 600, q: .7, a: .004, d: .06, g: .016 }],
        loaded: [{ k: 't', f: 300, f2: 700, a: .002, d: .1, g: .05 }, { k: 't', f: 450, f2: 1000, at: .08, a: .002, d: .1, g: .04 }]
      }
    },

    // 6) Sıcak analog — şalter, kadran çentiği, Rhodes; tok ve mekanik
    analog: {
      ad: 'Sıcak analog', tavan: 4000, seviye: 0.9, oynama: 0.012, yanki: { sure: 0.25, karisim: 0.06 },
      olaylar: {
        tap: [{ k: 'n', f: 1500, q: 2, a: .002, d: .012, g: .03 }, { k: 't', f: 160, f2: 100, w: 'triangle', a: .002, d: .04, g: .08 }],
        hover: [{ k: 'n', f: 900, q: 2, a: .002, d: .014, g: .12 }, { k: 't', f: 260, w: 'triangle', a: .002, d: .015, g: .015 }],
        select: [{ k: 'n', f: 1200, q: 3, a: .002, d: .012, g: .025 }, { k: 't', f: 240, w: 'triangle', a: .002, d: .035, g: .06 }],
        toggleOn: [{ k: 'n', f: 1700, q: 2, a: .002, d: .014, g: .03 }, { k: 't', f: 190, f2: 120, w: 'triangle', a: .002, d: .05, g: .085 }],
        toggleOff: [{ k: 'n', f: 1300, q: 2, a: .002, d: .014, g: .028 }, { k: 't', f: 150, f2: 90, w: 'triangle', a: .002, d: .05, g: .08 }],
        open: [{ k: 't', f: 110, f2: 180, w: 'triangle', lp: 900, a: .02, d: .15, g: .06 }],
        close: [{ k: 't', f: 180, f2: 100, w: 'triangle', lp: 900, a: .01, d: .13, g: .06 }],
        send: [{ k: 'n', f: 1500, q: 2, a: .002, d: .012, g: .025 }, { k: 'fm', f: 'A4', r: 1, i: .3, at: .02, a: .004, d: .3, g: .05 }],
        copy: [{ k: 'n', f: 900, q: 2, a: .002, d: .016, g: .2 }, { k: 't', f: 230, w: 'triangle', a: .002, d: .025, g: .05 }, { k: 'n', f: 1000, q: 2, at: .045, a: .002, d: .016, g: .18 }, { k: 't', f: 260, w: 'triangle', at: .045, a: .002, d: .025, g: .045 }],
        notify: [{ k: 'fm', f: 'A4', r: 1, i: .35, a: .004, d: .5, g: .045 }, { k: 'fm', f: 'C#5', r: 1, i: .3, at: .08, a: .004, d: .55, g: .04 }],
        success: [{ k: 'fm', f: 'F4', r: 1, i: .3, a: .006, d: .6, g: .035 }, { k: 'fm', f: 'A4', r: 1, i: .3, a: .006, d: .6, g: .032, det: 3 }, { k: 'fm', f: 'C5', r: 1, i: .3, a: .006, d: .6, g: .03 }],
        error: [{ k: 't', f: 120, w: 'triangle', a: .002, d: .07, g: .09 }, { k: 't', f: 110, w: 'triangle', at: .1, a: .002, d: .09, g: .085 }],
        delete: [{ k: 't', f: 140, f2: 70, w: 'triangle', a: .002, d: .12, g: .09 }, { k: 'n', f: 500, q: .8, a: .003, d: .05, g: .02 }],
        loaded: arp(['C5', 'E5'], .06, { k: 'fm', r: 1, i: .3, a: .004, d: .4, g: .04 })
      }
    },

    // 7) Editoryal — kâğıt hışırtısı, kalem tıkı, mühür; en kısık dünya
    editoryal: {
      ad: 'Editoryal', tavan: 3800, seviye: 0.8, oynama: 0.015, yanki: { sure: 0.3, karisim: 0.05 },
      olaylar: {
        tap: [{ k: 'n', f: 1300, q: 1.5, a: .002, d: .015, g: .05 }, { k: 't', f: 300, f2: 220, a: .002, d: .035, g: .065 }],
        hover: [{ k: 'n', f: 650, q: .9, a: .01, d: .03, g: .14 }],
        select: [{ k: 't', f: 260, w: 'triangle', lp: 1000, a: .002, d: .04, g: .085 }],
        toggleOn: [{ k: 'n', f: 1300, q: 1.5, a: .002, d: .015, g: .05 }, { k: 't', f: 330, w: 'triangle', lp: 1100, a: .002, d: .045, g: .085 }],
        toggleOff: [{ k: 't', f: 260, f2: 200, w: 'triangle', lp: 1000, a: .002, d: .045, g: .08 }],
        open: [{ k: 'n', f: 550, f2: 1100, q: .9, a: .02, d: .12, g: .24 }],
        close: [{ k: 'n', f: 850, f2: 450, q: .9, a: .015, d: .1, g: .3 }],
        send: [{ k: 'n', f: 700, f2: 1500, q: .9, a: .015, d: .1, g: .02 }, { k: 't', f: 400, f2: 520, at: .05, a: .004, d: .08, g: .035 }],
        copy: [{ k: 't', f: 240, f2: 140, a: .002, d: .055, g: .08 }, { k: 'n', f: 700, q: .8, a: .002, d: .03, g: .05 }],
        notify: [{ k: 't', f: 660, a: .004, d: .4, g: .03, h: [[1.5, .4]] }],
        success: arp(['G4', 'D5'], .06, { k: 't', a: .006, d: .35, g: .035 }),
        error: [{ k: 't', f: 200, w: 'triangle', lp: 900, a: .002, d: .09, g: .06 }, { k: 't', f: 190, w: 'triangle', lp: 900, at: .1, a: .002, d: .1, g: .055 }],
        delete: [{ k: 'n', f: 700, q: .9, a: .003, d: .03, g: .17 }, { k: 'n', f: 650, q: .9, at: .04, a: .003, d: .03, g: .15 }, { k: 'n', f: 760, q: .9, at: .08, a: .003, d: .04, g: .18 }],
        loaded: [{ k: 't', f: 523, a: .005, d: .25, g: .055 }]
      }
    },

    // 8) Oyunsu / pop — jöle pop, kısa fanfar; neşeli ama tiz değil
    pop: {
      ad: 'Oyunsu pop', tavan: 4200, seviye: 0.85, oynama: 0.03, yanki: { sure: 0.3, karisim: 0.06 },
      olaylar: {
        tap: [{ k: 't', f: 300, f2: 700, a: .002, d: .06, g: .06 }],
        hover: [{ k: 't', f: 500, f2: 800, a: .003, d: .025, g: .015 }],
        select: [{ k: 't', f: 400, f2: 900, a: .002, d: .06, g: .06 }],
        toggleOn: [{ k: 't', f: 350, f2: 700, a: .002, d: .05, g: .055 }, { k: 't', f: 500, f2: 1000, at: .05, a: .002, d: .05, g: .045 }],
        toggleOff: [{ k: 't', f: 800, f2: 350, a: .002, d: .07, g: .055 }],
        open: [{ k: 't', f: 200, f2: 520, a: .004, d: .18, g: .06 }],
        close: [{ k: 't', f: 520, f2: 200, a: .004, d: .14, g: .055 }],
        send: [{ k: 't', f: 300, f2: 1100, a: .004, d: .12, g: .05 }],
        copy: [{ k: 't', f: 600, f2: 1000, a: .002, d: .045, g: .045 }, { k: 't', f: 700, f2: 1200, at: .05, a: .002, d: .045, g: .04 }],
        notify: arp(['G5', 'B5'], .07, { k: 't', w: 'triangle', lp: 2600, a: .003, d: .14, g: .05 }),
        success: arp(['G5', 'B5', 'D6', 'G6'], .055, { k: 't', w: 'triangle', lp: 2600, a: .003, d: .22, g: .045 }),
        error: [{ k: 't', f: 300, f2: 210, w: 'triangle', lp: 1200, a: .003, d: .2, g: .07 }],
        delete: [{ k: 't', f: 600, f2: 150, a: .002, d: .12, g: .06 }, { k: 'n', f: 800, q: .7, a: .002, d: .05, g: .018 }],
        loaded: arp(['B5', 'D6'], .06, { k: 't', w: 'triangle', lp: 2600, a: .003, d: .15, g: .045 })
      }
    }
  };

  const OLAYLAR = ['tap', 'hover', 'select', 'toggleOn', 'toggleOff', 'open', 'close', 'send', 'copy', 'notify', 'success', 'error', 'delete', 'loaded'];
  const HIZ_SINIRI = { hover: 70 }; // ms; diğerleri 35 ms

  // ---- Durum ----
  const oku = (a) => { try { return localStorage.getItem(a); } catch (e) { return null; } };
  const yaz = (a, d) => { try { localStorage.setItem(a, d); } catch (e) { /* gizli mod */ } };
  const durum = {
    acik: oku('slawn-sound') === 'on',
    tema: null,
    hacim: 1
  };
  const temaAdi = () => durum.tema || (typeof document !== 'undefined' && document.documentElement.dataset.soundTheme) || 'minimal';

  // ---- Ses yapı taşları ----
  const pembeler = new WeakMap();
  function pembe(c) {
    if (pembeler.has(c)) return pembeler.get(c);
    const n = c.sampleRate;
    const b = c.createBuffer(1, n, c.sampleRate);
    const d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
    pembeler.set(c, b);
    return b;
  }
  function yankiTamponu(c, sure) {
    const n = Math.floor(c.sampleRate * sure);
    const b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = b.getChannelData(k);
      let onceki = 0;
      for (let i = 0; i < n; i++) {
        onceki = onceki * 0.6 + (Math.random() * 2 - 1) * 0.4; // yumuşatılmış gürültü: tiz kuyruk yok
        d[i] = onceki * Math.pow(1 - i / n, 3);
      }
    }
    return b;
  }

  function zarf(g, t, tepe, a, d) {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(tepe, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function suz(c, tip, f, q) {
    const s = c.createBiquadFilter();
    s.type = tip; s.frequency.value = f; s.Q.value = q;
    return s;
  }

  function ton(c, out, v, t) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = v.w || 'sine';
    o.frequency.setValueAtTime(v.f, t);
    if (v.f2) o.frequency.exponentialRampToValueAtTime(v.f2, t + v.a + v.d * 0.7);
    if (v.det) o.detune.value = v.det;
    o.connect(g);
    if (v.lp) { const l = suz(c, 'lowpass', v.lp, 0.5); g.connect(l); l.connect(out); } else g.connect(out);
    zarf(g, t, v.g, v.a, v.d);
    o.start(t); o.stop(t + v.a + v.d + 0.05);
  }
  function gurultu(c, out, v, t) {
    const s = c.createBufferSource(); s.buffer = pembe(c);
    const f = suz(c, 'bandpass', v.f, v.q == null ? 1 : v.q);
    if (v.f2) f.frequency.exponentialRampToValueAtTime(v.f2, t + v.a + v.d);
    const g = c.createGain();
    s.connect(f); f.connect(g); g.connect(out);
    zarf(g, t, v.g, v.a, v.d);
    s.start(t, Math.random() * 0.5); s.stop(t + v.a + v.d + 0.05);
  }
  function can(c, out, v, t) {
    const tas = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    tas.frequency.value = v.f;
    if (v.det) tas.detune.value = v.det;
    mod.frequency.value = v.f * (v.r || 2);
    const derinlik = v.f * (v.i == null ? 1 : v.i);
    mg.gain.setValueAtTime(derinlik, t);
    mg.gain.exponentialRampToValueAtTime(derinlik * 0.02 + 0.01, t + v.a + v.d * 0.6); // parlaklık önce söner
    mod.connect(mg); mg.connect(tas.frequency);
    tas.connect(g); g.connect(out);
    zarf(g, t, v.g, v.a, v.d);
    tas.start(t); mod.start(t);
    tas.stop(t + v.a + v.d + 0.05); mod.stop(t + v.a + v.d + 0.05);
  }
  function tel(c, out, v, t) {
    const o = c.createOscillator(), l = suz(c, 'lowpass', v.f * (v.parlak || 6), 0.7), g = c.createGain();
    o.type = 'triangle';
    o.frequency.value = v.f;
    l.frequency.setValueAtTime(v.f * (v.parlak || 6), t);
    l.frequency.exponentialRampToValueAtTime(v.f * 1.1, t + v.d * 0.5);
    o.connect(l); l.connect(g); g.connect(out);
    zarf(g, t, v.g, v.a, v.d);
    o.start(t); o.stop(t + v.a + v.d + 0.05);
  }
  const YAPICI = { t: ton, n: gurultu, fm: can, p: tel };

  // Tanımı somut seslere çevirir: notalar Hz olur, perde oynaması uygulanır, harmonikler ayrı ses olur.
  function coz(tanim, oynama) {
    const sesler = [];
    for (const v0 of tanim) {
      const v = Object.assign({ a: 0.004, d: 0.12, g: 0.05, at: 0 }, v0);
      v.a = Math.max(v.a, 0.002); // çıt yok
      v.f = hz(v.f) * oynama;
      if (v.f2) v.f2 = hz(v.f2) * oynama;
      sesler.push(v);
      if (v.h) for (const [oran, kaz] of v.h) {
        sesler.push(Object.assign({}, v, { h: null, f: v.f * oran, f2: v.f2 ? v.f2 * oran : null, g: v.g * kaz, d: v.d * 0.7 }));
      }
    }
    return sesler;
  }
  const bitis = (sesler) => Math.max(...sesler.map((v) => v.at + v.a + v.d));

  // Güvenlik zinciri: giriş → tavan → raf → sınırlayıcı → hedef; yankı paralel ve aynı tavandan geçer.
  function zincir(c, tema, hedef, ekHP) {
    const giris = c.createGain();
    giris.gain.value = tema.seviye;
    const tavan = suz(c, 'lowpass', tema.tavan, 0.6);
    const raf = c.createBiquadFilter();
    raf.type = 'highshelf'; raf.frequency.value = 3200; raf.gain.value = -4;
    const sinir = c.createDynamicsCompressor();
    sinir.threshold.value = -18; sinir.knee.value = 8; sinir.ratio.value = 8;
    sinir.attack.value = 0.003; sinir.release.value = 0.15;
    giris.connect(tavan); tavan.connect(raf); raf.connect(sinir);
    if (ekHP) { const hp = suz(c, 'highpass', ekHP, 0.707); sinir.connect(hp); hp.connect(hedef); } else sinir.connect(hedef);
    if (tema.yanki) {
      const y = c.createConvolver(); y.buffer = yankiTamponu(c, tema.yanki.sure);
      const islak = c.createGain(); islak.gain.value = tema.yanki.karisim;
      giris.connect(y); y.connect(islak); islak.connect(tavan);
    }
    return giris;
  }

  function sesle(c, giris, tema, olay, t0, sabit) {
    const tanim = tema.olaylar[olay];
    if (!tanim) return 0;
    const oynama = sabit ? 1 : 1 + (Math.random() * 2 - 1) * (tema.oynama || 0);
    const sesler = coz(tanim, oynama);
    for (const v of sesler) YAPICI[v.k](c, giris, v, t0 + v.at);
    return bitis(sesler);
  }

  // ---- Gerçek zamanlı çalma ----
  let ctx = null, ana = null, zincirler = {};
  function baglam() {
    const Ctx = kok.AudioContext || kok.webkitAudioContext;
    if (!Ctx) return null;
    if (!ctx) {
      ctx = new Ctx({ latencyHint: 'interactive' });
      ana = ctx.createGain(); ana.gain.value = durum.hacim; ana.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const son = {};
  function play(olay, secenek) {
    secenek = secenek || {};
    if (!durum.acik && !secenek.force) return false;
    if (typeof document !== 'undefined' && document.hidden) return false;
    const ad = secenek.theme || temaAdi();
    const tema = TEMALAR[ad];
    if (!tema || !tema.olaylar[olay]) return false;
    const simdi = Date.now();
    if (simdi - (son[olay] || 0) < (HIZ_SINIRI[olay] || 35)) return false;
    son[olay] = simdi;
    const c = baglam();
    if (!c) return false;
    if (!zincirler[ad]) zincirler[ad] = zincir(c, tema, ana);
    sesle(c, zincirler[ad], tema, olay, c.currentTime + 0.005, false);
    return true;
  }

  // ---- Çevrimdışı çizim: ölçüm ve test için (çalmaz, AudioBuffer döner) ----
  function render(ad, olay, secenek) {
    secenek = secenek || {};
    const tema = TEMALAR[ad];
    if (!tema || !tema.olaylar[olay]) return Promise.reject(new Error('slawn-sound: ' + ad + '/' + olay + ' yok'));
    const sr = 44100;
    const sure = bitis(coz(tema.olaylar[olay], 1)) + (tema.yanki ? tema.yanki.sure : 0) + 0.15;
    const c = new (kok.OfflineAudioContext || kok.webkitOfflineAudioContext)(1, Math.ceil(sure * sr), sr);
    const giris = zincir(c, tema, c.destination, secenek.highpass);
    sesle(c, giris, tema, olay, 0.01, true);
    return c.startRendering();
  }

  // ---- Bildirimsel bağlama: data-slawn-sound / data-slawn-sound-hover ----
  function bagla() {
    if (typeof document === 'undefined') return;
    document.addEventListener('click', (e) => {
      const el = e.target.closest && e.target.closest('[data-slawn-sound]');
      if (!el || el.disabled) return;
      let olay = el.dataset.slawnSound;
      if (olay === 'toggle') {
        const acik = el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-checked') === 'true' || el.checked === true;
        olay = acik ? 'toggleOn' : 'toggleOff';
      }
      play(olay);
    });
    if (kok.matchMedia && kok.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('pointerover', (e) => {
        const el = e.target.closest && e.target.closest('[data-slawn-sound-hover]');
        if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
        play(el.dataset.slawnSoundHover || 'hover');
      });
    }
  }

  const SlawnSound = {
    version: '1.0.0',
    themes: TEMALAR,
    events: OLAYLAR,
    play,
    render,
    enable(acik) { durum.acik = !!acik; yaz('slawn-sound', acik ? 'on' : 'off'); if (acik) baglam(); return durum.acik; },
    isEnabled: () => durum.acik,
    setTheme(ad) { if (!TEMALAR[ad]) throw new Error('slawn-sound: tema yok: ' + ad); durum.tema = ad; },
    getTheme: temaAdi,
    setVolume(h) { durum.hacim = Math.max(0, Math.min(1, h)); if (ana) ana.gain.value = durum.hacim; },
    note: hz,
    arp
  };
  kok.SlawnSound = SlawnSound;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bagla); else bagla();
  }
})(typeof window !== 'undefined' ? window : globalThis);
