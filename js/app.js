/* ===========================
   ShopSphere - app.js
=========================== */

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// Active Navigation
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");

    if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
    }
});

// ==========================
// Local Storage Cart
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = document.querySelector(".cart-count");

    if (count) {
        count.textContent = cart.length;
    }
}

updateCartCount();

// ==========================
// Add To Cart
// ==========================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".product-card");

        const product = {
            id: Date.now(),
            name: card.dataset.name,
            price: card.dataset.price,
            image: card.dataset.image
        };

        cart.push(product);

        saveCart();

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});

// ==========================
// Search Products
// ==========================

const searchInput = document.querySelector("#search");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".product-card").forEach(card => {

            const name = card.dataset.name.toLowerCase();

            if (name.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

// ==========================
// Display Cart
// ==========================

const cartContainer = document.querySelector(".cart-items");

if (cartContainer) {

    renderCart();

}

function renderCart() {

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <h2>Your cart is empty.</h2>
        `;

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += Number(item.price);

        cartContainer.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <button class="remove-btn" data-index="${index}">
                Remove
            </button>

        </div>

        `;

    });

    cartContainer.innerHTML += `

        <div class="cart-total">

            <h2>Total : ₹${total}</h2>

            <button id="clear-cart">
                Clear Cart
            </button>

        </div>

    `;

    // Remove Item

    document.querySelectorAll(".remove-btn").forEach(btn => {

        btn.addEventListener("click", () => {

            const index = btn.dataset.index;

            cart.splice(index, 1);

            saveCart();

            renderCart();

        });

    });

    // Clear Cart

    const clearBtn = document.querySelector("#clear-cart");

    if (clearBtn) {

        clearBtn.addEventListener("click", () => {

            cart = [];

            saveCart();

            renderCart();

        });

    }

}

// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});