/* ===========================
   ShopSphere - router.js
=========================== */

// Navigate to another page
function navigate(page) {
    window.location.href = page;
}

// Highlight active navigation link
function setActiveNav() {

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

}

// Intercept internal navigation
document.addEventListener("DOMContentLoaded", () => {

    setActiveNav();

    document.querySelectorAll("[data-route]").forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const page = this.getAttribute("href");

            navigate(page);

        });

    });

});