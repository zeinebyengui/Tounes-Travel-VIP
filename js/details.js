
/* =========================================================
   TOUNES TRAVEL VIP
   DETAILS PAGE — COMPLETE DYNAMIC SYSTEM
   Native JavaScript ES Module
========================================================= */

/* =========================================================
   01. DESTINATIONS DATABASE
========================================================= */

const destinations = {

    "sidi-bou-said": {
        name: "Sidi Bou Saïd",
        category: "Tunisie · Village méditerranéen",
        location: "Gouvernorat de Tunis, Tunisie",
        intro: "Un village emblématique où les maisons blanches, les portes bleues et les panoramas méditerranéens créent une atmosphère unique.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85",
        description: "Situé au nord-est de Tunis, Sidi Bou Saïd est l'un des villages les plus reconnaissables de Tunisie. Il séduit par son architecture traditionnelle, ses ruelles pavées, ses maisons blanches aux portes bleues et ses magnifiques vues sur la mer Méditerranée.",
        extra: "Le village invite à ralentir le rythme, à découvrir les petites galeries d'art, à profiter des cafés traditionnels et à observer les détails architecturaux qui témoignent de son identité méditerranéenne.",
        infoTitle: "L'essentiel",
        info: "Un village artistique et historique, célèbre pour son architecture blanche et bleue, ses panoramas et son ambiance paisible.",
        season: "Le printemps et l'automne sont particulièrement agréables pour se promener. L'été offre une ambiance animée.",
        historyTitle: "Un village chargé d'histoire",
        history: "Sidi Bou Saïd possède une histoire liée à la spiritualité, à la culture et à l'influence méditerranéenne. Au fil du temps, le village est devenu un lieu de rencontre pour artistes, intellectuels et visiteurs.",
        heritage: "Les maisons traditionnelles, les portes décorées, les moucharabiehs et les ruelles historiques constituent les éléments majeurs de son patrimoine.",
        culture: "Le village est connu pour son atmosphère artistique, ses cafés historiques, ses galeries et son architecture traditionnelle.",
        traditions: "Les promenades dans les ruelles, les rencontres dans les cafés et l'artisanat local font partie de l'expérience.",
        places: [
            {
                name: "Café des Nattes",
                tag: "Lieu emblématique",
                description: "Un café historique où l'on découvre une ambiance traditionnelle et une vue authentique sur la vie du village.",
                image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Palais Ennejma Ezzahra",
                tag: "Patrimoine",
                description: "Un palais remarquable qui permet de découvrir une architecture raffinée et un héritage culturel important.",
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Les ruelles bleues",
                tag: "Architecture",
                description: "Des passages pittoresques bordés de maisons blanches, de portes bleues et de détails décoratifs.",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Promenade panoramique", "Parcourir les ruelles et admirer les vues ouvertes sur la Méditerranée."],
            ["Découverte artistique", "Visiter les galeries et découvrir les créations des artistes locaux."],
            ["Pause traditionnelle", "Profiter d'un café tunisien dans un cadre historique."]
        ],
        foodIntro: "La gastronomie locale permet de découvrir des saveurs tunisiennes traditionnelles dans une ambiance méditerranéenne.",
        food: [
            ["Bambalouni", "Un beignet traditionnel souvent dégusté chaud et saupoudré de sucre."],
            ["Thé aux pignons", "Une boisson traditionnelle servie dans plusieurs cafés du village."],
            ["Pâtisseries tunisiennes", "Des douceurs locales préparées à base d'amandes, de miel et de fruits secs."]
        ],
        practical: {
            intro: "Sidi Bou Saïd se visite facilement lors d'une excursion depuis Tunis ou les quartiers côtiers voisins.",
            access: "Accessible depuis Tunis par train, taxi ou voiture. La gare de Sidi Bou Saïd facilite l'accès.",
            transport: "La marche est idéale dans le village. Les taxis et le train permettent de rejoindre les environs.",
            accommodation: "Maisons d'hôtes, hôtels de charme et hébergements dans les zones voisines.",
            budget: "Budget variable selon les cafés, restaurants, transports et activités choisies.",
            formalities: "Pour les visiteurs étrangers, vérifier les conditions d'entrée en Tunisie auprès des sources officielles.",
            health: "Prévoir de bonnes chaussures pour les ruelles et les escaliers. Protégez-vous du soleil.",
            services: "Cafés, restaurants, commerces, taxis et services touristiques dans les environs.",
            duration: "Une demi-journée à une journée pour profiter du village.",
            advice: "Privilégiez une visite en matinée ou en fin d'après-midi pour profiter de la lumière et éviter les heures les plus fréquentées."
        }
    },

    "tozeur": {
        name: "Tozeur",
        category: "Tunisie · Oasis saharienne",
        location: "Sud-ouest de la Tunisie",
        intro: "Une oasis fascinante entre palmeraies, architecture en briques et paysages spectaculaires du désert.",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85",
        description: "Tozeur est une destination emblématique du sud tunisien. Elle est connue pour son immense oasis, ses palmeraies, ses paysages désertiques et son architecture traditionnelle en briques de terre.",
        extra: "La ville constitue un point de départ idéal pour découvrir les oasis de montagne, les paysages du Chott el-Jérid et les espaces sahariens. Elle offre une expérience différente des villes côtières tunisiennes.",
        infoTitle: "L'essentiel",
        info: "Une ville-oasis réputée pour ses dattes, son patrimoine architectural et ses paysages désertiques.",
        season: "L'automne, l'hiver et le début du printemps sont généralement plus confortables pour explorer la région.",
        historyTitle: "Une oasis au cœur des échanges",
        history: "Tozeur a longtemps joué un rôle important dans les échanges commerciaux du Sahara. Sa position géographique a favorisé les rencontres entre différentes régions et cultures.",
        heritage: "La vieille ville, les façades en briques décoratives et les traditions liées à la palmeraie représentent un patrimoine remarquable.",
        culture: "La culture de Tozeur est profondément liée à l'oasis, à l'agriculture, aux dattes et aux traditions du sud tunisien.",
        traditions: "L'artisanat, les produits de la palmeraie et les fêtes locales témoignent d'un mode de vie adapté à l'environnement saharien.",
        places: [
            {
                name: "Oasis de Tozeur",
                tag: "Nature",
                description: "Une immense palmeraie qui forme un espace de fraîcheur au cœur du paysage désertique.",
                image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Chott el-Jérid",
                tag: "Paysage naturel",
                description: "Un vaste lac salé connu pour ses paysages lumineux et ses couleurs changeantes.",
                image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Vieille ville",
                tag: "Patrimoine",
                description: "Un quartier historique caractérisé par ses constructions en briques et ses motifs géométriques.",
                image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Découverte de la palmeraie", "Explorer les paysages agricoles et comprendre la culture des dattes."],
            ["Excursion dans le désert", "Découvrir les paysages sahariens avec un accompagnement adapté."],
            ["Photographie des paysages", "Capturer les contrastes entre oasis, dunes et étendues salées."]
        ],
        foodIntro: "La cuisine de Tozeur met à l'honneur les produits du désert et les spécialités du sud tunisien.",
        food: [
            ["Dattes Deglet Nour", "Un produit emblématique de la région, apprécié pour sa texture et sa douceur."],
            ["Bazine", "Une spécialité traditionnelle préparée à base de semoule."],
            ["Cuisine saharienne", "Des plats généreux qui valorisent les ingrédients locaux."]
        ],
        practical: {
            intro: "Tozeur convient aux voyageurs intéressés par la nature, le désert, les oasis et le patrimoine du sud tunisien.",
            access: "Accessible par route et par avion selon les liaisons disponibles.",
            transport: "Voiture, taxi et excursions organisées pour les sites éloignés.",
            accommodation: "Hôtels, maisons d'hôtes et établissements de charme.",
            budget: "Prévoir un budget supplémentaire pour les excursions et les déplacements hors de la ville.",
            formalities: "Vérifier les conditions d'entrée applicables auprès des autorités officielles.",
            health: "Prévoir eau, protection solaire et vêtements adaptés aux températures.",
            services: "Commerces, restaurants, établissements de santé et services touristiques.",
            duration: "Deux à quatre jours selon les excursions prévues.",
            advice: "Organisez les excursions désertiques avec des prestataires professionnels et respectez les consignes locales."
        }
    },

    "hammamet": {
        name: "Hammamet",
        category: "Tunisie · Station balnéaire",
        location: "Cap Bon, nord-est de la Tunisie",
        intro: "Une destination méditerranéenne appréciée pour ses plages, sa médina et son atmosphère de vacances.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85",
        description: "Hammamet est l'une des stations balnéaires les plus connues de Tunisie. Elle attire les visiteurs grâce à ses plages, ses hôtels, sa médina historique et ses paysages côtiers.",
        extra: "La ville combine détente, découverte culturelle et activités de loisirs. Sa situation dans la région du Cap Bon permet également de découvrir les villages et paysages environnants.",
        infoTitle: "L'essentiel",
        info: "Une destination côtière idéale pour combiner plage, découverte de la médina et activités touristiques.",
        season: "Le printemps et le début de l'automne offrent souvent un bon équilibre entre climat agréable et fréquentation.",
        historyTitle: "Une ville entre mer et histoire",
        history: "Hammamet possède une histoire ancienne marquée par les échanges méditerranéens et le développement de ses activités maritimes et agricoles.",
        heritage: "La médina, les remparts et la kasbah témoignent de l'histoire de la ville et de son rôle sur la côte.",
        culture: "La vie locale associe traditions du Cap Bon, artisanat, activités maritimes et culture méditerranéenne.",
        traditions: "Les marchés, les produits artisanaux et la gastronomie locale occupent une place importante dans la vie de la région.",
        places: [
            {
                name: "Médina de Hammamet",
                tag: "Patrimoine",
                description: "Un quartier historique avec ses ruelles, ses boutiques et ses constructions traditionnelles.",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Kasbah",
                tag: "Histoire",
                description: "Un monument historique qui domine la médina et offre un aperçu du passé de la ville.",
                image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Yasmine Hammamet",
                tag: "Loisirs",
                description: "Une zone touristique moderne avec port de plaisance, restaurants et espaces de promenade.",
                image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Journée à la plage", "Profiter du littoral et des activités nautiques proposées localement."],
            ["Visite de la médina", "Découvrir les ruelles historiques et les produits artisanaux."],
            ["Promenade au port", "Profiter de l'ambiance maritime et des restaurants de la marina."]
        ],
        foodIntro: "La cuisine de Hammamet valorise les produits de la mer et les saveurs du Cap Bon.",
        food: [
            ["Poissons grillés", "Des préparations simples qui mettent en valeur les produits de la mer."],
            ["Couscous au poisson", "Une spécialité présente dans plusieurs régions côtières tunisiennes."],
            ["Harissa du Cap Bon", "Un condiment traditionnel reconnu dans la région."]
        ],
        practical: {
            intro: "Hammamet dispose d'une infrastructure touristique développée et convient aux séjours de détente comme aux escapades culturelles.",
            access: "Accessible par route depuis Tunis et les principales villes du nord-est.",
            transport: "Taxis, louage, bus et voiture selon les trajets.",
            accommodation: "Large choix d'hôtels, résidences, maisons d'hôtes et locations.",
            budget: "Le budget dépend de la saison, du type d'hébergement et des activités.",
            formalities: "Les voyageurs étrangers doivent consulter les conditions d'entrée officielles.",
            health: "Respecter les consignes de baignade et se protéger du soleil.",
            services: "Restaurants, commerces, pharmacies, banques et services touristiques.",
            duration: "Deux à cinq jours pour découvrir la région et profiter du littoral.",
            advice: "Réservez l'hébergement à l'avance pendant les périodes de forte fréquentation."
        }
    },

    "djerba": {
        name: "Djerba",
        category: "Tunisie · Île méditerranéenne",
        location: "Sud-est de la Tunisie",
        intro: "Une île ensoleillée qui associe plages, patrimoine, villages traditionnels et hospitalité.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1800&q=85",
        description: "Djerba est une île située au sud-est de la Tunisie. Elle est connue pour ses plages, ses villages, ses maisons traditionnelles et la diversité de son patrimoine culturel.",
        extra: "L'île offre des expériences variées : découverte de Houmt Souk, visite de villages, exploration des paysages côtiers et dégustation de spécialités locales.",
        infoTitle: "L'essentiel",
        info: "Une île tunisienne connue pour son patrimoine culturel, ses plages et ses traditions.",
        season: "Le printemps et l'automne sont agréables. L'été convient aux séjours balnéaires avec une chaleur plus importante.",
        historyTitle: "Une île au carrefour des civilisations",
        history: "Djerba a connu différentes influences méditerranéennes au fil des siècles. Sa position insulaire a favorisé les échanges commerciaux et culturels.",
        heritage: "Les mosquées traditionnelles, les maisons djerbiennes, les ateliers artisanaux et les villages historiques composent un patrimoine riche.",
        culture: "L'île se distingue par une identité culturelle forte, marquée par la diversité de ses traditions et de ses expressions artistiques.",
        traditions: "La poterie, le tissage, les marchés et les fêtes locales participent à la préservation des traditions djerbiennes.",
        places: [
            {
                name: "Houmt Souk",
                tag: "Vie locale",
                description: "Le centre animé de l'île, avec ses marchés, ses ruelles et ses boutiques artisanales.",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Djerbahood",
                tag: "Art urbain",
                description: "Un projet artistique qui transforme les murs du village d'Erriadh en galerie à ciel ouvert.",
                image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Plages de Djerba",
                tag: "Nature",
                description: "Des plages de sable qui invitent à la détente et aux activités en bord de mer.",
                image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Explorer les villages", "Découvrir les maisons traditionnelles et l'architecture locale."],
            ["Profiter du littoral", "Se détendre sur les plages et découvrir les activités nautiques."],
            ["Découvrir l'artisanat", "Observer les ateliers de poterie, de tissage et les marchés."]
        ],
        foodIntro: "La cuisine djerbienne est généreuse et met en valeur les produits de la mer, les épices et les recettes traditionnelles.",
        food: [
            ["Couscous djerbien", "Une préparation traditionnelle cuite à la vapeur avec légumes et épices."],
            ["Poisson frais", "Des plats inspirés des produits de la pêche locale."],
            ["Pain tabouna", "Un pain traditionnel qui accompagne de nombreux repas."]
        ],
        practical: {
            intro: "Djerba propose des hébergements variés et plusieurs façons de découvrir l'île, entre plages et patrimoine.",
            access: "Accessible par avion, route et voie maritime selon le trajet choisi.",
            transport: "Taxis, louage, location de voiture et excursions.",
            accommodation: "Hôtels, maisons d'hôtes, résidences et hébergements traditionnels.",
            budget: "Le coût varie selon la période, les activités et le niveau d'hébergement.",
            formalities: "Vérifier les règles d'entrée en Tunisie auprès des sources officielles.",
            health: "Prévoir une protection solaire et respecter les consignes de baignade.",
            services: "Commerces, restaurants, pharmacies, banques et services touristiques.",
            duration: "Trois à cinq jours pour découvrir les principales facettes de l'île.",
            advice: "Prévoyez du temps pour visiter les villages intérieurs, pas seulement les zones balnéaires."
        }
    },

    "kairouan": {
        name: "Kairouan",
        category: "Tunisie · Ville historique",
        location: "Centre de la Tunisie",
        intro: "Une ville historique et spirituelle au patrimoine architectural et artisanal exceptionnel.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1800&q=85",
        description: "Kairouan est l'une des villes historiques les plus importantes de Tunisie. Elle est reconnue pour son patrimoine religieux, ses monuments, ses ruelles anciennes et son artisanat.",
        extra: "La ville constitue une destination culturelle majeure pour les voyageurs intéressés par l'histoire de l'Afrique du Nord et l'architecture islamique.",
        infoTitle: "L'essentiel",
        info: "Une destination patrimoniale célèbre pour sa grande mosquée, sa médina et ses tapis traditionnels.",
        season: "Le printemps et l'automne sont généralement agréables pour les visites culturelles.",
        historyTitle: "Une capitale historique",
        history: "Fondée au VIIe siècle, Kairouan a occupé une place majeure dans l'histoire politique, religieuse et culturelle du Maghreb.",
        heritage: "La Grande Mosquée, les bassins aghlabides et la médina illustrent la richesse de son patrimoine.",
        culture: "La ville est connue pour ses traditions religieuses, son artisanat et son rôle dans l'histoire culturelle tunisienne.",
        traditions: "Le tissage des tapis, la pâtisserie traditionnelle et les marchés font partie de l'identité locale.",
        places: [
            {
                name: "Grande Mosquée",
                tag: "Monument historique",
                description: "Un monument majeur de l'architecture islamique en Afrique du Nord.",
                image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Bassins aghlabides",
                tag: "Patrimoine",
                description: "Un ancien système hydraulique qui témoigne du savoir-faire historique de la ville.",
                image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Médina de Kairouan",
                tag: "Vieille ville",
                description: "Un espace historique aux ruelles traditionnelles et aux ateliers artisanaux.",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Visite patrimoniale", "Découvrir les monuments et comprendre l'histoire de la ville."],
            ["Découverte artisanale", "Observer les tapis et les métiers traditionnels."],
            ["Balade dans la médina", "Explorer les ruelles et les marchés historiques."]
        ],
        foodIntro: "La gastronomie de Kairouan est réputée pour ses douceurs et ses spécialités traditionnelles.",
        food: [
            ["Makroudh", "Une pâtisserie emblématique à base de semoule et de dattes."],
            ["Couscous traditionnel", "Un plat apprécié dans les familles et les restaurants locaux."],
            ["Pâtisseries locales", "Des préparations sucrées associées aux fêtes et aux occasions spéciales."]
        ],
        practical: {
            intro: "Kairouan se prête particulièrement aux excursions culturelles et aux séjours de découverte du patrimoine.",
            access: "Accessible par route depuis Tunis, Sousse et d'autres villes tunisiennes.",
            transport: "Taxis, louage et déplacements à pied dans la médina.",
            accommodation: "Hôtels et maisons d'hôtes dans la ville et ses environs.",
            budget: "Un budget modéré est possible selon les visites et l'hébergement.",
            formalities: "Consulter les règles officielles applicables aux visiteurs étrangers.",
            health: "Prévoir de l'eau et une protection solaire pendant les visites.",
            services: "Restaurants, commerces, pharmacies et services urbains.",
            duration: "Une à deux journées pour les principaux sites.",
            advice: "Prévoyez une tenue adaptée aux lieux de visite et respectez les règles propres aux monuments religieux."
        }
    },

    "douz": {
        name: "Douz",
        category: "Tunisie · Porte du Sahara",
        location: "Gouvernorat de Kébili, Tunisie",
        intro: "Une destination saharienne pour découvrir les dunes, les traditions nomades et les paysages du désert.",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85",
        description: "Douz est une ville du sud tunisien souvent considérée comme une porte d'entrée vers le Sahara. Elle est connue pour ses palmeraies, ses paysages de dunes et ses traditions liées à la vie saharienne.",
        extra: "La destination attire les visiteurs qui souhaitent découvrir le désert, les cultures du sud et les paysages naturels qui entourent la ville.",
        infoTitle: "L'essentiel",
        info: "Une destination idéale pour découvrir les paysages sahariens et les traditions du sud tunisien.",
        season: "L'automne, l'hiver et le printemps sont généralement les saisons les plus confortables.",
        historyTitle: "Une ville liée aux routes du désert",
        history: "Douz s'est développée dans un environnement où les échanges, l'élevage et les activités oasiennes ont longtemps structuré la vie locale.",
        heritage: "Les traditions sahariennes, les palmeraies et les pratiques artisanales représentent une part importante de son patrimoine.",
        culture: "La culture locale est marquée par l'hospitalité, les traditions du désert et les liens avec les communautés sahariennes.",
        traditions: "Les marchés, les produits artisanaux et les événements culturels participent à l'identité de Douz.",
        places: [
            {
                name: "Dunes du Sahara",
                tag: "Nature",
                description: "De grands espaces de sable qui offrent des paysages typiques du désert tunisien.",
                image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Palmeraies",
                tag: "Oasis",
                description: "Des espaces agricoles qui témoignent de l'adaptation humaine au milieu désertique.",
                image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Marché traditionnel",
                tag: "Culture",
                description: "Un lieu de rencontre où découvrir les produits et l'artisanat de la région.",
                image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Découverte du désert", "Explorer les paysages avec un guide et un opérateur autorisé."],
            ["Photographie saharienne", "Observer les lumières et les couleurs changeantes du désert."],
            ["Rencontre culturelle", "Découvrir les traditions et les produits de la région."]
        ],
        foodIntro: "Les spécialités de Douz reflètent les traditions culinaires du sud tunisien.",
        food: [
            ["Méchoui", "Une préparation traditionnelle de viande cuite lentement."],
            ["Pain traditionnel", "Des pains préparés selon les habitudes culinaires du sud."],
            ["Dattes locales", "Des produits issus des palmeraies de la région."]
        ],
        practical: {
            intro: "Douz convient aux voyageurs qui souhaitent explorer le Sahara dans de bonnes conditions d'organisation.",
            access: "Accessible par route depuis les villes du sud et du centre tunisien.",
            transport: "Voiture, taxi et excursions encadrées pour les zones désertiques.",
            accommodation: "Hôtels, maisons d'hôtes et campements touristiques autorisés.",
            budget: "Prévoir un budget pour les excursions, les transferts et les activités.",
            formalities: "Vérifier les conditions d'entrée en Tunisie pour les visiteurs étrangers.",
            health: "Hydratation, protection solaire et vêtements adaptés sont importants.",
            services: "Commerces, restaurants et services de base dans la ville.",
            duration: "Deux à trois jours selon les activités prévues.",
            advice: "Ne partez pas seul dans les zones désertiques. Privilégiez les excursions encadrées par des professionnels."
        }
    },

    "france": {
        name: "France",
        category: "Europe · Destination culturelle",
        location: "Europe occidentale",
        intro: "Un pays aux multiples visages, entre patrimoine historique, art, gastronomie et paysages variés.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=85",
        description: "La France est une destination touristique majeure qui réunit des villes historiques, des villages de caractère, des régions naturelles et une grande diversité culturelle.",
        extra: "De Paris aux régions méditerranéennes, des Alpes aux côtes atlantiques, le pays offre une variété d'expériences pour les amateurs de culture, de nature et de gastronomie.",
        infoTitle: "L'essentiel",
        info: "Une destination européenne riche en musées, monuments, paysages et traditions régionales.",
        season: "Le printemps et l'automne sont agréables dans de nombreuses régions. Le choix dépend de la destination et des activités.",
        historyTitle: "Une histoire européenne majeure",
        history: "La France possède une histoire marquée par plusieurs périodes politiques, artistiques et culturelles qui ont influencé l'Europe et le monde.",
        heritage: "Châteaux, cathédrales, musées, centres historiques et sites naturels composent un patrimoine très diversifié.",
        culture: "La culture française est associée à la littérature, aux arts, à l'architecture, à la mode et à la gastronomie.",
        traditions: "Les marchés régionaux, les fêtes locales, les spécialités culinaires et les événements culturels rythment la vie des régions.",
        places: [
            {
                name: "Tour Eiffel",
                tag: "Monument",
                description: "Un monument emblématique de Paris et l'un des symboles les plus connus de la France.",
                image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Musée du Louvre",
                tag: "Culture",
                description: "Un musée majeur qui rassemble des collections artistiques de différentes civilisations.",
                image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Côte d'Azur",
                tag: "Nature",
                description: "Une région côtière connue pour ses paysages méditerranéens et ses villes balnéaires.",
                image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Découverte des musées", "Explorer les collections artistiques et les grands lieux culturels."],
            ["Balade dans les villages", "Découvrir les régions et leur architecture traditionnelle."],
            ["Gastronomie régionale", "Goûter aux spécialités et produits des différentes régions."]
        ],
        foodIntro: "La gastronomie française se distingue par sa diversité régionale et ses traditions culinaires.",
        food: [
            ["Croissant", "Une viennoiserie emblématique souvent dégustée au petit-déjeuner."],
            ["Ratatouille", "Une préparation provençale à base de légumes méditerranéens."],
            ["Crêpes", "Une spécialité appréciée dans plusieurs régions françaises."]
        ],
        practical: {
            intro: "La France dispose d'un réseau de transports développé et d'une grande variété d'hébergements.",
            access: "Accessible par avion, train et route depuis les pays voisins.",
            transport: "Métro, trains, bus, tramways et location de voiture.",
            accommodation: "Hôtels, auberges, résidences et locations touristiques.",
            budget: "Le budget varie fortement selon la ville, la saison et le type d'hébergement.",
            formalities: "Les voyageurs doivent vérifier les règles de visa et de séjour applicables à leur nationalité auprès des autorités officielles.",
            health: "Vérifier les conditions d'assurance et les informations sanitaires avant le départ.",
            services: "Réseaux de transport, banques, commerces, pharmacies et offices de tourisme.",
            duration: "Une semaine ou davantage pour explorer plusieurs régions.",
            advice: "Réservez les grands sites et les transports à l'avance, particulièrement pendant les vacances."
        }
    },

    "italie": {
        name: "Italie",
        category: "Europe · Art et patrimoine",
        location: "Europe du Sud",
        intro: "Une destination exceptionnelle entre villes historiques, art, architecture, gastronomie et paysages méditerranéens.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1800&q=85",
        description: "L'Italie est connue pour son patrimoine artistique, ses monuments antiques, ses villes historiques et sa gastronomie reconnue dans le monde entier.",
        extra: "Chaque région possède une identité propre : les canaux de Venise, les monuments de Rome, les paysages de Toscane et les côtes du sud offrent des expériences différentes.",
        infoTitle: "L'essentiel",
        info: "Un pays idéal pour les amateurs d'histoire, d'art, d'architecture et de cuisine méditerranéenne.",
        season: "Le printemps et l'automne sont souvent favorables aux visites urbaines.",
        historyTitle: "Un patrimoine millénaire",
        history: "L'Italie a été au cœur de civilisations majeures, notamment l'Empire romain et la Renaissance, qui ont profondément marqué l'histoire européenne.",
        heritage: "Les monuments antiques, les centres historiques, les églises et les œuvres artistiques constituent un patrimoine exceptionnel.",
        culture: "La culture italienne valorise l'art, la famille, les traditions régionales, la mode et la gastronomie.",
        traditions: "Les fêtes locales, les marchés, les spécialités régionales et les événements artistiques font partie de la vie quotidienne.",
        places: [
            {
                name: "Colisée de Rome",
                tag: "Histoire",
                description: "Un amphithéâtre antique emblématique de l'histoire romaine.",
                image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Canaux de Venise",
                tag: "Patrimoine",
                description: "Un paysage urbain unique construit autour de canaux et de palais historiques.",
                image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Florence",
                tag: "Art",
                description: "Une ville incontournable pour découvrir l'art et l'architecture de la Renaissance.",
                image: "https://images.unsplash.com/photo-1543429257-3eb0b65d9c9c?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Visite des monuments", "Découvrir les grandes réalisations de l'Antiquité et de la Renaissance."],
            ["Découverte gastronomique", "Explorer les spécialités et traditions culinaires régionales."],
            ["Promenade historique", "Se perdre dans les centres anciens et les places emblématiques."]
        ],
        foodIntro: "La cuisine italienne est réputée pour ses recettes régionales, ses produits frais et sa simplicité.",
        food: [
            ["Pizza", "Une spécialité célèbre dont les recettes varient selon les régions."],
            ["Pasta", "Un élément essentiel de la cuisine italienne avec de nombreuses préparations."],
            ["Gelato", "Une glace traditionnelle appréciée dans tout le pays."]
        ],
        practical: {
            intro: "L'Italie est bien desservie par les transports et offre de nombreuses possibilités de séjour.",
            access: "Accessible par avion, train et route depuis les pays voisins.",
            transport: "Trains, bus, métro, tramways et location de voiture.",
            accommodation: "Hôtels, chambres d'hôtes, auberges et locations.",
            budget: "Les grandes villes touristiques peuvent être plus coûteuses que les petites villes.",
            formalities: "Vérifier les conditions de visa et de séjour selon la nationalité.",
            health: "Prévoir une assurance voyage et consulter les informations sanitaires officielles.",
            services: "Commerces, pharmacies, transports et offices de tourisme.",
            duration: "Une semaine pour une région, davantage pour un circuit.",
            advice: "Évitez de multiplier les villes en peu de jours afin de profiter réellement de chaque étape."
        }
    },

    "turquie": {
        name: "Turquie",
        category: "Eurasie · Histoire et paysages",
        location: "Entre l'Europe et l'Asie",
        intro: "Un pays fascinant où se rencontrent civilisations anciennes, paysages spectaculaires et traditions vivantes.",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1800&q=85",
        description: "La Turquie occupe une position géographique unique entre l'Europe et l'Asie. Elle possède un patrimoine historique important, des paysages naturels variés et une culture riche.",
        extra: "Istanbul, la Cappadoce, les côtes méditerranéennes et les villes historiques permettent de découvrir différentes facettes du pays.",
        infoTitle: "L'essentiel",
        info: "Une destination qui associe patrimoine, architecture, gastronomie et paysages naturels.",
        season: "Le printemps et l'automne sont favorables à de nombreuses visites. Les conditions varient selon les régions.",
        historyTitle: "Au carrefour des civilisations",
        history: "Le territoire turc a accueilli plusieurs civilisations et empires. Sa situation stratégique a favorisé les échanges entre l'Orient et l'Occident.",
        heritage: "Les mosquées, palais, sites antiques et villes historiques témoignent de cette diversité culturelle.",
        culture: "La culture turque associe traditions anatoliennes, influences méditerranéennes et héritages ottomans.",
        traditions: "L'artisanat, les marchés, la musique et les traditions culinaires occupent une place importante.",
        places: [
            {
                name: "Istanbul",
                tag: "Ville historique",
                description: "Une ville entre deux continents, célèbre pour son patrimoine et ses quartiers animés.",
                image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Cappadoce",
                tag: "Nature",
                description: "Une région connue pour ses formations rocheuses et ses paysages remarquables.",
                image: "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Pamukkale",
                tag: "Paysage naturel",
                description: "Un site naturel célèbre pour ses terrasses blanches et ses eaux thermales.",
                image: "https://images.unsplash.com/photo-1590253230532-a67f6bc61f2e?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Explorer les bazars", "Découvrir les produits artisanaux et l'ambiance des marchés."],
            ["Visiter les sites historiques", "Comprendre les différentes civilisations qui ont marqué le pays."],
            ["Découvrir les paysages", "Explorer les régions naturelles et leurs particularités."]
        ],
        foodIntro: "La gastronomie turque propose une grande variété de plats, de pains, de grillades et de desserts.",
        food: [
            ["Kebab", "Un ensemble de préparations traditionnelles à base de viande et d'épices."],
            ["Baklava", "Une pâtisserie composée de pâte fine, de fruits secs et de sirop."],
            ["Mezze", "Un assortiment de petites préparations servies en entrée."]
        ],
        practical: {
            intro: "La Turquie offre un réseau touristique important, avec des infrastructures adaptées à différents types de séjours.",
            access: "Accessible par avion et par différents passages terrestres selon le pays de départ.",
            transport: "Métro, tramway, bus, trains, taxis et vols intérieurs.",
            accommodation: "Hôtels, pensions, appartements et établissements de charme.",
            budget: "Le budget dépend de la région, de la saison et du taux de change.",
            formalities: "Vérifier les conditions d'entrée et de visa auprès des autorités officielles.",
            health: "Prévoir une assurance et consulter les informations sanitaires avant le départ.",
            services: "Commerces, banques, pharmacies et infrastructures touristiques.",
            duration: "Une semaine ou plus pour découvrir plusieurs régions.",
            advice: "Prévoyez des temps de déplacement suffisants entre les grandes régions du pays."
        }
    },

    "espagne": {
        name: "Espagne",
        category: "Europe · Culture et soleil",
        location: "Europe du Sud-Ouest",
        intro: "Un pays vivant et coloré, célèbre pour son architecture, ses traditions, ses plages et sa gastronomie.",
        image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1800&q=85",
        description: "L'Espagne est une destination aux identités régionales variées. Elle associe villes historiques, architecture remarquable, littoraux, espaces naturels et traditions festives.",
        extra: "De Madrid à Barcelone, de l'Andalousie aux îles, les visiteurs découvrent une grande diversité de paysages et de modes de vie.",
        infoTitle: "L'essentiel",
        info: "Une destination adaptée aux séjours culturels, balnéaires et gastronomiques.",
        season: "Le printemps et l'automne sont généralement agréables pour les visites dans de nombreuses régions.",
        historyTitle: "Une histoire de rencontres",
        history: "L'histoire espagnole est marquée par plusieurs civilisations et influences, notamment romaines, musulmanes et chrétiennes.",
        heritage: "Les palais, cathédrales, quartiers historiques et sites archéologiques illustrent cette diversité.",
        culture: "La culture espagnole se distingue par ses traditions régionales, son architecture, sa musique et sa gastronomie.",
        traditions: "Les marchés, les fêtes locales, les danses et les événements culturels sont présents dans de nombreuses régions.",
        places: [
            {
                name: "Sagrada Família",
                tag: "Architecture",
                description: "Une basilique emblématique de Barcelone, connue pour son architecture singulière.",
                image: "https://images.unsplash.com/photo-1583779457094-ab6f2e7d5f6b?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Alhambra",
                tag: "Patrimoine",
                description: "Un ensemble monumental remarquable situé à Grenade.",
                image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Plages méditerranéennes",
                tag: "Nature",
                description: "Des côtes variées pour profiter de paysages et d'activités balnéaires.",
                image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Visites architecturales", "Découvrir les monuments et les styles régionaux."],
            ["Découverte des marchés", "Explorer les produits locaux et les spécialités culinaires."],
            ["Escapade côtière", "Profiter des paysages et des villes du littoral."]
        ],
        foodIntro: "La cuisine espagnole varie selon les régions et valorise les produits locaux.",
        food: [
            ["Paella", "Un plat traditionnel à base de riz dont les recettes varient selon les régions."],
            ["Tortilla española", "Une omelette traditionnelle préparée avec des pommes de terre."],
            ["Gazpacho", "Une soupe froide à base de légumes, particulièrement appréciée en été."]
        ],
        practical: {
            intro: "L'Espagne dispose d'infrastructures touristiques développées et d'un réseau de transport étendu.",
            access: "Accessible par avion, train et route depuis les pays voisins.",
            transport: "Métro, bus, trains à grande vitesse et location de voiture.",
            accommodation: "Hôtels, auberges, appartements et maisons d'hôtes.",
            budget: "Le budget varie selon les villes, les régions et la période.",
            formalities: "Vérifier les règles de visa et de séjour selon la nationalité.",
            health: "Prévoir une assurance voyage et une protection solaire en période chaude.",
            services: "Commerces, pharmacies, banques et services touristiques.",
            duration: "Une semaine pour une région ou un circuit plus long pour plusieurs villes.",
            advice: "Réservez les monuments très fréquentés et vérifiez les horaires locaux."
        }
    },

    "japon": {
        name: "Japon",
        category: "Asie · Tradition et modernité",
        location: "Asie de l'Est",
        intro: "Une destination fascinante où les traditions ancestrales rencontrent les villes modernes et les paysages naturels.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1800&q=85",
        description: "Le Japon est un pays reconnu pour son patrimoine culturel, ses temples, ses paysages naturels et ses grandes métropoles modernes.",
        extra: "Tokyo, Kyoto, Osaka et les régions montagneuses proposent des expériences différentes, entre innovation, traditions et nature.",
        infoTitle: "L'essentiel",
        info: "Une destination pour découvrir une culture riche, des paysages variés et une organisation urbaine remarquable.",
        season: "Le printemps et l'automne sont appréciés pour les paysages et les conditions de visite.",
        historyTitle: "Une civilisation riche",
        history: "L'histoire japonaise est marquée par des périodes impériales, féodales et modernes qui ont façonné ses institutions et sa culture.",
        heritage: "Les temples, sanctuaires, châteaux, jardins et quartiers historiques constituent un patrimoine important.",
        culture: "La culture japonaise associe traditions artistiques, gastronomie, artisanat et innovations technologiques.",
        traditions: "Les cérémonies du thé, les festivals, les arts traditionnels et les pratiques saisonnières font partie de la culture japonaise.",
        places: [
            {
                name: "Mont Fuji",
                tag: "Nature",
                description: "Une montagne emblématique et un symbole important du paysage japonais.",
                image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Kyoto",
                tag: "Patrimoine",
                description: "Une ville réputée pour ses temples, ses jardins et ses quartiers traditionnels.",
                image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Tokyo",
                tag: "Ville moderne",
                description: "Une métropole dynamique où se rencontrent innovation, culture et traditions.",
                image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Découverte des temples", "Explorer les lieux historiques et les jardins traditionnels."],
            ["Vie urbaine", "Découvrir les quartiers modernes et les grandes villes."],
            ["Culture japonaise", "Observer les traditions et les pratiques artistiques locales."]
        ],
        foodIntro: "La gastronomie japonaise met en valeur les produits de saison, l'équilibre et la présentation.",
        food: [
            ["Sushi", "Une préparation traditionnelle à base de riz vinaigré et de différents accompagnements."],
            ["Ramen", "Un plat de nouilles servi dans un bouillon avec différents ingrédients."],
            ["Tempura", "Une préparation de légumes ou de produits de la mer en pâte légère."]
        ],
        practical: {
            intro: "Le Japon possède un réseau de transport performant et des services touristiques bien organisés.",
            access: "Accessible principalement par avion via les grands aéroports internationaux.",
            transport: "Trains, métro, bus et trains à grande vitesse.",
            accommodation: "Hôtels, auberges, ryokan et hébergements modernes.",
            budget: "Le coût dépend des villes, des transports et du type d'hébergement.",
            formalities: "Vérifier les formalités de visa et les conditions d'entrée auprès des autorités japonaises.",
            health: "Prévoir une assurance voyage et consulter les consignes sanitaires avant le départ.",
            services: "Commerces, distributeurs, pharmacies et centres d'information touristique.",
            duration: "Dix à quatorze jours pour une première découverte de plusieurs régions.",
            advice: "Planifiez les déplacements en train et respectez les règles locales dans les espaces publics."
        }
    },

    "maroc": {
        name: "Maroc",
        category: "Afrique · Culture et patrimoine",
        location: "Afrique du Nord",
        intro: "Un pays de contrastes où médinas historiques, montagnes, désert et traditions artisanales composent un voyage riche.",
        image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1800&q=85",
        description: "Le Maroc offre une grande diversité de paysages et de cultures. Ses villes historiques, ses montagnes, ses côtes et ses régions désertiques attirent les voyageurs du monde entier.",
        extra: "Marrakech, Fès, Chefchaouen et les régions de l'Atlas permettent de découvrir une architecture remarquable, des traditions artisanales et une gastronomie généreuse.",
        infoTitle: "L'essentiel",
        info: "Une destination riche en patrimoine, artisanat, paysages naturels et traditions culinaires.",
        season: "Le printemps et l'automne sont souvent agréables, avec des variations importantes selon les régions.",
        historyTitle: "Un héritage historique diversifié",
        history: "Le Maroc a été façonné par différentes dynasties et influences culturelles. Ses villes historiques témoignent de plusieurs siècles d'échanges.",
        heritage: "Les médinas, palais, mosquées, kasbahs et villages traditionnels constituent un patrimoine remarquable.",
        culture: "La culture marocaine associe traditions amazighes, arabes, africaines et méditerranéennes.",
        traditions: "L'artisanat, les marchés, la musique et l'hospitalité occupent une place importante dans la vie culturelle.",
        places: [
            {
                name: "Marrakech",
                tag: "Ville historique",
                description: "Une ville connue pour sa médina, ses jardins, ses palais et ses marchés.",
                image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Chefchaouen",
                tag: "Architecture",
                description: "Une ville de montagne célèbre pour ses ruelles et ses façades bleues.",
                image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=80"
            },
            {
                name: "Désert du Sahara",
                tag: "Nature",
                description: "Des paysages de dunes et de vastes espaces désertiques à découvrir avec un accompagnement adapté.",
                image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80"
            }
        ],
        experiences: [
            ["Explorer les médinas", "Découvrir les ruelles, les monuments et les marchés traditionnels."],
            ["Découverte artisanale", "Observer les métiers du cuir, du textile et de la poterie."],
            ["Escapade dans l'Atlas", "Découvrir les paysages de montagne et les villages traditionnels."]
        ],
        foodIntro: "La cuisine marocaine est réputée pour ses épices, ses plats mijotés et ses pâtisseries.",
        food: [
            ["Tajine", "Un plat mijoté préparé avec des légumes, des épices et différents ingrédients."],
            ["Couscous marocain", "Une préparation traditionnelle à base de semoule et de légumes."],
            ["Pastilla", "Une spécialité composée de feuilles fines et d'une garniture sucrée-salée."]
        ],
        practical: {
            intro: "Le Maroc propose une grande diversité d'hébergements et d'expériences selon les régions.",
            access: "Accessible par avion, route et liaisons maritimes selon le pays de départ.",
            transport: "Trains, bus, taxis, voiture et excursions organisées.",
            accommodation: "Riads, hôtels, maisons d'hôtes et hébergements traditionnels.",
            budget: "Le budget dépend des villes, des déplacements et du niveau de confort.",
            formalities: "Vérifier les conditions de visa et d'entrée selon la nationalité.",
            health: "Prévoir une assurance voyage, une protection solaire et une hydratation suffisante.",
            services: "Commerces, pharmacies, banques et services touristiques.",
            duration: "Une semaine à dix jours pour découvrir plusieurs régions.",
            advice: "Prévoyez des vêtements adaptés aux différences de climat entre les montagnes, les villes et les zones désertiques."
        }
    }

};


/* =========================================================
   02. DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector) => document.querySelector(selector);

    const params = new URLSearchParams(window.location.search);

    const selectedSlug = params.get("destination");

    const hero = $("#details-hero");

    const searchForm = $("#details-search-form");

    const searchInput = $("#destination-search");

    const searchMessage = $("#search-message");


    /* =====================================================
       03. NORMALIZE TEXT
    ===================================================== */

    function normalizeText(value = "") {
        return String(value)
            .toLocaleLowerCase("fr")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[’']/g, " ")
            .replace(/[-_]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }


    /* =====================================================
       04. DESTINATION ALIASES
    ===================================================== */

    const aliases = {
        "sidi bou said": "sidi-bou-said",
        "sidi bou saïd": "sidi-bou-said",
        "tozeur": "tozeur",
        "hammamet": "hammamet",
        "djerba": "djerba",
        "jerba": "djerba",
        "kairouan": "kairouan",
        "qairouan": "kairouan",
        "douz": "douz",
        "france": "france",
        "italie": "italie",
        "italy": "italie",
        "turquie": "turquie",
        "turkey": "turquie",
        "espagne": "espagne",
        "spain": "espagne",
        "japon": "japon",
        "japan": "japon",
        "maroc": "maroc",
        "morocco": "maroc"
    };


    /* =====================================================
       05. SHOW ERROR
    ===================================================== */

    function showError() {

        const main = $("#main-content");

        if (!main) return;

        main.innerHTML = `
            <section class="details-container">
                <div class="details-error">
                    <span class="eyebrow">DESTINATION INTROUVABLE</span>
                    <h2>Cette destination n'existe pas.</h2>
                    <p>
                        Choisissez une destination depuis notre catalogue
                        pour découvrir toutes ses informations.
                    </p>
                    <a href="destinations.html">
                        Voir toutes les destinations
                    </a>
                </div>
            </section>
        `;

    }


    /* =====================================================
       06. SAFE TEXT
    ===================================================== */

    function setText(selector, value) {

        const element = $(selector);

        if (element) {
            element.textContent = value || "";
        }

    }


    /* =====================================================
       07. CREATE DETAIL CARD
    ===================================================== */

    function createPlaceCard(place) {

        const article = document.createElement("article");

        article.className = "detail-card";

        const image = document.createElement("img");

        image.className = "detail-card__image";
        image.src = place.image;
        image.alt = place.name;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.hidden = true;
        });

        const content = document.createElement("div");

        content.className = "detail-card__content";

        const tag = document.createElement("span");

        tag.className = "detail-card__tag";
        tag.textContent = place.tag;

        const title = document.createElement("h3");

        title.textContent = place.name;

        const description = document.createElement("p");

        description.textContent = place.description;

        content.append(tag, title, description);

        article.append(image, content);

        return article;

    }


    /* =====================================================
       08. CREATE EXPERIENCE CARD
    ===================================================== */

    function createExperienceCard(experience, index) {

        const article = document.createElement("article");

        article.className = "experience-card";

        const icon = document.createElement("span");

        icon.textContent = ["✧", "◈", "✦"][index % 3];

        const title = document.createElement("h3");

        title.textContent = experience[0];

        const description = document.createElement("p");

        description.textContent = experience[1];

        article.append(icon, title, description);

        return article;

    }


    /* =====================================================
       09. CREATE FOOD CARD
    ===================================================== */

    function createFoodCard(food) {

        const article = document.createElement("article");

        article.className = "food-card";

        const icon = document.createElement("span");

        icon.textContent = "✦";

        const title = document.createElement("h3");

        title.textContent = food[0];

        const description = document.createElement("p");

        description.textContent = food[1];

        article.append(icon, title, description);

        return article;

    }


    /* =====================================================
       10. RENDER PRACTICAL INFORMATION
    ===================================================== */

    function renderPractical(practical) {

        setText("#practical-intro-text", practical.intro);
        setText("#practical-access", practical.access);
        setText("#practical-transport", practical.transport);
        setText("#practical-accommodation", practical.accommodation);
        setText("#practical-budget", practical.budget);
        setText("#practical-formalities", practical.formalities);
        setText("#practical-health", practical.health);
        setText("#practical-services", practical.services);
        setText("#practical-duration", practical.duration);
        setText("#practical-advice", practical.advice);

    }


    /* =====================================================
       11. RENDER DESTINATION
    ===================================================== */

    function renderDestination(data) {

        document.title = `${data.name} | Tounes Travel VIP`;

        setText("#breadcrumb-name", data.name);

        setText("#destination-category", data.category);

        setText("#destination-name", data.name);

        setText("#destination-intro", data.intro);

        setText("#destination-location", data.location);

        setText("#destination-description", data.description);

        setText("#destination-description-extra", data.extra);

        setText("#destination-info-title", data.infoTitle);

        setText("#destination-info", data.info);

        setText("#destination-season", data.season);

        setText("#destination-history-title", data.historyTitle);

        setText("#destination-history", data.history);

        setText("#destination-heritage", data.heritage);

        setText("#destination-culture", data.culture);

        setText("#destination-traditions", data.traditions);

        setText("#destination-food-intro", data.foodIntro);


        /* HERO IMAGE */

        if (hero && data.image) {

            hero.style.backgroundImage = `
                linear-gradient(
                    90deg,
                    rgba(8, 23, 33, .82),
                    rgba(8, 23, 33, .28)
                ),
                url("${data.image}")
            `;

        }


        /* PLACES */

        const placesContainer = $("#destination-places");

        if (placesContainer) {

            placesContainer.replaceChildren();

            (data.places || []).forEach(place => {

                placesContainer.appendChild(
                    createPlaceCard(place)
                );

            });

        }


        /* EXPERIENCES */

        const experiencesContainer = $("#destination-experiences");

        if (experiencesContainer) {

            experiencesContainer.replaceChildren();

            (data.experiences || []).forEach((experience, index) => {

                experiencesContainer.appendChild(
                    createExperienceCard(experience, index)
                );

            });

        }


        /* FOOD */

        const foodContainer = $("#destination-food-list");

        if (foodContainer) {

            foodContainer.replaceChildren();

            (data.food || []).forEach(food => {

                foodContainer.appendChild(
                    createFoodCard(food)
                );

            });

        }


        /* PRACTICAL GUIDE */

        renderPractical(data.practical);

    }


    /* =====================================================
       12. SEARCH DESTINATION
    ===================================================== */

    function findDestination(value) {

        const normalized = normalizeText(value);

        if (!normalized) return null;

        if (aliases[normalized]) {
            return aliases[normalized];
        }

        const match = Object.entries(destinations).find(([slug, data]) => {

            return (
                normalizeText(data.name) === normalized ||
                normalizeText(slug) === normalized
            );

        });

        return match ? match[0] : null;

    }


    /* =====================================================
       13. SEARCH FORM EVENT
    ===================================================== */

    if (searchForm && searchInput) {

        searchForm.addEventListener("submit", event => {

            event.preventDefault();

            const value = searchInput.value.trim();

            if (!value) {

                searchMessage.textContent =
                    "Veuillez saisir une destination.";

                searchInput.focus();

                return;

            }

            const slug = findDestination(value);

            if (!slug) {

                searchMessage.textContent =
                    "Aucune destination correspondante. Essayez un autre nom.";

                return;

            }

            window.location.href =
                `details.html?destination=${encodeURIComponent(slug)}`;

        });

    }


    /* =====================================================
       14. INITIALIZE PAGE
    ===================================================== */

    const destination = destinations[selectedSlug];

    if (!destination) {

        showError();

        return;

    }

    renderDestination(destination);


    /* =====================================================
       15. FOOTER YEAR
    ===================================================== */

    const year = $("#details-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    console.log(
        `Tounes Travel VIP — ${destination.name} details loaded successfully.`
    );

});
