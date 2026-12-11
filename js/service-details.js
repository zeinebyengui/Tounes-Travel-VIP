
const services = {

    transport: {
        title: "Transport & Transferts",
        image: "../assets/images/france.jpg",
        description: "Découvrez nos solutions de transport pour faciliter vos déplacements pendant votre voyage. Nous vous aidons à organiser vos transferts et vos déplacements selon votre programme.",
        list: [
            "Organisation des transferts.",
            "Solutions de déplacement adaptées.",
            "Transport pour les excursions.",
            "Conseils pour faciliter vos trajets."
        ],
        commitment: "Notre objectif est de rendre vos déplacements plus simples, confortables et bien organisés."
    },

    hebergement: {
        title: "Hôtels & Hébergements",
        image: "../assets/images/hammamet.jpg",
        description: "Nous vous accompagnons dans le choix de votre hébergement en tenant compte de vos préférences, de votre budget et de votre destination.",
        list: [
            "Sélection d'hôtels et d'établissements.",
            "Solutions adaptées à différents budgets.",
            "Conseils sur le choix de l'emplacement.",
            "Accompagnement dans la préparation du séjour."
        ],
        commitment: "Nous souhaitons vous aider à trouver un hébergement qui correspond à vos attentes."
    },

    circuits: {
        title: "Circuits & Excursions",
        image: "../assets/images/tozeur.jpg",
        description: "Partez à la découverte de nouvelles destinations grâce à des circuits qui vous permettent d'explorer les paysages, les villes et les lieux incontournables.",
        list: [
            "Découverte des destinations.",
            "Excursions et visites culturelles.",
            "Programmes de découverte.",
            "Conseils pour organiser vos journées."
        ],
        commitment: "Nous souhaitons faire de chaque découverte une expérience enrichissante."
    },

    assistance: {
        title: "Assistance & Accompagnement",
        image: "../assets/images/sidi-bou-said.jpg",
        description: "Profitez d'un accompagnement dans la préparation de votre voyage. Notre objectif est de vous orienter et de vous aider à mieux organiser votre séjour.",
        list: [
            "Conseils avant le départ.",
            "Informations pratiques sur les destinations.",
            "Aide à l'organisation du séjour.",
            "Accompagnement selon vos besoins."
        ],
        commitment: "Nous sommes à vos côtés pour vous aider à préparer votre voyage dans les meilleures conditions."
    },

    culture: {
        title: "Voyages Culturels",
        image: "../assets/images/japon.jpg",
        description: "Découvrez la richesse culturelle des destinations internationales à travers leurs traditions, leur patrimoine, leur gastronomie et leur histoire.",
        list: [
            "Découverte du patrimoine culturel.",
            "Visites de sites historiques.",
            "Exploration des traditions locales.",
            "Expériences culturelles internationales."
        ],
        commitment: "Nous encourageons les voyages qui permettent de découvrir et de comprendre différentes cultures."
    },

    personnalise: {
        title: "Voyages Personnalisés",
        image: "../assets/images/djerba.jpg",
        description: "Imaginez un voyage qui vous ressemble. Nous vous accompagnons dans la préparation d'un programme adapté à vos envies, votre rythme et vos préférences.",
        list: [
            "Programme adapté à vos envies.",
            "Choix de la destination.",
            "Organisation selon votre budget.",
            "Expériences adaptées à vos préférences."
        ],
        commitment: "Chaque voyage est différent : nous vous aidons à construire une expérience qui correspond à vos attentes."
    }

};

const params = new URLSearchParams(window.location.search);
const serviceKey = params.get("service");

const service = services[serviceKey];

if (service) {

    document.title = `${service.title} | Tounes Travel VIP`;

    document.getElementById("detailTitle").textContent = service.title;

    document.getElementById("detailDescription").textContent =
        service.description;

    document.getElementById("detailImage").src = service.image;
    document.getElementById("detailImage").alt = service.title;

    document.getElementById("detailCommitment").textContent =
        service.commitment;

    const list = document.getElementById("detailList");
    list.replaceChildren();

    service.list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

} else {

    document.getElementById("detailTitle").textContent =
        "Service introuvable";

    document.getElementById("detailDescription").textContent =
        "Le service demandé n'existe pas. Veuillez retourner à la page Services.";

    document.getElementById("detailImage").hidden = true;
    document.getElementById("detailList").hidden = true;
    document.getElementById("detailCommitment").hidden = true;

}
