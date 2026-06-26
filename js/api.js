/* ===========================
   ShopSphere - api.js
=========================== */

const API_URL = "https://fakestoreapi.com/products";

/**
 * Fetch all products
 */
async function getProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products.");
        }

        return await response.json();

    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}

/**
 * Fetch single product
 */
async function getProduct(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Unable to fetch product.");
        }

        return await response.json();

    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

/**
 * Display products inside .products-container
 */
async function loadProducts() {

    const container = document.querySelector(".products-container");

    if (!container) return;

    const products = await getProducts();

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

        <div class="product-card"
             data-name="${product.title}"
             data-price="${product.price}"
             data-image="${product.image}">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p>$${product.price}</p>

            <button class="add-cart">
                Add to Cart
            </button>

        </div>

        `;

    });

}

// Automatically load products
loadProducts();