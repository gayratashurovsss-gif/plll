
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");

let activeBrand = "all";

function renderProducts() {
    const search = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesBrand =
            activeBrand === "all" || product.brand === activeBrand;

        const matchesSearch =
            product.name.toLowerCase().includes(search);

        return matchesBrand && matchesSearch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = "<p>Товары не найдены.</p>";
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString("ru-RU")} TJS</p>
            <button data-product-id="${product.id}">
                Добавить в корзину
            </button>
        </article>
    `).join("");
}

productsGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");

    if (!button) return;

    addToCart(Number(button.dataset.productId));
});

searchInput.addEventListener("input", renderProducts);

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        activeBrand = button.dataset.brand;

        renderProducts();
    });
});

// Переход к корзине
document.getElementById("cartBtn").addEventListener("click", () => {
    document.getElementById("cart")
        .scrollIntoView({ behavior: "smooth" });
});

// Личный кабинет — демонстрационный профиль
function renderAccount() {
    const container = document.getElementById("accountContent");

    const user = JSON.parse(
        localStorage.getItem("phoneUser") || "null"
    );

    if (user) {
        container.innerHTML = `
            <div class="account-card">
                <h3>Добро пожаловать!</h3>
                <p>Имя: ${user.name}</p>
                <p>Email: ${user.email}</p>
                <button class="primary-btn" id="logoutBtn">
                    Выйти
                </button>
            </div>
        `;

        document.getElementById("logoutBtn").onclick = () => {
            localStorage.removeItem("phoneUser");
            renderAccount();
        };

        return;
    }

    container.innerHTML = `
        <div class="account-card">
            <h3>Создать аккаунт</h3>

            <input id="userName" placeholder="Твоё имя">
            <input id="userEmail" type="email" placeholder="Email">

            <button class="primary-btn" id="registerBtn">
                Зарегистрироваться
            </button>

            <p id="accountMessage"></p>
        </div>
    `;

    document.getElementById("registerBtn").onclick = () => {
        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const message = document.getElementById("accountMessage");

        if (!name || !email || !email.includes("@")) {
            message.textContent = "Проверь имя и email.";
            return;
        }

        localStorage.setItem("phoneUser", JSON.stringify({
            name,
            email
        }));

        renderAccount();
    };
}

document.getElementById("accountBtn").addEventListener("click", () => {
    document.getElementById("account")
        .scrollIntoView({ behavior: "smooth" });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Сначала добавь товары в корзину!");
        return;
    }

    alert("Это демонстрационный магазин. Реальное оформление заказа пока не подключено.");
});

renderProducts();
renderCart();
renderAccount();
