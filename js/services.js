
document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".services-filter");
    const serviceCards = document.querySelectorAll(".service-card");
    const feedback = document.getElementById("servicesFeedback");

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach((item) => {
                item.classList.remove("is-active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("is-active");
            button.setAttribute("aria-pressed", "true");

            let visibleCount = 0;

            serviceCards.forEach((card) => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                card.hidden = !shouldShow;

                if (shouldShow) {
                    visibleCount++;
                }
            });

            if (feedback) {
                feedback.textContent =
                    `${visibleCount} service(s) disponible(s)`;
            }

        });

    });

});
