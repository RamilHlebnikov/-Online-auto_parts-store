document.addEventListener('DOMContentLoaded', () => {

    // Безопасное получение данных из локального хранилища
    function getStorageItem(key, fallback = null) {
        try {
            return localStorage.getItem(key) ?? fallback;
        } catch (error) {
            console.warn('Не удалось получить данные из хранилища', error);
            return fallback;
        }
    }

    // Безопасное сохранение данных в локальное хранилище
    function setStorageItem(key, value) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.warn('Не удалось сохранить данные в хранилище', error);
            return false;
        }
    }

    // Уведомление Cookie
    const cookieNotification = document.querySelector('#cookie-notifications');
    const cookieAccept = document.querySelector('.cookie__accept');
    const cookieDecline = document.querySelector('.cookie__decline');
    const cookieSettingsToggle = document.querySelector('.cookie__settings--toggle');
    const cookiePreferences = document.querySelector('#cookie-preferences');
    const cookieSave = document.querySelector('.cookie__save');

    const cookieAnalytics = document.querySelector('#cookie-analytics');
    const cookieMarketing = document.querySelector('#cookie-marketing');

    // Версия системы согласия
    const COOKIE_CONSENT_VERSION = '1.0';

    // Ключ хранения настроек в localStorage
    const COOKIE_STORAGE_KEY = 'cookieConsent';


    // Получение сохранённого согласия
    const getCookieConsent = () => {

        try {

            const savedConsent = localStorage.getItem(COOKIE_STORAGE_KEY);

            if (!savedConsent) return null;

            const consent = JSON.parse(savedConsent);

            // Проверка версии системы согласия
            if (
                !consent ||
                consent.version !== COOKIE_CONSENT_VERSION
            ) {
                return null;
            }

            return {
                necessary: true,
                analytics: consent.analytics === true,
                marketing: consent.marketing === true,
                version: consent.version,
                updatedAt: consent.updatedAt
            };

        } catch (error) {

            console.warn(
                'Не удалось прочитать настройки Cookie:',
                error
            );

            return null;
        }
    };


    // Сохранение согласия
    const saveCookieConsent = (analytics, marketing) => {

        const consent = {
            necessary: true,
            analytics: analytics === true,
            marketing: marketing === true,
            version: COOKIE_CONSENT_VERSION,
            updatedAt: new Date().toISOString()
        };

        try {

            localStorage.setItem(
                COOKIE_STORAGE_KEY,
                JSON.stringify(consent)
            );

            return true;

        } catch (error) {

            console.warn(
                'Не удалось сохранить настройки Cookie:',
                error
            );

            return false;
        }
    };


    // Закрытие дополнительных настроек
    const closeCookiePreferences = () => {

        if (cookiePreferences) {
            cookiePreferences.hidden = true;
        }

        cookieSettingsToggle?.setAttribute(
            'aria-expanded',
            'false'
        );
    };


    // Скрытие уведомления
    const hideCookieNotification = () => {

        if (!cookieNotification) return;

        closeCookiePreferences();

        cookieNotification.hidden = true;
    };


    // Отображение уведомления
    const showCookieNotification = () => {

        if (!cookieNotification) return;

        cookieNotification.hidden = false;
    };


    // Восстановление ранее сохранённых настроек
    const restoreCookiePreferences = (consent) => {

        if (cookieAnalytics) {
            cookieAnalytics.checked = consent?.analytics === true;
        }

        if (cookieMarketing) {
            cookieMarketing.checked = consent?.marketing === true;
        }
    };


    // Проверка ранее сохранённого согласия
    const savedCookieConsent = getCookieConsent();

    restoreCookiePreferences(savedCookieConsent);

    if (savedCookieConsent) {

        hideCookieNotification();

    } else {

        showCookieNotification();
    }


    // Принять все категории Cookie
    cookieAccept?.addEventListener('click', () => {
        saveCookieConsent(true, true);

        restoreCookiePreferences({
            analytics: true,
            marketing: true
        });

        hideCookieNotification();
    });


    // Отклонить необязательные категории Cookie
    cookieDecline?.addEventListener('click', () => {
        saveCookieConsent(false, false);

        restoreCookiePreferences({
            analytics: false,
            marketing: false
        });

        hideCookieNotification();
    });


    // Открытие и закрытие дополнительных настроек
    cookieSettingsToggle?.addEventListener('click', () => {

        if (!cookiePreferences) return;

        const isExpanded =
            cookieSettingsToggle.getAttribute('aria-expanded') === 'true';

        // Изменение состояния панели
        cookiePreferences.hidden = isExpanded;

        cookieSettingsToggle.setAttribute(
            'aria-expanded',
            String(!isExpanded)
        );

        // Перемещение фокуса на аналитические настройки
        if (!isExpanded) {

            cookieAnalytics?.focus();
        }
    });


    // Сохранение индивидуальных настроек Cookie
    cookieSave?.addEventListener('click', () => {
        const analyticsEnabled = cookieAnalytics?.checked ?? false;
        const marketingEnabled = cookieMarketing?.checked ?? false;

        saveCookieConsent(analyticsEnabled, marketingEnabled);

        hideCookieNotification();
    });

    // Управление прокруткой страницы при открытии модальных окон
    const activeModals = new Set();

    let savedScrollPosition = 0;

    // Блокировка прокрутки страницы
    function lockPageScroll(modal) {
        if (!modal || activeModals.has(modal)) return;

        if (activeModals.size === 0) {
            savedScrollPosition = window.scrollY;

            document.documentElement.classList.add(
                'modal-scroll-locked'
            );
        }

        activeModals.add(modal);
    }

    // Восстановление прокрутки страницы
    function unlockPageScroll(modal) {
        if (!modal || !activeModals.has(modal)) return;

        activeModals.delete(modal);

        if (activeModals.size > 0) return;

        document.documentElement.classList.remove(
            'modal-scroll-locked'
        );

        window.scrollTo({
            top: savedScrollPosition,
            behavior: 'instant'
        });
    }

    // Защита от прокрутки фона на сенсорных устройствах
    document.addEventListener('touchmove', (event) => {
        if (activeModals.size === 0) return;
        if (event.touches.length !== 1) return;

        const scrollContainer = event.target.closest(
            '.modal__city--list, .modal__callback'
        );

        if (
            scrollContainer &&
            [...activeModals].some(modal => modal.contains(scrollContainer)) &&
            scrollContainer.scrollHeight > scrollContainer.clientHeight
        ) {
            return;
        }

        if (event.cancelable) {
            event.preventDefault();
        }
    }, { passive: false });

    // Модальное окно выбора города
    const openBtn = document.querySelector('.city__selector');
    const modalOverlay = document.getElementById('city-modal');
    const modalWindow = modalOverlay?.querySelector('.modal__city');
    const closeBtn = document.querySelector('.modal__city--close');
    const cityLinks = document.querySelectorAll('.modal__city--link');
    const cityList = document.querySelector('.modal__city--list');
    const cityNameSpan = document.querySelector('.city__name');
    const searchInput = document.querySelector('.modal__city--input');

    let selectedCity = getStorageItem('selectedCity');
    let previousFocus = null;
    let backgroundElements = [];


    // Настройка доступности модального окна
    if (modalOverlay && modalWindow) {

        modalWindow.setAttribute('role', 'dialog');
        modalWindow.setAttribute('aria-modal', 'true');
        modalWindow.setAttribute('aria-labelledby', 'city-modal-title');

        modalOverlay.setAttribute('aria-hidden', 'true');

        const modalTitle = modalOverlay.querySelector('.modal__city--title');

        if (modalTitle) {
            modalTitle.id = 'city-modal-title';
        }

        if (searchInput) {
            searchInput.setAttribute('aria-label', 'Поиск города');
        }

        if (cityList) {
            cityList.setAttribute('aria-label', 'Список городов');
        }

        if (openBtn) {
            openBtn.setAttribute('aria-haspopup', 'dialog');
            openBtn.setAttribute('aria-expanded', 'false');
            openBtn.setAttribute('aria-controls', 'city-modal');
        }
    }


    // Восстановление ранее выбранного города
    if (selectedCity) {

        if (cityNameSpan) {
            cityNameSpan.textContent = selectedCity;
        }

        cityLinks.forEach(link => {

            link.classList.toggle(
                'modal__city--link-active',
                link.textContent.trim() === selectedCity
            );
        });
    }


    // Получение видимых городов
    const getVisibleCityLinks = () => {

        return Array.from(cityLinks).filter(link => {

            const item = link.closest('.modal__city--item');

            return item && item.style.display !== 'none';
        });
    };


    // Подсветка активного города
    const setActiveCity = (link) => {

        cityLinks.forEach(cityLink => {

            cityLink.classList.toggle(
                'modal__city--link-active',
                cityLink === link
            );
        });
    };


    // Сброс фильтров поиска
    const resetFilters = () => {

        const items = document.querySelectorAll('.modal__city--item');

        items.forEach(item => {
            item.style.display = '';
        });

        cityLinks.forEach(link => {

            link.classList.toggle(
                'modal__city--link-active',
                link.textContent.trim() === selectedCity
            );
        });
    };


    // Блокировка фона модального окна
    const lockBackground = () => {

        lockPageScroll(modalOverlay);

        backgroundElements = Array.from(
            modalOverlay.parentElement.children
        )
        .filter(element => element !== modalOverlay)
        .map(element => ({

            element: element,
            inert: element.inert,
            ariaHidden: element.getAttribute('aria-hidden')

        }));

        backgroundElements.forEach(({ element }) => {

            element.inert = true;
        });
    };


    // Восстановление фона
    const unlockBackground = () => {

        unlockPageScroll(modalOverlay);

        backgroundElements.forEach(({ element, inert }) => {

            element.inert = inert;
        });

        backgroundElements.forEach(({ element, ariaHidden }) => {

            if (ariaHidden === null) {

                element.removeAttribute('aria-hidden');

            } else {

                element.setAttribute('aria-hidden', ariaHidden);
            }
        });

        backgroundElements = [];
    };


    // Открытие модального окна
    const openModal = () => {

        if (!modalOverlay || !modalWindow) return;

        previousFocus = document.activeElement;

        modalOverlay.classList.add('modal__overlay--active');
        modalOverlay.setAttribute('aria-hidden', 'false');

        openBtn?.setAttribute('aria-expanded', 'true');

        lockBackground();

        if (searchInput) {

            searchInput.value = '';

            resetFilters();
        }

        // Перемещение фокуса на поиск
        requestAnimationFrame(() => {

            searchInput?.focus();
        });
    };


    // Закрытие модального окна
    const closeModal = () => {

        if (!modalOverlay) return;

        modalOverlay.classList.remove('modal__overlay--active');
        modalOverlay.setAttribute('aria-hidden', 'true');

        openBtn?.setAttribute('aria-expanded', 'false');

        unlockBackground();

        // Возврат фокуса на элемент открытия
        if (previousFocus && previousFocus.isConnected) {

            previousFocus.focus({ preventScroll: true });
        }
    };


    // Открытие по кнопке выбора города
    if (openBtn && modalOverlay) {

        openBtn.addEventListener('click', openModal);

        // Закрытие по кнопке
        closeBtn?.addEventListener('click', closeModal);

        // Закрытие при клике вне окна
        modalOverlay.addEventListener('click', (e) => {

            if (e.target === modalOverlay) {

                closeModal();
            }
        });
    }


    // Выбор города
    const selectCity = (link) => {

        if (!link) return;

        selectedCity = link.textContent.trim();

        // Сохранение выбранного города
        setStorageItem('selectedCity', selectedCity);

        // Отображение города в шапке
        if (cityNameSpan) {

            cityNameSpan.textContent = selectedCity;
        }

        // Обновление активного города
        setActiveCity(link);

        closeModal();
    };


    // Обработчики выбора города
    cityLinks.forEach(link => {

        link.addEventListener('click', (e) => {

            e.preventDefault();

            selectCity(link);
        });
    });


    // Живой поиск городов
    if (searchInput) {

        searchInput.addEventListener('input', function() {

            const query = this.value.toLowerCase().trim();

            const items = document.querySelectorAll('.modal__city--item');

            let visibleCount = 0;
            let lastVisibleLink = null;

            items.forEach(item => {

                const link = item.querySelector('.modal__city--link');

                if (!link) return;

                const cityName = link.textContent.toLowerCase();

                if (cityName.includes(query)) {

                    item.style.display = '';

                    visibleCount++;

                    lastVisibleLink = link;

                } else {

                    item.style.display = 'none';
                }
            });

            // Подсветка единственного найденного города
            if (visibleCount === 1 && query !== '') {

                setActiveCity(lastVisibleLink);

            } else {

                setActiveCity(null);
            }
        });


        // Управление поиском с клавиатуры
        searchInput.addEventListener('keydown', (e) => {

            const visibleLinks = getVisibleCityLinks();

            // ArrowDown — переход к первому результату
            if (e.key === 'ArrowDown') {

                e.preventDefault();

                visibleLinks[0]?.focus();
            }

            // Enter — выбор города
            if (e.key === 'Enter') {

                e.preventDefault();

                if (visibleLinks.length === 0) return;

                const query = searchInput.value.trim();

                // При пустом поиске выбираем ранее выбранный город
                if (query === '' && selectedCity) {

                    const selectedLink = visibleLinks.find(link => {

                        return link.textContent.trim() === selectedCity;
                    });

                    if (selectedLink) {

                        selectCity(selectedLink);

                        return;
                    }
                }

                // При поиске выбираем первый найденный город
                if (query !== '') {

                    selectCity(visibleLinks[0]);
                }
            }
        });
    }


    // Навигация по городам с клавиатуры
    if (cityList) {

        cityList.addEventListener('keydown', (e) => {

            const visibleLinks = getVisibleCityLinks();

            const currentIndex = visibleLinks.indexOf(
                document.activeElement
            );

            if (currentIndex === -1 || visibleLinks.length === 0) return;

            let nextIndex = currentIndex;

            switch (e.key) {

                case 'ArrowDown':

                    e.preventDefault();

                    nextIndex = (currentIndex + 1) % visibleLinks.length;

                    break;

                case 'ArrowUp':

                    e.preventDefault();

                    nextIndex = (
                        currentIndex - 1 + visibleLinks.length
                    ) % visibleLinks.length;

                    break;

                case 'Home':

                    e.preventDefault();

                    nextIndex = 0;

                    break;

                case 'End':

                    e.preventDefault();

                    nextIndex = visibleLinks.length - 1;

                    break;

                default:

                    return;
            }

            visibleLinks[nextIndex].focus();
        });
    }


    // Закрытие по Escape и ограничение Tab-навигации
    document.addEventListener('keydown', (e) => {

        if (
            !modalOverlay ||
            !modalWindow ||
            !modalOverlay.classList.contains('modal__overlay--active')
        ) {
            return;
        }

        // Escape — закрытие окна
        if (e.key === 'Escape') {

            e.preventDefault();

            closeModal();

            return;
        }

        // Tab — управление фокусом внутри окна
        if (e.key === 'Tab') {

            const focusableElements = Array.from(
                modalWindow.querySelectorAll(
                    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            ).filter(element => {

                return element.getClientRects().length > 0;
            });

            if (focusableElements.length === 0) {

                e.preventDefault();

                return;
            }

            const firstElement = focusableElements[0];

            const lastElement = focusableElements[
                focusableElements.length - 1
            ];

            // Если фокус оказался вне окна
            if (!modalWindow.contains(document.activeElement)) {

                e.preventDefault();

                firstElement.focus();

                return;
            }

            // Shift + Tab с первого элемента
            if (
                e.shiftKey &&
                document.activeElement === firstElement
            ) {

                e.preventDefault();

                lastElement.focus();
            }

            // Tab с последнего элемента
            else if (
                !e.shiftKey &&
                document.activeElement === lastElement
            ) {

                e.preventDefault();

                firstElement.focus();
            }
        }
    });

    // Синхронизация выбранного города между вкладками
    window.addEventListener('storage', (event) => {

        if (
            event.key === 'selectedCity' ||
            event.key === null
        ) {

            // Получение актуального города
            selectedCity = getStorageItem('selectedCity');

            // Обновление названия города в шапке
            if (cityNameSpan) {
                cityNameSpan.textContent = selectedCity || 'не выбран';
            }

            // Обновление активного города в модальном окне
            cityLinks.forEach(link => {

                link.classList.toggle(
                    'modal__city--link-active',
                    link.textContent.trim() === selectedCity
                );
            });
        }
    });

    // Модальное окно "Заказать звонок"
    const callbackOverlay = document.getElementById('callback-modal');
    const callbackWindow = callbackOverlay?.querySelector('.modal__callback');

    const callbackClose = document.getElementById('callback-close');
    const callbackForm = document.getElementById('callback-form');

    const callbackName = callbackForm?.querySelector(
        '.modal__callback--input:not(.modal__callback--input-phone)'
    );

    const callbackPhone = callbackForm?.querySelector(
        '.modal__callback--input-phone'
    );

    let callbackPreviousFocus = null;
    let callbackBackgroundElements = [];


    // Настройка доступности модального окна
    if (callbackOverlay && callbackWindow) {

        callbackWindow.setAttribute('role', 'dialog');
        callbackWindow.setAttribute('aria-modal', 'true');
        callbackWindow.setAttribute(
            'aria-labelledby',
            'callback-modal-title'
        );

        callbackOverlay.setAttribute('aria-hidden', 'true');

        const callbackTitle = callbackOverlay.querySelector(
            '.modal__callback--title'
        );

        if (callbackTitle) {
            callbackTitle.id = 'callback-modal-title';
        }

        if (callbackName) {
            callbackName.setAttribute('aria-label', 'Ваше имя');
        }

        if (callbackPhone) {

            callbackPhone.setAttribute('aria-label', 'Номер телефона');

            // Мобильная цифровая клавиатура
            callbackPhone.setAttribute('inputmode', 'numeric');

            // Не более 10 цифр после +7
            callbackPhone.setAttribute('maxlength', '10');

            callbackPhone.setAttribute('autocomplete', 'tel-national');
        }
    }


    // Блокировка фона модального окна
    const lockCallbackBackground = () => {

        lockPageScroll(callbackOverlay);

        callbackBackgroundElements = Array.from(
            callbackOverlay.parentElement.children
        )
        .filter(element => element !== callbackOverlay)
        .map(element => ({

            element: element,
            inert: element.inert,
            ariaHidden: element.getAttribute('aria-hidden')

        }));

        callbackBackgroundElements.forEach(({ element }) => {

            element.inert = true;
        });
    };


    // Восстановление фона
    const unlockCallbackBackground = () => {

        unlockPageScroll(callbackOverlay);

        callbackBackgroundElements.forEach(({ element, inert }) => {

            element.inert = inert;
        });

        callbackBackgroundElements.forEach(({ element, ariaHidden }) => {

            if (ariaHidden === null) {

                element.removeAttribute('aria-hidden');

            } else {

                element.setAttribute('aria-hidden', ariaHidden);
            }
        });

        callbackBackgroundElements = [];
    };


    // Открытие модального окна "Заказать звонок"
    const openCallbackModal = () => {

        if (!callbackOverlay || !callbackWindow) return;

        callbackPreviousFocus = document.activeElement;

        callbackOverlay.hidden = false;

        callbackOverlay.classList.add('modal__overlay--active');

        callbackOverlay.setAttribute('aria-hidden', 'false');

        lockCallbackBackground();

        // Перемещение фокуса на поле имени
        requestAnimationFrame(() => {

            callbackName?.focus();
        });
    };

    // Открытие модального окна через консоль для проверки адаптива
    window.openCallbackModal = openCallbackModal;

    // Закрытие модального окна «Заказать звонок»
    const closeCallbackModal = () => {

        if (
            !callbackOverlay ||
            callbackOverlay.hidden
        ) {
            return;
        }

        callbackOverlay.classList.remove('modal__overlay--active');

        callbackOverlay.setAttribute('aria-hidden', 'true');

        callbackOverlay.hidden = true;

        unlockCallbackBackground();

        // Возврат фокуса на предыдущий элемент
        if (
            callbackPreviousFocus &&
            callbackPreviousFocus.isConnected
        ) {

            callbackPreviousFocus.focus({ preventScroll: true });
        }

        callbackPreviousFocus = null;
    };


    // Закрытие по кнопке
    callbackClose?.addEventListener('click', closeCallbackModal);


    // Закрытие нажатием за пределами окна
    callbackOverlay?.addEventListener('click', (e) => {

        if (e.target === callbackOverlay) {

            closeCallbackModal();
        }
    });

    // Проверка номера телефона

    if (callbackPhone) {

        callbackPhone.addEventListener('input', () => {

            // Удаление всех символов, кроме цифр
            callbackPhone.value = callbackPhone.value
                .replace(/\D/g, '')
                .slice(0, 10);
        });
    }


    // Обработка отправки формы

    callbackForm?.addEventListener('submit', (e) => {

        // Пока серверная отправка не реализована,
        // предотвращаем перезагрузку страницы
        e.preventDefault();
    });


    // Управление модальным окном с клавиатуры

    document.addEventListener('keydown', (e) => {

        if (
            !callbackOverlay ||
            !callbackWindow ||
            callbackOverlay.hidden
        ) {
            return;
        }

        // Escape — закрытие окна
        if (e.key === 'Escape') {

            e.preventDefault();

            closeCallbackModal();

            return;
        }

        // Tab — ограничение перехода фокуса внутри окна
        if (e.key === 'Tab') {

            const focusableElements = Array.from(
                callbackWindow.querySelectorAll(
                    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            ).filter(element => {

                return element.getClientRects().length > 0;
            });

            if (focusableElements.length === 0) {

                e.preventDefault();

                return;
            }

            const firstElement = focusableElements[0];

            const lastElement = focusableElements[
                focusableElements.length - 1
            ];

            // Если фокус оказался вне окна
            if (!callbackWindow.contains(document.activeElement)) {

                e.preventDefault();

                firstElement.focus();

                return;
            }

            // Shift + Tab с первого элемента
            if (
                e.shiftKey &&
                document.activeElement === firstElement
            ) {

                e.preventDefault();

                lastElement.focus();
            }

            // Tab с последнего элемента
            else if (
                !e.shiftKey &&
                document.activeElement === lastElement
            ) {

                e.preventDefault();

                firstElement.focus();
            }
        }
    });


    // Боковое меню
    {
        const menuToggle = document.getElementById('sideMenuToggle');
        const navMenu = document.querySelector('.top__bar--nav');
        const rightMenu = document.querySelector('.top__bar--right');

        // Смартфоны и планшеты
        const menuMedia = window.matchMedia('(width < 992px)');

        // Только смартфоны
        const mobileMedia = window.matchMedia('(width < 768px)');

        if (menuToggle && navMenu && rightMenu) {

            // Создание затемнения
            const overlay = document.createElement('div');
            overlay.className = 'side-menu-overlay';
            overlay.id = 'sideMenuOverlay';

            // Создание боковой панели
            const sideMenu = document.createElement('aside');
            sideMenu.className = 'side-menu';
            sideMenu.id = 'sideMenu';
            sideMenu.setAttribute('aria-hidden', 'true');
            sideMenu.inert = true;

            // Контейнер ссылок
            const menuContent = document.createElement('div');
            menuContent.className = 'side-menu__content';
            menuContent.id = 'sideMenuContent';

            sideMenu.appendChild(menuContent);

            document.body.append(overlay, sideMenu);

            // Запоминаем исходное расположение ссылок
            const navPlaceholder = document.createComment('nav');
            const rightPlaceholder = document.createComment('right');

            navMenu.parentNode.insertBefore(navPlaceholder, navMenu);
            rightMenu.parentNode.insertBefore(rightPlaceholder, rightMenu);

            let isOpen = false;

            // Перемещение ссылок в боковое меню
            const moveLinksIntoMenu = () => {

                // Информация и сотрудничество на смартфонах
                if (mobileMedia.matches) {
                    menuContent.appendChild(navMenu);
                }

                // Остальные ссылки на смартфонах и планшетах
                menuContent.appendChild(rightMenu);
            };

            // Возвращение ссылок на исходные места
            const restoreLinks = () => {

                navPlaceholder.parentNode.insertBefore(
                    navMenu,
                    navPlaceholder.nextSibling
                );

                rightPlaceholder.parentNode.insertBefore(
                    rightMenu,
                    rightPlaceholder.nextSibling
                );
            };

            // Открытие меню
            const openMenu = () => {

                if (!menuMedia.matches || isOpen) return;

                isOpen = true;

                moveLinksIntoMenu();

                sideMenu.inert = false;

                sideMenu.classList.add('is-active');
                overlay.classList.add('is-active');

                sideMenu.setAttribute('aria-hidden', 'false');

                menuToggle.setAttribute('aria-expanded', 'true');

                document.body.classList.add('side-menu-open');
            };

            // Закрытие меню
            const closeMenu = () => {

                if (!isOpen) return;

                isOpen = false;

                sideMenu.classList.remove('is-active');
                overlay.classList.remove('is-active');

                sideMenu.setAttribute('aria-hidden', 'true');
                sideMenu.inert = true;

                menuToggle.setAttribute('aria-expanded', 'false');

                document.body.classList.remove('side-menu-open');

                restoreLinks();
            };

            // Кнопка открытия и закрытия меню
            menuToggle.addEventListener('click', (e) => {

                e.preventDefault();

                if (isOpen) {
                    closeMenu();
                } else {
                    openMenu();
                }
            });

            // Закрытие по затемнению
            overlay.addEventListener('click', closeMenu);

            // Закрытие после перехода по ссылке
            sideMenu.addEventListener('click', (e) => {

                if (e.target.closest('a')) {
                    closeMenu();
                }
            });

            // Закрытие клавишей Escape
            document.addEventListener('keydown', (e) => {

                if (e.key === 'Escape' && isOpen) {
                    closeMenu();
                    menuToggle.focus({ preventScroll: true });
                }
            });

            // Обработка изменения ширины экрана
            const handleResize = () => {

                // Переход на десктопную версию
                if (!menuMedia.matches) {
                    closeMenu();
                    return;
                }

                // Обновление содержимого открытого меню
                if (isOpen) {
                    restoreLinks();
                    moveLinksIntoMenu();
                }
            };

            // Отслеживание переходов между адаптивами
            [mobileMedia, menuMedia].forEach(media => {

                if (media.addEventListener) {
                    media.addEventListener('change', handleResize);
                } else {
                    media.addListener(handleResize);
                }
            });
        }
    }

    // Слайдер баннера
    (() => {
        function initBanner() {
            const slider = document.querySelector('.banner__slider');
            const track = slider?.querySelector('.banner__slides');
            if (!track || track.dataset.bannerReady) return;

            const slides = [...track.querySelectorAll('.banner__slide')];
            const dots = [...slider.querySelectorAll('.banner__dot')];
            const count = slides.length;
            if (count < 2) return;

            track.dataset.bannerReady = 'true';
            track.style.transition = 'none';
            const delay = 4000;
            const reduced = matchMedia('(prefers-reduced-motion: reduce)');
            const center = count > 2 ? 1 : 0;
            const wrap = n => (n + count) % count;
            const position = n => 'translate3d(' + (-100 * n) + '%,0,0)';
            let index = Math.max(0, slides.findIndex(s => s.classList.contains('banner__slide--active')));
            let timer, drag, motion;

            // Жесты внутри баннера и акций не передаём навигации страницы
            const area = slider.closest('.banner') || slider;
            for (const type of ['touchstart', 'pointerdown']) {
                area.addEventListener(type, e => e.stopPropagation(), { passive: true });
            }

            // Синхронизация точек со слайдом
            function updateDots(active) {
                dots.forEach((dot, i) => {
                    dot.classList.toggle('banner__dot--active', i === active);
                    dot.setAttribute('aria-current', String(i === active));
                });
            }

            function swipeStep(dx) {
                const threshold = Math.min(50, track.clientWidth * 0.15);
                return Math.abs(dx) >= threshold ? -Math.sign(dx) : 0;
            }

            // Располагаем соседние слайды по обе стороны от текущего
            function render() {
                slides.forEach((slide, i) => {
                    slide.style.order = wrap(i - index + center);
                    slide.classList.toggle('banner__slide--active', i === index);
                    slide.inert = i !== index;
                });
                updateDots(index);
                track.style.transform = position(center);
            }

            // Автоматическое переключение
            function autoplay() {
                clearTimeout(timer);
                if (document.hidden || drag || motion || reduced.matches) return;
                if (slider.querySelector(':focus-visible')) return;
                timer = setTimeout(() => move(1), delay);
            }

            function move(step) {
                if (drag || motion) return;
                clearTimeout(timer);
                if (count === 2 && step < 0) step = 1;

                updateDots(wrap(index + step));

                function finish() {
                    index = wrap(index + step);
                    motion = null;
                    render();
                    autoplay();
                }

                if (reduced.matches || !track.animate) return finish();

                motion = track.animate([
                    { transform: track.style.transform },
                    { transform: position(center + step) }
                ], { duration: 400, easing: 'ease', fill: 'forwards' });

                motion.onfinish = () => {
                    motion.oncancel = null;
                    motion.cancel();
                    finish();
                };
                motion.oncancel = finish;
            }

            // Стрелки и точки
            slider.querySelector('.banner__arrow--left')?.addEventListener('click', () => move(-1));
            slider.querySelector('.banner__arrow--right')?.addEventListener('click', () => move(1));

            dots.forEach((dot, i) => {
                dot.addEventListener('click', () => {
                    if (drag || motion || i >= count) return;
                    const distance = wrap(i - index);
                    if (distance === 1) return move(1);
                    if (distance === count - 1) return move(-1);
                    index = i;
                    render();
                    autoplay();
                });
            });

            // Перетаскивание мышью и пальцем
            track.addEventListener('dragstart', e => e.preventDefault());
            track.addEventListener('pointerdown', e => {
                if (motion || drag || !e.isPrimary || e.button !== 0) return;
                if (e.target.closest('button, a, input, textarea, select')) return;

                clearTimeout(timer);
                drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0 };
                track.setPointerCapture(e.pointerId);
            });

            track.addEventListener('pointermove', e => {
                if (!drag || drag.id !== e.pointerId) return;
                const dx = e.clientX - drag.x;
                const dy = e.clientY - drag.y;
                if (!drag.dx && (Math.abs(dx) < 6 || Math.abs(dy) >= Math.abs(dx))) return;

                const width = track.getBoundingClientRect().width;
                if (!width) return;
                drag.dx = Math.max(-width, Math.min(width, dx));
                updateDots(wrap(index + swipeStep(drag.dx)));
                const offset = count === 2 ? -Math.abs(drag.dx) : drag.dx;
                track.style.transform = position(center - offset / width);
            });

            function release(e) {
                if (!drag || drag.id !== e.pointerId) return;
                const dx = drag.dx;
                drag = null;

                if (!dx || e.type !== 'pointerup') {
                    render();
                    autoplay();
                    return;
                }

                move(swipeStep(dx));
            }

            for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
                track.addEventListener(type, release);
            }

            slider.addEventListener('focusin', autoplay);
            slider.addEventListener('focusout', () => queueMicrotask(autoplay));
            document.addEventListener('visibilitychange', autoplay);
            reduced.addEventListener?.('change', autoplay);
            render();
            autoplay();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initBanner, { once: true });
        } else {
            initBanner();
        }
    })();

    // Защита слайдера услуг от переключения страниц
    {
        const servicesArea = document.querySelector('.services');

        const mobileServices = window.matchMedia(
            '(min-width: 320px) and (width < 992px)'
        );

        if (servicesArea) {
            const preventPageSwipe = (event) => {
                if (mobileServices.matches) {
                    event.stopPropagation();
                }
            };

            servicesArea.addEventListener(
                'touchstart',
                preventPageSwipe,
                { passive: true }
            );

            servicesArea.addEventListener(
                'pointerdown',
                preventPageSwipe,
                { passive: true }
            );
        }
    }

    // Слайдер услуг
    const servicesSlider = document.querySelector('.services__slider');

    if (servicesSlider) {

        const servicesSlides = servicesSlider.querySelector('.services__slides');
        const servicesTrack = servicesSlider.querySelector('.services__track');
        const servicesCards = servicesSlider.querySelectorAll('.services__slide');

        const servicesPrevBtn = servicesSlider.querySelector('.services__arrow--left');
        const servicesNextBtn = servicesSlider.querySelector('.services__arrow--right');

        if (servicesSlides && servicesTrack && servicesCards.length && servicesPrevBtn && servicesNextBtn) {

            let currentServicesSlide = 0;

            // Шаг перемещения одной карточки
            const getServicesStep = () => {
                const cardWidth = servicesCards[0].getBoundingClientRect().width;
                const gap = parseFloat(getComputedStyle(servicesTrack).gap) || 0;

                return cardWidth + gap;
            };

            // Максимальное смещение трека
            const getMaxServicesOffset = () => {
                return Math.max(0, servicesTrack.scrollWidth - servicesSlides.clientWidth);
            };

            // Обновление слайдера
            const updateServicesSlider = () => {

                const step = getServicesStep();
                const maxOffset = getMaxServicesOffset();

                const offset = Math.min(currentServicesSlide * step, maxOffset);

                servicesTrack.style.transform = `translateX(-${offset}px)`;

                servicesPrevBtn.disabled = offset <= 1;
                servicesNextBtn.disabled = offset >= maxOffset - 1;
            };

            // Следующая карточка
            servicesNextBtn.addEventListener('click', () => {

                const maxOffset = getMaxServicesOffset();
                const nextOffset = (currentServicesSlide + 1) * getServicesStep();

                if (nextOffset < maxOffset - 1) {
                    currentServicesSlide++;
                } else {
                    currentServicesSlide = Math.ceil(maxOffset / getServicesStep());
                }

                updateServicesSlider();
            });

            // Предыдущая карточка
            servicesPrevBtn.addEventListener('click', () => {

                if (currentServicesSlide > 0) {
                    currentServicesSlide--;
                }

                updateServicesSlider();
            });

            // Пересчёт при изменении размера окна
            window.addEventListener('resize', () => {
                currentServicesSlide = 0;
                updateServicesSlider();
            });

            // Первоначальная настройка
            updateServicesSlider();
        }
    }

    // Фильтрация и кнопка "Показать еще"
    

    // Выпадающее меню "Каталог"
    const catalogBtn = document.getElementById('catalogBtn');
    const catalogDropdown = document.getElementById('catalogDropdown');

    if (catalogBtn && catalogDropdown) {
        // Открытие/закрытие по клику на кнопку
        catalogBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Переключение класса у меню
            catalogDropdown.classList.toggle('is-active');
            
            // Переключение класса у кнопки (для смены иконки)
            catalogBtn.classList.toggle('is-active');
        });

        // Закрытие при клике вне меню
        document.addEventListener('click', (e) => {
            if (!catalogDropdown.contains(e.target) && e.target !== catalogBtn) {
                catalogDropdown.classList.remove('is-active');
                catalogBtn.classList.remove('is-active');
            }
        });

        // Закрытие при клике на ссылку внутри меню
        const catalogLinks = catalogDropdown.querySelectorAll('.header__catalog-link');
        catalogLinks.forEach(link => {
            link.addEventListener('click', () => {
                catalogDropdown.classList.remove('is-active');
                catalogBtn.classList.remove('is-active');
            });
        });
    }

    // Кнопка "Наверх"
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    if (scrollTopBtn) {
        // Показ/скрытие кнопки при скролле
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('is-visible');
            } else {
                scrollTopBtn.classList.remove('is-visible');
            }
        });

        // Плавный скролл наверх при клике
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Печатающийся Placeholder в поиске
    const searchInputMain = document.querySelector('.header__search--input');

    if (searchInputMain) {

        const mobileMedia = window.matchMedia(
            '(min-width: 320px) and (max-width: 480px)'
        );

        // Определение страницы избранного и корзины
        const isFavoritesPage = searchInputMain.id === 'favoritesSearchInput';
        const isCartPage = searchInputMain.id === 'cartSearchInput';

        // Текст поиска
        const desktopPhrase = 'Поиск по наименованию или артикулу';
        const mobilePhrase = 'Поиск по наименованию...';
        const favoritesPhrase = 'Найти в избранном';
        const cartPhrase = 'Найти в корзине';

        let currentPhrase = '';
        let charIndex = 0;
        let isDeleting = false;
        let placeholderTimer = null;

        // Скорость анимации
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const delayBeforeDelete = 2000;
        const delayBeforeType = 500;

        // Получение текста в зависимости от страницы и ширины экрана
        function getPlaceholderPhrase() {

            if (isFavoritesPage) {
                return favoritesPhrase;
            }

            if (isCartPage) {
                return cartPhrase;
            }

            return mobileMedia.matches
                ? mobilePhrase
                : desktopPhrase;
        }

        // Анимация печати
        function typePlaceholder() {

            if (searchInputMain.value !== '') {
                placeholderTimer = setTimeout(typePlaceholder, 300);
                return;
            }

            if (isDeleting) {

                charIndex--;

                searchInputMain.setAttribute(
                    'placeholder',
                    currentPhrase.substring(0, charIndex)
                );

                if (charIndex === 0) {

                    isDeleting = false;

                    placeholderTimer = setTimeout(
                        typePlaceholder,
                        delayBeforeType
                    );

                    return;
                }

            } else {

                charIndex++;

                searchInputMain.setAttribute(
                    'placeholder',
                    currentPhrase.substring(0, charIndex)
                );

                if (charIndex === currentPhrase.length) {

                    isDeleting = true;

                    placeholderTimer = setTimeout(
                        typePlaceholder,
                        delayBeforeDelete
                    );

                    return;
                }
            }

            placeholderTimer = setTimeout(
                typePlaceholder,
                isDeleting ? deleteSpeed : typeSpeed
            );
        }

        // Запуск анимации
        function startPlaceholder() {

            clearTimeout(placeholderTimer);

            currentPhrase = getPlaceholderPhrase();

            charIndex = 0;
            isDeleting = false;

            searchInputMain.setAttribute('placeholder', '');

            placeholderTimer = setTimeout(typePlaceholder, 1000);
        }

        // Первоначальный запуск
        startPlaceholder();

        // Обновление при изменении ширины экрана
        if (mobileMedia.addEventListener) {

            mobileMedia.addEventListener(
                'change',
                startPlaceholder
            );

        } else {

            mobileMedia.addListener(startPlaceholder);
        }
    }

    // Переключение светлой и тёмной темы
