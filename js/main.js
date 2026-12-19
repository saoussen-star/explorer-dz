// Récupération des éléments HTML
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const resetButton = document.getElementById("resetFilters");

const destinationCards = document.querySelectorAll(".destination-card");

// Fonction de recherche et de filtrage
function filterDestinations() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedRegion = regionFilter.value;

    destinationCards.forEach(function(card) {

        const destinationName = card.dataset.name;

        const destinationRegion = card.dataset.region;

        const matchesSearch = destinationName.includes(searchValue);

        const matchesRegion =
            selectedRegion === "all" ||
            destinationRegion === selectedRegion;

        if (matchesSearch && matchesRegion) {

            card.classList.remove("hidden");

        } else {

            card.classList.add("hidden");

        }

    });

}

// Événement de recherche
searchInput.addEventListener("input", filterDestinations);

// Événement de filtrage
regionFilter.addEventListener("change", filterDestinations);

// Bouton de réinitialisation
resetButton.addEventListener("click", function() {

    searchInput.value = "";

    regionFilter.value = "all";

    filterDestinations();

});
// ===============================
// SYSTÈME DE FAVORIS
// ===============================

// Récupérer les favoris sauvegardés
let favorites = JSON.parse(localStorage.getItem("dzFavorites")) || [];

// Récupérer les boutons
const favoriteButtons = document.querySelectorAll(".favorite-btn");

// Mettre à jour l'affichage des boutons
function updateFavoriteButtons() {

    favoriteButtons.forEach(function(button) {

        const name = button.dataset.name;

        const isFavorite = favorites.includes(name);

        button.classList.toggle("active", isFavorite);

        button.textContent = isFavorite
            ? "♥ Retirer des favoris"
            : "♡ Ajouter aux favoris";

    });

}

// Ajouter ou retirer une destination
favoriteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;

        if (favorites.includes(name)) {

            favorites = favorites.filter(function(item) {
                return item !== name;
            });

        } else {

            favorites.push(name);

        }
        localStorage.setItem("dzFavorites", JSON.stringify(favorites));

        updateFavoriteButtons();

        displayFavorites();
    });

});

// Initialiser les boutons
updateFavoriteButtons();
// ===============================
// DARK MODE
// ===============================

const themeToggle = document.getElementById("themeToggle");

// Vérifier le thème sauvegardé
let darkMode = localStorage.getItem("dzTheme") === "dark";

// Appliquer le thème
function updateTheme() {

    document.body.classList.toggle("dark-mode", darkMode);

    themeToggle.textContent = darkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

}

// Changer le thème
themeToggle.addEventListener("click", function() {

    darkMode = !darkMode;

    localStorage.setItem("dzTheme", darkMode ? "dark" : "light");

    updateTheme();

});

// Initialisation
updateTheme();

// ===============================
// AFFICHAGE DE MES FAVORIS
// ===============================

const favoritesGrid = document.getElementById("favoritesGrid");
const emptyFavorites = document.getElementById("emptyFavorites");

function displayFavorites() {

    favoritesGrid.innerHTML = "";

    if (favorites.length === 0) {
        emptyFavorites.style.display = "block";
        return;
    }

    emptyFavorites.style.display = "none";

    favorites.forEach(function(name) {

        const card = Array.from(destinationCards).find(function(item) {

            const normalize = function(text) {
                return text.toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "");
            };

            return normalize(item.dataset.name) === normalize(name);
        });

        if (card) {

            const favoriteCard = card.cloneNode(true);

            favoriteCard.classList.remove("hidden");

            favoriteCard.querySelector(".favorite-btn").remove();

            favoritesGrid.appendChild(favoriteCard);

        }

    });

}

// Afficher les favoris au chargement
displayFavorites();