
/* =========================================
   TOUNES TRAVEL VIP
   CONTACT PAGE JAVASCRIPT
========================================= */

const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");

if (contactForm && formFeedback) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Vérification native des champs
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Récupération des données
        const formData = new FormData(contactForm);

        const fullName = formData.get("fullName").trim();

        // Message de confirmation de démonstration
        formFeedback.textContent =
            `Merci ${fullName} ! Votre formulaire est valide. ` +
            "Ceci est une démonstration : aucun message n'a été envoyé.";

        // Réinitialisation du formulaire
        contactForm.reset();

        // Annonce accessible
        formFeedback.focus();

    });

}
