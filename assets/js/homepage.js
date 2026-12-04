// Shared interaction behavior for the view-only demo.
(function (root, factory) {
    const api = factory();

    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }

    if (root && root.document) {
        root.PrecisionUI = api;
        root.addEventListener("DOMContentLoaded", api.init);
    }
})(typeof window !== "undefined" ? window : globalThis, function () {
    "use strict";

    function clamp(value, minimum, maximum) {
        return Math.min(Math.max(value, minimum), maximum);
    }

    function getScrollProgress(scrollY, scrollHeight, viewportHeight) {
        const available = scrollHeight - viewportHeight;
        if (available <= 0) return 0;
        return Math.round(clamp((scrollY / available) * 100, 0, 100));
    }

    function getActiveStage(stageTops, scrollY, offset) {
        if (!stageTops.length) return -1;

        const marker = scrollY + offset;
        let active = 0;
        stageTops.forEach(function (top, index) {
            if (marker >= top) active = index;
        });
        return active;
    }

    function getActiveHref(sectionEntries, scrollY, offset) {
        if (!sectionEntries.length) return null;
        const active = getActiveStage(
            sectionEntries.map(function (entry) { return entry.top; }),
            scrollY,
            offset
        );
        return active >= 0 ? sectionEntries[active].href : null;
    }

    function getNextSlideIndex(currentIndex, direction, count) {
        if (count <= 0) return -1;
        if (direction === "next") return (currentIndex + 1) % count;
        if (direction === "previous") return (currentIndex - 1 + count) % count;
        return currentIndex;
    }

    // Detect the section in the upper reading area below the sticky navigation.
    function getNavigationOffset(viewportHeight, navHeight) {
        return navHeight + Math.min(240, Math.max(0, viewportHeight - navHeight) * 0.35);
    }

    function getAriaCurrent(href, activeHref) {
        return href === activeHref ? "location" : null;
    }

    function init() {
        const previews = document.querySelector('.case-index');
        if (previews) {
            const cards = Array.from(previews.children);
            const previous = document.querySelector('[data-preview="previous"]');
            const nextButton = document.querySelector('[data-preview="next"]');
            function updatePreviewFade() {
                const track = previews.getBoundingClientRect();
                previous.hidden = previews.scrollLeft <= 1;
                nextButton.hidden = previews.scrollLeft >= previews.scrollWidth - previews.clientWidth - 1;
                const boundsList = cards.map(card => card.getBoundingClientRect());
                boundsList.forEach((bounds, index) => {
                    const visible = Math.min(track.right, bounds.right) - Math.max(track.left, bounds.left);
                    cards[index].classList.toggle('peek-left', bounds.left < track.left - 1);
                    const peek = visible > 0 && visible < bounds.width - 1 ? visible : 0;
                    cards[index].style.setProperty('--preview-peek', peek + 'px');
                    cards[index].style.setProperty('--preview-fade', peek ? 1 - peek / bounds.width : 0);
                });
            }
            previews.addEventListener('scroll', updatePreviewFade, { passive: true });
            new ResizeObserver(updatePreviewFade).observe(previews);
            updatePreviewFade();
            document.querySelectorAll('[data-preview]').forEach(button => {
                button.addEventListener('click', () => {
                    const max = previews.scrollWidth - previews.clientWidth;
                    const positions = cards.map(card => clamp(
                        card.offsetLeft - cards[0].offsetLeft - (previews.clientWidth - card.offsetWidth) / 2,
                        0, max
                    ));
                    const current = positions.reduce((best, position, i) =>
                        Math.abs(position - previews.scrollLeft) < Math.abs(positions[best] - previews.scrollLeft) ? i : best, 0);
                    const next = clamp(current + (button === previous ? -1 : 1), 0, cards.length - 1);
                    previews.scrollTo({ left: positions[next], behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
                });
            });
        }
        initCirculation();
        initSectionAscii();
        const body = document.body;
        const progress = document.getElementById("scrollProgress");
        const nav = document.querySelector("nav");
        const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
        const sectionRecords = navLinks
            .map(function (link) {
                const href = link.getAttribute("href");
                return { link: link, href: href, section: document.querySelector(href) };
            })
            .filter(function (record) { return Boolean(record.section); });
        const themeToggle = document.getElementById("themeToggle");
        const themeSlider = themeToggle ? themeToggle.querySelector(".theme-toggle-slider") : null;
        const capabilityCarousel = document.querySelector("[data-capability-carousel]");
        const capabilityTrack = capabilityCarousel ? capabilityCarousel.querySelector(".capability-track") : null;
        const capabilitySlides = capabilityTrack ? Array.from(capabilityTrack.querySelectorAll("[data-capability-slide]")) : [];
        const capabilityPages = capabilityCarousel ? Array.from(capabilityCarousel.querySelectorAll("[data-slide-target]")) : [];
        const capabilityControls = capabilityCarousel ? Array.from(capabilityCarousel.querySelectorAll("[data-capability-direction]")) : [];

        function prefersReducedMotion() {
            return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }

        function readTheme() {
            try {
                return localStorage.getItem("demo-theme") || "light";
            } catch (error) {
                return "light";
            }
        }

        function saveTheme(theme) {
            try {
                localStorage.setItem("demo-theme", theme);
            } catch (error) {
                return;
            }
        }

        function applyTheme(theme) {
            const isDark = theme === "dark";
            body.classList.toggle("dark-mode", isDark);
            if (themeSlider) themeSlider.classList.toggle("is-night", isDark);
            if (themeToggle) {
                themeToggle.setAttribute("aria-pressed", String(isDark));
                themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            }
        }

        function updateInterface() {
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            const completion = getScrollProgress(
                scrollY,
                document.documentElement.scrollHeight,
                window.innerHeight
            );

            if (progress) progress.style.setProperty("--scroll-progress", String(completion / 100));
            if (nav) nav.classList.toggle("scrolled", scrollY > 16);

            const activeHref = getActiveHref(sectionRecords.map(function (record) {
                return { href: record.href, top: record.section.getBoundingClientRect().top + scrollY };
            }), scrollY, getNavigationOffset(window.innerHeight, nav ? nav.getBoundingClientRect().height : 0));

            navLinks.forEach(function (link) {
                const ariaCurrent = getAriaCurrent(link.getAttribute("href"), activeHref);
                link.classList.toggle("active", Boolean(ariaCurrent));
                if (ariaCurrent) link.setAttribute("aria-current", ariaCurrent);
                else link.removeAttribute("aria-current");
            });
        }

        function getCapabilityIndex() {
            if (!capabilityTrack || !capabilitySlides.length || !capabilityTrack.clientWidth) return 0;
            return clamp(Math.round(capabilityTrack.scrollLeft / capabilityTrack.clientWidth), 0, capabilitySlides.length - 1);
        }

        function updateCapabilities() {
            const activeIndex = getCapabilityIndex();
            capabilityPages.forEach(function (page, index) {
                const selected = index === activeIndex;
                page.classList.toggle("is-active", selected);
                if (selected) page.setAttribute("aria-current", "true");
                else page.removeAttribute("aria-current");
            });
        }

        function showCapability(index) {
            if (!capabilityTrack || !capabilitySlides.length) return;
            const targetIndex = clamp(index, 0, capabilitySlides.length - 1);
            capabilityTrack.scrollTo({
                left: targetIndex * capabilityTrack.clientWidth,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
            });
        }

        navLinks.forEach(function (link) {
            link.addEventListener("click", function (event) {
                const target = document.querySelector(link.getAttribute("href"));
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion() ? "auto" : "smooth",
                    block: "start",
                });
            });
        });

        Array.from(document.querySelectorAll("[data-scroll-target]")).forEach(function (control) {
            control.addEventListener("click", function () {
                const target = document.querySelector(control.dataset.scrollTarget);
                if (!target) return;
                target.scrollIntoView({
                    behavior: prefersReducedMotion() ? "auto" : "smooth",
                    block: "start",
                });
            });
        });

        capabilityPages.forEach(function (page) {
            page.addEventListener("click", function () {
                showCapability(Number(page.dataset.slideTarget));
            });
        });

        capabilityControls.forEach(function (control) {
            control.addEventListener("click", function () {
                showCapability(getNextSlideIndex(getCapabilityIndex(), control.dataset.capabilityDirection, capabilitySlides.length));
            });
        });

        if (capabilityTrack) {
            capabilityTrack.addEventListener("scroll", updateCapabilities, { passive: true });
            capabilityCarousel.addEventListener("keydown", function (event) {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                showCapability(getNextSlideIndex(
                    getCapabilityIndex(),
                    event.key === "ArrowRight" ? "next" : "previous",
                    capabilitySlides.length
                ));
            });
        }

        if (themeToggle) {
            applyTheme(readTheme());
            themeToggle.addEventListener("click", function () {
                const nextTheme = body.classList.contains("dark-mode") ? "light" : "dark";
                applyTheme(nextTheme);
                saveTheme(nextTheme);
            });
        }

        let scheduled = false;
        window.addEventListener("scroll", function () {
            if (scheduled) return;
            scheduled = true;
            window.requestAnimationFrame(function () {
                updateInterface();
                scheduled = false;
            });
        }, { passive: true });
        window.addEventListener("resize", updateInterface);

        updateCapabilities();
        updateInterface();
    }

    // A circulating ASCII torus: characters follow the surface, rather than
    // rotating a flat image. Keep the left-hand reading area quiet.
    function initCirculation() {
        const canvas = document.querySelector('.ascii-circulation');
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;
        const hero = canvas.closest('.hero');
        const toggle = hero.querySelector('.motion-toggle');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let width = 0, height = 0, frame = 0, last = 0, time = 0;
        let visible = true;
        let paused = reduced.matches;
        const glyphs = ' .:+*oO#';

        function draw() {
            context.clearRect(0, 0, width, height);
            const mobile = width < 760;
            const scale = mobile ? width * 0.65 : Math.min(width * 0.33, height * 0.57);
            const centerX = width * (mobile ? 0.95 : 0.73);
            const centerY = height * (mobile ? 0.36 : 0.48);
            const dark = document.body.classList.contains('dark-mode');
            context.fillStyle = dark ? '#8daaff' : '#145cff';
            context.font = '11px "JetBrains Mono", monospace';
            context.textAlign = 'center';
            const points = [];
            for (let ring = 0; ring < 28; ring++) {
                const v = ring / 28 * Math.PI * 2;
                for (let step = 0; step < 116; step++) {
                    const u = step / 116 * Math.PI * 2 + time * 0.19;
                    const tube = v + time * 0.27;
                    const radius = 0.79 + 0.27 * Math.cos(tube);
                    const x = radius * Math.cos(u);
                    const y = radius * Math.sin(u);
                    const z = 0.27 * Math.sin(tube);
                    // Tilt the ring into a broad, oblique orbit.
                    const tiltedY = y * 0.72 - z * 0.69;
                    const depth = y * 0.69 + z * 0.72;
                    const screenX = centerX + (x * 0.94 - tiltedY * 0.34) * scale;
                    const screenY = centerY + (x * 0.34 + tiltedY * 0.94) * scale;
                    const light = (Math.cos(u - tube) + 1) / 2;
                    points.push({ x: screenX, y: screenY, depth: depth, light: light,
                        glyph: glyphs[1 + Math.floor(light * (glyphs.length - 2))] });
                }
            }
            points.sort(function (a, b) { return a.depth - b.depth; });
            points.forEach(function (point) {
                const readingFade = clamp((point.x / width - 0.36) / 0.32, 0.035, 1);
                context.globalAlpha = readingFade * (mobile ? 0.3 : 0.65) *
                    (0.18 + (point.depth + 1) * 0.25) * (0.45 + point.light * 0.55);
                context.fillText(point.glyph, point.x, point.y);
            });
            context.globalAlpha = 1;
        }

        function tick(now) {
            if (now - last >= 1000 / 24) {
                time += Math.min((now - last) / 1000, 0.08);
                last = now;
                draw();
            }
            frame = window.requestAnimationFrame(tick);
        }

        function sync() {
            window.cancelAnimationFrame(frame);
            toggle.textContent = paused ? 'Play motion' : 'Pause motion';
            toggle.setAttribute('aria-pressed', String(paused));
            draw();
            if (!paused && visible && !document.hidden) {
                last = performance.now();
                frame = window.requestAnimationFrame(tick);
            }
        }

        new ResizeObserver(function () {
            width = hero.clientWidth;
            height = hero.clientHeight;
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw();
        }).observe(hero);
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            sync();
        }).observe(hero);
        new MutationObserver(draw).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        document.addEventListener('visibilitychange', sync);
        reduced.addEventListener('change', function () { paused = reduced.matches; sync(); });
        toggle.addEventListener('click', function () { paused = !paused; sync(); });
        sync();
    }

    // Each field renders only while in view; the hero control pauses all motion.
    function initSectionAscii() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const toggle = document.querySelector('.motion-toggle');
        document.querySelectorAll('[data-ascii]').forEach(function (canvas) {
            const context = canvas.getContext('2d');
            if (!context) return;
            const host = canvas.parentElement;
            let width = 0, height = 0, frame = 0, last = 0, time = 0, visible = false;
            function draw() {
                context.clearRect(0, 0, width, height);
                const dark = document.body.classList.contains('dark-mode');
                context.fillStyle = dark ? '#8daaff' : '#145cff';
                context.font = '11px "JetBrains Mono", monospace';
                context.textAlign = 'center';
                const mobile = width < 760;
                const start = width * (mobile ? 0.5 : 0.56);
                for (let row = 0; row < 17; row++) {
                    for (let col = 0; col < 48; col++) {
                        const x = start + col * 13;
                        const flow = canvas.dataset.ascii === 'flow';
                        const phase = col * 0.15 + time * (flow ? -0.8 : 0.35);
                        const envelope = Math.sin(col / 47 * Math.PI);
                        const y = height * 0.48 + (row - 8) * 11 +
                            Math.sin(phase + row * (flow ? 0.16 : 0.34)) * (flow ? 26 : 42) * envelope;
                        const intensity = (Math.sin(phase - row * 0.3) + 1) / 2;
                        context.globalAlpha = (mobile ? 0.10 : 0.28) *
                            Math.min(1, col / 12) * (0.25 + intensity * 0.75);
                        const glyphs = flow ? '.:-=+>' : '.:+*o';
                        context.fillText(glyphs[Math.floor(intensity * (glyphs.length - 1))], x, y);
                    }
                }
                context.globalAlpha = 1;
            }
            function tick(now) {
                if (now - last >= 1000 / 18) {
                    time += Math.min((now - last) / 1000, 0.1);
                    last = now;
                    draw();
                }
                frame = requestAnimationFrame(tick);
            }
            function sync() {
                cancelAnimationFrame(frame);
                draw();
                if (visible && !document.hidden && !reduced.matches &&
                    (!toggle || toggle.getAttribute('aria-pressed') !== 'true')) {
                    last = performance.now();
                    frame = requestAnimationFrame(tick);
                }
            }
            new ResizeObserver(function () {
                width = host.clientWidth;
                height = host.clientHeight;
                const ratio = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(width * ratio);
                canvas.height = Math.round(height * ratio);
                context.setTransform(ratio, 0, 0, ratio, 0, 0);
                draw();
            }).observe(host);
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                sync();
            }).observe(host);
            new MutationObserver(draw).observe(document.body, { attributes: true, attributeFilter: ['class'] });
            if (toggle) new MutationObserver(sync).observe(toggle, { attributes: true, attributeFilter: ['aria-pressed'] });
            document.addEventListener('visibilitychange', sync);
            reduced.addEventListener('change', sync);
        });
    }

    return {
        getScrollProgress: getScrollProgress,
        getActiveStage: getActiveStage,
        getActiveHref: getActiveHref,
        getNextSlideIndex: getNextSlideIndex,
        getAriaCurrent: getAriaCurrent,
        getNavigationOffset: getNavigationOffset,
        init: init,
    };
});
