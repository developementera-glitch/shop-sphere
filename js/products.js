/* ===========================
   ShopSphere - products.js
=========================== */

const API_URL = "https://fakestoreapi.com/products";

const productsContainer = document.querySelector(".products-container");
const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#category");

let products = [];

/* ===========================
   Fetch Products
=========================== */

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products.");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {

        console.error(error);

        if (productsContainer) {
            productsContainer.innerHTML = `
                <h2>Unable to load products.</h2>
            `;
        }

    }
}

/* ===========================
   Display Products
=========================== */

function displayProducts(data) {

    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    data.forEach(product => {

        productsContainer.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p class="price">₹${Math.round(product.price * 85)}</p>

                <button
                    class="add-cart"
                    data-id="${product.id}"
                    data-name="${product.title}"
                    data-price="${Math.round(product.price * 85)}"
                    data-image="${product.image}">
                    Add to Cart
                </button>

            </div>
        `;

    });

    addCartEvents();

}

/* ===========================
   Search
=========================== */

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        const filtered = products.filter(product =>
            product.title.toLowerCase().includes(value)
        );

        displayProducts(filtered);

    });

}

/* ===========================
   Category Filter
=========================== */

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const value = categoryFilter.value;

        if (value === "all") {

            displayProducts(products);

        } else {

            const filtered = products.filter(product =>
                product.category === value
            );

            displayProducts(filtered);

        }

    });

}

/* ===========================
   Add To Cart
=========================== */

function addCartEvents() {

    document.querySelectorAll(".add-cart").forEach(button => {

        button.addEventListener("click", () => {

            const item = {
                id: button.dataset.id,
                name: button.dataset.name,
                price: button.dataset.price,
                image: button.dataset.image,
                quantity: 1
            };

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existing = cart.find(product => product.id === item.id);

            if (existing) {

                existing.quantity++;

            } else {

                cart.push(item);

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            alert("Product added to cart!");

        });

    });

}

/* ===========================
Initialize
=========================== */

fetchProducts();