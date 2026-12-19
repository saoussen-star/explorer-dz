
// ===============================
// RÉCUPÉRATION DES ÉLÉMENTS HTML
// ===============================

const title = document.getElementById("destinationTitle");
const subtitle = document.getElementById("destinationSubtitle");
const description = document.getElementById("destinationDescription");
const image = document.getElementById("destinationImage");

const params = new URLSearchParams(window.location.search);
const destination = params.get("name");


// ===============================
// INFORMATIONS DES DESTINATIONS
// ===============================

const destinations = {

    constantine: {
        title: "Constantine",
        subtitle: "La ville des ponts suspendus, perchée sur son rocher.",
        description: "Surnommée « la Cité du Vieux Rocher », Constantine s'élève au-dessus des gorges profondes de l'Oued Rhumel. Avec plus de 2 500 ans d'histoire, elle mêle patrimoine numide, ottoman et colonial. Ses ponts, ses ruelles de la vieille ville et sa culture du malouf en font l'une des villes les plus singulières du pays.",
        image: "assets/images/constantine.jpg",
        highlights: [
            "Le pont Sidi M'Cid et la passerelle Salah Bey",
            "Le pont Sidi Rached, avec ses grandes arches de pierre",
            "Le Palais du Bey Ahmed",
            "La mosquée-université de l'Émir Abdelkader",
            "Le musée Cirta",
            "Les gorges du Rhumel et la télécabine"
        ],
        period: "Printemps et début d'automne, quand le climat est doux. Les hivers peuvent être froids et les étés chauds.",
        access: "Aéroport Mohamed Boudiaf, train depuis Alger, ou route via l'autoroute Est-Ouest."
    },

    djanet: {
        title: "Djanet",
        subtitle: "La porte du Tassili n'Ajjer, là où le désert devient un musée à ciel ouvert.",
        description: "Oasis du Sahara central, Djanet est le point de départ vers le Tassili n'Ajjer, classé à l'UNESCO. Entre dunes dorées, canyons de grès et formations rocheuses spectaculaires, le paysage semble venir d'une autre planète. Le parc abrite aussi l'un des plus riches ensembles d'art rupestre au monde, vieux de plusieurs millénaires.",
        image: "assets/images/djanet.jpg",
        highlights: [
            "Le plateau du Tassili n'Ajjer et ses peintures rupestres",
            "Les dunes de Tin Merzouga",
            "Le massif de la Tadrart",
            "Les nuits sous les étoiles en bivouac",
            "Le festival culturel Sebeiba, selon les années"
        ],
        period: "D'octobre à avril. Les chaleurs de l'été rendent les randonnées difficiles.",
        access: "Vols intérieurs depuis Alger et d'autres grandes villes. Pour le parc du Tassili, il faut passer par une agence locale agréée avec guide."
    },

    tipaza: {
        title: "Tipaza",
        subtitle: "Entre ruines romaines et Méditerranée.",
        description: "À environ 70 km à l'ouest d'Alger, Tipaza réunit mer, montagne et antiquité. Son site archéologique, classé à l'UNESCO, domine la Méditerranée et inspira l'écrivain Albert Camus. Le Mont Chenoua veille sur la côte, et le petit port propose du poisson frais face à la mer.",
        image: "assets/images/tipaza.jpg",
        highlights: [
            "Le site archéologique romain et ses vestiges paléochrétiens",
            "Le Tombeau de la Chrétienne, mausolée royal maurétanien",
            "Le Mont Chenoua",
            "Cherchell, ville voisine riche en histoire et son musée",
            "Le port et ses restaurants de poisson"
        ],
        period: "Du printemps à l'automne, avec la baignade en été.",
        access: "Environ une heure de route depuis Alger, selon la circulation. Idéale pour une excursion d'une journée."
    },

    bejaia: {
        title: "Béjaïa",
        subtitle: "Nature, montagnes et mer.",
        description: "Ville portuaire de Kabylie, Béjaïa est célèbre pour ses paysages où les montagnes plongent dans la Méditerranée. Ancienne capitale hammadide, elle garde des vestiges historiques et vit au rythme de ses plages, de ses forêts et de son hospitalité.",
        image: "assets/images/bejaia.jpg",
        highlights: [
            "Le parc national de Gouraya et le Pic des Singes",
            "Le Cap Carbon et son phare",
            "Les plages des Aiguades et de Tichy",
            "Les gorges de Kherrata",
            "La vieille ville et les vestiges de la Casbah",
            "Le Fort Gouraya et la vue sur la baie"
        ],
        period: "De mai à octobre pour la mer, et au printemps pour la randonnée.",
        access: "Aéroport Soummam-Abane Ramdane, ou route depuis Alger, Sétif ou Constantine."
    }

};


