/*!
 * Slawn Motion v2.1.0 — Zero-Dependency UI Craft Animation Controller
 * Auto-wires: [data-slawn-indicator], [data-slawn-reveal], [data-slawn-curtain],
 * [data-slawn-magnetic], [data-slawn-spotlight], [data-slawn-tilt],
 * [data-slawn-parallax], [data-slawn-scroll-progress], [data-slawn-text="rotate"].
 * Helpers: flip (shared element / object constancy), morphButton (300ms spinner delay),
 * attachFlingDismiss (velocity sheet dismiss), scramble, openModal / closeModal (interruptible).
 */
(function (global) {
    'use strict';

    const instances = new WeakMap();
    const wired = new WeakSet();
    let revealObserver = null;
    let scrollWired = false;

    function isMotionReduced() {
        const profile = document.documentElement.getAttribute('data-motion');
        if (profile === 'none') return true;
        if (document.documentElement.getAttribute('data-hareket') === 'azalt') return true;
        if (profile === 'spring' || profile === 'snappy' || profile === 'silk' || profile === 'editorial') return false;
        return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    /**
     * 1. Attach a 2D spring sliding indicator to any segmented control, tab bar, vertical nav, or chip list.
     */
    function attachIndicator(hostOrSelector, itemSelector, options) {
        const host = typeof hostOrSelector === 'string'
            ? document.querySelector(hostOrSelector)
            : hostOrSelector;
        if (!host) return null;
        if (instances.has(host)) return instances.get(host);

        const opts = Object.assign({
            activeClass: 'active',
            indicatorClass: '',
            modalSelector: null
        }, options || {});

        host.classList.add('sm-indicator-host');

        let pill = host.querySelector(':scope > .sm-indicator');
        if (!pill) {
            pill = document.createElement('span');
            pill.className = opts.indicatorClass ? `sm-indicator ${opts.indicatorClass}` : 'sm-indicator';
            pill.setAttribute('aria-hidden', 'true');
            host.prepend(pill);
        }

        let initialized = false;
        let lastKey = '';

        function sync(instant) {
            if (!pill.isConnected) host.prepend(pill);
            const active = host.querySelector(`${itemSelector}.${opts.activeClass}`);
            if (!active || active.offsetWidth === 0 || active.offsetHeight === 0) {
                pill.style.opacity = '0';
                return;
            }
            const left = active.offsetLeft;
            const top = active.offsetTop;
            const width = active.offsetWidth;
            const height = active.offsetHeight;
            const key = `${left}:${top}:${width}:${height}`;

            const skipAnim = instant || !initialized || isMotionReduced();
            if (skipAnim) {
                pill.classList.add('sm-no-transition');
                pill.style.opacity = '1';
                pill.style.width = `${width}px`;
                pill.style.height = `${height}px`;
                pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
                void pill.offsetWidth;
                pill.classList.remove('sm-no-transition');
                initialized = true;
                lastKey = key;
                return;
            }

            if (key === lastKey) return;
            lastKey = key;
            pill.style.opacity = '1';
            pill.style.width = `${width}px`;
            pill.style.height = `${height}px`;
            pill.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        }

        const mutObs = new MutationObserver(() => requestAnimationFrame(() => sync(false)));
        mutObs.observe(host, { attributes: true, childList: true, subtree: true, attributeFilter: ['class'] });

        host.addEventListener('click', () => {
            requestAnimationFrame(() => sync(false));
            setTimeout(() => sync(false), 32);
        });

        if (typeof ResizeObserver !== 'undefined') {
            let lastHostW = host.offsetWidth;
            const ro = new ResizeObserver(() => {
                const nowW = host.offsetWidth;
                if (Math.abs(nowW - lastHostW) > 8) {
                    lastHostW = nowW;
                    requestAnimationFrame(() => sync(true));
                }
            });
            ro.observe(host);
        } else {
            global.addEventListener('resize', () => requestAnimationFrame(() => sync(true)));
        }

        if (opts.modalSelector) {
            const modal = document.querySelector(opts.modalSelector);
            if (modal) {
                const mObs = new MutationObserver(() => {
                    requestAnimationFrame(() => {
                        sync(true);
                        setTimeout(() => sync(true), 45);
                    });
                });
                mObs.observe(modal, { attributes: true, attributeFilter: ['class', 'style'] });
            }
        }

        global.addEventListener('load', () => requestAnimationFrame(() => sync(true)));
        requestAnimationFrame(() => sync(true));
        setTimeout(() => sync(true), 120);

        const api = { sync, pill, host };
        instances.set(host, api);
        return api;
    }

    /**
     * 2. Skip-safe Scroll Reveal + Image Curtain + Hero-Text Auto-Wrapper.
     * Never leaves elements stuck at opacity: 0 on fast scroll, End key, or #hash jump.
     */
    function markRevealed(el) {
        if (el.classList.contains('sm-revealed')) return;
        el.classList.add('sm-revealed');
        if (el.getAttribute('data-slawn-reveal') === 'hero-text') {
            setTimeout(() => el.classList.add('sm-settled'), 900);
        }
    }

    function revealPassed() {
        const vh = global.innerHeight || 800;
        document.querySelectorAll('[data-slawn-reveal]:not(.sm-revealed), [data-slawn-curtain]:not(.sm-revealed)').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < vh - 12) {
                markRevealed(el);
                if (revealObserver) revealObserver.unobserve(el);
            }
        });
    }

    function initReveals() {
        const targets = document.querySelectorAll('[data-slawn-reveal], [data-slawn-curtain]');
        if (!targets.length) return;

        targets.forEach((el) => {
            if (el.getAttribute('data-slawn-reveal') === 'hero-text' && !el.querySelector('.sm-line-inner')) {
                const inner = document.createElement('span');
                inner.className = 'sm-line-inner';
                while (el.firstChild) inner.appendChild(el.firstChild);
                el.appendChild(inner);
            }
            if (isMotionReduced()) {
                el.classList.add('sm-revealed', 'sm-settled');
            }
        });

        if (isMotionReduced()) return;

        if (typeof IntersectionObserver !== 'undefined') {
            if (!revealObserver) {
                revealObserver = new IntersectionObserver((entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting || entry.boundingClientRect.top < (global.innerHeight || 800)) {
                            markRevealed(entry.target);
                            revealObserver.unobserve(entry.target);
                        }
                    }
                }, { threshold: 0.01, rootMargin: '0px 0px -16px 0px' });
            }
            targets.forEach((el) => {
                if (!el.classList.contains('sm-revealed')) revealObserver.observe(el);
            });
        } else {
            targets.forEach((el) => el.classList.add('sm-revealed', 'sm-settled'));
        }

        requestAnimationFrame(revealPassed);
    }

    /**
     * 3. Pointer-driven Micro-Interactions: Magnetic, Spotlight & Subtle 3D Tilt.
     */
    function initPointerEffects() {
        const isCoarse = global.matchMedia && global.matchMedia('(pointer: coarse)').matches;
        if (isCoarse || isMotionReduced()) return;

        document.querySelectorAll('[data-slawn-magnetic]').forEach((el) => {
            if (wired.has(el)) return;
            wired.add(el);
            const strength = Number(el.getAttribute('data-slawn-magnetic')) || 6;
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                const dx = ((e.clientX - r.left) / r.width - 0.5) * 2 * strength;
                const dy = ((e.clientY - r.top) / r.height - 0.5) * 2 * strength;
                el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });
            el.addEventListener('pointerleave', () => {
                el.style.transform = '';
            });
        });

        document.querySelectorAll('[data-slawn-spotlight]').forEach((el) => {
            if (wired.has(el)) return;
            wired.add(el);
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--sm-mx', `${(e.clientX - r.left).toFixed(0)}px`);
                el.style.setProperty('--sm-my', `${(e.clientY - r.top).toFixed(0)}px`);
            });
        });

        document.querySelectorAll('[data-slawn-tilt]').forEach((el) => {
            if (wired.has(el)) return;
            wired.add(el);
            const maxDeg = Number(el.getAttribute('data-slawn-tilt')) || 4;
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -2 * maxDeg;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 2 * maxDeg;
                el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
            });
            el.addEventListener('pointerleave', () => {
                el.style.transform = '';
            });
        });
    }

    /**
     * 4. Scroll Progress Bar & Subtle GPU Parallax (single rAF scroll loop).
     */
    function initScrollLoop() {
        if (scrollWired) return;
        scrollWired = true;
        let rafId = 0;

        function onFrame() {
            rafId = 0;
            revealPassed();

            const doc = document.documentElement;
            const maxScroll = Math.max(1, doc.scrollHeight - global.innerHeight);
            const progress = Math.min(1, Math.max(0, global.scrollY / maxScroll));
            document.querySelectorAll('[data-slawn-scroll-progress]').forEach((bar) => {
                bar.style.setProperty('--sm-scroll', progress.toFixed(4));
            });

            if (isMotionReduced() || global.innerWidth < 720) return;
            const vh = global.innerHeight || 800;
            document.querySelectorAll('[data-slawn-parallax]').forEach((el) => {
                const speed = Number(el.getAttribute('data-slawn-parallax')) || 0.12;
                const r = el.getBoundingClientRect();
                if (r.bottom < -120 || r.top > vh + 120) return;
                const offset = (r.top + r.height / 2 - vh / 2) * speed;
                el.style.setProperty('--sm-py', `${offset.toFixed(1)}px`);
            });
        }

        function schedule() {
            if (!rafId) rafId = requestAnimationFrame(onFrame);
        }

        global.addEventListener('scroll', schedule, { passive: true });
        global.addEventListener('hashchange', () => setTimeout(revealPassed, 50));
        schedule();
    }

    /**
     * 5. Smooth Numeric Counter / Odometer Tick for prices, KPIs, and totals.
     */
    function countTo(elOrSelector, targetValue, options) {
        const el = typeof elOrSelector === 'string' ? document.querySelector(elOrSelector) : elOrSelector;
        if (!el) return;
        const opts = Object.assign({
            duration: 380,
            prefix: el.getAttribute('data-slawn-prefix') || '',
            suffix: el.getAttribute('data-slawn-suffix') || '',
            locale: document.documentElement.lang || 'tr-TR',
            decimals: 0
        }, options || {});

        const to = Number(targetValue);
        if (!Number.isFinite(to)) return;

        const fmt = (n) => `${opts.prefix}${n.toLocaleString(opts.locale, {
            minimumFractionDigits: opts.decimals,
            maximumFractionDigits: opts.decimals
        })}${opts.suffix}`;

        const from = Number(el.dataset.smNum);
        el.dataset.smNum = String(to);

        if (isMotionReduced() || !Number.isFinite(from) || from === to) {
            el.textContent = fmt(to);
            return;
        }

        if (el._smCountRaf) cancelAnimationFrame(el._smCountRaf);
        const start = performance.now();
        function step(now) {
            const t = Math.min(1, (now - start) / opts.duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = fmt(from + (to - from) * eased);
            if (t < 1) {
                el._smCountRaf = requestAnimationFrame(step);
            } else {
                el.textContent = fmt(to);
                el._smCountRaf = 0;
            }
        }
        el._smCountRaf = requestAnimationFrame(step);
    }

    /**
     * 6. Stagger-reveal up to the first `max` visible items with 4 variants: up | blur | scale | clip.
     */
    function stagger(containerOrSelector, itemSelector, maxOrOpts) {
        const container = typeof containerOrSelector === 'string'
            ? document.querySelector(containerOrSelector)
            : containerOrSelector;
        if (!container || isMotionReduced()) return;

        const opts = typeof maxOrOpts === 'number'
            ? { max: maxOrOpts, variant: 'up' }
            : Object.assign({ max: 12, variant: 'up' }, maxOrOpts || {});

        const variantCls = opts.variant && opts.variant !== 'up' ? `sm-stagger-${opts.variant}` : '';
        const items = container.querySelectorAll(itemSelector);
        for (let i = 0; i < items.length && i < opts.max; i++) {
            const item = items[i];
            item.style.setProperty('--sm-i', String(i));
            item.classList.remove('sm-stagger-item', 'sm-stagger-blur', 'sm-stagger-scale', 'sm-stagger-clip');
            void item.offsetWidth;
            if (variantCls) item.classList.add(variantCls);
            item.classList.add('sm-stagger-item');
        }
    }

    function setProfile(profile) {
        document.documentElement.setAttribute('data-motion', profile || 'spring');
    }

    function confirmIcon(button, durationMs) {
        if (!button) return;
        const icon = button.querySelector('i, svg');
        if (!icon) return;
        const isSvg = icon.tagName.toLowerCase() === 'svg';
        if (!isSvg && !button.dataset.smOrigIcon) button.dataset.smOrigIcon = icon.className;
        clearTimeout(button._smConfirmTimer);
        if (!isSvg) icon.className = 'fas fa-check';
        icon.classList.remove('sm-icon-crossfade');
        void icon.offsetWidth;
        icon.classList.add('sm-icon-crossfade');
        button.classList.add('sm-icon-confirmed');
        button._smConfirmTimer = setTimeout(() => {
            if (!isSvg && button.dataset.smOrigIcon) icon.className = button.dataset.smOrigIcon;
            icon.classList.remove('sm-icon-crossfade');
            void icon.offsetWidth;
            icon.classList.add('sm-icon-crossfade');
            button.classList.remove('sm-icon-confirmed');
        }, typeof durationMs === 'number' ? durationMs : 1200);
    }

    function spinIcon(iconEl) {
        if (!iconEl || isMotionReduced()) return;
        iconEl.classList.remove('sm-icon-spin');
        void iconEl.offsetWidth;
        iconEl.classList.add('sm-icon-spin');
    }

    /**
     * Interruptible modal open/close: reopening mid-close cancels the pending hide immediately.
     */
    function openModal(modalEl, displayMode) {
        if (!modalEl) return;
        if (modalEl._smCloseTimer) {
            clearTimeout(modalEl._smCloseTimer);
            modalEl._smCloseTimer = 0;
        }
        modalEl.classList.remove('sm-closing');
        if (displayMode) modalEl.style.display = displayMode;
        modalEl.classList.add('open');
    }

    function closeModal(modalEl) {
        if (!modalEl) return;
        if (modalEl._smCloseTimer) {
            clearTimeout(modalEl._smCloseTimer);
            modalEl._smCloseTimer = 0;
        }
        if (isMotionReduced()) {
            modalEl.classList.remove('show', 'open', 'sm-closing');
            modalEl.style.display = 'none';
            return;
        }
        modalEl.classList.add('sm-closing');
        modalEl._smCloseTimer = setTimeout(() => {
            modalEl._smCloseTimer = 0;
            modalEl.classList.remove('show', 'open', 'sm-closing');
            modalEl.style.display = 'none';
        }, 145);
    }

    /**
     * 7. Object Constancy / FLIP helper for smooth sort, filter, or shared-element transitions.
     */
    function flip(targetsOrSelector, mutateFn, options) {
        const opts = Object.assign({
            duration: 280,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            viewTransition: false
        }, options || {});

        if (isMotionReduced()) {
            if (typeof mutateFn === 'function') mutateFn();
            return;
        }
        if (opts.viewTransition && typeof document.startViewTransition === 'function') {
            document.startViewTransition(() => {
                if (typeof mutateFn === 'function') mutateFn();
            });
            return;
        }

        const els = typeof targetsOrSelector === 'string'
            ? Array.from(document.querySelectorAll(targetsOrSelector))
            : Array.from(targetsOrSelector || []);
        const first = new Map();
        els.forEach((el) => first.set(el, el.getBoundingClientRect()));

        if (typeof mutateFn === 'function') mutateFn();

        els.forEach((el) => {
            if (!el.isConnected) return;
            const f = first.get(el);
            const l = el.getBoundingClientRect();
            if (!f || !l.width || !l.height) return;
            const dx = f.left - l.left;
            const dy = f.top - l.top;
            const sx = f.width / l.width;
            const sy = f.height / l.height;
            if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(sx - 1) < 0.01 && Math.abs(sy - 1) < 0.01) return;
            el.style.transition = 'none';
            el.style.transformOrigin = 'top left';
            el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
            void el.offsetWidth;
            el.style.transition = `transform ${opts.duration}ms ${opts.easing}`;
            el.style.transform = '';
            const clean = () => {
                el.style.transition = '';
                el.style.transformOrigin = '';
                el.removeEventListener('transitionend', clean);
            };
            el.addEventListener('transitionend', clean);
        });
    }

    /**
     * 8. Button-to-Spinner / Result Morph with built-in 300ms spinner delay (Doherty / no flicker).
     */
    function morphButton(btn, state, options) {
        if (!btn) return;
        const opts = Object.assign({
            spinnerDelayMs: 300,
            loadingLabel: '',
            successLabel: '✓',
            errorLabel: '!',
            resetAfterMs: 1400
        }, options || {});

        if (!btn.dataset.smOrigHtml) btn.dataset.smOrigHtml = btn.innerHTML;
        clearTimeout(btn._smMorphDelay);
        clearTimeout(btn._smMorphReset);

        if (state === 'loading') {
            btn.setAttribute('aria-busy', 'true');
            btn._smMorphDelay = setTimeout(() => {
                btn.dataset.state = 'loading';
                btn.innerHTML = `<span class="sm-morph-spinner" aria-hidden="true"></span>${opts.loadingLabel ? `<span>${opts.loadingLabel}</span>` : ''}`;
            }, opts.spinnerDelayMs);
            return;
        }

        btn.removeAttribute('aria-busy');
        if (state === 'idle') {
            btn.dataset.state = 'idle';
            btn.innerHTML = btn.dataset.smOrigHtml;
            return;
        }

        btn.dataset.state = state;
        const label = state === 'success' ? opts.successLabel : opts.errorLabel;
        btn.innerHTML = `<span class="sm-icon-crossfade">${label}</span>`;
        if (opts.resetAfterMs > 0) {
            btn._smMorphReset = setTimeout(() => {
                btn.dataset.state = 'idle';
                btn.innerHTML = btn.dataset.smOrigHtml;
            }, opts.resetAfterMs);
        }
    }

    /**
     * 9. Velocity-aware & rubber-banding drawer/sheet dismiss (interruptible pointer drag).
     */
    function attachFlingDismiss(drawerEl, onClose, options) {
        if (!drawerEl || wired.has(drawerEl)) return;
        wired.add(drawerEl);
        const opts = Object.assign({ axis: 'y', thresholdPx: 90, velocityPxMs: 0.55 }, options || {});
        let start = 0, startTime = 0, delta = 0, active = false;

        drawerEl.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button, a, input, textarea, select')) return;
            active = true;
            start = opts.axis === 'y' ? e.clientY : e.clientX;
            startTime = performance.now();
            delta = 0;
            drawerEl.style.transition = 'none';
            drawerEl.setPointerCapture(e.pointerId);
        });
        drawerEl.addEventListener('pointermove', (e) => {
            if (!active) return;
            const raw = (opts.axis === 'y' ? e.clientY : e.clientX) - start;
            delta = raw < 0 ? raw * 0.22 : raw; // rubber-band against overscroll direction
            drawerEl.style.transform = opts.axis === 'y' ? `translate3d(0, ${delta}px, 0)` : `translate3d(${delta}px, 0, 0)`;
        });
        drawerEl.addEventListener('pointerup', () => {
            if (!active) return;
            active = false;
            const dt = Math.max(1, performance.now() - startTime);
            const velocity = delta / dt;
            drawerEl.style.transition = '';
            drawerEl.style.transform = '';
            if (delta > opts.thresholdPx || velocity > opts.velocityPxMs) {
                if (typeof onClose === 'function') onClose(drawerEl);
                else closeModal(drawerEl);
            }
        });
    }

    /**
     * 10. Selective editorial text effects: rotating-word & measured scramble-decode.
     */
    function scramble(el, finalText, options) {
        if (!el) return;
        const target = typeof finalText === 'string' ? finalText : el.textContent;
        if (isMotionReduced()) {
            el.textContent = target;
            return;
        }
        const chars = (options && options.chars) || 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const duration = (options && options.duration) || 360;
        const start = performance.now();
        if (el._smScrambleRaf) cancelAnimationFrame(el._smScrambleRaf);
        function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const fixed = Math.floor(p * target.length);
            let out = '';
            for (let i = 0; i < target.length; i++) {
                const ch = target[i];
                if (i < fixed || ch === ' ') out += ch;
                else out += chars[(Math.random() * chars.length) | 0];
            }
            el.textContent = out;
            if (p < 1) el._smScrambleRaf = requestAnimationFrame(tick);
            else { el.textContent = target; el._smScrambleRaf = 0; }
        }
        el._smScrambleRaf = requestAnimationFrame(tick);
    }

    function initTextEffects() {
        if (isMotionReduced()) return;
        document.querySelectorAll('[data-slawn-text="rotate"]').forEach((el) => {
            if (wired.has(el)) return;
            wired.add(el);
            const words = (el.getAttribute('data-words') || '').split('|').map((w) => w.trim()).filter(Boolean);
            if (words.length < 2) return;
            let idx = 0;
            const interval = Number(el.getAttribute('data-interval')) || 2600;
            setInterval(() => {
                if (document.hidden || isMotionReduced()) return;
                el.classList.add('sm-rot-out');
                setTimeout(() => {
                    idx = (idx + 1) % words.length;
                    el.textContent = words[idx];
                    el.classList.remove('sm-rot-out');
                }, 150);
            }, interval);
        });
    }

    function initDeclarative() {
        document.querySelectorAll('[data-slawn-indicator]').forEach((el) => {
            const itemSel = el.getAttribute('data-slawn-indicator') || 'button';
            const cls = el.getAttribute('data-slawn-indicator-class') || '';
            const modalSel = el.getAttribute('data-slawn-modal-sync') || null;
            attachIndicator(el, itemSel, { indicatorClass: cls, modalSelector: modalSel });
        });
        initReveals();
        initPointerEffects();
        initScrollLoop();
        initTextEffects();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDeclarative);
    } else {
        initDeclarative();
    }

    global.SlawnMotion = {
        version: '2.1.0',
        indicator: attachIndicator,
        stagger: stagger,
        countTo: countTo,
        revealPassed: revealPassed,
        setProfile: setProfile,
        confirmIcon: confirmIcon,
        spinIcon: spinIcon,
        openModal: openModal,
        closeModal: closeModal,
        flip: flip,
        morphButton: morphButton,
        attachFlingDismiss: attachFlingDismiss,
        scramble: scramble,
        init: initDeclarative
    };
})(window);
