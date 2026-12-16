// 1. Mobile Side Navbar Toggle
const sidenav = document.querySelector(".side-navbar");

function showNavbar() {
    if (sidenav) sidenav.style.left = "0";
}

function closeNavbar() {
    if (sidenav) sidenav.style.left = "-60%";
}

// 2. Offer Bar Close Button (Home Page)
const offerClose = document.getElementById("offer-close");
const offerBar = document.querySelector(".offer-bar");

if (offerClose && offerBar) {
    offerClose.addEventListener("click", function () {
        offerBar.style.display = "none";
    });
}

// 3. Wishlist State & Helpers (localStorage Persistence)
const WISHLIST_KEY = "nostra_wishlist";
const wishlistFilterBtn = document.getElementById("wishlist-filter-btn");
const wishlistCountEl = document.getElementById("wishlist-count");
let showOnlyWishlist = false;

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
        return [];
    }
}

function saveWishlist(list) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
}

// 4. Collections Page: Combined Search + Checkbox Filter + Sort + Wishlist Filter
const searchInput = document.getElementById("search");
const checkboxes = document.querySelectorAll(".filter-checkbox");
const productBoxes = document.querySelectorAll(".products-box");
const noResultsMsg = document.getElementById("no-results");
const sortSelect = document.getElementById("sort-select");
const productsContainer = document.getElementById("products");

// Preserve initial order for "Featured / Default" sorting
productBoxes.forEach((box, index) => {
    box.dataset.defaultOrder = index;
});

function filterAndSortProducts() {
    const searchValue = searchInput ? searchInput.value.toUpperCase().trim() : "";

    // Collect all checked filter values into an array
    const activeFilters = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value.toLowerCase());

    const sortValue = sortSelect ? sortSelect.value : "default";
    const wishlist = getWishlist();

    // Convert NodeList to Array so we can sort it
    const boxesArray = Array.from(productBoxes);

    boxesArray.sort((a, b) => {
        const priceA = Number(a.dataset.price) || 0;
        const priceB = Number(b.dataset.price) || 0;
        const nameA = a.querySelector("p").textContent.trim().toLowerCase();
        const nameB = b.querySelector("p").textContent.trim().toLowerCase();
        const orderA = Number(a.dataset.defaultOrder);
        const orderB = Number(b.dataset.defaultOrder);

        if (sortValue === "price-low") return priceA - priceB;
        if (sortValue === "price-high") return priceB - priceA;
        if (sortValue === "name-az") return nameA.localeCompare(nameB);
        return orderA - orderB;
    });

    let visibleCount = 0;

    boxesArray.forEach(box => {
        // Re-append in sorted order inside the grid container
        if (productsContainer) productsContainer.appendChild(box);

        const productName = box.querySelector("p").textContent.toUpperCase();
        const productTags = (box.getAttribute("data-tags") || "").toLowerCase().split(" ");
        const prodId = box.dataset.id;

        // Check Search Match
        const matchesSearch = productName.includes(searchValue);

        // Check Checkbox Filter Match (if no checkboxes checked, show all)
        const matchesFilter = activeFilters.length === 0 ||
            activeFilters.some(filter => productTags.includes(filter));

        // Check Wishlist Toggle Match
        const matchesWishlist = !showOnlyWishlist || wishlist.includes(prodId);

        if (matchesSearch && matchesFilter && matchesWishlist) {
            box.style.display = "block";
            visibleCount++;
        } else {
            box.style.display = "none";
        }
    });

    // Show/Hide "No matching products" message
    if (noResultsMsg) {
        noResultsMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
}

function syncWishlistUI() {
    const wishlist = getWishlist();

    if (wishlistCountEl) {
        wishlistCountEl.textContent = wishlist.length;
    }

    productBoxes.forEach(box => {
        const prodId = box.dataset.id;
        const btn = box.querySelector(".wishlist-btn");
        const icon = btn ? btn.querySelector("i") : null;
        if (!btn || !prodId) return;

        const isSaved = wishlist.includes(prodId);
        btn.classList.toggle("active", isSaved);

        if (icon) {
            icon.classList.toggle("fa-solid", isSaved);
            icon.classList.toggle("fa-regular", !isSaved);
        }
    });
}

document.querySelectorAll(".wishlist-btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const box = btn.closest(".products-box");
        const prodId = box ? box.dataset.id : null;
        if (!prodId) return;

        let wishlist = getWishlist();
        if (wishlist.includes(prodId)) {
            wishlist = wishlist.filter(id => id !== prodId);
        } else {
            wishlist.push(prodId);
        }

        saveWishlist(wishlist);
        syncWishlistUI();

        // If user is currently viewing "Wishlist Only" and removes an item, update grid immediately
        if (showOnlyWishlist) {
            filterAndSortProducts();
        }
    });
});

if (wishlistFilterBtn) {
    wishlistFilterBtn.addEventListener("click", () => {
        showOnlyWishlist = !showOnlyWishlist;
        wishlistFilterBtn.classList.toggle("active", showOnlyWishlist);
        filterAndSortProducts();
    });
}

// Attach Filter & Sort Event Listeners if on Collections Page
if (searchInput) {
    searchInput.addEventListener("keyup", filterAndSortProducts);
}

if (checkboxes.length > 0) {
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", filterAndSortProducts);
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", filterAndSortProducts);
}

// Initialize Wishlist UI on page load
syncWishlistUI();

// 5. Contact Form Submission Feedback
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const userName = document.getElementById("name").value;
        alert(`Thank you, ${userName}! Your message has been received by Nostra.`);
        contactForm.reset();
    });
}