// ===============================
// AFFICHER LA DESTINATION
// ===============================

const selectedDestination = destinations[destination];

if (selectedDestination) {

    title.textContent = selectedDestination.title;
    subtitle.textContent = selectedDestination.subtitle;
    description.textContent = selectedDestination.description;

    image.src = selectedDestination.image;
    image.alt = selectedDestination.title;

    const extraInfo = document.createElement("div");
    extraInfo.className = "destination-extra-info";

    extraInfo.innerHTML = `
        <div class="destination-info-item">
            <span class="section-label">À propos de cette destination</span>
            <h2>DÉCOUVREZ LA DESTINATION</h2>
            <p>${selectedDestination.description}</p>
        </div>

        <div class="destination-info-item">
            <span class="section-label">À DÉCOUVRIR</span>
            <h2>Les incontournables</h2>
            <ul>
                ${selectedDestination.highlights.map(place =>
                    `<li>${place}</li>`
                ).join("")}
            </ul>
        </div>

        <div class="destination-info-item">
            <span class="section-label">PLANIFIER VOTRE VOYAGE</span>
            <h2>Meilleure période</h2>
            <p>${selectedDestination.period}</p>
        </div>

        <div class="destination-info-item">
            <span class="section-label">ACCÈS</span>
            <h2>Comment s'y rendre ?</h2>
            <p>${selectedDestination.access}</p>
        </div>
    `;

    const overlay = document.querySelector(".details-overlay");

    if (overlay) {
        overlay.appendChild(extraInfo);
    }

} else {

    title.textContent = "Destination introuvable";
    subtitle.textContent = "Veuillez choisir une destination.";
    description.textContent = "";
    image.style.display = "none";

}


// ===============================
// LIEUX INCONTOURNABLES
// ===============================