const themeSwitcher = document.getElementById('themeSwitcher');
const themeRoot = document.documentElement;

// Применение выбранной темы
function applyTheme(theme) {
    const isDark = theme === 'dark';

    // Установка темы для всей страницы
    themeRoot.setAttribute('data-theme', isDark ? 'dark' : 'light');

    // Обновление состояния переключателя
    if (themeSwitcher) {
        themeSwitcher.setAttribute('aria-pressed', String(isDark));

        // Изменение всплывающей подсказки
        themeSwitcher.dataset.title = isDark
            ? 'Включить светлую тему'
            : 'Включить тёмную тему';
    }
}

// Получение и применение сохранённой темы
function syncTheme() {
    const savedTheme = getStorageItem('theme', 'light');

    applyTheme(savedTheme);
}

// Применение темы при загрузке страницы
syncTheme();

// Переключение темы при нажатии на кнопку
if (themeSwitcher) {
    themeSwitcher.addEventListener('click', () => {
        const currentTheme = themeRoot.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        // Применение новой темы
        applyTheme(newTheme);

        // Сохранение выбранной темы
        setStorageItem('theme', newTheme);
    });
}

// Синхронизация темы между открытыми вкладками
window.addEventListener('storage', event => {
    if (event.key === 'theme' || event.key === null) {
        syncTheme();
    }
});

