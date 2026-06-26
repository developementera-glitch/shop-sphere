/* ===========================
   ShopSphere - cart.js
=========================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.querySelector(".cart-items");
const totalElement = document.querySelector(".cart-total-price");
const cartCount = document.querySelector(".cart-count");

// Update cart count
function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Calculate total
function calculateTotal() {
    return cart.reduce((total, item) => total + Number(item.price), 0);
}

// Render cart
function renderCart() {

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some products to continue shopping.</p>
            </div>
        `;

        if (totalElement) {
            totalElement.textContent = "₹0";
        }

        return;
    }

    cart.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "cart-item";

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <button class="remove-btn" data-index="${index}">
                Remove
            </button>
        `;

        cartContainer.appendChild(card);

    });

    if (totalElement) {
        totalElement.textContent = `₹${calculateTotal()}`;
    }

    document.querySelectorAll(".remove-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = button.dataset.index;

            cart.splice(index, 1);

            saveCart();

            renderCart();

        });

    });

}

// Clear cart
const clearCartBtn = document.querySelector("#clear-cart");

if (clearCartBtn) {

    clearCartBtn.addEventListener("click", () => {

        if (confirm("Are you sure you want to clear the cart?")) {

            cart = [];

            saveCart();

            renderCart();

        }

    });

}

// Initialize
updateCartCount();
renderCart();