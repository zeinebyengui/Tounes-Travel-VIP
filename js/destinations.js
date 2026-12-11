
/* ==================================================
   TOUNES TRAVEL VIP
   DESTINATIONS JAVASCRIPT
   Native JavaScript ES Module
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==============================================
       1. SELECT ELEMENTS
    ============================================== */

    const searchInput = document.getElementById("destinationSearch");
    const clearButton = document.getElementById("clearSearch");
    const resetButton = document.getElementById("resetSearch");
    const feedback = document.getElementById("searchFeedback");
    const noResults = document.getElementById("noResults");

    const tunisiaSection = document.getElementById("tunisia-section");
    const internationalSection = document.getElementById("international-section");

    const tunisiaGrid = document.getElementById("tunisia-grid");
    const internationalGrid = document.getElementById("international-grid");

    const mobileMenu = document.getElementById("mobileMenu");
    const mainNav = document.getElementById("mainNav");

    const themeButton = document.querySelector(".header__theme-button");


    /* ==============================================
       2. DARK MODE / LIGHT MODE
    ============================================== */

    const root = document.documentElement;

    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);

        if (themeButton) {

            const isDark = theme === "dark";

            themeButton.textContent = isDark ? "☀" : "☾";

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

        try {
            localStorage.setItem("ttv-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.", error);
        }
    }

    function initializeTheme() {

        let savedTheme = null;

        try {
            savedTheme = localStorage.getItem("ttv-theme");
        } catch (error) {
            console.warn("Theme preference could not be read.", error);
        }

        const systemPrefersDark = window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;

        const initialTheme =
            savedTheme === "dark" || savedTheme === "light"
                ? savedTheme
                : systemPrefersDark
                    ? "dark"
                    : "light";

        applyTheme(initialTheme);
    }

    if (themeButton) {

        themeButton.addEventListener("click", () => {

            const currentTheme =
                root.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

        });

    }

    initializeTheme();


    /* ==============================================
       3. CHECK SEARCH ELEMENTS
    ============================================== */

    if (
        !searchInput ||
        !tunisiaGrid ||
        !internationalGrid ||
        !noResults
    ) {
        console.error("Destination elements are missing.");
        return;
    }


    /* ==============================================
       4. NORMALIZE SEARCH
    ============================================== */

    function normalizeText(value) {

        return value
            .toLocaleLowerCase("fr")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[’']/g, " ")
            .replace(/[-_]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    }


    /* ==============================================
       5. FILTER DESTINATION CARDS
    ============================================== */

    function filterCards(grid, query) {

        const cards = grid.querySelectorAll(".destination-card");

        let visibleCount = 0;

        cards.forEach(card => {

            const searchableText = normalizeText(
                (card.dataset.search || "") +
                " " +
                card.textContent
            );

            const matches = searchableText.includes(query);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        return visibleCount;

    }


    /* ==============================================
       6. UPDATE SEARCH
    ============================================== */

    function updateSearch() {

        const query = normalizeText(searchInput.value);

        const tunisianCount = filterCards(
            tunisiaGrid,
            query
        );

        const internationalCount = filterCards(
            internationalGrid,
            query
        );

        const totalCount =
            tunisianCount + internationalCount;

        if (tunisiaSection) {
            tunisiaSection.hidden = tunisianCount === 0;
        }

        if (internationalSection) {
            internationalSection.hidden = internationalCount === 0;
        }

        noResults.hidden = totalCount !== 0;

        if (feedback) {

            if (query === "") {

                feedback.textContent =
                    `${totalCount} destinations à découvrir`;

            } else if (totalCount === 0) {

                feedback.textContent =
                    "Aucun résultat trouvé";

            } else {

                feedback.textContent =
                    `${totalCount} destination(s) trouvée(s)`;

            }
        }

        if (clearButton) {
            clearButton.hidden = searchInput.value.length === 0;
        }

    }


    /* ==============================================
       7. SEARCH EVENT
    ============================================== */

    searchInput.addEventListener("input", updateSearch);


    /* ==============================================
       8. CLEAR SEARCH
    ============================================== */

    function clearSearch() {

        searchInput.value = "";

        updateSearch();

        searchInput.focus();

    }

    if (clearButton) {
        clearButton.addEventListener("click", clearSearch);
    }

    if (resetButton) {
        resetButton.addEventListener("click", clearSearch);
    }


    /* ==============================================
       9. MOBILE NAVIGATION
    ============================================== */

    if (mobileMenu && mainNav) {

        function closeMenu() {

            mainNav.classList.remove("active", "is-open");

            mobileMenu.setAttribute(
                "aria-expanded",
                "false"
            );

            mobileMenu.setAttribute(
                "aria-label",
                "Ouvrir le menu"
            );

        }

        mobileMenu.addEventListener("click", () => {

            const isOpen =
                !mainNav.classList.contains("active");

            mainNav.classList.toggle("active", isOpen);
            mainNav.classList.toggle("is-open", isOpen);

            mobileMenu.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            mobileMenu.setAttribute(
                "aria-label",
                isOpen
                    ? "Fermer le menu"
                    : "Ouvrir le menu"
            );

        });

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        document.addEventListener("click", event => {

            if (
                mainNav.classList.contains("active") &&
                !mainNav.contains(event.target) &&
                !mobileMenu.contains(event.target)
            ) {
                closeMenu();
            }

        });

    }


    /* ==============================================
       10. INITIALIZE SEARCH
    ============================================== */

    updateSearch();


    /* ==============================================
       11. CONSOLE MESSAGE
    ============================================== */

    console.log(
        "Tounes Travel VIP - Destinations page initialized successfully."
    );

});