// Восстановление темы при возврате на страницу
window.addEventListener('pageshow', event => {
    if (event.persisted) {
        syncTheme();
    }
});

// Проверка темы при переключении между вкладками
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        syncTheme();
    }
});

});

;(() => {

    function initDrawerSwipe() {

        const button = document.getElementById('sideMenuToggle');
        const body = document.body;

        const mobile = window.matchMedia(
            '(min-width: 320px) and (width < 992px)'
        );

        if (!button) return;

        // Получение текущего цвета фона сайта
        function syncSurface() {

            const elements = [
                body,
                document.documentElement,
                document.querySelector('.header__sticky')
            ];

            for (const element of elements) {

                if (!element) continue;

                const color = getComputedStyle(element).backgroundColor;

                if (
                    color !== 'rgba(0, 0, 0, 0)' &&
                    color !== 'transparent'
                ) {

                    body.style.setProperty(
                        '--drawer-surface',
                        color
                    );

                    return;
                }
            }

            body.style.removeProperty('--drawer-surface');
        }

        // Получение фона при открытии меню
        button.addEventListener('click', syncSurface, true);

        // Обновление фона после изменения темы
        body.addEventListener('transitionend', (event) => {

            if (
                event.propertyName === 'background-color' &&
                body.classList.contains('side-menu-open')
            ) {
                syncSurface();
            }
        });

        let gesture = null;

        // Проверка состояния меню
        const isOpen = () => {
            return body.classList.contains('side-menu-open');
        };

        // Завершение свайпа
        function finish(cancelled) {

            const g = gesture;

            gesture = null;

            if (!g || !g.dragging) return;

            const stayOpen = cancelled
                ? g.open
                : g.shift >= g.width / 2;

            body.classList.remove('drawer-dragging');

            body.style.removeProperty('--drawer-shift');
            body.style.removeProperty('--drawer-opacity');

            if (mobile.matches && stayOpen !== isOpen()) {
                button.click();
            }
        }

        // Начало касания экрана
        document.addEventListener('touchstart', (event) => {

            // Исключение нижней навигации из жестов бокового меню
            if (event.target.closest('.navigation-bottom')) {
                return;
            }

            if (event.touches.length !== 1) {
                return finish(true);
            }

            if (!mobile.matches) return;

            const touch = event.touches[0];
            const open = isOpen();

            // Открытие от правого края экрана
            if (
                !open &&
                touch.clientX < window.innerWidth - 28
            ) {
                return;
            }

            // Закрытие свайпом вправо
            if (
                open &&
                !event.target.closest(
                    '#sideMenu, .side-menu-overlay'
                )
            ) {
                return;
            }

            gesture = {
                x: touch.clientX,
                y: touch.clientY,
                open: open,
                dragging: false
            };

        }, { passive: true });

        // Перемещение пальца по экрану
        document.addEventListener('touchmove', (event) => {

            const g = gesture;

            if (!g) return;

            const touch = event.touches[0];

            const dx = touch.clientX - g.x;
            const dy = touch.clientY - g.y;

            if (!g.dragging) {

                // Игнорирование случайных касаний
                if (
                    Math.max(
                        Math.abs(dx),
                        Math.abs(dy)
                    ) < 8
                ) {
                    return;
                }

                // Сохраняем вертикальную прокрутку
                if (
                    Math.abs(dy) >= Math.abs(dx) ||
                    (g.open ? dx < 0 : dx > 0)
                ) {
                    gesture = null;
                    return;
                }

                // Открытие меню
                if (!g.open) {
                    button.click();
                }

                const menu = document.getElementById('sideMenu');

                if (!menu || !isOpen()) {
                    gesture = null;
                    return;
                }

                g.width = menu.offsetWidth;
                g.dragging = true;

                body.classList.add('drawer-dragging');
            }

            if (event.cancelable) {
                event.preventDefault();
            }

            // Расчёт положения панели
            g.shift = Math.min(
                g.width,
                Math.max(
                    0,
                    (g.open ? g.width : 0) - dx
                )
            );

            // Перемещение меню вместе с пальцем
            body.style.setProperty(
                '--drawer-shift',
                g.shift + 'px'
            );

            // Плавное изменение затемнения
            body.style.setProperty(
                '--drawer-opacity',
                String(g.shift / g.width)
            );

        }, { passive: false });

        // Завершение касания
        document.addEventListener('touchend', () => {
            finish(false);
        });

        // Отмена касания
        document.addEventListener('touchcancel', () => {
            finish(true);
        });

        // Изменение размера экрана
        window.addEventListener('resize', () => {
            finish(true);
        });
    }

    // Инициализация после загрузки страницы
    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initDrawerSwipe
        );

    } else {

        initDrawerSwipe();
    }

})();

