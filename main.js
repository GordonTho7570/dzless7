const row = document.querySelector(".row");

const statusText = document.createElement("p");
document.querySelector(".cards .container").prepend(statusText);

let allProducts = [];

const getFavorites = () => {
  const data = JSON.parse(localStorage.getItem("favoriteIds"));
  if (!Array.isArray(data)) return [];
  return data.filter((id) => typeof id === "number" && !isNaN(id));
};

const toggleFavorite = (id) => {
  id = Number(id);
  let favorites = getFavorites();

  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem("favoriteIds", JSON.stringify(favorites));
  renderProducts();
};

const renderProducts = () => {
  row.innerHTML = "";
  const favorites = getFavorites().map(Number);

  if (allProducts.length === 0) {
    statusText.textContent = "Пока нет товаров";
    return;
  }

  statusText.textContent = "";

  allProducts.forEach((product) => {
    if (!product || product.id == null) return;

    const id = Number(product.id);
    const isFavorite = favorites.includes(id);

    const div = document.createElement("div");
    div.className = "col-4";
    div.innerHTML = `
      <div class="card">
        <img src="${product.image || ""}" alt="${product.title || ""}" />
        <h4>${product.title || "Без названия"}</h4>
        <p>${
          product.description
            ? product.description.length > 30
              ? product.description.slice(0, 30) + "..."
              : product.description
            : ""
        }</p>
        <b>${product.price || 0} KGS</b>
        <br />
        <button class="fav-btn" data-id="${id}">
          ${isFavorite ? "❤️ В избранном" : "🤍 В избранное"}
        </button>
        <br />
        <a href="./pages/detail/detail.html?id=${id}">
          Подробнее
        </a>
      </div>
    ;
    `

    row.appendChild(div);
  });

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.onclick = () => toggleFavorite(btn.dataset.id);
  });
};

const getData = async () => {
  try {
    statusText.textContent = "Loading…";
    const res = await fetch("http://localhost:8000/products");
    const data = await res.json();
    allProducts = Array.isArray(data) ? data : [];
    renderProducts();
  } catch (e) {
    statusText.textContent = "Ошибка загрузки";
  }
};

getData();