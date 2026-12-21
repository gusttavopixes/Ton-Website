(function (doc) {
    "use strict";

    // EqualWeb
    window.interdeal = {
        get sitekey() { return "fbb1a164788327eaaaa60b999f457ba6"; },
        get domains() {
            return {
                "js": "https://cdn.equalweb.com/",
                "acc": "https://access.equalweb.com/"
            };
        },
        "Position": "left",
        "Menulang": "PT",
        "draggable": true,
        // Esconde o botão flutuante padrão do EqualWeb, mantendo o
        // #INDmenu-btn no DOM (só invisível) para podermos dispará-lo
        // por um botão próprio (ex.: botão no header).
        "hideBtn": true,
        "showTooltip": true,
        "btnStyle": {
            "vPosition": ["20%", "80%"],
            "margin": ["0", "0"],
            "scale": ["0.5", "0.5"],
            "color": {
                "main": "#ffffff",
                "second": "#003d1d"
            },
            "icon": {
                "outline": true,
                "outlineColor": "#ffffff",
                "type": 1,
                "shape": "circle"
            }
        }
    };

    function loadEqualWeb() {
        const coreCall = doc.createElement("script");
        coreCall.src = window.interdeal.domains.js + "core/5.3.1/accessibility.js";
        coreCall.async = false;
        coreCall.integrity = "sha512-3qLj5jbjMQnXk+FqEdVJjUnjJBGuBTRVOwaiT0ms6mQKQcrz4nulBxl2Hsr0/PpvEqdyJsMsU1NB+Mtfzw8hxA==";
        coreCall.crossOrigin = "anonymous";
        coreCall.setAttribute("data-cfasync", "true");
        (doc.body || doc.head).appendChild(coreCall);
    }

    // VLibras
    function initializeVlibras() {
        if (window.__equalwebVlibrasInitialized) return;
        if (!window.VLibras || typeof window.VLibras.Widget !== "function") return;

        window.__equalwebVlibrasInitialized = true;
        new window.VLibras.Widget("https://vlibras.gov.br/app");

        // Oculta botão flutuante original
        const hideFloatingButton = function () {
            const el = doc.getElementById("vlibras-access-wrapper");
            if (el && el.style.display !== "none") {
                el.style.setProperty("display", "none", "important");
            }
            return !!el;
        };

        if (!hideFloatingButton()) {
            const wrapperObserver = new MutationObserver(function () {
                if (hideFloatingButton()) wrapperObserver.disconnect();
            });
            wrapperObserver.observe(doc.body, { childList: true, subtree: false });
        }

        // Insere VLibras no menu EqualWeb
        const tryInsertButton = function (menu) {
            if (menu.querySelector("#btvlibras")) return true;

            const wrap = menu.querySelector("#INDmenuBtnzWrap");
            if (!wrap) return false;

            const b = doc.createElement("button");
            b.id = "btvlibras";
            b.type = "button";
            b.setAttribute("data-indopt", "vlibrasreader");
            b.setAttribute("role", "checkbox");
            b.setAttribute("aria-checked", "false");
            b.setAttribute("aria-labelledby", "vlibras_label_1 vlibras_label_2");

            b.innerHTML =
                '<svg version="1.2" baseProfile="tiny" xmlns="http://www.w3.org/2000/svg" width="126.04" height="122.666" viewBox="0 0 126.04 122.666" aria-hidden="true" focusable="false">' +
                '<path d="M108.875,61.237c0.002-10.126-4.098-19.334-10.711-25.996c-1.361-1.374-3.58-1.383-4.951-0.021c-1.372,1.361-1.381,3.577-0.02,4.951v-0.002c5.371,5.421,8.681,12.847,8.681,21.068c0.003,0.016,0,0.074,0.003,0.17c-0.032,8.219-3.401,15.663-8.842,21.071c-1.372,1.361-1.379,3.577-0.018,4.949c0.686,0.688,1.585,1.034,2.484,1.034c0.893,0,1.784-0.339,2.467-1.018c6.695-6.646,10.873-15.881,10.906-26.063V61.237z M109.015,19.872c-1.364-1.372-3.579-1.381-4.952-0.019c-1.369,1.363-1.378,3.579-0.016,4.951v-0.002c9.273,9.353,14.992,22.19,14.992,36.389c0,0.049,0,0.134,0.002,0.253c-0.058,14.206-5.878,27.071-15.267,36.398c-1.372,1.362-1.381,3.58-0.017,4.952c0.684,0.689,1.584,1.034,2.484,1.034c0.891,0,1.781-0.338,2.465-1.016c10.648-10.569,17.273-25.227,17.332-41.405v-0.217C126.042,45.092,119.536,30.468,109.015,19.872z M81.307,0.362c-1.189-0.59-2.621-0.451-3.677,0.355L35.889,32.576H3.502c-0.924,0-1.824,0.372-2.476,1.025C0.375,34.253,0,35.153,0,36.075v50.516c0,0.922,0.375,1.822,1.026,2.476c0.651,0.651,1.554,1.024,2.476,1.024H35.89l41.74,31.858c0.622,0.474,1.372,0.717,2.128,0.717c0.527,0,1.059-0.119,1.549-0.361c1.189-0.59,1.947-1.81,1.947-3.136V3.5C83.254,2.17,82.497,0.949,81.307,0.362z M76.255,112.092L39.196,83.809c-0.606-0.464-1.36-0.718-2.122-0.718H7V39.575h30.074c0.762,0,1.516-0.255,2.122-0.717l37.059-28.286V112.092z"></path>' +
                '</svg>' +
                '<span id="vlibras_label_1" aria-hidden="true" class="INDmenuBtn-text">V Libras</span>' +
                '<span id="vlibras_label_2" aria-hidden="true" class="INDmenuBtn-desc">Aciona o V Libras</span>';

            const isOpen = function (root) {
                return !!root && root.dataset.status !== "paused";
            };

            const closeNatively = function (root) {
                if (!root || !root.shadowRoot) return;
                const closeBtn = root.shadowRoot.querySelector('button[aria-label="Fechar"]');
                if (closeBtn) closeBtn.click();
            };

            b.addEventListener("click", function () {
                const root = doc.getElementById("vlibras-app-root");

                if (isOpen(root)) {
                    closeNatively(root);
                    return;
                }

                if (window.VLibrasWidget && typeof window.VLibrasWidget.open === "function") {
                    window.VLibrasWidget.open();
                }
            });

            // Sincroniza estado do botão com VLibras
            let rootObserver = null;

            const watchRoot = function (root) {
                b.setAttribute("aria-checked", isOpen(root) ? "true" : "false");
                if (rootObserver) return;

                rootObserver = new MutationObserver(function () {
                    b.setAttribute("aria-checked", isOpen(root) ? "true" : "false");
                });

                rootObserver.observe(root, {
                    attributes: true,
                    attributeFilter: ["data-status"]
                });
            };

            const existingRoot = doc.getElementById("vlibras-app-root");

            if (existingRoot) {
                watchRoot(existingRoot);
            } else {
                const rootFinderObserver = new MutationObserver(function () {
                    const root = doc.getElementById("vlibras-app-root");

                    if (root && !rootObserver) {
                        watchRoot(root);
                        rootFinderObserver.disconnect();
                    }
                });

                rootFinderObserver.observe(doc.body, {
                    childList: true,
                    subtree: false
                });
            }

            wrap.appendChild(b);
            return true;
        };

        // Aguarda o menu EqualWeb ser renderizado e insere o botão.
        // O conteúdo do menu (menu.taf) é carregado de forma lazy, na
        // primeira vez que o usuário abre o menu. Por isso, em vez de
        // tentar por um tempo fixo ao carregar a página, reagimos ao
        // evento "INDmenuLoaded" (disparado pelo EqualWeb quando o menu
        // fica pronto) e, como fallback, observamos o elemento do menu.
        let menuObserver = null;

        const ensureInserted = function () {
            const menu = window.interdeal && window.interdeal.menu;

            if (!menu || !tryInsertButton(menu)) return false;

            if (menuObserver) menuObserver.disconnect();
            return true;
        };

        if (!ensureInserted()) {
            // O EqualWeb dispara "INDmenuLoaded" (com bubbles) no <body>.
            doc.addEventListener("INDmenuLoaded", function () {
                setTimeout(ensureInserted, 0);
            });

            // Observa o elemento do menu até #INDmenuBtnzWrap existir.
            // (O menu vive dentro de um shadow root, por isso observamos
            // a referência direta window.interdeal.menu, não o document.)
            const watchMenu = function () {
                const menu = window.interdeal && window.interdeal.menu;

                if (!menu) return;

                clearInterval(menuWaiter);
                menuObserver = new MutationObserver(function () {
                    ensureInserted();
                });
                menuObserver.observe(menu, { childList: true, subtree: true });
                ensureInserted();
            };

            const menuWaiter = window.setInterval(watchMenu, 200);
        }
    }

    // Carrega VLibras dinamicamente
    function loadVlibras() {
        // URL versionada do jsdelivr (destino do redirecionamento do
        // vlibras.gov.br): mantém versão e integrity autossuficientes.
        const src = "https://cdn.jsdelivr.net/gh/spbgovbr-vlibras/vlibras-portal@v7.12.3/app/vlibras-plugin.js";
        const existingScript = doc.querySelector('script[src="' + src + '"]');

        if (existingScript) {
            if (window.VLibras && typeof window.VLibras.Widget === "function") {
                initializeVlibras();
            } else {
                existingScript.addEventListener("load", initializeVlibras, { once: true });
            }
            return;
        }

        const script = doc.createElement("script");
        script.src = src;
        script.async = true;
        script.integrity = "sha512-hLxODbg98iLCU1DZx6D2eZlIhOtmpKSugHyKPmGfGvKeSb3uZWRXTSbZw6b3dNahjiXrOMXqE/hEOHWadLYnuQ==";
        script.crossOrigin = "anonymous";

        script.addEventListener("load", initializeVlibras, { once: true });
        script.addEventListener("error", function () {
            console.error("[VLibras] Unable to load vlibras-plugin.js.");
        }, { once: true });

        (doc.body || doc.head).appendChild(script);
    }

    // Abre/fecha o menu EqualWeb a partir de um botão próprio.
    // Basta colocar id="equalweb-trigger" (ou data-equalweb-trigger)
    // em qualquer elemento clicável (ex.: botão no header) e este
    // listener cuida do resto.
    function isEqualWebOpen() {
        var btn = window.interdeal && window.interdeal.a11y &&
            window.interdeal.a11y.a11yBtn;
        var expanded = btn ? btn.getAttribute("aria-expanded") === "true" : false;
        return expanded || document.body.classList.contains("INDmenu-open");
    }

    function openEqualWeb() {
        var a11y = window.interdeal && window.interdeal.a11y;
        var btn = a11y && a11y.a11yBtn;
        if (btn && typeof btn.click === "function") {
            btn.click();
        } else if (a11y && typeof a11y.openMenu === "function") {
            a11y.openMenu();
        }
    }

    function closeEqualWeb() {
        if (window.interdeal && typeof window.interdeal.CloseMenu === "function") {
            window.interdeal.CloseMenu();
        }
    }

    function toggleEqualWeb() {
        if (isEqualWebOpen()) {
            closeEqualWeb();
        } else {
            openEqualWeb();
        }
    }

    function wireCustomTrigger() {
        document.addEventListener("click", function (event) {
            var target = event.target;
            if (!target || typeof target.closest !== "function") return;

            var trigger = target.closest(
                "#equalweb-trigger, [data-equalweb-trigger]",
            );

            if (!trigger) return;

            event.preventDefault();
            toggleEqualWeb();
        });
    }

    function start() {
        loadEqualWeb();
        loadVlibras();
        wireCustomTrigger();
    }

    if (doc.body) {
        start();
    } else {
        doc.addEventListener("DOMContentLoaded", start, { once: true });
    }
})(document);