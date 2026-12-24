/* Загрузка страницы */
(() => {
    'use strict';
    const root = document.documentElement;
    if (document.readyState === 'complete' || document.getElementById('avt-loader')) return;

    const panel = document.createElement('div');
    panel.id = 'avt-loader';
    panel.setAttribute('role', 'progressbar');
    panel.setAttribute('aria-label', 'Загрузка страницы');
    panel.setAttribute('aria-valuenow', '0');
    panel.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560" aria-hidden="true">

<g stroke="currentColor" fill="none" stroke-linejoin="round">
<g transform="translate(305 310)">
<circle r="222" transform="rotate(-17)" opacity="0.22" stroke-width="1" stroke-dasharray="445 132 380 600"/><circle r="202" transform="rotate(54)" opacity="0.3" stroke-width="3" stroke-dasharray="76 12 7 10 28 98 18 8 87 55 2000 2000"/><circle r="180" transform="rotate(0)" opacity="0.32" stroke-width="1" stroke-dasharray="none"/><circle r="161" transform="rotate(0)" opacity="0.33" stroke-width="1.3" stroke-dasharray="none"/><circle r="146" transform="rotate(0)" opacity="0.22" stroke-width="1" stroke-dasharray="none"/><circle r="193" transform="rotate(0)" opacity="0.38" stroke-width="5" stroke-dasharray="1.2 19.011"/><circle r="154" transform="rotate(64)" opacity="0.24" stroke-width="17" stroke-dasharray="126 82 31 108 96 40 66 138 144 200"/><circle r="173" transform="rotate(101)" opacity="0.42" stroke-width="4" stroke-dasharray="52 80 161 10 22 135 21 146 90 409"/><g transform="rotate(0.000000)"><g class="avt-loader__ring"><circle r="187" transform="rotate(0)" opacity="0.69" stroke-width="3" stroke-dasharray="50 341.652"/><circle r="187" transform="rotate(18)" opacity="0.64" stroke-width="4" stroke-dasharray="6 385.652"/></g></g></g><path opacity="0.24" stroke-width="1.25" d="M96 125L165 56H286V106H377"/><path opacity="0.38" stroke-width="1.25" d="M295 6L402 113H724"/><path opacity="0.48" stroke-width="1.25" d="M310 141H403L507 37H630"/><path opacity="0.24" stroke-width="1.25" d="M60 255H288"/><path opacity="0.38" stroke-width="1.25" d="M40 384H159L278 503H467"/><path opacity="0.48" stroke-width="1.25" d="M133 526H262"/><path opacity="0.24" stroke-width="1.25" d="M352 446L419 513L539 513L659 393V350"/><path opacity="0.38" stroke-width="1.25" d="M446 392H555L680 267H750"/><path opacity="0.48" stroke-width="1.25" d="M463 184L561 86H761"/><path opacity="0.24" stroke-width="1.25" d="M435 452H577L630 399H735"/><path opacity="0.38" stroke-width="1.25" d="M230 366H411L468 309H688"/><path opacity="0.48" stroke-width="1.25" d="M220 528L297 451H383"/><g transform="translate(165 56)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(217 56)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(286 56)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(352 63)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(480 64)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(630 37)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(697 113)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(129 255)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(159 384)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(206 431)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(419 513)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(488 513)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(577 452)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(630 399)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(659 393)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(261 487)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(304 255)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(235 366)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(680 267)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g><g transform="translate(507 37)"><circle r="6.2" opacity=".42"/><circle r="3" fill="currentColor" stroke="none"/></g></g><g stroke-linejoin="round"><g transform="translate(305.000 310.000)"><g transform="rotate(0.000000)"><g class="avt-loader__main"><path d="M121.58 -19.26 122.46 -12.55 123.70 -11.11 135.73 -6.74 135.73 6.74 123.70 11.11 122.46 12.55 121.58 19.26 120.34 25.91 121.08 27.66 131.17 35.53 127.01 48.36 114.22 48.79 112.59 49.77 109.68 55.89 106.45 61.83 106.61 63.73 113.77 74.33 105.85 85.24 93.55 81.69 91.70 82.13 87.04 87.04 82.13 91.70 81.69 93.55 85.24 105.85 74.33 113.77 63.73 106.61 61.83 106.45 55.89 109.68 49.77 112.59 48.79 114.22 48.36 127.01 35.53 131.17 27.66 121.08 25.91 120.34 19.26 121.58 12.55 122.46 11.11 123.70 6.74 135.73 -6.74 135.73 -11.11 123.70 -12.55 122.46 -19.26 121.58 -25.91 120.34 -27.66 121.08 -35.53 131.17 -48.36 127.01 -48.79 114.22 -49.77 112.59 -55.89 109.68 -61.83 106.45 -63.73 106.61 -74.33 113.77 -85.24 105.85 -81.69 93.55 -82.13 91.70 -87.04 87.04 -91.70 82.13 -93.55 81.69 -105.85 85.24 -113.77 74.33 -106.61 63.73 -106.45 61.83 -109.68 55.89 -112.59 49.77 -114.22 48.79 -127.01 48.36 -131.17 35.53 -121.08 27.66 -120.34 25.91 -121.58 19.26 -122.46 12.55 -123.70 11.11 -135.73 6.74 -135.73 -6.74 -123.70 -11.11 -122.46 -12.55 -121.58 -19.26 -120.34 -25.91 -121.08 -27.66 -131.17 -35.53 -127.01 -48.36 -114.22 -48.79 -112.59 -49.77 -109.68 -55.89 -106.45 -61.83 -106.61 -63.73 -113.77 -74.33 -105.85 -85.24 -93.55 -81.69 -91.70 -82.13 -87.04 -87.04 -82.13 -91.70 -81.69 -93.55 -85.24 -105.85 -74.33 -113.77 -63.73 -106.61 -61.83 -106.45 -55.89 -109.68 -49.77 -112.59 -48.79 -114.22 -48.36 -127.01 -35.53 -131.17 -27.66 -121.08 -25.91 -120.34 -19.26 -121.58 -12.55 -122.46 -11.11 -123.70 -6.74 -135.73 6.74 -135.73 11.11 -123.70 12.55 -122.46 19.26 -121.58 25.91 -120.34 27.66 -121.08 35.53 -131.17 48.36 -127.01 48.79 -114.22 49.77 -112.59 55.89 -109.68 61.83 -106.45 63.73 -106.61 74.33 -113.77 85.24 -105.85 81.69 -93.55 82.13 -91.70 87.04 -87.04 91.70 -82.13 93.55 -81.69 105.85 -85.24 113.77 -74.33 106.61 -63.73 106.45 -61.83 109.68 -55.89 112.59 -49.77 114.22 -48.79 127.01 -48.36 131.17 -35.53 121.08 -27.66 120.34 -25.91ZM93.6 0a93.6 93.6 0 1 0 -187.2 0a93.6 93.6 0 1 0 187.2 0Z" fill-rule="evenodd" fill="currentColor" stroke="currentColor" stroke-width=".85"/><path d="M0 0 L0.00 -95.60" stroke="currentColor" stroke-width="16.25"/><path d="M0 0 L90.92 -29.54" stroke="currentColor" stroke-width="16.25"/><path d="M0 0 L56.19 77.34" stroke="currentColor" stroke-width="16.25"/><path d="M0 0 L-56.19 77.34" stroke="currentColor" stroke-width="16.25"/><path d="M0 0 L-90.92 -29.54" stroke="currentColor" stroke-width="16.25"/><circle r="39.519999999999996" fill="currentColor"/></g></g></g>
<g transform="translate(163.002 172.874)"><g transform="rotate(-246.000000)"><g class="avt-loader__left"><path d="M55.26 -17.95 56.89 -11.78 58.25 -10.54 70.55 -7.03 70.55 7.03 58.25 10.54 56.89 11.78 55.26 17.95 52.95 23.91 53.33 25.71 61.21 35.78 52.95 47.15 40.93 42.77 39.10 42.97 34.15 47.00 28.79 50.47 28.03 52.14 28.48 64.93 15.12 69.27 7.97 58.66 6.38 57.75 0.00 58.10 -6.38 57.75 -7.97 58.66 -15.12 69.27 -28.48 64.93 -28.03 52.14 -28.79 50.47 -34.15 47.00 -39.10 42.97 -40.93 42.77 -52.95 47.15 -61.21 35.78 -53.33 25.71 -52.95 23.91 -55.26 17.95 -56.89 11.78 -58.25 10.54 -70.55 7.03 -70.55 -7.03 -58.25 -10.54 -56.89 -11.78 -55.26 -17.95 -52.95 -23.91 -53.33 -25.71 -61.21 -35.78 -52.95 -47.15 -40.93 -42.77 -39.10 -42.97 -34.15 -47.00 -28.79 -50.47 -28.03 -52.14 -28.48 -64.93 -15.12 -69.27 -7.97 -58.66 -6.38 -57.75 -0.00 -58.10 6.38 -57.75 7.97 -58.66 15.12 -69.27 28.48 -64.93 28.03 -52.14 28.79 -50.47 34.15 -47.00 39.10 -42.97 40.93 -42.77 52.95 -47.15 61.21 -35.78 53.33 -25.71 52.95 -23.91ZM46.8 0a46.8 46.8 0 1 0 -93.6 0a46.8 46.8 0 1 0 93.6 0Z" fill-rule="evenodd" fill="currentColor" stroke="currentColor" stroke-width=".85"/><path d="M0 0 L0.00 -48.80" stroke="currentColor" stroke-width="8.125"/><path d="M0 0 L46.41 -15.08" stroke="currentColor" stroke-width="8.125"/><path d="M0 0 L28.68 39.48" stroke="currentColor" stroke-width="8.125"/><path d="M0 0 L-28.68 39.48" stroke="currentColor" stroke-width="8.125"/><path d="M0 0 L-46.41 -15.08" stroke="currentColor" stroke-width="8.125"/><circle r="19.759999999999998" fill="currentColor"/></g></g></g>
<g transform="translate(487.212 204.800)"><g transform="rotate(85.000000)"><g class="avt-loader__upper"><path d="M68.68 -18.40 70.07 -12.04 71.40 -10.73 83.61 -6.93 83.61 6.93 71.40 10.73 70.07 12.04 68.68 18.40 66.71 24.61 67.20 26.40 75.88 35.80 68.94 47.81 56.47 44.99 54.66 45.46 50.28 50.28 45.46 54.66 44.99 56.47 47.81 68.94 35.80 75.88 26.40 67.20 24.61 66.71 18.40 68.68 12.04 70.07 10.73 71.40 6.93 83.61 -6.93 83.61 -10.73 71.40 -12.04 70.07 -18.40 68.68 -24.61 66.71 -26.40 67.20 -35.80 75.88 -47.81 68.94 -44.99 56.47 -45.46 54.66 -50.28 50.28 -54.66 45.46 -56.47 44.99 -68.94 47.81 -75.88 35.80 -67.20 26.40 -66.71 24.61 -68.68 18.40 -70.07 12.04 -71.40 10.73 -83.61 6.93 -83.61 -6.93 -71.40 -10.73 -70.07 -12.04 -68.68 -18.40 -66.71 -24.61 -67.20 -26.40 -75.88 -35.80 -68.94 -47.81 -56.47 -44.99 -54.66 -45.46 -50.28 -50.28 -45.46 -54.66 -44.99 -56.47 -47.81 -68.94 -35.80 -75.88 -26.40 -67.20 -24.61 -66.71 -18.40 -68.68 -12.04 -70.07 -10.73 -71.40 -6.93 -83.61 6.93 -83.61 10.73 -71.40 12.04 -70.07 18.40 -68.68 24.61 -66.71 26.40 -67.20 35.80 -75.88 47.81 -68.94 44.99 -56.47 45.46 -54.66 50.28 -50.28 54.66 -45.46 56.47 -44.99 68.94 -47.81 75.88 -35.80 67.20 -26.40 66.71 -24.61ZM56.16 0a56.16 56.16 0 1 0 -112.32 0a56.16 56.16 0 1 0 112.32 0Z" fill-rule="evenodd" fill="currentColor" stroke="currentColor" stroke-width=".85"/><path d="M0 0 L0.00 -58.16" stroke="currentColor" stroke-width="9.75"/><path d="M0 0 L50.37 29.08" stroke="currentColor" stroke-width="9.75"/><path d="M0 0 L-50.37 29.08" stroke="currentColor" stroke-width="9.75"/><circle r="23.712" fill="currentColor"/></g></g></g>
<g transform="translate(528.126 330.720)"><g transform="rotate(210.000000)"><g class="avt-loader__lower"><path d="M41.67 -17.26 43.64 -11.39 45.05 -10.26 57.45 -7.17 57.45 7.17 45.05 10.26 43.64 11.39 41.67 17.26 38.91 22.81 39.10 24.60 45.69 35.56 35.56 45.69 24.60 39.10 22.81 38.91 17.26 41.67 11.39 43.64 10.26 45.05 7.17 57.45 -7.17 57.45 -10.26 45.05 -11.39 43.64 -17.26 41.67 -22.81 38.91 -24.60 39.10 -35.56 45.69 -45.69 35.56 -39.10 24.60 -38.91 22.81 -41.67 17.26 -43.64 11.39 -45.05 10.26 -57.45 7.17 -57.45 -7.17 -45.05 -10.26 -43.64 -11.39 -41.67 -17.26 -38.91 -22.81 -39.10 -24.60 -45.69 -35.56 -35.56 -45.69 -24.60 -39.10 -22.81 -38.91 -17.26 -41.67 -11.39 -43.64 -10.26 -45.05 -7.17 -57.45 7.17 -57.45 10.26 -45.05 11.39 -43.64 17.26 -41.67 22.81 -38.91 24.60 -39.10 35.56 -45.69 45.69 -35.56 39.10 -24.60 38.91 -22.81ZM14.56 0a14.56 14.56 0 1 0 -29.12 0a14.56 14.56 0 1 0 29.12 0Z" fill-rule="evenodd" fill="currentColor" stroke="currentColor" stroke-width=".85"/></g></g></g>
<g transform="translate(628.293 239.975)"><g transform="rotate(90.800000)"><g class="avt-loader__right"><path d="M55.26 -17.95 56.89 -11.78 58.25 -10.54 70.55 -7.03 70.55 7.03 58.25 10.54 56.89 11.78 55.26 17.95 52.95 23.91 53.33 25.71 61.21 35.78 52.95 47.15 40.93 42.77 39.10 42.97 34.15 47.00 28.79 50.47 28.03 52.14 28.48 64.93 15.12 69.27 7.97 58.66 6.38 57.75 0.00 58.10 -6.38 57.75 -7.97 58.66 -15.12 69.27 -28.48 64.93 -28.03 52.14 -28.79 50.47 -34.15 47.00 -39.10 42.97 -40.93 42.77 -52.95 47.15 -61.21 35.78 -53.33 25.71 -52.95 23.91 -55.26 17.95 -56.89 11.78 -58.25 10.54 -70.55 7.03 -70.55 -7.03 -58.25 -10.54 -56.89 -11.78 -55.26 -17.95 -52.95 -23.91 -53.33 -25.71 -61.21 -35.78 -52.95 -47.15 -40.93 -42.77 -39.10 -42.97 -34.15 -47.00 -28.79 -50.47 -28.03 -52.14 -28.48 -64.93 -15.12 -69.27 -7.97 -58.66 -6.38 -57.75 -0.00 -58.10 6.38 -57.75 7.97 -58.66 15.12 -69.27 28.48 -64.93 28.03 -52.14 28.79 -50.47 34.15 -47.00 39.10 -42.97 40.93 -42.77 52.95 -47.15 61.21 -35.78 53.33 -25.71 52.95 -23.91Z" fill="none" stroke="currentColor" stroke-width="2.8"/><circle r="48" fill="none" stroke="currentColor" stroke-width="2.4"/><circle r="21" fill="none" stroke="currentColor" stroke-width="8"/></g></g></g>
</g><g transform="translate(305 310)">
    <circle r="50" fill="currentColor"/>
    <circle r="47" class="avt-loader__dial"/>
    <circle r="43" fill="none" class="avt-loader__track" stroke-width="3"/>
    <circle id="avt-loader-arc" r="43" transform="rotate(-90)" fill="none" stroke-width="3.5" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/>
    <text id="avt-loader-value" y="10" text-anchor="middle">0%</text>
</g></svg>`;

    const number = panel.querySelector('#avt-loader-value');
    const arc = panel.querySelector('#avt-loader-arc');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const options = { capture: true, signal: events.signal };
    let finished = false;
    let target = 0;
    let shown = 0;
    let frame = 0;
    let saved = '';
    try { saved = localStorage.getItem('theme'); } catch {}

    function theme() {
        panel.toggleAttribute('data-dark', (root.dataset.theme || saved) === 'dark');
    }

    function paint(value) {
        shown = value;
        number.textContent = value + '%';
        arc.setAttribute('stroke-dashoffset', String(100 - value));
        panel.setAttribute('aria-valuenow', String(value));
    }

    let previous = null;
    let estimate = 0;

    function tick(now) {
        frame = 0;
        if (finished) return;

        if (panel.isConnected && !document.hidden) {
            const seconds = Math.min(now - (previous ?? now), 64) / 1000;
            previous = now;
            const speed = 3.8 - target / 100;
            estimate += (98 - estimate) * (1 - Math.exp(-seconds / speed));
            const value = Math.floor(estimate);

            if (value > shown) paint(value);
        }

        frame = requestAnimationFrame(tick);
    }

    function progress(value) {
        if (finished) return;
        target = Math.max(target, value);

        if (!frame) frame = requestAnimationFrame(tick);
    }

    progress(0);

    /* Учитываем готовые ресурсы, включая кеш и завершившиеся с ошибкой */
    const settled = new WeakSet();
    let resources = [];
    function update() {
        if (!resources.length) return;
        const count = resources.filter(el => settled.has(el) ||
            (el.tagName === 'IMG' && el.complete) ||
            (el.tagName === 'LINK' && el.sheet)).length;
        progress(10 + Math.floor(85 * count / resources.length));
    }

    function record(event) {
        if (event.target instanceof Element) {
            settled.add(event.target);
            if (document.readyState === "loading" && event.target !== document.currentScript && event.target !== selfScript) {
                progress(Math.min(9, target + 2));
            }
            update();
        }
    }

    function parsed() {
        resources = Array.from(document.querySelectorAll(
            'link[rel~="stylesheet"]:not([disabled]), script[src], img:not([loading="lazy" i])'
        )).filter(el => el !== selfScript);
        progress(10);
        update();
    }

    const selfScript = document.currentScript;
    const watchTheme = new MutationObserver(theme);
    const watchBody = new MutationObserver(mount);
    function mount() {
        if (!document.body || finished) return;
        watchBody.disconnect();
        theme();
        document.body.prepend(panel);
    }

    function finish(success) {
        if (finished) return;
        finished = true;
        clearTimeout(limit);
        cancelAnimationFrame(frame);
        events.abort();
        watchTheme.disconnect();
        watchBody.disconnect();
        if (success) paint(100);
        if (!success || reduced.matches || document.hidden) {
            panel.remove();
            return;
        }
        panel.setAttribute('data-done', '');
        panel.addEventListener('transitionend', () => panel.remove(), { once: true });
        setTimeout(() => panel.remove(), 400);
    }

    /* Защита от зависших запросов */
    const limit = setTimeout(() => finish(false), 15000);
    window.addEventListener('load', () => finish(true), { signal: events.signal });
    window.addEventListener('pagehide', () => finish(false), { signal: events.signal });
    document.addEventListener('load', record, options);
    document.addEventListener('error', record, options);
    watchTheme.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    watchBody.observe(root, { childList: true });
    mount();
    if (document.readyState === 'loading') {
        document.addEventListener('readystatechange', () => {
            if (document.readyState === 'interactive') parsed();
        }, options);
    } else parsed();
})();