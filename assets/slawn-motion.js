/*!
 * Slawn Motion v1.0.0 — Zero-Dependency UI Craft Animation Controller
 * Auto-wires [data-slawn-indicator], provides SlawnMotion.indicator / .stagger / .setProfile
 */
(function (global) {
    'use strict';

    const instances = new WeakMap();

    function isMotionReduced() {
        const profile = document.documentElement.getAttribute('data-motion');
        if (profile === 'none') return true;
        if (document.documentElement.getAttribute('data-hareket') === 'azalt') return true;
        if (profile === 'spring' || profile === 'snappy' || profile === 'silk') return false;
        return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    /**
     * Attach a 2D spring sliding indicator to any segmented control, tab bar, vertical nav, or wrapping chip list.
     * Uses offsetLeft/offsetTop inside the container padding-box for 0px border-drift alignment.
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
            pill.className = opts.indicatorClass
                ? `sm-indicator ${opts.indicatorClass}`
                : 'sm-indicator';
            pill.setAttribute('aria-hidden', 'true');
            host.prepend(pill);
        }

        let initialized = false;
        let lastKey = '';

        function sync(instant) {
            if (!pill.isConnected) {
                host.prepend(pill);
            }
            const selector = `${itemSelector}.${opts.activeClass}`;
            const active = host.querySelector(selector);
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

        const mutObs = new MutationObserver(() => {
            requestAnimationFrame(() => sync(false));
        });
        mutObs.observe(host, {
            attributes: true,
            childList: true,
            subtree: true,
            attributeFilter: ['class']
        });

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
     * Stagger-reveal up to the first `max` visible items inside a container.
     */
    function stagger(containerOrSelector, itemSelector, max) {
        const container = typeof containerOrSelector === 'string'
            ? document.querySelector(containerOrSelector)
            : containerOrSelector;
        if (!container || isMotionReduced()) return;
        const limit = typeof max === 'number' ? max : 12;
        const items = container.querySelectorAll(itemSelector);
        for (let i = 0; i < items.length && i < limit; i++) {
            items[i].style.setProperty('--sm-i', String(i));
            items[i].classList.remove('sm-stagger-item');
            void items[i].offsetWidth;
            items[i].classList.add('sm-stagger-item');
        }
    }

    function setProfile(profile) {
        document.documentElement.setAttribute('data-motion', profile || 'spring');
    }

    /**
     * Temporarily morph a button's icon into a spring-popped green checkmark.
     */
    function confirmIcon(button, durationMs) {
        if (!button) return;
        const icon = button.querySelector('i');
        if (!icon) return;
        if (!button.dataset.smOrigIcon) {
            button.dataset.smOrigIcon = icon.className;
        }
        clearTimeout(button._smConfirmTimer);
        icon.className = 'fas fa-check';
        button.classList.add('sm-icon-confirmed');
        button._smConfirmTimer = setTimeout(() => {
            if (button.dataset.smOrigIcon) {
                icon.className = button.dataset.smOrigIcon;
            }
            button.classList.remove('sm-icon-confirmed');
        }, typeof durationMs === 'number' ? durationMs : 1200);
    }

    /**
     * Play a spring spin-in animation on an icon (e.g. Sun <-> Moon theme toggle).
     */
    function spinIcon(iconEl) {
        if (!iconEl || isMotionReduced()) return;
        iconEl.classList.remove('sm-icon-spin');
        void iconEl.offsetWidth;
        iconEl.classList.add('sm-icon-spin');
    }

    /**
     * Smoothly close a modal with fade + scale-out before hiding.
     */
    function closeModal(modalEl) {
        if (!modalEl) return;
        if (isMotionReduced()) {
            modalEl.classList.remove('show', 'open', 'sm-closing');
            modalEl.style.display = 'none';
            return;
        }
        if (modalEl.classList.contains('sm-closing')) return;
        modalEl.classList.add('sm-closing');
        setTimeout(() => {
            modalEl.classList.remove('show', 'open', 'sm-closing');
            modalEl.style.display = 'none';
        }, 145);
    }

    /**
     * Auto-initialize declarative [data-slawn-indicator] hosts in the DOM.
     */
    function initDeclarative() {
        document.querySelectorAll('[data-slawn-indicator]').forEach((el) => {
            const itemSel = el.getAttribute('data-slawn-indicator') || 'button';
            const cls = el.getAttribute('data-slawn-indicator-class') || '';
            const modalSel = el.getAttribute('data-slawn-modal-sync') || null;
            attachIndicator(el, itemSel, { indicatorClass: cls, modalSelector: modalSel });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDeclarative);
    } else {
        initDeclarative();
    }

    global.SlawnMotion = {
        version: '1.1.0',
        indicator: attachIndicator,
        stagger: stagger,
        setProfile: setProfile,
        confirmIcon: confirmIcon,
        spinIcon: spinIcon,
        closeModal: closeModal,
        init: initDeclarative
    };
})(window);
