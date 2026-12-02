/*!
 * Slawn SVG v1.0.0 — Zero-Dependency UI Icons, Micro-Textures & Vector Craft Kit
 * Part of slawn-design (https://github.com/muhammeddolan-sketch/slawn-design)
 * MIT License — CSP-friendly (inline DOM SVG, no data: URI required, unique <defs> IDs)
 */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let uidCounter = 0;

  function uid(prefix) {
    uidCounter += 1;
    return `${prefix || 'ssvg'}-${uidCounter}`;
  }

  function svgEl(tag, attrs, children) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) el.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (const c of children) {
        if (c) el.appendChild(c);
      }
    }
    return el;
  }

  /**
   * Safe visibility toggle for SVGElement (avoids the native SVGElement.hidden DOM trap).
   */
  function setHidden(el, hidden) {
    if (!el) return;
    el.toggleAttribute('hidden', Boolean(hidden));
  }

  /**
   * 24x24 optical grid icon paths — unified 1.75px stroke, round caps & joins, currentColor.
   */
  const ICONS = {
    play: [['polygon', { points: '7 5 19 12 7 19 7 5' }]],
    pause: [
      ['rect', { x: 6, y: 5, width: 4, height: 14, rx: 1 }],
      ['rect', { x: 14, y: 5, width: 4, height: 14, rx: 1 }]
    ],
    close: [
      ['line', { x1: 18, y1: 6, x2: 6, y2: 18 }],
      ['line', { x1: 6, y1: 6, x2: 18, y2: 18 }]
    ],
    plus: [
      ['line', { x1: 12, y1: 5, x2: 12, y2: 19 }],
      ['line', { x1: 5, y1: 12, x2: 19, y2: 12 }]
    ],
    minus: [['line', { x1: 5, y1: 12, x2: 19, y2: 12 }]],
    check: [['polyline', { points: '5 13 9.5 17.5 19 7.5' }]],
    search: [
      ['circle', { cx: 11, cy: 11, r: 7 }],
      ['line', { x1: 20, y1: 20, x2: 16.2, y2: 16.2 }]
    ],
    filter: [
      ['line', { x1: 4, y1: 6, x2: 20, y2: 6 }],
      ['line', { x1: 7, y1: 12, x2: 17, y2: 12 }],
      ['line', { x1: 10, y1: 18, x2: 14, y2: 18 }]
    ],
    settings: [
      ['circle', { cx: 12, cy: 12, r: 3 }],
      ['path', { d: 'M19.4 15a1.7 1.7 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.82-.33 1.7 1.7 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.08-1.51 1.7 1.7 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .33-1.82 1.7 1.7 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.51-1.08 1.7 1.7 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.82.33H9a1.7 1.7 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z' }]
    ],
    'chevron-left': [['polyline', { points: '15 18 9 12 15 6' }]],
    'chevron-right': [['polyline', { points: '9 18 15 12 9 6' }]],
    'chevron-down': [['polyline', { points: '6 9 12 15 18 9' }]],
    'arrow-right': [
      ['line', { x1: 5, y1: 12, x2: 19, y2: 12 }],
      ['polyline', { points: '13 6 19 12 13 18' }]
    ],
    sun: [
      ['circle', { cx: 12, cy: 12, r: 4 }],
      ['path', { d: 'M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' }]
    ],
    moon: [['path', { d: 'M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.7 6.7 0 0 0 9.7 9.7z' }]],
    volume: [
      ['polygon', { points: '11 5 6 9 3 9 3 15 6 15 11 19 11 5' }],
      ['path', { d: 'M15.5 8.5a5 5 0 0 1 0 7' }],
      ['path', { d: 'M18.5 5.8a8.8 8.8 0 0 1 0 12.4' }]
    ],
    mute: [
      ['polygon', { points: '11 5 6 9 3 9 3 15 6 15 11 19 11 5' }],
      ['line', { x1: 21, y1: 9, x2: 15, y2: 15 }],
      ['line', { x1: 15, y1: 9, x2: 21, y2: 15 }]
    ],
    download: [
      ['path', { d: 'M20 15v3.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V15' }],
      ['polyline', { points: '7.5 10.5 12 15 16.5 10.5' }],
      ['line', { x1: 12, y1: 15, x2: 12, y2: 4 }]
    ],
    upload: [
      ['path', { d: 'M20 15v3.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V15' }],
      ['polyline', { points: '16.5 8.5 12 4 7.5 8.5' }],
      ['line', { x1: 12, y1: 4, x2: 12, y2: 15 }]
    ],
    edit: [
      ['path', { d: 'M12 20h8' }],
      ['path', { d: 'M16.5 3.8a2.1 2.1 0 0 1 3 3L7.5 18.8l-4 1 1-4z' }]
    ],
    trash: [
      ['polyline', { points: '4 7 20 7' }],
      ['path', { d: 'M18.5 7l-.8 11.4a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8L5.5 7' }],
      ['path', { d: 'M9 7V4.8A1.3 1.3 0 0 1 10.3 3.5h3.4A1.3 1.3 0 0 1 15 4.8V7' }]
    ],
    refresh: [
      ['path', { d: 'M20 11a8 8 0 1 0 2 5.3' }],
      ['polyline', { points: '20 4 20 11 13 11' }]
    ],
    external: [
      ['path', { d: 'M18 13v5.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2H11' }],
      ['polyline', { points: '15 3.5 20.5 3.5 20.5 9' }],
      ['line', { x1: 10, y1: 14, x2: 20.5, y2: 3.5 }]
    ],
    heart: [['path', { d: 'M19.5 12.6L12 20l-7.5-7.4a4.9 4.9 0 0 1 6.9-6.9L12 6.3l.6-.6a4.9 4.9 0 0 1 6.9 6.9z' }]],
    bell: [
      ['path', { d: 'M18 9a6 6 0 0 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9z' }],
      ['path', { d: 'M10.3 20a2 2 0 0 0 3.4 0' }]
    ]
  };

  /**
   * Create a crisp 24x24 optical-grid inline SVG icon.
   */
  function icon(name, opts) {
    const o = Object.assign({ size: 18, stroke: 1.75, cls: '', label: '' }, opts);
    const shapes = ICONS[name];
    if (!shapes) {
      throw new Error(`SlawnSVG: unknown icon "${name}"`);
    }
    const attrs = {
      viewBox: '0 0 24 24',
      width: o.size,
      height: o.size,
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': o.stroke,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      focusable: 'false'
    };
    if (o.cls) attrs.class = o.cls;
    if (o.label) {
      attrs.role = 'img';
      attrs['aria-label'] = o.label;
    } else {
      attrs['aria-hidden'] = 'true';
    }
    return svgEl('svg', attrs, shapes.map(([t, a]) => svgEl(t, a)));
  }

  /**
   * Create a CSP-safe inline SVG micro-texture overlay (no data: URI needed).
   * Types: 'paper-grain' | 'dot-matrix' | 'blueprint-grid' | 'diagonal-hatch'
   */
  function texture(type, opts) {
    const o = Object.assign({ opacity: 0.045, scale: 16, color: 'currentColor', cls: '' }, opts);
    const id = uid('tex');
    const svg = svgEl('svg', {
      class: `slawn-svg-texture ${o.cls}`.trim(),
      'aria-hidden': 'true',
      focusable: 'false',
      width: '100%',
      height: '100%'
    });
    svg.style.pointerEvents = 'none';
    svg.style.display = 'block';

    const defs = svgEl('defs');
    if (type === 'paper-grain') {
      const filt = svgEl('filter', { id }, [
        svgEl('feTurbulence', {
          type: 'fractalNoise',
          baseFrequency: '0.82',
          numOctaves: '3',
          stitchTiles: 'stitch'
        }),
        svgEl('feColorMatrix', { type: 'saturate', values: '0' })
      ]);
      defs.appendChild(filt);
      svg.appendChild(defs);
      svg.appendChild(svgEl('rect', { width: '100%', height: '100%', filter: `url(#${id})`, opacity: o.opacity }));
      return svg;
    }

    const s = Math.max(6, Number(o.scale) || 16);
    const pat = svgEl('pattern', { id, width: s, height: s, patternUnits: 'userSpaceOnUse' });
    if (type === 'dot-matrix') {
      pat.appendChild(svgEl('circle', { cx: s / 2, cy: s / 2, r: 0.9, fill: o.color, opacity: o.opacity * 4 }));
    } else if (type === 'blueprint-grid') {
      pat.appendChild(svgEl('path', {
        d: `M ${s} 0 L 0 0 0 ${s}`,
        fill: 'none',
        stroke: o.color,
        'stroke-width': 0.75,
        opacity: o.opacity * 2.5
      }));
    } else if (type === 'diagonal-hatch') {
      pat.appendChild(svgEl('path', {
        d: `M -2 2 l 4 -4 M 0 ${s} l ${s} -${s} M ${s - 2} ${s + 2} l 4 -4`,
        fill: 'none',
        stroke: o.color,
        'stroke-width': 0.75,
        opacity: o.opacity * 2.5
      }));
    } else {
      throw new Error(`SlawnSVG: unknown texture "${type}"`);
    }
    defs.appendChild(pat);
    svg.appendChild(defs);
    svg.appendChild(svgEl('rect', { width: '100%', height: '100%', fill: `url(#${id})` }));
    return svg;
  }

  /**
   * Create a clean editorial SVG donut / ring chart.
   * segments: [{ label, value, color }]
   */
  function donut(segments, opts) {
    const o = Object.assign({
      size: 180,
      strokeWidth: 14,
      gap: 2,
      trackColor: 'rgba(128,128,128,0.14)',
      onSelect: null
    }, opts);
    const half = o.size / 2;
    const radius = half - o.strokeWidth;
    const circ = 2 * Math.PI * radius;
    const total = segments.reduce((sum, s) => sum + Math.max(0, Number(s.value) || 0), 0);

    const svg = svgEl('svg', {
      viewBox: `0 0 ${o.size} ${o.size}`,
      width: o.size,
      height: o.size,
      class: 'slawn-svg-donut',
      role: 'img',
      'aria-label': o.label || 'Veri dağılımı'
    });

    svg.appendChild(svgEl('circle', {
      cx: half,
      cy: half,
      r: radius,
      fill: 'none',
      stroke: o.trackColor,
      'stroke-width': o.strokeWidth
    }));

    const group = svgEl('g', { transform: `rotate(-90 ${half} ${half})` });
    let offset = 0;
    segments.forEach((seg) => {
      const val = Math.max(0, Number(seg.value) || 0);
      if (val <= 0 || total <= 0) return;
      const ratio = val / total;
      const len = Math.max(0, ratio * circ - o.gap);
      const c = svgEl('circle', {
        cx: half,
        cy: half,
        r: radius,
        fill: 'none',
        stroke: seg.color || 'currentColor',
        'stroke-width': o.strokeWidth,
        'stroke-dasharray': `${len} ${circ}`,
        'stroke-dashoffset': -offset,
        'data-label': seg.label || ''
      });
      if (typeof o.onSelect === 'function') {
        c.style.cursor = 'pointer';
        c.addEventListener('click', () => o.onSelect(seg));
      }
      group.appendChild(c);
      offset += ratio * circ;
    });
    svg.appendChild(group);
    return svg;
  }

  /**
   * Declarative auto-mount: <span data-slawn-svg="icon:play" data-size="16"></span>
   */
  function init(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-slawn-svg]').forEach((host) => {
      if (host.dataset.slawnSvgMounted === '1') return;
      const spec = (host.getAttribute('data-slawn-svg') || '').trim();
      const [kind, name] = spec.split(':');
      if (kind === 'icon' && ICONS[name]) {
        const size = Number(host.getAttribute('data-size')) || 18;
        const stroke = Number(host.getAttribute('data-stroke')) || 1.75;
        const label = host.getAttribute('data-label') || '';
        host.textContent = '';
        host.appendChild(icon(name, { size, stroke, label }));
        host.dataset.slawnSvgMounted = '1';
      } else if (kind === 'texture' && name) {
        const opacity = Number(host.getAttribute('data-opacity')) || 0.045;
        const scale = Number(host.getAttribute('data-scale')) || 16;
        host.textContent = '';
        host.appendChild(texture(name, { opacity, scale }));
        host.dataset.slawnSvgMounted = '1';
      }
    });
  }

  const api = {
    version: '1.0.0',
    icons: Object.keys(ICONS),
    icon,
    texture,
    donut,
    setHidden,
    uid,
    init
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.SlawnSVG = api;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => init(), { once: true });
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
