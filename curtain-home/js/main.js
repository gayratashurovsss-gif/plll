
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");

let activeCategory = "all";

// Каталог товаров
function renderProducts() {
    const search = searchInput.value.toLowerCase();

    const filtered = curtains.filter(item => {
        const categoryMatch =
            activeCategory === "all" ||
            item.category === activeCategory;

        const searchMatch =
            item.name.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = "<p>Товары не найдены.</p>";
        return;
    }

    productsGrid.innerHTML = filtered.map(item => `
        <article class="product-card">
            <img src="${item.image}" alt="${item.name}">

            <div class="product-info">
                <p class="product-category">${item.category}</p>

                <h3>${item.name}</h3>

                <p class="price">
                    ${item.price.toLocaleString("ru-RU")} TJS
                </p>

                <button data-product-id="${item.id}">
                    Добавить в корзину
                </button>
            </div>
        </article>
    `).join("");
}

// Добавление товара
productsGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");

    if (!button) return;

    addToCart(Number(button.dataset.productId));
});

// Поиск
searchInput.addEventListener("input", renderProducts);

// Фильтры категорий
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        activeCategory = button.dataset.category;

        renderProducts();
    });
});

// Переход к корзине
document.getElementById("cartBtn").addEventListener("click", () => {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// Переход к аккаунту
document.getElementById("accountBtn").addEventListener("click", () => {
    document.getElementById("account").scrollIntoView({
        behavior: "smooth"
    });
});

// Личный кабинет
function renderAccount() {
    const container = document.getElementById("accountContent");

    const user = JSON.parse(
        localStorage.getItem("curtainUser") || "null"
    );

    if (user) {
        container.innerHTML = `
            <div class="account-card">
                <h3>Добро пожаловать!</h3>
                <p id="profileName"></p>
                <p id="profileEmail"></p>

                <button class="primary-btn" id="logoutBtn">
                    Выйти из аккаунта
                </button>
            </div>
        `;

        document.getElementById("profileName").textContent =
            "Имя: " + user.name;

        document.getElementById("profileEmail").textContent =
            "Email: " + user.email;

        document.getElementById("logoutBtn").onclick = () => {
            localStorage.removeItem("curtainUser");
            renderAccount();
        };

        return;
    }

    container.innerHTML = `
        <div class="account-card">
            <h3>Создать профиль</h3>

            <input id="userName" placeholder="Ваше имя">

            <input
                id="userEmail"
                type="email"
                placeholder="Ваш Email"
            >

            <button class="primary-btn" id="registerBtn">
                Зарегистрироваться
            </button>

            <p id="accountMessage"></p>
        </div>
    `;

    document.getElementById("registerBtn").onclick = () => {
        const name = document.getElementById("userName")
            .value.trim();

        const email = document.getElementById("userEmail")
            .value.trim();

        const message = document.getElementById("accountMessage");

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            message.textContent = "Введите корректные данные.";
            return;
        }

        localStorage.setItem("curtainUser", JSON.stringify({
            name,
            email
        }));

        renderAccount();
    };
}

// Оформление заказа — пока демонстрационное
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Сначала добавьте шторы в корзину.");
        return;
    }

    const user = JSON.parse(
        localStorage.getItem("curtainUser") || "null"
    );

    if (!user) {
        alert("Сначала создайте профиль в личном кабинете.");
        document.getElementById("account").scrollIntoView({
            behavior: "smooth"
        });
        return;
    }

    alert("Это было афера простите но нечего не придёт хаха! .");
});

// Запуск сайта
renderProducts();
renderCart();
renderAccount();
