// Read-only DOM & layout health audit snippet for browser / CDP evaluation.
// Produces CANDIDATES only — confirm visually with a screenshot before reporting as bugs.
// Filters out intentional off-screen closed drawers, horizontal scroll containers,
// and links/buttons whose accessible name comes from an inner <img alt="..."> or aria-labelledby.
// Target-size threshold: 24px at all widths (WCAG 2.5.8), 44px at <=480px.
// Text clipping also catches elements cut by an ancestor's overflow: hidden/clip.
// Contrast against image/gradient backgrounds is reported as manual, not as a risk.
(() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const overflowX = Math.max(0, document.documentElement.scrollWidth - vw);

  function isInsideScrollableX(el) {
    let cur = el.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      const ox = getComputedStyle(cur).overflowX;
      if ((ox === 'auto' || ox === 'scroll') && cur.scrollWidth > cur.clientWidth + 2) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isVisuallyHidden(el) {
    let cur = el;
    while (cur && cur !== document.documentElement) {
      if (cur.getAttribute && cur.getAttribute('aria-hidden') === 'true') return true;
      const st = getComputedStyle(cur);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) return true;
      if (cur.hasAttribute && (cur.hasAttribute('inert') || (cur.tagName === 'DIALOG' && !cur.open))) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function hasHiddenAncestor(el) {
    let cur = el.parentElement;
    while (cur && cur !== document.documentElement) {
      const st = getComputedStyle(cur);
      if (st.display === 'none' || st.visibility === 'hidden') return true;
      if (cur.hasAttribute && (cur.hasAttribute('hidden') || cur.hasAttribute('inert') || (cur.tagName === 'DIALOG' && !cur.open))) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function parseRgba(str) {
    const m = (str || '').match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
    if (!m) return null;
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
  }

  function relLum({ r, g, b }) {
    const c = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function contrastRatio(c1, c2) {
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function effectiveBg(el) {
    let cur = el;
    while (cur && cur !== document.documentElement) {
      const st = getComputedStyle(cur);
      if (st.backgroundImage && st.backgroundImage !== 'none') {
        return { color: null, image: true };
      }
      const bg = parseRgba(st.backgroundColor);
      if (bg && bg.a >= 0.45) return { color: bg, image: false };
      cur = cur.parentElement;
    }
    return {
      color: parseRgba(getComputedStyle(document.documentElement).backgroundColor) ||
        parseRgba(getComputedStyle(document.body).backgroundColor) ||
        { r: 255, g: 255, b: 255, a: 1 },
      image: false
    };
  }

  function getAccessibleName(el) {
    const labelledBy = el.getAttribute('aria-labelledby');
    if (labelledBy) {
      const text = labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' ').trim();
      if (text) return text;
    }
    const direct = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || '').trim();
    if (direct) return direct;
    const imgAlt = [...el.querySelectorAll('img[alt]')].map((i) => (i.getAttribute('alt') || '').trim()).find(Boolean);
    if (imgAlt) return imgAlt;
    const svgTitle = el.querySelector('svg title')?.textContent?.trim();
    return svgTitle || '';
  }

  const overflowing = overflowX > 2
    ? [...document.querySelectorAll('*')]
        .filter((el) => {
          if (isVisuallyHidden(el) || isInsideScrollableX(el)) return false;
          const r = el.getBoundingClientRect();
          if (r.right <= 0) return false;
          return r.width > 0 && r.height > 0 && (r.right > vw + 2 || r.left < -2);
        })
        .slice(0, 10)
        .map((el) => ({
          tag: el.tagName,
          cls: (el.className || '').toString().slice(0, 60),
          right: Math.round(el.getBoundingClientRect().right),
          vw
        }))
    : [];

  const brokenImages = [...document.querySelectorAll('img')]
    .filter((img) => !isVisuallyHidden(img) && img.complete && img.naturalWidth === 0)
    .map((img) => img.src || img.getAttribute('alt') || '(no src)');

  const unnamedInteractive = [...document.querySelectorAll('button, a, [role="button"]')]
    .filter((el) => {
      if (isVisuallyHidden(el)) return false;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      return !getAccessibleName(el);
    })
    .slice(0, 10)
    .map((el) => el.outerHTML.slice(0, 120));

  const minTarget = vw <= 480 ? 44 : 24;
  const targetSelector = vw <= 480
    ? 'button, a, input, select, textarea, [role="button"], [role="link"], [role="switch"], [role="tab"]'
    : 'button, input, select, textarea, [role="button"], [role="switch"], [role="tab"]';
  const smallTargets = [...document.querySelectorAll(targetSelector)]
    .filter((el) => {
      if (isVisuallyHidden(el)) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.width < minTarget || r.height < minTarget);
    })
    .slice(0, 15)
    .map((el) => ({
      label: (getAccessibleName(el) || el.tagName).slice(0, 40),
      w: Math.round(el.getBoundingClientRect().width),
      h: Math.round(el.getBoundingClientRect().height),
      min: minTarget
    }));

  const leakedSwitchDetails = [...document.querySelectorAll('.switch input[type="checkbox"], [role="switch"] input[type="checkbox"]')]
    .filter((el) => {
      const st = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return st.opacity !== '0' && r.width > 2 && r.height > 2;
    })
    .slice(0, 10)
    .map((el) => ({
      id: el.id || null,
      cls: (el.className || '').toString().slice(0, 48),
      w: Math.round(el.getBoundingClientRect().width),
      h: Math.round(el.getBoundingClientRect().height)
    }));
  const leakedSwitchCheckboxes = leakedSwitchDetails.length;

  // 1. Scroll-reveal elements stuck at opacity: 0 inside or above the current viewport
  const stuckRevealCandidates = [...document.querySelectorAll('section, article, main > div, [class*="reveal"], [class*="belir"], [data-reveal]')]
    .filter((el) => {
      if (el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true' || hasHiddenAncestor(el)) return false;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) !== 0) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 40 && r.height >= 24 && r.top < vh - 12;
    })
    .slice(0, 10)
    .map((el) => ({
      tag: el.tagName,
      cls: (el.className || '').toString().slice(0, 60),
      top: Math.round(el.getBoundingClientRect().top),
      text: (el.textContent || '').trim().slice(0, 50)
    }));

  // 2. Sticky/fixed top header low-contrast text vs effective backdrop
  const stickyHeaderContrastRisk = [];
  const headerContrastManual = [];
  for (const hdr of document.querySelectorAll('header, nav, [role="banner"]')) {
    if (isVisuallyHidden(hdr)) continue;
    const st = getComputedStyle(hdr);
    if (st.position !== 'fixed' && st.position !== 'sticky') continue;
    const r = hdr.getBoundingClientRect();
    if (r.top > 8 || r.height < 32 || r.height > 160 || r.width < vw * 0.5) continue;
    const bgInfo = effectiveBg(hdr);
    if (bgInfo.image || !bgInfo.color) {
      headerContrastManual.push({ header: (hdr.className || hdr.tagName).toString().slice(0, 40), reason: 'görselli/gradyan zemin — elle ölç' });
      continue;
    }
    const bg = bgInfo.color;
    const links = [...hdr.querySelectorAll('a, button')].filter((el) => !isVisuallyHidden(el) && el.getBoundingClientRect().width > 0);
    for (const lnk of links.slice(0, 6)) {
      const fg = parseRgba(getComputedStyle(lnk).color);
      if (!fg) continue;
      const ratio = contrastRatio(fg, bg);
      if (ratio < 3.0) {
        stickyHeaderContrastRisk.push({
          text: (getAccessibleName(lnk) || lnk.tagName).slice(0, 32),
          ratio: Number(ratio.toFixed(2))
        });
      }
    }
  }

  // 3. Decorative/background images or SVGs overlapping headings or controls
  const contentBoxes = [...document.querySelectorAll('h1, h2, h3, button, a')]
    .filter((el) => !isVisuallyHidden(el))
    .map((el) => ({ el, r: el.getBoundingClientRect(), z: Number(getComputedStyle(el).zIndex) || 0 }))
    .filter(({ r }) => r.width > 12 && r.height > 12 && r.bottom > 0 && r.top < vh);

  const decorativeOverlapCandidates = [...document.querySelectorAll('img[aria-hidden="true"], svg[aria-hidden="true"], [class*="nesne"], [class*="decor"]')]
    .filter((el) => {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) <= 0.35) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 32 && r.height >= 32 && r.bottom > 0 && r.top < vh;
    })
    .flatMap((el) => {
      const er = el.getBoundingClientRect();
      const ez = Number(getComputedStyle(el).zIndex) || 0;
      const hit = contentBoxes.find(({ el: target, r: tr, z: tz }) => {
        if (el.contains(target) || target.contains(el)) return false;
        const ix = Math.max(0, Math.min(er.right, tr.right) - Math.max(er.left, tr.left));
        const iy = Math.max(0, Math.min(er.bottom, tr.bottom) - Math.max(er.top, tr.top));
        return ix * iy > 120 && ez >= tz;
      });
      return hit ? [{
        decor: (el.className || el.tagName).toString().slice(0, 48),
        opacity: Number(Number(getComputedStyle(el).opacity).toFixed(2)),
        overlaps: (getAccessibleName(hit.el) || hit.el.textContent || hit.el.tagName).trim().slice(0, 40)
      }] : [];
    })
    .slice(0, 8);

  // 4. Clickable non-interactive elements lacking keyboard access
  const nonKeyboardClickables = [...document.querySelectorAll('div, span, li, p')]
    .filter((el) => {
      if (isVisuallyHidden(el)) return false;
      const st = getComputedStyle(el);
      if (st.cursor !== 'pointer' && !el.hasAttribute('onclick')) return false;
      if (el.hasAttribute('tabindex') || el.getAttribute('role') === 'button' || el.getAttribute('role') === 'link') return false;
      if (el.closest('a, button, label, [role="button"], [tabindex]')) return false;
      if (el.querySelector('a, button, input, select, [role="button"]')) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 16 && r.height >= 16;
    })
    .slice(0, 10)
    .map((el) => ({
      tag: el.tagName,
      cls: (el.className || '').toString().slice(0, 48),
      text: (el.textContent || '').trim().slice(0, 40)
    }));

  // 5. Visual token drift (too many distinct font stacks or border-radius values)
  const fontSet = new Set();
  const radiusSet = new Set();
  for (const el of document.querySelectorAll('h1, h2, h3, p, a, button, input, section, article')) {
    if (isVisuallyHidden(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 16 || r.height < 12) continue;
    const st = getComputedStyle(el);
    const primaryFont = (st.fontFamily || '').split(',')[0].replace(/['"]/g, '').trim();
    if (primaryFont) fontSet.add(primaryFont);
    if (el.matches('a, button, input, section, article')) {
      const br = st.borderRadius;
      if (br && br !== '0px' && !br.includes('50%')) radiusSet.add(br);
    }
  }
  const tokenDrift = {
    fontFamiliesCount: fontSet.size,
    fontFamilies: [...fontSet].slice(0, 8),
    borderRadiiCount: radiusSet.size,
    borderRadii: [...radiusSet].slice(0, 10),
    warning: fontSet.size > 3 || radiusSet.size > 4
  };

  // 6. Fixed/sticky top header overlapping main headings or hero controls
  const headerOverlapCandidates = [];
  const seenOverlaps = new Set();
  for (const hdr of document.querySelectorAll('header, nav, [role="banner"]')) {
    if (isVisuallyHidden(hdr)) continue;
    const st = getComputedStyle(hdr);
    if (st.position !== 'fixed' && st.position !== 'sticky') continue;
    const hr = hdr.getBoundingClientRect();
    if (hr.top > 8 || hr.height < 28 || hr.width < vw * 0.5) continue;
    for (const target of document.querySelectorAll('main h1, main h2, main a, main button')) {
      if (hdr.contains(target) || isVisuallyHidden(target)) continue;
      const tr = target.getBoundingClientRect();
      if (tr.width < 12 || tr.height < 12) continue;
      if (tr.top < hr.bottom - 2 && tr.bottom > hr.top) {
        const name = (getAccessibleName(target) || target.textContent || target.tagName).trim().slice(0, 40);
        const key = `${name}|${Math.round(tr.top)}`;
        if (seenOverlaps.has(key)) continue;
        seenOverlaps.add(key);
        headerOverlapCandidates.push({
          headerBottom: Math.round(hr.bottom),
          targetTop: Math.round(tr.top),
          target: name
        });
      }
    }
  }

  // 7. Horizontal/vertical text clipping on controls, tabs, and headings
  //    Includes text cut by an ancestor's overflow: hidden/clip (the common
  //    "kırpılan başlık" case), not just the element's own box.
  const textClipCandidates = [];
  for (const el of document.querySelectorAll('h1, h2, h3, a, button, [role="tab"]')) {
    if (isVisuallyHidden(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 14 || r.bottom < 0) continue;
    const st = getComputedStyle(el);
    const ownClip = (st.overflowX !== 'visible' || st.overflowY !== 'visible')
      && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 3);
    if (ownClip) {
      textClipCandidates.push({
        tag: el.tagName,
        text: (el.textContent || '').trim().slice(0, 40),
        via: 'kendi kutusu',
        overflowW: Math.max(0, el.scrollWidth - el.clientWidth),
        overflowH: Math.max(0, el.scrollHeight - el.clientHeight)
      });
    } else {
      let cur = el.parentElement;
      while (cur && cur !== document.body) {
        const cs = getComputedStyle(cur);
        const clipsX = cs.overflowX === 'hidden' || cs.overflowX === 'clip';
        const clipsY = cs.overflowY === 'hidden' || cs.overflowY === 'clip';
        if (clipsX || clipsY) {
          const cr = cur.getBoundingClientRect();
          const contentRight = r.left - (cur.scrollLeft || 0) + Math.max(el.scrollWidth, el.clientWidth);
          const contentBottom = r.top - (cur.scrollTop || 0) + Math.max(el.scrollHeight, el.clientHeight);
          const cutX = clipsX && (contentRight > cr.right + 2 || r.left < cr.left - 2);
          const cutY = clipsY && (contentBottom > cr.bottom + 2 || r.top < cr.top - 2);
          if (cutX || cutY) {
            textClipCandidates.push({
              tag: el.tagName,
              text: (el.textContent || '').trim().slice(0, 40),
              via: 'ebeveyn taşması',
              clippedBy: (cur.className || cur.tagName).toString().slice(0, 40)
            });
            break;
          }
        }
        cur = cur.parentElement;
      }
    }
    if (textClipCandidates.length >= 10) break;
  }

  // 8. Above-the-fold density (interactive controls + badges inside initial viewport)
  const aboveFoldControls = [...document.querySelectorAll('a, button, input, select')]
    .filter((el) => {
      if (isVisuallyHidden(el)) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 16 && r.height >= 16 && r.top >= 0 && r.bottom <= vh + 12;
    }).length;
  const aboveTheFoldDensity = {
    interactiveCount: aboveFoldControls,
    highDensityWarning: aboveFoldControls > 14
  };

  return {
    note: 'Candidates only — verify visually via screenshot before reporting.',
    url: location.href,
    viewport: `${vw}x${vh}`,
    overflowX,
    overflowing,
    brokenImages,
    unnamedInteractiveCount: unnamedInteractive.length,
    unnamedInteractive,
    smallTargetsCount: smallTargets.length,
    smallTargets,
    smallTargetThreshold: minTarget,
    leakedSwitchCheckboxes,
    leakedSwitchDetails,
    stuckRevealCount: stuckRevealCandidates.length,
    stuckRevealCandidates,
    stickyHeaderContrastRisk,
    headerContrastManual,
    decorativeOverlapCandidates,
    nonKeyboardClickablesCount: nonKeyboardClickables.length,
    nonKeyboardClickables,
    tokenDrift,
    headerOverlapCandidates: headerOverlapCandidates.slice(0, 6),
    textClipCandidates,
    aboveTheFoldDensity
  };
})();
