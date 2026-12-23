// ======================================
// НИЖНЯЯ МОБИЛЬНАЯ НАВИГАЦИЯ
// ======================================

;(() => {

    const scriptUrl = document.currentScript.src;

    // Корневая директория сайта

    const siteRoot = new URL('../', scriptUrl);

    // Адрес главной страницы

    const homePage = new URL('index.html', siteRoot);

    // Мобильная ширина экрана

    const mobileMedia = window.matchMedia(
        '(min-width: 320px) and (max-width: 480px)'
    );

    // Настройки свайпов

    const swipeDistance = 60;
    const edgeDistance = 30;
    const dragDistance = 8;

    // Восстановление сохранённой темы

    try {

        const savedTheme = localStorage.getItem('theme');

        document.documentElement.setAttribute(
            'data-theme',
            savedTheme === 'dark' ? 'dark' : 'light'
        );

    } catch (error) {

        console.warn('Не удалось получить сохранённую тему.');
    }

    // ======================================
    // ИНИЦИАЛИЗАЦИЯ НАВИГАЦИИ
    // ======================================

    async function initNavigation() {

        let headerActions = document.getElementById('headerActions');

        const originalNavigation = Boolean(headerActions);

        let placeholder = null;
        let originalElements = [];
        let navigationLinks = [];

        let screenGesture = null;
        let navigationGesture = null;
        let loading = false;
        let initialized = false;
        let suppressClickUntil = 0;

        // Сохранение первоначального положения

        if (headerActions) {

            placeholder = document.createComment(
                'Действия пользователя'
            );

            headerActions.before(placeholder);
        }

        // ======================================
        // ЗАГРУЗКА НАВИГАЦИИ С ГЛАВНОЙ СТРАНИЦЫ
        // ======================================

        async function loadNavigation() {

            if (headerActions) return true;

            try {

                const response = await fetch(homePage.href);

                if (!response.ok) {

                    throw new Error(
                        'Ошибка загрузки: ' + response.status
                    );
                }

                const html = await response.text();

                const parser = new DOMParser();

                const page = parser.parseFromString(
                    html,
                    'text/html'
                );

                const actions = page.getElementById('headerActions');

                if (!actions) {

                    throw new Error(
                        'Контейнер headerActions не найден'
                    );
                }

                headerActions = document.importNode(actions, true);

                // Исправление относительных путей

                headerActions.querySelectorAll('a[href]').forEach((link) => {

                    const href = link.getAttribute('href');

                    link.href = new URL(href, homePage).href;
                });

                return true;

            } catch (error) {

                console.error(
                    'Не удалось загрузить нижнюю навигацию:',
                    error
                );

                return false;
            }
        }

        // ======================================
        // ПОДГОТОВКА ССЫЛОК
        // ======================================

        function prepareNavigation() {

            const homeLink = headerActions.querySelector(
                '.header__action--home'
            );

            const favoritesLink = headerActions.querySelector(
                'a[href$="favorites.html"]'
            );

            const cartLink = headerActions.querySelector(
                '.header__action--cart'
            );

            const profileLink = headerActions.querySelector(
                'a[href$="login.html"]'
            );

            if (
                !homeLink ||
                !favoritesLink ||
                !cartLink ||
                !profileLink
            ) {
                return false;
            }

            // Сохранение исходного порядка

            originalElements = Array.from(
                headerActions.children
            );

            // Порядок мобильной навигации

            navigationLinks = [
                {
                    element: homeLink,
                    name: 'Главная'
                },
                {
                    element: favoritesLink,
                    name: 'Избранное'
                },
                {
                    element: cartLink,
                    name: 'Корзина'
                },
                {
                    element: profileLink,
                    name: 'Профиль'
                }
            ];

            // Сохранение исходных атрибутов

            navigationLinks.forEach((item) => {

                item.target = item.element.getAttribute('target');

                item.label = item.element.getAttribute('aria-label');

                item.current = item.element.getAttribute('aria-current');
            });

            return true;
        }

        // ======================================
        // ОПРЕДЕЛЕНИЕ АКТИВНОЙ СТРАНИЦЫ
        // ======================================

        function normalizePath(path) {

            return path.replace(/\/index\.html$/, '/');
        }

        function getActiveIndex() {

            const currentPath = normalizePath(
                window.location.pathname
            );

            return navigationLinks.findIndex((item) => {

                const path = normalizePath(
                    new URL(item.element.href).pathname
                );

                return path === currentPath;
            });
        }

        function updateActiveLink() {

            const activeIndex = getActiveIndex();

            navigationLinks.forEach((item, index) => {

                if (index === activeIndex) {

                    item.element.setAttribute(
                        'aria-current',
                        'page'
                    );

                } else {

                    item.element.removeAttribute('aria-current');
                }
            });
        }

        // ======================================
        // МОБИЛЬНАЯ НАВИГАЦИЯ
        // ======================================

        function showMobileNavigation() {

            headerActions.classList.add('navigation-bottom');

            headerActions.setAttribute('role', 'navigation');

            headerActions.setAttribute(
                'aria-label',
                'Нижняя навигация'
            );

            navigationLinks.forEach((item) => {

                headerActions.appendChild(item.element);

                item.element.removeAttribute('target');

                item.element.setAttribute(
                    'aria-label',
                    item.name
                );
            });

            document.body.appendChild(headerActions);

            updateActiveLink();
        }

        // Восстановление атрибутов

        function restoreAttribute(element, attribute, value) {

            if (value === null) {

                element.removeAttribute(attribute);

            } else {

                element.setAttribute(attribute, value);
            }
        }

        // Возвращение навигации на десктоп

        function restoreDesktopNavigation() {

            if (!headerActions) return;

            if (!originalNavigation) {

                headerActions.remove();

                return;
            }

            headerActions.classList.remove('navigation-bottom');

            headerActions.removeAttribute('role');

            headerActions.removeAttribute('aria-label');

            placeholder.after(headerActions);

            originalElements.forEach((element) => {

                headerActions.appendChild(element);
            });

            navigationLinks.forEach((item) => {

                restoreAttribute(
                    item.element,
                    'target',
                    item.target
                );

                restoreAttribute(
                    item.element,
                    'aria-label',
                    item.label
                );

                restoreAttribute(
                    item.element,
                    'aria-current',
                    item.current
                );
            });
        }

        // ======================================
        // ПЕРЕХОД МЕЖДУ СТРАНИЦАМИ
        // ======================================

        function navigateTo(index) {

            if (index < 0 || index >= navigationLinks.length) {
                return;
            }

            if (index === getActiveIndex()) return;

            const link = navigationLinks[index].element;

            window.location.assign(link.href);
        }

        // Проверка открытых меню

        function isNavigationBlocked() {

            return (
                document.body.classList.contains('side-menu-open') ||
                document.body.classList.contains('drawer-dragging') ||
                document.body.classList.contains('no-scroll') ||
                document.documentElement.classList.contains('no-scroll') ||
                document.querySelector(
                    '.header__catalog--btn.is-active, ' +
                    'dialog[open], ' +
                    '[role="dialog"][aria-hidden="false"]'
                ) !== null
            );
        }

        // ======================================
        // СВАЙП ПО НИЖНЕЙ НАВИГАЦИИ
        // ======================================

        function getLinkIndexByPosition(clientX) {

            let nearestIndex = -1;
            let nearestDistance = Infinity;

            navigationLinks.forEach((item, index) => {

                const rect = item.element.getBoundingClientRect();

                const center = rect.left + rect.width / 2;

                const distance = Math.abs(clientX - center);

                if (distance < nearestDistance) {

                    nearestDistance = distance;
                    nearestIndex = index;
                }
            });

            return nearestIndex;
        }

        // Подсветка иконки под пальцем

        function previewLink(index) {

            headerActions.classList.add('is-dragging');

            navigationLinks.forEach((item, itemIndex) => {

                item.element.classList.toggle(
                    'is-preview',
                    itemIndex === index
                );
            });
        }

        // Сброс предварительной подсветки

        function clearPreview() {

            if (!headerActions) return;

            headerActions.classList.remove('is-dragging');

            navigationLinks.forEach((item) => {

                item.element.classList.remove('is-preview');
            });
        }

        function bindNavigationGestures() {

            // Начало касания панели

            headerActions.addEventListener('touchstart', (event) => {

                navigationGesture = null;

                if (!mobileMedia.matches) return;
                if (isNavigationBlocked()) return;
                if (event.touches.length !== 1) return;

                const touch = event.touches[0];

                navigationGesture = {
                    startX: touch.clientX,
                    startY: touch.clientY,
                    dragging: false
                };

            }, { passive: true });

            // Перемещение пальца по иконкам

            headerActions.addEventListener('touchmove', (event) => {

                if (!navigationGesture) return;

                if (
                    event.touches.length !== 1 ||
                    isNavigationBlocked()
                ) {
                    navigationGesture = null;
                    clearPreview();
                    return;
                }

                const touch = event.touches[0];

                const dx = touch.clientX - navigationGesture.startX;

                const dy = touch.clientY - navigationGesture.startY;

                if (!navigationGesture.dragging) {

                    if (
                        Math.abs(dx) < dragDistance &&
                        Math.abs(dy) < dragDistance
                    ) {
                        return;
                    }

                    if (Math.abs(dy) > Math.abs(dx)) {

                        navigationGesture = null;
                        return;
                    }

                    navigationGesture.dragging = true;
                }

                if (event.cancelable) {
                    event.preventDefault();
                }

                const index = getLinkIndexByPosition(
                    touch.clientX
                );

                previewLink(index);

            }, { passive: false });

            // Отпускание пальца

            headerActions.addEventListener('touchend', (event) => {

                const gesture = navigationGesture;

                navigationGesture = null;

                clearPreview();

                if (!gesture || !gesture.dragging) return;

                if (!event.changedTouches.length) return;

                if (event.cancelable) {
                    event.preventDefault();
                }

                suppressClickUntil = Date.now() + 400;

                if (isNavigationBlocked()) return;

                const touch = event.changedTouches[0];

                const rect = headerActions.getBoundingClientRect();

                // Отмена перехода при выходе далеко за пределы панели

                if (
                    touch.clientY < rect.top - 30 ||
                    touch.clientY > rect.bottom + 30
                ) {
                    return;
                }

                const index = getLinkIndexByPosition(
                    touch.clientX
                );

                navigateTo(index);

            }, { passive: false });

            // Отмена касания

            headerActions.addEventListener('touchcancel', () => {

                navigationGesture = null;

                clearPreview();
            });

            // Защита от двойного перехода после свайпа

            headerActions.addEventListener('click', (event) => {

                if (!mobileMedia.matches) return;

                if (
                    event.detail !== 0 &&
                    Date.now() < suppressClickUntil
                ) {
                    event.preventDefault();
                    event.stopPropagation();
                }

            }, true);
        }

        // ======================================
        // СВАЙП ПО ВСЕЙ ОБЛАСТИ ЭКРАНА
        // ======================================

        function isExcludedElement(element) {

            if (!(element instanceof Element)) return true;

            if (element.closest(`
                input,
                textarea,
                select,
                button,
                [contenteditable="true"],
                .navigation-bottom,
                .side-menu,
                .side-menu-overlay,
                .floating-controls,
                .header__catalog-dropdown,
                .banner,
                .services,
                .swiper,
                .slider,
                .modal__city,
                .modal__callback,
                .cookie__notifications,
                [data-no-swipe]
            `)) {
                return true;
            }

            let parent = element;

            while (parent && parent !== document.body) {

                const styles = getComputedStyle(parent);

                if (
                    ['auto', 'scroll'].includes(styles.overflowX) &&
                    parent.scrollWidth > parent.clientWidth + 1
                ) {
                    return true;
                }

                parent = parent.parentElement;
            }

            return false;
        }

        // Начало касания экрана

        document.addEventListener('touchstart', (event) => {

            screenGesture = null;

            if (!initialized) return;
            if (!mobileMedia.matches) return;
            if (isNavigationBlocked()) return;
            if (event.touches.length !== 1) return;
            if (isExcludedElement(event.target)) return;

            const touch = event.touches[0];

            // Оставляем края экрана для бокового меню
            // и системных жестов телефона

            if (
                touch.clientX < edgeDistance ||
                touch.clientX > window.innerWidth - edgeDistance
            ) {
                return;
            }

            const activeIndex = getActiveIndex();

            if (activeIndex === -1) return;

            screenGesture = {
                startX: touch.clientX,
                startY: touch.clientY,
                startTime: Date.now(),
                activeIndex: activeIndex,
                horizontal: false
            };

        }, { passive: true });

        // Перемещение пальца по экрану

        document.addEventListener('touchmove', (event) => {

            if (!screenGesture) return;

            if (
                event.touches.length !== 1 ||
                isNavigationBlocked()
            ) {
                screenGesture = null;
                return;
            }

            const touch = event.touches[0];

            const dx = touch.clientX - screenGesture.startX;

            const dy = touch.clientY - screenGesture.startY;

            if (!screenGesture.horizontal) {

                if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) {
                    return;
                }

                // Сохраняем вертикальную прокрутку

                if (Math.abs(dy) >= Math.abs(dx)) {

                    screenGesture = null;
                    return;
                }

                screenGesture.horizontal = true;
            }

            if (event.cancelable) {
                event.preventDefault();
            }

        }, { passive: false });

        // Завершение свайпа по экрану

        document.addEventListener('touchend', (event) => {

            const gesture = screenGesture;

            screenGesture = null;

            if (!gesture) return;
            if (!mobileMedia.matches) return;
            if (isNavigationBlocked()) return;
            if (!event.changedTouches.length) return;

            const touch = event.changedTouches[0];

            const dx = touch.clientX - gesture.startX;

            const dy = touch.clientY - gesture.startY;

            const duration = Date.now() - gesture.startTime;

            if (Math.abs(dx) < swipeDistance) return;

            if (Math.abs(dx) < Math.abs(dy) * 1.5) return;

            if (duration > 800) return;

            const direction = dx < 0 ? 1 : -1;

            const nextIndex = gesture.activeIndex + direction;

            if (event.cancelable) {
                event.preventDefault();
            }

            navigateTo(nextIndex);

        }, { passive: false });

        // Отмена касания

        document.addEventListener('touchcancel', () => {

            screenGesture = null;
        });

        // ======================================
        // ОБНОВЛЕНИЕ НАВИГАЦИИ
        // ======================================

        async function updateNavigation() {

            screenGesture = null;
            navigationGesture = null;

            clearPreview();

            if (!mobileMedia.matches) {

                if (initialized) {
                    restoreDesktopNavigation();
                }

                return;
            }

            if (loading) return;

            if (!initialized) {

                loading = true;

                const loaded = await loadNavigation();

                loading = false;

                if (!loaded || !prepareNavigation()) return;

                bindNavigationGestures();

                initialized = true;
            }

            if (mobileMedia.matches) {
                showMobileNavigation();
            }
        }

        // Первоначальная загрузка

        await updateNavigation();

        // Изменение ширины экрана

        if (mobileMedia.addEventListener) {

            mobileMedia.addEventListener(
                'change',
                updateNavigation
            );

        } else {

            mobileMedia.addListener(updateNavigation);
        }
    }

    // Запуск после загрузки HTML

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initNavigation
        );

    } else {

        initNavigation();
    }

})();