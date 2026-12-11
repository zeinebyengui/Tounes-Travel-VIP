
document.addEventListener("DOMContentLoaded", () => {

    const html = document.documentElement;

    // =========================================
    // 1. MENU MOBILE
    // =========================================

    const navigation = document.querySelector("#mainNav");
    const menuToggle = document.querySelector("#mobileMenu");

    function openMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fermer le menu");

    }

    function closeMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");

    }

    function toggleMenu() {

        if (!navigation || !menuToggle) return;

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    }

    // Ouvrir / fermer avec le bouton
    menuToggle?.addEventListener("click", toggleMenu);

    // Fermer après le choix d'un lien
    navigation?.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMenu);

    });

    // Fermer avec la touche Escape
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            const isOpen =
                menuToggle?.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
                menuToggle.focus();
            }

        }

    });

    // Fermer en cliquant à l'extérieur
    document.addEventListener("click", (event) => {

        if (!navigation || !menuToggle) return;

        const clickedInsideNavigation =
            navigation.contains(event.target);

        const clickedOnButton =
            menuToggle.contains(event.target);

        if (!clickedInsideNavigation && !clickedOnButton) {
            closeMenu();
        }

    });

    // Fermer le menu lorsque l'écran redevient grand
    const desktopMedia = window.matchMedia("(min-width: 851px)");

    function handleScreenChange(event) {

        if (event.matches) {
            closeMenu();
        }

    }

    if (desktopMedia.addEventListener) {

        desktopMedia.addEventListener("change", handleScreenChange);

    } else {

        desktopMedia.addListener(handleScreenChange);

    }

    // =========================================
    // 2. MODE SOMBRE / MODE CLAIR
    // =========================================

    const themeButton = document.querySelector("#themeToggle");

    function getSavedTheme() {

        try {

            return localStorage.getItem("ttv-theme");

        } catch (error) {

            return null;

        }

    }

    function saveTheme(theme) {

        try {

            localStorage.setItem("ttv-theme", theme);

        } catch (error) {

            console.warn("Impossible de sauvegarder le thème.");

        }

    }

    function getSystemTheme() {

        return window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches ? "dark" : "light";

    }

    function applyTheme(theme) {

        html.setAttribute("data-theme", theme);

        const isDark = theme === "dark";

        // Changer l'icône
        if (themeButton) {

            const icon = themeButton.querySelector("span");

            if (icon) {

                icon.textContent = isDark ? "☀" : "☾";

            }

            themeButton.setAttribute(
                "aria-label",
                isDark
                    ? "Activer le mode clair"
                    : "Activer le mode sombre"
            );

            themeButton.setAttribute(
                "aria-pressed",
                String(isDark)
            );

        }

        // Adapter la couleur de la barre du navigateur
        const themeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeColor) {

            themeColor.setAttribute(
                "content",
                isDark ? "#142b3b" : "#ffffff"
            );

        }

    }

    // Déterminer le thème initial
    const savedTheme = getSavedTheme();

    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : getSystemTheme();

    applyTheme(initialTheme);

    // Changer le thème avec le bouton
    themeButton?.addEventListener("click", () => {

        const currentTheme =
            html.getAttribute("data-theme") || "light";

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

        saveTheme(newTheme);

    });

    // =========================================
    // 3. DÉTECTION DU THÈME DU SYSTÈME
    // =========================================

    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    function handleSystemThemeChange(event) {

        // Changer automatiquement uniquement
        // si l'utilisateur n'a pas choisi de thème
        if (!getSavedTheme()) {

            applyTheme(event.matches ? "dark" : "light");

        }

    }

    if (systemTheme.addEventListener) {

        systemTheme.addEventListener(
            "change",
            handleSystemThemeChange
        );

    } else {

        systemTheme.addListener(handleSystemThemeChange);

    }

    // =========================================
    // 4. FOOTER : ANNÉE AUTOMATIQUE
    // =========================================

    const yearElement = document.querySelector(
        "[data-current-year]"
    );

    if (yearElement) {

        yearElement.textContent =
            `© ${new Date().getFullYear()} Tounes Travel VIP. Tous droits réservés.`;

    }

    // =========================================
    // 5. INITIALISATION
    // =========================================

    console.log(
        "Tounes Travel VIP - Application initialisée."
    );

});