const cards = document.querySelectorAll(".product-card");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesOnly = document.querySelector("#favorites-only");
const favoritesEmpty = document.querySelector("#favorites-empty");

function updateCatalog() {

  const count = document.querySelectorAll(".product-card.is-favorite").length;
  favoritesCount.textContent = count;


  const onlyFavorites = favoritesOnly.checked;


  cards.forEach((card) => {
    const isFavorite = card.classList.contains("is-favorite");
    card.hidden = onlyFavorites && !isFavorite;
  });


  favoritesEmpty.hidden = !(onlyFavorites && count === 0);
}

cards.forEach((card) => {
  const button = card.querySelector(".favorite-button");

  button.addEventListener("click", () => {
    const isFavorite = card.classList.toggle("is-favorite");

    if (isFavorite) {
      button.textContent = "♥";
    } else {
      button.textContent = "♡";
    }

    button.setAttribute("aria-pressed", String(isFavorite));
    updateCatalog();
  });
});

favoritesOnly.addEventListener("change", updateCatalog);
updateCatalog();
