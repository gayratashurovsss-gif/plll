
let cart = JSON.parse(
    localStorage.getItem("curtainCart") || "[]"
);

function saveCart() {
    localStorage.setItem(
        "curtainCart",
        JSON.stringify(cart)
    );
}

function addToCart(id) {
    const product = curtains.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart();
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");
    const countElement = document.getElementById("cartCount");

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    countElement.textContent = count;

    totalElement.textContent =
        total.toLocaleString("ru-RU") + " TJS";

    if (cart.length === 0) {
        container.innerHTML =
            '<p class="cart-empty">Корзина пока пуста.</p>';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>${item.price} TJS</p>
            </div>

            <div>
                <button data-action="minus" data-id="${item.id}">−</button>

                ${item.quantity}

                <button data-action="plus" data-id="${item.id}">+</button>

                <button data-action="remove" data-id="${item.id}">
                    Удалить
                </button>
            </div>
        </div>
    `).join("");
}

document.getElementById("cartItems").addEventListener(
    "click",
    event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "plus") changeQuantity(id, 1);
        if (action === "minus") changeQuantity(id, -1);
        if (action === "remove") removeFromCart(id);
    }
);