const placesData = {

    // CONSTANTINE

    constantine: [
        {
            name: "Pont Sidi M'Cid",
            description: "Un pont suspendu emblématique offrant une vue spectaculaire.",
            images: [
                "assets/images/pont-sidi-mcid.jpg",
                "assets/images/pont-sidi-mcid-1.jpg",
                "assets/images/pont-sidi-mcid-2.jpg",
                "assets/images/pont-sidi-mcid-3.jpg"
            ]
        },
        {
            name: "Palais Ahmed Bey",
            description: "Un monument historique remarquable de l'architecture ottomane.",
            images: [
                "assets/images/palais-ahmed-bey.jpg",
                "assets/images/palais-ahmed-bey-1.jpg",
                "assets/images/palais-ahmed-bey-2.jpg",
                "assets/images/palais-ahmed-bey-3.jpg"
            ]
        },
        {
            name: "Monument aux Morts",
            description: "Un site historique dominant les paysages de Constantine.",
            images: [
                "assets/images/monument-aux-morts.jpg",
                "assets/images/monument-aux-morts-1.jpg",
                "assets/images/monument-aux-morts-2.jpg",
                "assets/images/monument-aux-morts-3.jpg"
            ]
        }
    ],

    // DJANET

    djanet: [
        {
            name: "Tassili n'Ajjer",
            description: "Un site naturel exceptionnel connu pour ses paysages rocheux et son art rupestre.",
            images: [
                "assets/images/tassili.jpg",
                "assets/images/tassili-1.jpg",
                "assets/images/tassili-2.jpg",
                "assets/images/tassili-3.jpg"
            ]
        },
        {
            name: "Essendilène",
            description: "Un magnifique site naturel avec des formations rocheuses et une oasis.",
            images: [
                "assets/images/essendilene.jpg",
                "assets/images/essendilene-1.jpg",
                "assets/images/essendilene-2.jpg",
                "assets/images/essendilene-3.jpg"
            ]
        },
        {
            name: "Erg Admer",
            description: "Un vaste paysage de dunes de sable au cœur du Sahara.",
            images: [
                "assets/images/erg-admer.jpg",
                "assets/images/erg-admer-1.jpg",
                "assets/images/erg-admer-2.jpg",
                "assets/images/erg-admer-3.jpg"
            ]
        }
    ],

    // TIPAZA

    tipaza: [
        {
            name: "Site archéologique de Tipaza",
            description: "Des vestiges romains face à la mer Méditerranée.",
            images: [
                "assets/images/site-tipaza.jpg",
                "assets/images/site-tipaza-1.jpg",
                "assets/images/site-tipaza-2.jpg",
                "assets/images/site-tipaza-3.jpg"
            ]
        },
        {
            name: "Tombeau de la Chrétienne",
            description: "Un monument historique antique situé près de Tipaza.",
            images: [
                "assets/images/tombeau-chretienne.jpg",
                "assets/images/tombeau-chretienne-1.jpg",
                "assets/images/tombeau-chretienne-2.jpg",
                "assets/images/tombeau-chretienne-3.jpg"
            ]
        },
        {
            name: "Mont Chenoua",
            description: "Une montagne offrant de beaux panoramas sur le littoral.",
            images: [
                "assets/images/mont-chenoua.jpg",
                "assets/images/mont-chenoua-1.jpg",
                "assets/images/mont-chenoua-2.jpg",
                "assets/images/mont-chenoua-3.jpg"
            ]
        }
    ],

    // BEJAÏA

    bejaia: [
        {
            name: "Cap Carbon",
            description: "Un site naturel célèbre pour ses vues panoramiques sur la mer.",
            images: [
                "assets/images/cap-carbon.jpg",
                "assets/images/cap-carbon-1.jpg",
                "assets/images/cap-carbon-2.jpg",
                "assets/images/cap-carbon-3.jpg"
            ]
        },
        {
            name: "Parc National de Gouraya",
            description: "Un espace naturel protégé entre montagne et Méditerranée.",
            images: [
                "assets/images/gouraya.jpg",
                "assets/images/gouraya-1.jpg",
                "assets/images/gouraya-2.jpg",
                "assets/images/gouraya-3.jpg"
            ]
        },
        {
            name: "Plage des Aiguades",
            description: "Une plage appréciée pour son cadre naturel.",
            images: [
                "assets/images/aiguades.jpg",
                "assets/images/aiguades-1.jpg",
                "assets/images/aiguades-2.jpg",
                "assets/images/aiguades-3.jpg"
            ]
        }
    ]

};


// ===============================
// AFFICHER LES LIEUX INCONTOURNABLES
// ===============================

const placesGrid = document.getElementById("placesGrid");

if (placesGrid && selectedDestination) {

    placesGrid.innerHTML = "";

    const selectedPlaces = placesData[destination] || [];

    selectedPlaces.forEach(function(place) {

        const placeCard = document.createElement("article");
        placeCard.className = "place-card";

        const mapLink =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.name + " Algeria");

        const detailsLink =
            "place.html?name=" + encodeURIComponent(place.name);

        // Afficher une seule image dans la carte
        placeCard.innerHTML = `
            <img
                src="${place.images[0]}"
                alt="${place.name}"
                loading="lazy"
                decoding="async"
                class="place-main-image"
            >

            <h3>${place.name}</h3>

            <p>${place.description}</p>

            <a href="${detailsLink}" class="details-button">
                Voir les détails
            </a>

            <a href="${mapLink}"
               target="_blank"
               rel="noopener noreferrer"
               class="map-button">
                Voir sur Google Maps
            </a>
        `;

        placesGrid.appendChild(placeCard);

    });
}