// Поисковые подсказки и добавление товара в корзину
;(() => {
    function initShop() {
        if (document.getElementById('avt-cart-toast')) return;

        const form = document.querySelector('.header__search');
        const input = form?.querySelector('.header__search--input');
        const cards = '.products__card, .banner__promo--card, .banner__slide';
        const buttons = '.products__btn-buy, .banner__promo--btn, .banner__btn';
        const storageKey = 'avt-zap.cart.v1';

        // Ключ хранения избранного
const favKey = 'avt-zap.favorites.v1';

// Создание и обновление счётчика
function setBadge(link, label, count) {
    if (!link) return;

    let badge = link.querySelector('.header__badge');

    if (!badge && count) {
        badge = document.createElement('span');
        badge.className = 'header__badge';
        badge.setAttribute('aria-hidden', 'true');

        link.append(badge);
    }

    if (badge) {
        badge.hidden = !count;
        badge.textContent = count > 99 ? '99+' : String(count);
    }

    link.setAttribute('aria-label', label + '. Товаров: ' + count);
}

// Обновление счётчиков избранного и корзины
function updateCounters() {
    const favorite = document.querySelector(
        '#headerActions a[href$="favorites.html"]'
    );

    const cart = document.querySelector(
        '#headerActions .header__action--cart'
    );

    // Количество избранных товаров
    try {
        setBadge(favorite, 'Избранное', readFavorites().size);
    } catch (error) {
        console.error('Ошибка чтения избранного', error);
    }

    if (!cart) return;

    // Общее количество товаров в корзине
    try {
        const rows = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );

        const total = rows.reduce(
            (sum, row) => sum + row.quantity,
            0
        );

        setBadge(cart, 'Корзина', total);

        // Обновление текста корзины
        const text = cart.querySelector(
            '.header__action-cart-info .header__action--text'
        );

        if (text) {
            text.replaceChildren(
                'В корзине',
                document.createElement('br'),
                total ? total + ' шт.' : 'нет товаров'
            );
        }
    } catch (error) {
        console.error('Ошибка чтения корзины', error);
    }
}

// Обновление после добавления товара в корзину
document.addEventListener('avt:cartchange', updateCounters);

// Обновление при возврате на страницу
window.addEventListener('pageshow', updateCounters);

// Синхронизация счётчиков между вкладками
window.addEventListener('storage', event => {
    if (
        event.key === null ||
        event.key === favKey ||
        event.key === storageKey
    ) {
        updateCounters();
    }
});

// Первоначальное отображение счётчиков
updateCounters();

        const normalize = s => s.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
        const compact = s => normalize(s).replace(/[\s-]/g, '');

        // Получение стоимости товара в копейках
        function getProductPrice(card, oldPrice = false) {
            const selector = oldPrice
                ? '.products__price-old, .banner__price--old, .banner__promo--price--old'
                : '.products__price-current, .banner__price--current, .banner__promo--price--current';

            const priceElement = card.querySelector(selector);

            if (!priceElement) return null;

            const value = priceElement.textContent
                .replace(/\s/g, '')
                .replace(/₽/g, '')
                .replace(',', '.');

            if (!/^\d+(\.\d{1,2})?$/.test(value)) return null;

            const price = Math.round(Number(value) * 100);

            return Number.isSafeInteger(price) ? price : null;
        }

        function product(card) {
            const name = card.querySelector('.products__title, .banner__promo--title, .banner__title')?.textContent.trim();
            if (!name) return null;
            const sku = card.dataset.sku?.trim() || '';
            const codes = (card.dataset.transmission || '').split(',').map(s => s.trim()).filter(Boolean);
            const img = card.querySelector('.products__img, .banner__promo--img, .banner__image--img');
            const id = card.dataset.productId || sku || 'name:' + normalize(name);
            return {
                id,
                name,
                sku,
                codes,
                priceKopecks: getProductPrice(card),
                oldPriceKopecks: getProductPrice(card, true),
                image: img?.complete && !img.naturalWidth ? '' : img?.src || '',
                card
            };
        }

        // Размещаем элементы вне шапки, чтобы список не обрезался
        const toast = document.createElement('div');
        toast.id = 'avt-cart-toast';
        toast.className = 'cart-toast';
        toast.hidden = true;
        toast.innerHTML = `
            <span class="cart-toast__photo" aria-hidden="true"></span>
            <div role="status" aria-live="polite" aria-atomic="true">
                <strong></strong><p></p>
            </div>
            <button type="button" aria-label="Закрыть уведомление"></button>`;
        document.body.append(toast);
        let timer;
        let toastAnimation = null;

        // Плавное скрытие уведомления корзины
        function hideToast() {

            clearTimeout(timer);

            if (toast.hidden || toastAnimation) return;

            // Учитываем настройки уменьшения анимации
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                toast.hidden = true;
                return;
            }

            // Расстояние до верхнего края экрана
            const distance = toast.getBoundingClientRect().bottom + 20;

            // Анимация исчезновения уведомления
            toastAnimation = toast.animate(
                [
                    {
                        transform: 'translate(-50%, 0)',
                        opacity: 1
                    },
                    {
                        transform: `translate(-50%, -${distance}px)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 350,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                    fill: 'forwards'
                }
            );

            // Полное скрытие после завершения анимации
            toastAnimation.onfinish = () => {
                toast.hidden = true;
                toastAnimation.cancel();
                toastAnimation = null;
            };
        }

        function notify(item, ok) {

            clearTimeout(timer);

            // Отмена предыдущей анимации исчезновения
            if (toastAnimation) {
                toastAnimation.onfinish = null;
                toastAnimation.cancel();
                toastAnimation = null;
            }
            const photo = toast.querySelector('.cart-toast__photo');
            photo.innerHTML = `
                <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                    <use href="#icon-cart"></use>
                </svg>
            `;
            if (item.image) {
                const img = new Image();
                img.alt = '';
                img.onload = () => {
                    if (photo.firstChild === icon) photo.replaceChildren(img);
                };
                const icon = photo.firstChild;
                img.src = item.image;
            }
            toast.hidden = false;
            toast.querySelector('strong').textContent = ok
                ? 'Товар добавлен в корзину' : 'Не удалось сохранить корзину';
            toast.querySelector('p').textContent = ok ? item.name : 'Проверьте доступ к хранилищу браузера.';
            timer = setTimeout(hideToast, ok ? 3500 : 6000);
        }

        // Изоляция событий уведомления корзины
        const toastClose = toast.querySelector('button');

        const toastEvents = [
            'pointerdown',
            'pointerup',
            'touchstart',
            'touchend',
            'mousedown',
            'mouseup',
            'click'
        ];

        toastEvents.forEach(eventName => {
            toast.addEventListener(eventName, (event) => {
                event.stopPropagation();
            });
        });

        // Закрытие уведомления корзины
        toastClose.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();

            hideToast();
        });
        document.addEventListener('click', e => {
            const button = e.target.closest(buttons);
            const card = button?.closest(cards);
            if (!card || button.disabled) return;
            const item = product(card);
            if (!item) return;
            e.preventDefault();
            try {
                const cart = JSON.parse(localStorage.getItem(storageKey) || '[]');
                if (!Array.isArray(cart)) throw Error();
                const row = cart.find(p => p.id === item.id);
                if (row) {
    if (!Number.isSafeInteger(row.quantity) || row.quantity < 1) {
        throw new Error('Некорректное количество товара');
    }

    // Обновление информации о товаре
    row.name = item.name;
    row.sku = item.sku;
    row.image = item.image;
    row.priceKopecks = item.priceKopecks;
    row.oldPriceKopecks = item.oldPriceKopecks;

    // Увеличение количества товара
    row.quantity++;
} else {
    // Добавление нового товара в корзину
    cart.push({
        id: item.id,
        name: item.name,
        sku: item.sku,
        image: item.image,
        priceKopecks: item.priceKopecks,
        oldPriceKopecks: item.oldPriceKopecks,
        quantity: 1
    });
}
                localStorage.setItem(storageKey, JSON.stringify(cart));
            } catch {
                notify(item, false);
                return;
            }
            notify(item, true);
            document.dispatchEvent(new CustomEvent('avt:cartchange'));
        });

        // Фильтрация товаров и результаты поиска
        const section = document.querySelector('.products');
        const grid = section?.querySelector('.products__grid');
        const filters = section?.querySelector('.products__filters');
        const more = section?.querySelector('.products__more');
        const loadMore = section?.querySelector('#loadMoreBtn');

        const filterButtons = [
            ...(filters?.querySelectorAll('[data-filter]') || [])
        ];

        const allButton = filterButtons.find(
            button => button.dataset.filter === 'all'
        );

        // Создание блока результатов поиска
        const results = document.createElement('div');
        const summary = document.createElement('span');
        const reset = document.createElement('button');

        results.className = 'products__results';
        results.hidden = true;

        summary.className = 'products__results-text';
        summary.setAttribute('role', 'status');
        summary.setAttribute('aria-live', 'polite');

        reset.className = 'products__results-reset';
        reset.type = 'button';
        reset.textContent = 'Сбросить поиск';

        results.append(summary, reset);

        // Размещение результатов поиска
        const resultsContainer = grid?.closest('#favoritesProducts') || grid;

        resultsContainer?.before(results);

        // Текущее состояние каталога
        let category = 'all';
        let expanded = false;
        let selection = null;

        // Отображение товаров
        function renderProducts() {
            if (!grid) return;

            filterButtons.forEach(button => {
                const selected = button.dataset.filter === category;

                button.classList.toggle(
                    'products__filter-btn--active',
                    selected
                );

                button.setAttribute('aria-pressed', String(selected));
            });

            const limited = category === 'all' && !selection;

            grid.classList.toggle(
                'products__grid--all-visible',
                limited && expanded
            );

            let total = 0;
            let hasExtra = false;

            const productCards = grid.querySelectorAll('.products__card');

            productCards.forEach(card => {
                const extra = card.classList.contains(
                    'products__card--hidden'
                );

                if (extra) {
                    hasExtra = true;
                }

                const item = selection ? product(card) : null;

                const matchesCategory =
                    category === 'all' ||
                    card.dataset.category === category;

                const matchesSearch =
                    !selection ||
                    (item && selection.test(item));

                const matchesVisibility =
                    !limited ||
                    expanded ||
                    !extra;

                const visible =
                    matchesCategory &&
                    matchesSearch &&
                    matchesVisibility;

                card.style.display = visible ? 'flex' : 'none';

                if (visible) {
                    total++;
                }
            });

            // Управление кнопкой показа дополнительных товаров
            if (more) {
                more.style.display =
                    limited && hasExtra ? 'flex' : 'none';
            }

            if (loadMore) {
                loadMore.textContent = expanded
                    ? 'Свернуть'
                    : 'Показать ещё';

                loadMore.setAttribute(
                    'aria-expanded',
                    String(expanded)
                );
            }

            // Отображение количества найденных товаров
            results.hidden = !selection;

            if (selection) {
                if (total > 0) {
                    summary.textContent =
                        'По запросу «' +
                        selection.label +
                        '» найдено товаров: ' +
                        total;
                } else if (category === 'sale') {
                    summary.textContent =
                        'По вашему запросу нет товаров по акции';
                } else {
                    summary.textContent =
                        'По запросу «' +
                        selection.label +
                        '» ничего не найдено';
                }
            } else {
                summary.textContent = '';
            }
        }

        // Переключение фильтров товаров
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                category = button.dataset.filter;
                expanded = false;

                renderProducts();
            });
        });

        // Показ дополнительных товаров
        loadMore?.addEventListener('click', () => {
            expanded = !expanded;

            renderProducts();
        });

        // Первоначальное отображение каталога
        renderProducts();

        // Применение нового поискового запроса
        function applySearch(next) {
            selection = next;
            category = 'all';
            expanded = false;

            // Поиск на странице корзины
            if (cartSearch) {
                cartSearch.filter();
                return;
            }

            // Поиск в каталоге и избранном
            renderProducts();
        }

        // Очистка результатов поиска
        function clearResults() {
            if (selection) {
                applySearch(null);
            }
        }

        // Отображение страницы корзины
        const cartPage = document.getElementById('cartPage');

        let cartSearch;

        if (cartPage) {

    // Основные элементы корзины
    const empty = document.getElementById('cartEmpty');
    const content = document.getElementById('cartContent');
    const list = document.getElementById('cartList');
    const status = document.getElementById('cartStatus');
    const template = document.getElementById('cartItemTemplate');

    // Панель управления товарами
    const selectAll = document.getElementById('cartSelectAll');
    const removeSelected = document.getElementById('cartRemoveSelected');
    const shareButton = document.getElementById('cartShare');
    const productsCount = document.getElementById('cartProductsCount');

    // Итоговая стоимость заказа
    const summaryCount = document.getElementById('cartSummaryCount');
    const selectedLabel = document.getElementById('cartSelectedLabel');
    const subtotalElement = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('cartDiscountRow');
    const discountElement = document.getElementById('cartDiscount');
    const requestRow = document.getElementById('cartRequestRow');
    const requestCount = document.getElementById('cartRequestCount');
    const totalElement = document.getElementById('cartTotal');
    const summaryNote = document.getElementById('cartSummaryNote');
    const checkoutButton = document.getElementById('cartCheckout');

    // Текущее содержимое корзины
    let cartItems = [];

    // Товары, с которых пользователь снял выделение
    const excludedItems = new Set();

    // Размещение результатов поиска над корзиной
content.before(results);

// Получение товаров с учётом поискового запроса
function visibleItems() {
    return selection
        ? cartItems.filter(selection.test)
        : cartItems;
}

// Фильтрация товаров корзины
function filterCart() {
    const visible = visibleItems();

    const ids = new Set(
        visible.map(item => item.id)
    );

    for (const card of list.children) {
        card.hidden = !ids.has(card.dataset.productId);
    }

    results.hidden = !selection;
    summary.textContent = '';

    if (selection) {
        const prefix = 'По запросу «' + selection.label + '» ';

        summary.textContent = visible.length
            ? prefix + 'найдено позиций: ' + visible.length
            : prefix + 'ничего не найдено';
    }

    updateSummary();
}

// Подключение корзины к общему поиску
cartSearch = {
    items: () => cartItems,
    filter: filterCart
};

    // Форматирование стоимости
    const currencyFormatter = new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });

    function formatPrice(kopecks) {
        return currencyFormatter.format(kopecks / 100);
    }

    // Склонение количества товаров
    function formatCount(count) {
        const lastDigit = count % 10;
        const lastTwoDigits = count % 100;

        if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
            return count + ' товаров';
        }

        if (lastDigit === 1) {
            return count + ' товар';
        }

        if (lastDigit >= 2 && lastDigit <= 4) {
            return count + ' товара';
        }

        return count + ' товаров';
    }

    // Проверка наличия стоимости
    function hasPrice(item) {
        return Number.isSafeInteger(item.priceKopecks) &&
            item.priceKopecks >= 0;
    }

    // Проверка наличия скидки
    function hasDiscount(item) {
        return hasPrice(item) &&
            Number.isSafeInteger(item.oldPriceKopecks) &&
            item.oldPriceKopecks > item.priceKopecks;
    }

    // Получение товаров из локального хранилища
    function readCart() {
        const rows = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );

        if (!Array.isArray(rows)) {
            throw new Error('Неверный формат корзины');
        }

        for (const row of rows) {
            if (
                !row ||
                typeof row.id !== 'string' ||
                typeof row.name !== 'string' ||
                !Number.isSafeInteger(row.quantity) ||
                row.quantity < 1
            ) {
                throw new Error('Некорректные данные товара');
            }
        }

        return rows;
    }

    // Сохранение изменений корзины
    function saveCart(rows) {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(rows)
            );

            document.dispatchEvent(
                new CustomEvent('avt:cartchange')
            );

            return true;
        } catch (error) {
            console.error('Ошибка сохранения корзины:', error);

            status.textContent =
                'Не удалось сохранить изменения корзины.';

            return false;
        }
    }

    // Получение выбранных товаров
    function getSelectedItems() {
        return cartItems.filter(item => {
            return !excludedItems.has(item.id);
        });
    }

    // Расчёт стоимости выбранных товаров
    function calculateCart(rows) {
        let count = 0;
        let requests = 0;
        let subtotal = 0;
        let total = 0;

        for (const item of rows) {
            count += item.quantity;

            if (!hasPrice(item)) {
                requests += item.quantity;
                continue;
            }

            const currentPrice = item.priceKopecks;

            const originalPrice = hasDiscount(item)
                ? item.oldPriceKopecks
                : currentPrice;

            subtotal += originalPrice * item.quantity;
            total += currentPrice * item.quantity;
        }

        return {
            count,
            requests,
            subtotal,
            total,
            discount: subtotal - total
        };
    }

    // Обновление итоговой информации
    function updateSummary() {
        const selected = getSelectedItems();
        const result = calculateCart(selected);

        const allQuantity = cartItems.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        // Количество всех товаров в корзине
        productsCount.textContent = allQuantity;

        // Общее количество товаров в корзине
        summaryCount.textContent = formatCount(allQuantity);

        // Количество выбранных товаров с известной стоимостью
        const pricedCount = result.count - result.requests;

        selectedLabel.textContent = 'Товары (' + pricedCount + ')';

        // Скрытие строки стоимости при отсутствии выбранных товаров с ценой
        selectedLabel.closest('.cart__summary-row').hidden = pricedCount === 0;

        // Стоимость без учёта скидок
        subtotalElement.textContent = formatPrice(result.subtotal);

        // Общая скидка
        discountRow.hidden = result.discount === 0;

        discountElement.textContent =
            '−' + formatPrice(result.discount);

        // Товары с ценой по запросу
        requestRow.hidden = result.requests === 0;
        requestCount.textContent = result.requests + ' шт.';

        // Итоговая стоимость
        totalElement.textContent =
            result.count > 0 && result.count === result.requests
                ? 'По запросу'
                : formatPrice(result.total);

        // Дополнительная информация
        summaryNote.hidden = true;
        summaryNote.textContent = '';

        if (!selected.length) {
            summaryNote.hidden = false;
            summaryNote.textContent =
                'Выберите товары для оформления заказа.';
        } else if (result.requests > 0) {
            summaryNote.hidden = false;

            summaryNote.textContent =
                result.count === result.requests
                    ? 'Уточните стоимость выбранных товаров у менеджера.'
                    : 'Стоимость товаров по запросу уточняется отдельно. В итог включены товары с известной ценой.';
        }

        // Состояние основного чекбокса с учётом поиска
        const visible = visibleItems();

        const checked = visible.filter(
            item => !excludedItems.has(item.id)
        ).length;

        selectAll.disabled = visible.length === 0;

        selectAll.checked =
            checked > 0 && checked === visible.length;

        selectAll.indeterminate =
            checked > 0 && checked < visible.length;

        // Состояние кнопок управления
        removeSelected.disabled = checked === 0;
        shareButton.disabled = selected.length === 0;

        checkoutButton.disabled =
            selected.length === 0 ||
            result.count === result.requests;
    }

    // Обновление состояния сердца
    function updateFavoriteButton(button, saved) {
    if (!button) return;

    let svg = button.querySelector('svg');

    if (!svg) {
        const original = document.querySelector(
            '#headerActions a[href$="favorites.html"] svg'
        );

        if (original) {
            svg = original.cloneNode(true);

            svg.removeAttribute('class');
            svg.setAttribute('width', '24');
            svg.setAttribute('height', '24');
            svg.setAttribute('aria-hidden', 'true');

            button.append(svg);
        }
    }

    button.setAttribute('aria-pressed', String(saved));

    const title = saved
        ? 'Убрать из избранного'
        : 'Добавить в избранное';

    button.setAttribute('aria-label', title);
    button.dataset.title = title;

    const path = svg?.querySelector('path');

    if (!path) return;

    path.dataset.outline ||= path.getAttribute('d');

    const d = path.dataset.outline;

    path.setAttribute(
        'd',
        saved
            ? d.replace(/Z\s*M.*$/i, 'Z')
            : d
    );
}

    // Синхронизация сердец
    function updateCartFavorites() {
        try {
            const favorites = readFavorites();

            list.querySelectorAll('.cart__item').forEach(element => {
                const button = element.querySelector(
                    '.cart__item-favorite'
                );

                updateFavoriteButton(
                    button,
                    favorites.has(element.dataset.productId)
                );
            });
        } catch (error) {
            console.error('Ошибка чтения избранного:', error);
        }
    }

    // Добавление и удаление товара из избранного
    function toggleCartFavorite(id) {
        try {
            const favorites = readFavorites();

            if (favorites.has(id)) {
                favorites.delete(id);
            } else {
                favorites.add(id);
            }

            localStorage.setItem(
                favKey,
                JSON.stringify([...favorites])
            );

            updateCartFavorites();
            updateCounters();
        } catch (error) {
            console.error('Ошибка изменения избранного:', error);

            status.textContent =
                'Не удалось обновить избранное.';
        }
    }

    // Создание карточки товара
    function createCartItem(item, favorites) {
        const element = template.content
            .firstElementChild
            .cloneNode(true);

        element.dataset.productId = item.id;

        // Чекбокс товара
        const checkbox = element.querySelector(
            '.cart__item-checkbox'
        );

        checkbox.checked = !excludedItems.has(item.id);

        checkbox.setAttribute(
            'aria-label',
            'Выбрать товар ' + item.name
        );

        // Фотография товара
        const image = element.querySelector('.cart__item-img');

        image.alt = item.name;

        if (item.image) {
            image.src = item.image;
        } else {
            image.hidden = true;
        }

        image.addEventListener('error', () => {
            image.hidden = true;
        });

        // Наименование товара
        element.querySelector(
            '.cart__item-title'
        ).textContent = item.name;

        // Артикул товара
        const article = element.querySelector(
            '.cart__item-article'
        );

        if (item.sku) {
            article.hidden = false;

            element.querySelector(
                '.cart__item-sku'
            ).textContent = item.sku;
        }

        // Состояние избранного
        const favorite = element.querySelector(
            '.cart__item-favorite'
        );

        updateFavoriteButton(
            favorite,
            favorites.has(item.id)
        );

        // Стоимость товара
        const price = element.querySelector('.cart__item-price');

        const oldPrice = element.querySelector(
            '.cart__item-old-price'
        );

        const request = element.querySelector(
            '.cart__item-request'
        );

        const unitPrice = element.querySelector(
            '.cart__item-unit-price'
        );

        const buyButton = element.querySelector(
            '.cart__item-buy'
        );

        if (hasPrice(item)) {
            price.textContent = formatPrice(
                item.priceKopecks * item.quantity
            );

            if (hasDiscount(item)) {
                oldPrice.hidden = false;

                oldPrice.textContent = formatPrice(
                    item.oldPriceKopecks * item.quantity
                );
            }

            if (item.quantity > 1) {
                unitPrice.hidden = false;

                unitPrice.textContent =
                    formatPrice(item.priceKopecks) + ' за шт.';
            }
        } else {
            price.hidden = true;
            request.hidden = false;
            buyButton.textContent = 'Узнать цену';
        }

        // Количество товара
        const quantity = element.querySelector(
            '.cart__quantity-input'
        );

        quantity.value = item.quantity;

        quantity.setAttribute(
            'aria-label',
            'Количество товара ' + item.name
        );

        // Ограничение минимального количества
        const minus = element.querySelector(
            '[data-action="minus"]'
        );

        minus.disabled = item.quantity <= 1;

        return element;
    }

    // Отображение корзины
    function renderCart() {
        try {
            cartItems = readCart();

            status.textContent = '';

            const isEmpty = cartItems.length === 0;

            empty.hidden = !isEmpty;
            content.hidden = isEmpty;
            list.hidden = isEmpty;

            // Очистка выбора удалённых товаров
            const currentIds = new Set(
                cartItems.map(item => item.id)
            );

            for (const id of excludedItems) {
                if (!currentIds.has(id)) {
                    excludedItems.delete(id);
                }
            }

            if (isEmpty) {
                list.replaceChildren();
                excludedItems.clear();

                selection = null;

                if (input) {
                    input.value = '';
                }

                filterCart();
                return;
            }

            // Получение избранных товаров
            let favorites = new Set();

            try {
                favorites = readFavorites();
            } catch (error) {
                console.error('Ошибка чтения избранного:', error);
            }

            // Создание карточек товаров
            const fragment = document.createDocumentFragment();

            cartItems.forEach(item => {
                fragment.append(
                    createCartItem(item, favorites)
                );
            });

            list.replaceChildren(fragment);

            filterCart();
        } catch (error) {
            empty.hidden = true;
            content.hidden = true;

            status.textContent =
                'Не удалось загрузить корзину. Обновите страницу.';

            console.error('Ошибка загрузки корзины:', error);
        }
    }

    // Изменение количества товара
    function changeQuantity(id, value, relative = false) {
        try {
            const rows = readCart();

            const item = rows.find(row => row.id === id);

            if (!item) {
                renderCart();
                return;
            }

            const quantity = relative
                ? item.quantity + value
                : value;

            if (!Number.isSafeInteger(quantity) || quantity < 1) {
                renderCart();
                return;
            }

            item.quantity = quantity;

            saveCart(rows);
        } catch (error) {
            console.error('Ошибка изменения количества:', error);

            status.textContent =
                'Не удалось изменить количество товара.';
        }
    }

    // Удаление товаров из корзины
    function removeItems(ids) {
        try {
            const rows = readCart();

            const remaining = rows.filter(item => {
                return !ids.has(item.id);
            });

            saveCart(remaining);
        } catch (error) {
            console.error('Ошибка удаления товаров:', error);

            status.textContent =
                'Не удалось удалить выбранные товары.';
        }
    }

    // Выбор всех отображаемых товаров
    selectAll.addEventListener('change', () => {
        for (const item of visibleItems()) {
            if (selectAll.checked) {
                excludedItems.delete(item.id);
            } else {
                excludedItems.add(item.id);
            }
        }

        filterCart();

        for (const card of list.children) {
            const checkbox = card.querySelector(
                '.cart__item-checkbox'
            );

            checkbox.checked = !excludedItems.has(
                card.dataset.productId
            );
        }
    });

    // Выбор отдельного товара и ручной ввод количества
    list.addEventListener('change', event => {
        const element = event.target.closest('.cart__item');

        if (!element) return;

        const id = element.dataset.productId;

        if (event.target.matches('.cart__item-checkbox')) {
            if (event.target.checked) {
                excludedItems.delete(id);
            } else {
                excludedItems.add(id);
            }

            updateSummary();
        }

        if (event.target.matches('.cart__quantity-input')) {
            const quantity = Number(event.target.value);

            if (Number.isSafeInteger(quantity) && quantity >= 1) {
                changeQuantity(id, quantity);
            } else {
                const item = cartItems.find(row => row.id === id);

                event.target.value = item?.quantity || 1;
            }
        }
    });

    // Подтверждение количества клавишей Enter
    list.addEventListener('keydown', event => {
        if (
            event.key === 'Enter' &&
            event.target.matches('.cart__quantity-input')
        ) {
            event.preventDefault();
            event.target.blur();
        }
    });

    // Обработка кнопок карточки товара
    list.addEventListener('click', event => {
        const button = event.target.closest('[data-action]');

        if (!button || button.disabled) return;

        const element = button.closest('.cart__item');

        if (!element) return;

        const id = element.dataset.productId;

        const item = cartItems.find(row => row.id === id);

        if (!item) return;

        switch (button.dataset.action) {
            case 'plus':
                changeQuantity(id, 1, true);
                break;

            case 'minus':
                changeQuantity(id, -1, true);
                break;

            case 'remove':
                removeItems(new Set([id]));
                break;

            case 'favorite':
                toggleCartFavorite(id);
                break;

            case 'buy':
                if (!hasPrice(item)) {
                    if (typeof window.openCallbackModal === 'function') {
                        window.openCallbackModal();
                    } else {
                        status.textContent =
                            'Уточните стоимость товара по телефону магазина.';
                    }

                    return;
                }

                prepareCheckout([item]);
                break;
        }
    });

    // Удаление выбранных товаров с учётом поиска
    removeSelected.addEventListener('click', () => {
        const selected = visibleItems().filter(
            item => !excludedItems.has(item.id)
        );

        if (!selected.length) return;

        const ids = new Set(
            selected.map(item => item.id)
        );

        removeItems(ids);
    });

    // Подготовка выбранных товаров к оформлению
    function prepareCheckout(items) {
        const orderItems = items.filter(hasPrice);

        if (!orderItems.length) return;

        try {
            sessionStorage.setItem(
                'avt-zap.checkout.v1',
                JSON.stringify(orderItems)
            );

            const result = calculateCart(orderItems);

            status.textContent =
                'К оформлению выбрано: ' +
                formatCount(result.count) +
                ' на сумму ' +
                formatPrice(result.total) +
                '.';

            document.dispatchEvent(
                new CustomEvent('avt:checkout', {
                    detail: {
                        items: orderItems,
                        total: result.total
                    }
                })
            );
        } catch (error) {
            console.error('Ошибка подготовки заказа:', error);

            status.textContent =
                'Не удалось подготовить заказ.';
        }
    }

    // Оформление выбранных товаров
    checkoutButton.addEventListener('click', () => {
        prepareCheckout(getSelectedItems());
    });

    // Поделиться выбранными товарами
    shareButton.addEventListener('click', async () => {
        const selected = getSelectedItems();

        if (!selected.length) return;

        const productsText = selected.map(item => {
            const article = item.sku
                ? ' (арт. ' + item.sku + ')'
                : '';

            const price = hasPrice(item)
                ? formatPrice(item.priceKopecks * item.quantity)
                : 'Цена по запросу';

            return item.name +
                article +
                ' — ' +
                item.quantity +
                ' шт. — ' +
                price;
        }).join('\n');

        const catalogUrl = new URL(
            '../../index.html#products',
            location.href
        ).href;

        const text =
            'Моя корзина AVT-ZAP\n\n' +
            productsText +
            '\n\n' +
            catalogUrl;

        try {
            if (navigator.share) {
                await navigator.share({
                    title: 'Моя корзина AVT-ZAP',
                    text
                });

                return;
            }

            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);

                status.textContent =
                    'Список товаров скопирован.';
            } else {
                window.prompt('Скопируйте список товаров', text);
            }
        } catch (error) {
            if (error.name !== 'AbortError') {
                window.prompt('Скопируйте список товаров', text);
            }
        }
    });

    // Обновление корзины на текущей странице
    document.addEventListener('avt:cartchange', renderCart);

    // Синхронизация между открытыми вкладками
    window.addEventListener('storage', event => {
        if (event.key === storageKey || event.key === null) {
            renderCart();
        }

        if (event.key === favKey) {
            updateCartFavorites();
        }
    });

    // Обновление при возврате на страницу
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            renderCart();
        }
    });

    // Восстановление информации о ранее добавленных товарах
async function restoreCartProducts() {
    try {
        const rows = readCart();

        const needsUpdate = rows.some(item => {
            return item.priceKopecks === undefined ||
                item.oldPriceKopecks === undefined;
        });

        if (!needsUpdate) return;

        const catalogUrl = new URL(
            '../../index.html',
            location.href
        );

        const response = await fetch(catalogUrl);

        if (!response.ok) {
            throw new Error('Ошибка загрузки каталога');
        }

        const html = await response.text();

        const catalogTemplate = document.createElement('template');

        catalogTemplate.innerHTML = html;

        const catalog = new Map();

        catalogTemplate.content.querySelectorAll(
            '.products__card, .banner__promo--card, .banner__slide'
        ).forEach(card => {
            const image = card.querySelector('.products__img');

            if (
                !card.dataset.productId &&
                !card.dataset.sku &&
                image?.getAttribute('src')
            ) {
                card.dataset.productId = 'image:' + new URL(
                    image.getAttribute('src'),
                    catalogUrl
                ).pathname;
            }

            const item = product(card);

            if (!item) return;

            const photo = card.querySelector(
                '.products__img, .banner__promo--img, .banner__image--img'
            );

            const src = photo?.getAttribute('src');

            if (src) {
                item.image = new URL(src, catalogUrl).href;
            }

            catalog.set(item.id, item);
        });

        // Повторное чтение с учётом изменений в других вкладках
        const currentRows = readCart();

        let changed = false;

        currentRows.forEach(row => {
            const item = catalog.get(row.id);

            if (!item) return;

            if (row.priceKopecks === undefined) {
                row.priceKopecks = item.priceKopecks;
                changed = true;
            }

            if (row.oldPriceKopecks === undefined) {
                row.oldPriceKopecks = item.oldPriceKopecks;
                changed = true;
            }

            if (!row.image && item.image) {
                row.image = item.image;
                changed = true;
            }
        });

        if (changed) {
            saveCart(currentRows);
        }
    } catch (error) {
        console.error(
            'Ошибка восстановления информации о товарах:',
            error
        );
    }
}

    // Первоначальное отображение корзины
    renderCart();

    // Восстановление недостающих данных товаров
    restoreCartProducts();
    }

        if (!input) return;

        // Сброс поискового запроса
        reset.addEventListener('click', () => {
            input.value = '';

            close();
            clearResults();

            (allButton || input).focus({
                preventScroll: true
            });
        });

        // Создание выпадающего списка поиска
        const list = document.createElement('div');

        list.className = 'search-hints';
        list.id = 'avt-search-hints';
        list.hidden = true;

        list.setAttribute('role', 'listbox');
        list.setAttribute('aria-label', 'Результаты поиска');

        document.body.append(list);

        // Настройки доступности поиска
        input.setAttribute('role', 'combobox');
        input.setAttribute(
            'aria-label',
            'Поиск по названию, артикулу или трансмиссии'
        );

        input.setAttribute('aria-controls', list.id);
        input.setAttribute('aria-expanded', 'false');
        input.setAttribute('aria-autocomplete', 'list');

        input.autocomplete = 'off';

        let entries = [];
        let active = -1;

        // Закрытие выпадающего списка
        function close() {
            list.hidden = true;

            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');

            active = -1;
        }

        // Расположение выпадающего списка
        function place() {

            if (list.hidden) return;

            const rect = form.getBoundingClientRect();

            const viewport = window.visualViewport;

            const viewportBottom = viewport
                ? viewport.height + viewport.offsetTop
                : window.innerHeight;

            const viewportTop = viewport
                ? viewport.offsetTop
                : 0;

            const screenWidth = document.documentElement.clientWidth;

            const mobile = window.matchMedia(
                '(max-width: 480px)'
            ).matches;

            const tablet = window.matchMedia(
                '(480px < width < 992px)'
            ).matches;

            // Боковые отступы
            const offset = tablet ? 20 : 15;

            // Ширина выпадающего списка
            const width = mobile
                ? screenWidth - offset * 2
                : Math.min(
                    rect.width,
                    screenWidth - offset * 2
                );

            // Положение списка по горизонтали
            const left = mobile
                ? offset
                : Math.max(
                    offset,
                    Math.min(
                        rect.left,
                        screenWidth - width - offset
                    )
                );

            list.style.width = width + 'px';
            list.style.left = left + 'px';

            // Расстояние между поиском и результатами
            const gap = 6;

            // Нижняя граница доступной области
            let bottom = viewportBottom - 14;

                // Учитываем нижнюю навигацию
            const nav = document.querySelector('#headerActions.navigation-bottom');

            if ((mobile || tablet) && nav) {
                const navRect = nav.getBoundingClientRect();

                if (navRect.height > 0 && navRect.top > rect.bottom) {
                    bottom = Math.min(bottom, navRect.top - 10);
                }
            }

            // Выбираем сторону с достаточным местом
            const below = bottom - rect.bottom - gap;
            const above = rect.top - viewportTop - gap - 10;
            const showAbove = (mobile || tablet) && below < 120 && above > below;
            const available = showAbove ? above : below;

            // Максимальная высота выпадающего списка
            list.style.maxHeight = Math.max(0, Math.min(350, available)) + 'px';

            // Вертикальное расположение списка
            const top = showAbove
                ? rect.top - gap - list.offsetHeight
                : rect.bottom + gap;

            list.style.top = top + 'px';
        }

        // Создание группы поисковых подсказок
        function group(title, rows) {
            if (!rows.length) return;

            const header = document.createElement('div');

            header.className = 'search-hints__title';
            header.textContent = title;

            list.append(header);

            rows.forEach(row => {
                const el = document.createElement('div');

                el.id = 'avt-result-' + entries.length;
                el.className = 'search-hints__item';

                el.setAttribute('role', 'option');
                el.setAttribute('aria-selected', 'false');

                el.textContent = row.label;

                el.addEventListener('click', () => {
                    choose(row);
                });

                entries.push({ el, row });
                list.append(el);
            });
        }

        // Подготовка товара корзины для поиска
        function cartProduct(item) {
            return {
                id: item.id,
                name: item.name,
                sku: String(item.sku ?? ''),
                codes: []
            };
        }

        // Проверка соответствия товара поисковому запросу
        function matchesQuery(item, text) {
            const query = normalize(text);
            const key = compact(query);

            if (!key) return false;

            const name = normalize(item.name);
            const words = query.split(' ');

            return (
                words.every(word => name.includes(word)) ||
                compact(name).includes(key) ||
                compact(item.sku).includes(key) ||
                item.codes.some(code => compact(code).includes(key))
            );
        }

        // Поиск товаров и трансмиссий
        function search() {
            close();

            entries = [];
            list.replaceChildren();

            const query = normalize(input.value);

            if (!query) {
                clearResults();
                return;
            }

            hideToast();

            const products = new Map();
            const codes = new Map();
            const key = compact(query);

            const candidates = cartSearch
                ? cartSearch.items().map(cartProduct)
                : Array.from(document.querySelectorAll(cards), product);

            candidates.forEach(item => {

                if (!item || !matchesQuery(item, query)) return;

                item.codes.forEach(code => {
                    if (compact(code).includes(key)) {
                        codes.set(compact(code), {
                            code,
                            label: code
                        });
                    }
                });

                const label = item.sku
                    ? item.name + ' — Артикул / ' + item.sku
                    : item.name;

                if (!products.has(item.id) || grid?.contains(item.card)) {
                    products.set(item.id, {
                        ...item,
                        label
                    });
                }
            });

            group(
                'Найденные трансмиссии:',
                [...codes.values()]
            );

            group(
                'Найденные товары:',
                [...products.values()]
            );

            // Отсутствие результатов поиска
            if (!entries.length) {
                const empty = document.createElement('div');

                empty.className = 'search-hints__title';
                empty.textContent = 'Ничего не найдено';

                list.append(empty);
            }

            list.hidden = false;
            list.scrollTop = 0;

            input.setAttribute('aria-expanded', 'true');

            place();
        }

        // Плавная прокрутка с учётом фиксированной шапки
        function scrollToResult(target) {
            if (!target) return;

            requestAnimationFrame(() => {
                const header = document.querySelector('.header__sticky');

                const offset = header &&
                    ['fixed', 'sticky'].includes(
                        getComputedStyle(header).position
                    )
                    ? header.getBoundingClientRect().height
                    : 0;

                const position =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    offset -
                    15;

                window.scrollTo({
                    top: Math.max(0, position),
                    behavior: window.matchMedia(
                        '(prefers-reduced-motion: reduce)'
                    ).matches ? 'instant' : 'smooth'
                });
            });
        }

        // Выбор товара или подтверждение поиска
        function choose(row) {
            const text = input.value.trim();

            if (!text) return;

            let test;

            if (row?.code) {
                test = item => item.codes.some(
                    code => compact(code) === compact(row.code)
                );
            } else if (row?.card || (cartSearch && row?.id)) {
                test = item => item.id === row.id;
            } else {
                test = item => matchesQuery(
                    cartSearch ? cartProduct(item) : item,
                    text
                );
            }

            // Отображение результатов поиска в корзине
            if (cartSearch) {
                close();
                input.blur();

                applySearch({
                    label: row?.label || text,
                    test
                });

                scrollToResult(results);
                return;
            }

            const inGrid = [
                ...(grid?.querySelectorAll('.products__card') || [])
            ].some(card => {
                const item = product(card);

                return item && test(item);
            });

            close();
            input.blur();

            // Переход к товару из баннера
            if (!inGrid) {
                const bannerCards = document.querySelectorAll(
                    '.banner__slide, .banner__promo--card'
                );

                const card = [...bannerCards].find(element => {
                    const item = product(element);

                    return item && test(item);
                });

                if (card) {
                    clearResults();

                    const slider = card.closest('.banner__slider');

                    if (slider) {
                        const slides = [
                            ...slider.querySelectorAll('.banner__slide')
                        ];

                        const index = slides.indexOf(card);

                        slider.querySelectorAll('.banner__dot')[index]?.click();
                    } else {
                        card.scrollIntoView({
                            block: 'nearest',
                            inline: 'nearest',
                            behavior: 'instant'
                        });
                    }

                    scrollToResult(slider || card);
                    return;
                }
            }

            if (!grid) return;

            // Вывод найденных товаров
            applySearch({
                label: row?.label || text,
                test
            });

            scrollToResult(section);
        }

        // Обработка ввода поискового запроса
        input.addEventListener('input', search);

        input.addEventListener('focus', search);

        input.addEventListener('click', () => {
            if (list.hidden) {
                search();
            }
        });

        // Очистка поля поиска
        input.addEventListener('search', () => {
            if (!input.value.trim()) {
                close();
                clearResults();
            }
        });

        // Управление поиском с клавиатуры
        input.addEventListener('keydown', event => {
            if (event.isComposing) return;

            if (event.key === 'Escape' || event.key === 'Tab') {
                close();
                return;
            }

            if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;

            if (list.hidden) {
                search();
            }

            if (!entries.length) return;

            event.preventDefault();

            const count = entries.length;

            active = event.key === 'ArrowDown'
                ? (active + 1) % count
                : (active <= 0 ? count - 1 : active - 1);

            entries.forEach(({ el }, index) => {
                el.setAttribute(
                    'aria-selected',
                    String(index === active)
                );
            });

            input.setAttribute(
                'aria-activedescendant',
                entries[active].el.id
            );

            entries[active].el.scrollIntoView({
                block: 'nearest'
            });
        });

        // Подтверждение поиска кнопкой или клавишей Enter
        form.addEventListener('submit', event => {
            event.preventDefault();

            if (!input.value.trim()) {
                close();
                clearResults();
                return;
            }

            choose(entries[active]?.row);
        });
        list.addEventListener('mousedown', e => e.preventDefault());
        document.addEventListener('pointerdown', e => {
            if (toast.contains(e.target)) return;

            if (!form.contains(e.target) && !list.contains(e.target)) {
                close();
            }
        }, true);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, { passive: true });
        window.visualViewport?.addEventListener('resize', place);
        window.visualViewport?.addEventListener('scroll', place);

        // Избранные товары
// ==================================================

if (!grid) return;

// Определение страницы избранного
const favPage = grid.id === 'favoritesGrid';

// Кнопка избранного в карточке товара
const heart = '.products__btn-icon[aria-label*="избран"]';

// Адрес главной страницы
const home = new URL('../../index.html', location.href);

// Статус загрузки избранного
const status = document.getElementById('favoritesStatus');

// Кэш карточек товаров
let catalog = null;

// Версия обновления избранного
let version = 0;

// Получение сохранённых товаров
function readFavorites() {

    return new Set(
        JSON.parse(
            localStorage.getItem(favKey) || '[]'
        )
    );
}

// Определение уникального идентификатора товара
function cardId(card) {

    const src = card.querySelector(
        '.products__img'
    )?.getAttribute('src');

    if (
        !card.dataset.productId &&
        !card.dataset.sku &&
        src
    ) {

        const base = favPage
            ? home
            : document.baseURI;

        card.dataset.productId =
            'image:' + new URL(src, base).pathname;
    }

    return product(card)?.id;
}

// Обновление состояния сердца
function markHeart(card, saved) {

    const btn = card.querySelector(heart);

    if (!btn) return;

    // Активное состояние кнопки
    btn.setAttribute(
        'aria-pressed',
        String(saved)
    );

    // Обновление всплывающей подсказки
    btn.dataset.title = saved
        ? 'Убрать из избранного'
        : 'Добавить в избранное';

    btn.setAttribute(
        'aria-label',
        btn.dataset.title
    );

    // Получение SVG-контура сердца
    const path = btn.querySelector('path');

    if (!path) return;

    // Сохраняем исходную форму сердца
    path.dataset.outline ||= path.getAttribute('d');

    const d = path.dataset.outline;

    // Заливка сердца при добавлении в избранное
    path.setAttribute(
        'd',
        saved
            ? d.replace(/Z\s*M.*$/i, 'Z')
            : d
    );
}

// Обновление избранных товаров
async function refreshFavorites() {

    const current = ++version;

    try {

        const ids = readFavorites();

        // Обновление сердец на главной странице
        if (!favPage) {

            grid.querySelectorAll(
                '.products__card'
            ).forEach(card => {

                markHeart(
                    card,
                    ids.has(cardId(card))
                );
            });

            return;
        }

        // Закрытие поисковых подсказок
        close();

        status.textContent = '';

        // Получение карточек товаров с главной страницы
        if (ids.size && !catalog) {

            status.textContent = 'Загружаем избранное…';

            const response = await fetch(home);

            if (!response.ok) {
                throw new Error(
                    'Ошибка загрузки каталога: ' + response.status
                );
            }

            const html = await response.text();

            // Отмена устаревшего обновления
            if (current !== version) return;

            const template = document.createElement('template');

            template.innerHTML = html;

            catalog = new Map();

            template.content.querySelectorAll(
                '.products__grid .products__card'
            ).forEach(card => {

                catalog.set(
                    cardId(card),
                    card
                );
            });
        }

        // Формирование массива избранных товаров
        const items = [];

        for (const id of ids) {

            const card = catalog.get(id)?.cloneNode(true);

            if (!card) continue;

            // Отображаем даже скрытые на главной товары
            card.classList.remove('products__card--hidden');

            // Исправление путей к изображениям
            card.querySelectorAll('img[src]').forEach(img => {
                img.src = new URL(img.getAttribute('src'), home).href;
            });

            // Исправление ссылок внутри карточек
            card.querySelectorAll(
                'a[href]:not([href^="#"])'
            ).forEach(link => {

                link.href = new URL(
                    link.getAttribute('href'),
                    home
                ).href;
            });

            // Установка активного сердца
            markHeart(card, true);

            items.push(card);
        }

        // Вывод избранных товаров
        grid.replaceChildren(...items);

        // Инициализация счётчиков товаров
        setupProductCounters();

        // Обновление счётчика
        const count = document.getElementById('favoritesCount');

        count.textContent = items.length;
        count.hidden = !items.length;

        // Управление пустым состоянием
        document.getElementById(
            'favoritesEmpty'
        ).hidden = !!items.length;

        // Управление отображением карточек
        document.getElementById(
            'favoritesProducts'
        ).hidden = !items.length;

        // Информация о недоступных товарах
        status.textContent = items.length < ids.size
            ? 'Некоторые товары недоступны.'
            : '';

        // Очистка поиска после удаления последнего товара
        if (!items.length) {
            selection = null;
            input.value = '';
        }

        // Применение существующей фильтрации товаров
        renderProducts();

    } catch (error) {

        if (version !== current) return;

        console.error(
            'Ошибка загрузки избранного:',
            error
        );

        if (status) {

            status.textContent =
                'Не удалось загрузить избранное.';
        }
    }
}

// Добавление и удаление товаров
grid.addEventListener('click', event => {

    const btn = event.target.closest(heart);

    if (!btn) return;

    event.preventDefault();

    const id = cardId(
        btn.closest('.products__card')
    );

    if (!id) return;

    try {

        const ids = readFavorites();

        if (ids.has(id)) {

            // Удаление товара из избранного
            ids.delete(id);

        } else {

            // Добавление товара в избранное
            ids.add(id);
        }

        // Сохранение избранных товаров
        localStorage.setItem(
            favKey,
            JSON.stringify([...ids])
        );

        // Обновление состояния избранного и счётчиков
        refreshFavorites();
        updateCounters();

    } catch (error) {

        console.error(
            'Ошибка сохранения избранного:',
            error
        );

        alert('Не удалось сохранить избранное.');
    }
});

// Синхронизация избранного между вкладками
window.addEventListener('storage', event => {

    if (
        event.key === favKey ||
        event.key === null
    ) {
        refreshFavorites();
    }
});

// Обновление при возврате на страницу
window.addEventListener('pageshow', event => {

    if (event.persisted) {
        refreshFavorites();
    }
});

    // Элементы управления количеством товаров
    const controls = [];

    // Инициализация счётчиков в карточках товаров
    function setupProductCounters() {
        controls.length = 0;

        // Создание счётчиков количества
        grid.querySelectorAll('.products__card').forEach(card => {

        const buy = card.querySelector('.products__btn-buy');
        const id = cardId(card);

        if (!buy || !id) return;

        // Общая оболочка кнопки покупки и счётчика
        const wrap = document.createElement('div');

        wrap.className = 'products__purchase';

        buy.before(wrap);
        wrap.append(buy);

        // Создание счётчика
        const counter = document.createElement('div');

        counter.className = 'products__counter';
        counter.hidden = true;

        counter.setAttribute('role', 'group');
        counter.setAttribute('aria-label', product(card).name);

        counter.innerHTML = `
            <button type="button" aria-label="Уменьшить количество">
                <i class="bx bx-minus" aria-hidden="true"></i>
            </button>
            <output aria-live="polite"></output>
            <button type="button" aria-label="Увеличить количество">
                <i class="bx bx-plus" aria-hidden="true"></i>
            </button>
        `;

        wrap.append(counter);

        const [minus, value, plus] = counter.children;

        controls.push({
            id,
            buy,
            counter,
            minus,
            value,
            plus
        });

        // Уменьшение количества
        minus.onclick = () => change(card, id, -1);

        // Увеличение количества
        plus.onclick = () => change(card, id, 1);
        });

        // Обновление количества товаров
        sync();
    }

        // Получение актуального содержимого корзины
        function rows() {
            const data = JSON.parse(
                localStorage.getItem(storageKey) || '[]'
            );

            if (!Array.isArray(data)) {
                throw new Error('Ошибка данных корзины');
            }

            return data;
        }

    // Синхронизация количества товаров с корзиной
    function sync() {
        try {

            const counts = new Map(
                rows().map(item => [item.id, item.quantity])
            );

            for (const {
                id,
                buy,
                counter,
                minus,
                value,
                plus
            } of controls) {

                const n = counts.get(id) || 0;

                const focus = document.activeElement;
                const inside = counter.contains(focus);

                // Переключение между кнопкой и счётчиком
                buy.style.visibility = n ? 'hidden' : '';

                counter.hidden = !n;

                // Обновление количества
                if (value.textContent !== String(n)) {
                    value.textContent = n;
                }

                // Изменение назначения кнопки уменьшения
                minus.setAttribute(
                    'aria-label',
                    n === 1
                        ? 'Удалить из корзины'
                        : 'Уменьшить количество'
                );

                // Сохранение клавиатурного фокуса
                if (n && focus === buy) {
                    plus.focus({
                        preventScroll: true
                    });
                }

                if (!n && inside) {
                    buy.focus({
                        preventScroll: true
                    });
                }
            }

        } catch (error) {

            console.error(
                'Ошибка обновления количества:',
                error
            );
        }
    }

    // Изменение количества товара
    function change(card, id, delta) {
        try {

            const cart = rows();

            const index = cart.findIndex(
                item => item.id === id
            );

            if (index < 0) {
                sync();
                return;
            }

            const item = cart[index];

            // Проверка корректности количества
            if (
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1 ||
                !Number.isSafeInteger(item.quantity + delta)
            ) {
                throw new Error('Некорректное количество товара');
            }

            item.quantity += delta;

            // Удаление товара при достижении нуля
            if (!item.quantity) {
                cart.splice(index, 1);
            }

            // Сохранение обновлённой корзины
            localStorage.setItem(
                storageKey,
                JSON.stringify(cart)
            );

            // Обновление счётчиков и состояния корзины
            document.dispatchEvent(
                new CustomEvent('avt:cartchange')
            );

            // Скрытие уведомления после удаления товара
            if (!item.quantity) {
                hideToast();
            }

        } catch (error) {

            console.error(
                'Ошибка изменения количества товара:',
                error
            );

            notify(product(card), false);
        }
    }

    // Синхронизация количества товаров
    document.addEventListener('avt:cartchange', sync);
    window.addEventListener('pageshow', sync);

    window.addEventListener('storage', event => {
        if (event.key === storageKey || event.key === null) {
            sync();
        }
    });

    // Инициализация счётчиков на главной странице
    if (!favPage) {
        setupProductCounters();
    }

    // Первоначальная загрузка избранного
    refreshFavorites();

    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initShop, { once: true });
    } else initShop();
})();

// Подсветка активной карточки товара на сенсорных устройствах
(() => {
    const touchMedia = window.matchMedia(
        '(hover: none), (pointer: coarse)'
    );

    function clearActiveCards() {
        document.querySelectorAll('.products__card.is-active')
            .forEach(card => card.classList.remove('is-active'));
    }

    document.addEventListener('click', event => {
        if (!touchMedia.matches) return;

        const card = event.target.closest('.products__card');

        if (!card) {
            clearActiveCards();
            return;
        }

        if (card.classList.contains('is-active')) return;

        clearActiveCards();

        card.classList.add('is-active');
    }, true);

    touchMedia.addEventListener('change', clearActiveCards);
})();