/* ===========================
   ShopSphere - utils.js
=========================== */

/**
 * Select a single element
 */
const $ = (selector) => document.querySelector(selector);

/**
 * Select multiple elements
 */
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Format price
 */
function formatPrice(price) {
    return `₹${Number(price).toFixed(2)}`;
}

/**
 * Save data to Local Storage
 */
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/**
 * Get data from Local Storage
 */
function getFromStorage(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

/**
 * Show notification
 */
function showMessage(message) {

    const msg = document.createElement("div");

    msg.className = "toast-message";
    msg.textContent = message;

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.classList.add("show");
    }, 100);

    setTimeout(() => {
        msg.classList.remove("show");

        setTimeout(() => {
            msg.remove();
        }, 300);

    }, 2000);

}

/**
 * Debounce function
 */
function debounce(callback, delay = 300) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);

    };

}

/**
 * Generate unique ID
 */
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

/**
 * Capitalize text
 */
function capitalize(text) {

    if (!text) return "";

    return text.charAt(0).toUpperCase() + text.slice(1);

}

/**
 * Scroll to top
 */
function scrollTopPage() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}