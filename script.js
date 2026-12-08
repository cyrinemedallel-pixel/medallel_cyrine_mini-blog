
// ======================================
// GLOW & STYLE - MINI BLOG
// ======================================

// Récupération des éléments HTML
const articlesContainer = document.getElementById("articles");
const categoriesContainer = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const articleDetails = document.getElementById("articleDetails");

// Variables globales
let articles = [];
let categorieActive = "Tous";

// ======================================
// 1. CHARGEMENT DES ARTICLES JSON
// ======================================

fetch("articles.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Impossible de charger les articles.");
        }

        return response.json();
    })
    .then(data => {
        articles = data;

        afficherCategories();
        afficherArticles(articles);
    })
    .catch(error => {
        console.error("Erreur :", error);

        articlesContainer.innerHTML =
            "<p class='error-message'>Une erreur est survenue lors du chargement des articles.</p>";
    });

// ======================================
// 2. AFFICHAGE DES CATEGORIES
// ======================================

function afficherCategories() {

    const categories = [
        "Tous",
        ...new Set(articles.map(article => article.categorie))
    ];

    categoriesContainer.innerHTML = "";

    categories.forEach(categorie => {

        const bouton = document.createElement("button");

        bouton.textContent = categorie;
        bouton.classList.add("category-btn");

        if (categorie === categorieActive) {
            bouton.classList.add("active");
        }

        bouton.addEventListener("click", () => {

            categorieActive = categorie;

            afficherCategories();
            filtrerArticles();

        });

        categoriesContainer.appendChild(bouton);

    });
}

// ======================================
// 3. AFFICHAGE DES ARTICLES DANS LE DOM
// ======================================

function afficherArticles(listeArticles) {

    articlesContainer.innerHTML = "";

    articleDetails.classList.add("hidden");
    articlesContainer.classList.remove("hidden");

    if (listeArticles.length === 0) {

        articlesContainer.innerHTML =
            "<p class='no-results'>Aucun article trouvé.</p>";

        return;
    }

    listeArticles.forEach(article => {

        const carte = document.createElement("article");

        carte.classList.add("article-card");

        carte.innerHTML = `
            <div class="article-image">
                <img src="${article.image}"
                     alt="${article.titre}"
                     onerror="this.src='https://placehold.co/600x400/F1E6E2/725D57?text=Glow+%26+Style'">
            </div>

            <div class="article-content">

                <span class="article-category">
                    ${article.categorie}
                </span>

                <h3>${article.titre}</h3>

                <p class="article-date">
                    ${formaterDate(article.date)}
                </p>

                <p class="article-excerpt">
                    ${article.contenu.substring(0, 105)}...
                </p>

                <button class="read-more">
                    Lire la suite →
                </button>

            </div>
        `;

        carte.querySelector(".read-more").addEventListener("click", () => {
            afficherDetails(article.id);
        });

        articlesContainer.appendChild(carte);

    });
}

// ======================================
// 4. FILTRAGE PAR CATEGORIE ET RECHERCHE
// ======================================

function filtrerArticles() {

    const recherche = searchInput.value.toLowerCase().trim();

    const articlesFiltres = articles.filter(article => {

        const correspondCategorie =
            categorieActive === "Tous" ||
            article.categorie === categorieActive;

        const correspondRecherche =
            article.titre.toLowerCase().includes(recherche) ||
            article.contenu.toLowerCase().includes(recherche);

        return correspondCategorie && correspondRecherche;

    });

    afficherArticles(articlesFiltres);

}

// Recherche en temps réel
searchInput.addEventListener("input", filtrerArticles);

// ======================================
// 5. AFFICHER LE DETAIL D'UN ARTICLE
// ======================================

function afficherDetails(id) {

    const article = articles.find(article => article.id === id);

    if (!article) return;

    articlesContainer.classList.add("hidden");
    articleDetails.classList.remove("hidden");

    articleDetails.innerHTML = `

        <button class="back-button" id="backButton">
            ← Retour aux articles
        </button>

        <img class="detail-image"
             src="${article.image}"
             alt="${article.titre}"
             onerror="this.src='https://placehold.co/900x500/F1E6E2/725D57?text=Glow+%26+Style'">

        <div class="detail-content">

            <span class="article-category">
                ${article.categorie}
            </span>

            <h2>${article.titre}</h2>

            <p class="article-date">
                ${formaterDate(article.date)}
            </p>
            
            <p class="full-content">
                ${article.contenuComplet || article.contenu}
            </p>

        </div>
    `;

    document.getElementById("backButton").addEventListener("click", () => {

        articleDetails.classList.add("hidden");
        articlesContainer.classList.remove("hidden");

        window.location.hash = "articles-section";

    });

    window.location.hash = "articles-section";

    window.scrollTo({
        top: document.getElementById("articles-section").offsetTop,
        behavior: "smooth"
    });

}

// ======================================
// 6. FORMATAGE DES DATES
// ======================================

function formaterDate(date) {

    return new Date(date + "T00:00:00").toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}