
// ======================================
// SOLE STORE - MAIN APPLICATION
// ======================================

// Получаем HTML-элементы

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const accountBtn = document.getElementById("accountBtn");
const accountOverlay = document.getElementById("accountOverlay");
const closeAccount = document.getElementById("closeAccount");

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const saveProfile = document.getElementById("saveProfile");
const profileMessage = document.getElementById("profileMessage");

const checkoutBtn = document.getElementById("checkoutBtn");


// ======================================
// LOCAL STORAGE
// ======================================

let cart = JSON.parse(localStorage.getItem("soleCart") || "[]");

let profile = JSON.parse(
    localStorage.getItem("soleProfile") || "null"
);


// ======================================
// SAVE DATA
// ======================================

function saveCart() {
    localStorage.setItem("soleCart", JSON.stringify(cart));
}

function saveUser() {
    localStorage.setItem("soleProfile", JSON.stringify(profile));
}


// ======================================
// FORMAT PRICE
// ======================================

function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " сомони";
}


// ======================================
// DISPLAY PRODUCTS
// ======================================

function renderProducts(list = products) {

    if (list.length === 0) {
        productsGrid.innerHTML = `
            <p class="empty-message">
                Товары не найдены.
            </p>
        `;
        return;
    }

    productsGrid.innerHTML = list.map(product => `

        <article class="product-card">

            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-category">
                    ${product.categoryName}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-btn"
                        data-add="${product.id}"
                    >
                        + В корзину
                    </button>

                </div>

            </div>

        </article>

    `).join("");

}


// ======================================
// SEARCH AND FILTER
// ======================================

function filterProducts() {

    const search = searchInput.value.toLowerCase().trim();

    const category = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesName && matchesCategory;

    });

    renderProducts(filtered);

}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);


// ======================================
// ADD TO CART
// ======================================

productsGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    saveCart();
    renderCart();

    button.textContent = "Добавлено ✓";

    setTimeout(() => {
        button.textContent = "+ В корзину";
    }, 1000);

});


// ======================================
// RENDER CART
// ======================================

function renderCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="cart-empty">
                Твоя корзина пока пуста 🛍
            </p>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => {

            const product = products.find(
                p => p.id === item.id
            );

            if (!product) return "";

            total += product.price * item.quantity;

            return `

                <div class="cart-item">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <div class="cart-item-info">

                        <h3>${product.name}</h3>

                        <p>
                            ${formatPrice(product.price)}
                        </p>

                        <div class="quantity-controls">

                            <button data-minus="${product.id}">
                                -
                            </button>

                            <span>${item.quantity}</span>

                            <button data-plus="${product.id}">
                                +
                            </button>

                            <button
                                class="remove-btn"
                                data-remove="${product.id}"
                            >
                                Удалить
                            </button>

                        </div>

                    </div>

                </div>

            `;

        }).join("");

    }

    cartTotal.textContent = formatPrice(total);

    checkoutBtn.disabled = cart.length === 0;

}


// ======================================
// CART CONTROLS
// ======================================

cartItems.addEventListener("click", event => {

    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {

        const item = cart.find(
            p => p.id === Number(plus.dataset.plus)
        );

        if (item) item.quantity++;

    }

    if (minus) {

        const id = Number(minus.dataset.minus);

        const item = cart.find(p => p.id === id);

        if (item) {

            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(p => p.id !== id);
            }

        }

    }

    if (remove) {

        const id = Number(remove.dataset.remove);

        cart = cart.filter(p => p.id !== id);

    }

    saveCart();
    renderCart();

});


// ======================================
// OPEN AND CLOSE CART
// ======================================

cartBtn.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }

});


// ======================================
// USER ACCOUNT
// ======================================

function loadProfile() {

    if (profile) {

        userName.value = profile.name || "";
        userEmail.value = profile.email || "";

    }

}

accountBtn.addEventListener("click", () => {

    loadProfile();

    accountOverlay.classList.add("active");

});

closeAccount.addEventListener("click", () => {

    accountOverlay.classList.remove("active");

});

accountOverlay.addEventListener("click", event => {

    if (event.target === accountOverlay) {
        accountOverlay.classList.remove("active");
    }

});


// ======================================
// SAVE PROFILE
// ======================================

saveProfile.addEventListener("click", () => {

    const name = userName.value.trim();
    const email = userEmail.value.trim();

    if (!name || !email) {

        profileMessage.style.color = "#c44";
        profileMessage.textContent =
            "Заполни оба поля.";

        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        profileMessage.style.color = "#c44";
        profileMessage.textContent =
            "Введи корректный email.";

        return;

    }

    profile = {
        name: name,
        email: email
    };

    saveUser();

    profileMessage.style.color = "#568000";
    profileMessage.textContent =
        "Профиль успешно сохранён! ✓";

});


// ======================================
// CHECKOUT
// ======================================

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    if (!profile || !profile.name || !profile.email) {

        alert(
            "Сначала открой личный кабинет и заполни профиль."
        );

        cartOverlay.classList.remove("active");
        accountOverlay.classList.add("active");

        return;

    }

    const confirmed = confirm(
        "Подтвердить демонстрационный заказ?"
    );

    if (!confirmed) return;

    alert(
        "Спасибо, " + profile.name +
        "! Демонстрационный заказ оформлен."
    );

    cart = [];

    saveCart();
    renderCart();

    cartOverlay.classList.remove("active");

});


// ======================================
// INITIALIZATION
// ======================================

renderProducts();
renderCart();
loadProfile();

console.log("SOLE STORE успешно запущен!");
