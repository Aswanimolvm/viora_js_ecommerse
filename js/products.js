
// ==========================================
// 1. RESPONSIVE NAVBAR
// ==========================================

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    menuBtn.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("active")
    );

});


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const productsContainer = document.getElementById(
    "products-container"
);

const categoryFilter = document.getElementById(
    "category-filter"
);

const searchInput = document.getElementById(
    "search-input"
);

const priceFilter = document.getElementById(
    "price-filter"
);

const priceValue = document.getElementById(
    "price-value"
);

const sortFilter = document.getElementById(
    "sort-filter"
);

const productCount = document.getElementById(
    "product-count"
);

const loading = document.getElementById("loading");

const errorMessage = document.getElementById(
    "error-message"
);

const errorText = document.getElementById(
    "error-text"
);

const emptyMessage = document.getElementById(
    "empty-message"
);

const resetBtn = document.getElementById(
    "reset-btn"
);

const retryBtn = document.getElementById(
    "retry-btn"
);

const clearFilterBtn = document.getElementById(
    "clear-filter-btn"
);


// ==========================================
// 3. APPLICATION DATA
// ==========================================

let allProducts = [];

let maxProductPrice = 10000;


// ==========================================
// 4. LOCAL STORAGE
// ==========================================

function readStorage(key) {

    try {

        const data = JSON.parse(
            localStorage.getItem(key)
        );

        return Array.isArray(data) ? data : [];

    } catch (error) {

        return [];

    }

}

let cart = readStorage("cart");

let wishlist = readStorage("wishlist");


// ==========================================
// 5. FORMAT PRICE
// ==========================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// ==========================================
// 6. FORMAT CATEGORY NAME
// ==========================================

function formatCategory(category) {

    return category
        .replaceAll("-", " ")
        .replace(/\b\w/g, function (letter) {

            return letter.toUpperCase();

        });

}


// ==========================================
// 7. ESCAPE HTML
// ==========================================

// Prevent API text from being interpreted
// as unwanted HTML code.

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

}


// ==========================================
// 8. DISPLAY CATEGORY OPTIONS
// ==========================================

function displayCategories(categories) {

    categoryFilter.innerHTML = `
        <option value="all">
            All Categories
        </option>
    `;

    categories.forEach(function (category) {

        const option = document.createElement("option");

        option.value = category.slug;

        option.textContent = category.name;

        categoryFilter.appendChild(option);

    });

}


// ==========================================
// 9. DISPLAY PRODUCTS
// ==========================================

function displayProducts(products) {

    productCount.textContent =
        `Showing ${products.length} of ${allProducts.length} products`;

    if (products.length === 0) {

        productsContainer.innerHTML = "";

        emptyMessage.hidden = false;

        return;

    }

    emptyMessage.hidden = true;

    productsContainer.innerHTML = products.map(
        function (product) {

            const isWishlisted = wishlist.some(
                function (item) {

                    return item.id === product.id;

                }
            );

            return `

                <div class="product-card">

                    <div class="product-image">

                        <a href="product-details.html?id=${product.id}">

                            <img
                                src="${escapeHTML(product.image)}"
                                alt="${escapeHTML(product.name)}"
                                loading="lazy">

                        </a>

                        ${product.discount > 0 ? `

                            <span class="product-badge">

                                ${Math.round(product.discount)}% OFF

                            </span>

                        ` : ""}

                        <button
                            class="wishlist-btn ${isWishlisted ? "active" : ""}"
                            data-id="${product.id}"
                            aria-label="Toggle wishlist"
                            aria-pressed="${isWishlisted}">

                            <i class="bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}"></i>

                        </button>

                    </div>

                    <div class="product-info">

                        <p class="product-category">

                            ${escapeHTML(formatCategory(product.category))}

                        </p>

                        <a href="product-details.html?id=${product.id}">

                            <h3>${escapeHTML(product.name)}</h3>

                        </a>

                        <div class="rating">

                            <i class="bi bi-star-fill"></i>

                            ${product.rating} / 5

                        </div>

                        <p class="product-description">

                            ${escapeHTML(product.description)}

                        </p>

                        <p class="price">

                            ${formatPrice(product.price)}

                            ${product.oldPrice > product.price ? `

                                <span class="old-price">

                                    ${formatPrice(product.oldPrice)}

                                </span>

                            ` : ""}

                        </p>

                        <p class="stock-status ${product.stock === 0 ? "out-of-stock" : ""}">

                            ${product.stock > 0 ? "In Stock" : "Out of Stock"}

                        </p>

                        <button class="cart-btn"
                                data-id="${product.id}"
                                ${product.stock === 0 ? "disabled" : ""}>

                            <i class="bi bi-bag"></i>

                            ${product.stock > 0 ? "Add to Cart" : "Unavailable"}

                        </button>

                    </div>

                </div>

            `;

        }

    ).join("");

}


// ==========================================
// 10. APPLY SEARCH, FILTER AND SORTING
// ==========================================

function applyFilters() {

    // Get search value

    const searchText = searchInput.value
        .trim()
        .toLowerCase();


    // Get selected category

    const selectedCategory = categoryFilter.value;


    // Get maximum price

    const selectedPrice = Number(priceFilter.value);


    // Get sorting option

    const selectedSort = sortFilter.value;


    // Filter products

    let filteredProducts = allProducts.filter(
        function (product) {

            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            const matchesPrice =
                product.price <= selectedPrice;

            return matchesSearch &&
                   matchesCategory &&
                   matchesPrice;

        }
    );


    // Price: Low to High

    if (selectedSort === "low-high") {

        filteredProducts.sort(function (a, b) {

            return a.price - b.price;

        });

    }


    // Price: High to Low

    else if (selectedSort === "high-low") {

        filteredProducts.sort(function (a, b) {

            return b.price - a.price;

        });

    }


    // Name: A to Z

    else if (selectedSort === "name-az") {

        filteredProducts.sort(function (a, b) {

            return a.name.localeCompare(b.name);

        });

    }


    // Highest Rating

    else if (selectedSort === "rating") {

        filteredProducts.sort(function (a, b) {

            return b.rating - a.rating;

        });

    }


    // Display final filtered products

    displayProducts(filteredProducts);

}


// ==========================================
// 11. SEARCH EVENT
// ==========================================

searchInput.addEventListener("input", function () {

    applyFilters();

});


// ==========================================
// 12. CATEGORY FILTER EVENT
// ==========================================

categoryFilter.addEventListener("change", function () {

    applyFilters();

});


// ==========================================
// 13. PRICE FILTER EVENT
// ==========================================

priceFilter.addEventListener("input", function () {

    priceValue.textContent = formatPrice(
        Number(priceFilter.value)
    );

    applyFilters();

});


// ==========================================
// 14. SORTING EVENT
// ==========================================

sortFilter.addEventListener("change", function () {

    applyFilters();

});


// ==========================================
// 15. RESET FILTERS
// ==========================================

function resetFilters() {

    searchInput.value = "";

    categoryFilter.value = "all";

    priceFilter.value = maxProductPrice;

    priceValue.textContent = formatPrice(
        maxProductPrice
    );

    sortFilter.value = "default";

    applyFilters();

}

resetBtn.addEventListener("click", resetFilters);

clearFilterBtn.addEventListener("click", resetFilters);


// ==========================================
// 16. TOAST NOTIFICATION
// ==========================================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById(
    "toast-message"
);

let toastTimer;

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// ==========================================
// 17. ADD TO CART
// ==========================================

function addToCart(productId) {

    const product = allProducts.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product || product.stock === 0) {

        showToast("Product is unavailable");

        return;

    }

    const existingProduct = cart.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (existingProduct) {

        if (existingProduct.quantity >= product.stock) {

            showToast("Maximum available stock reached");

            return;

        }

        existingProduct.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showToast(product.name + " added to cart!");

}


// ==========================================
// 18. UPDATE CART COUNTER
// ==========================================

function updateCartCount() {

    const totalQuantity = cart.reduce(
        function (total, item) {

            return total + item.quantity;

        }, 0
    );

    document.getElementById("cart-count")
        .textContent = totalQuantity;

}

updateCartCount();


// ==========================================
// 19. WISHLIST FUNCTIONALITY
// ==========================================

function toggleWishlist(productId) {

    const product = allProducts.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }

    const exists = wishlist.some(
        function (item) {

            return item.id === productId;

        }
    );

    if (exists) {

        wishlist = wishlist.filter(
            function (item) {

                return item.id !== productId;

            }
        );

        showToast("Removed from wishlist");

    } else {

        wishlist.push(product);

        showToast("Added to wishlist");

    }

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    applyFilters();

}


// ==========================================
// 20. PRODUCT BUTTON EVENTS
// ==========================================

productsContainer.addEventListener(
    "click",
    function (event) {

        const cartButton = event.target.closest(
            ".cart-btn"
        );

        const wishlistButton = event.target.closest(
            ".wishlist-btn"
        );

        if (cartButton) {

            const productId = Number(
                cartButton.dataset.id
            );

            addToCart(productId);

        }

        if (wishlistButton) {

            const productId = Number(
                wishlistButton.dataset.id
            );

            toggleWishlist(productId);

        }

    }
);


// ==========================================
// 21. LOAD CATEGORY FROM URL
// ==========================================

function loadCategoryFromURL() {

    const params = new URLSearchParams(
        window.location.search
    );

    const category = params.get("category");

    if (category) {

        const categoryExists = Array.from(
            categoryFilter.options
        ).some(function (option) {

            return option.value === category;

        });

        if (categoryExists) {

            categoryFilter.value = category;

        }

    }

}


// ==========================================
// 22. LOAD ALL PRODUCT DATA
// ==========================================

async function initializeProducts() {

    loading.hidden = false;

    errorMessage.hidden = true;

    emptyMessage.hidden = true;

    productsContainer.innerHTML = "";

    productCount.textContent = "Loading products...";

    try {

        // Fetch products and categories together

        const [products, categories] =
            await Promise.all([

                getProducts(),

                getCategories()

            ]);


        // Convert API data to our product structure

        allProducts = products.map(
            normalizeProduct
        );


        // Find the highest product price

        maxProductPrice = Math.max(
            0,
            ...allProducts.map(function (product) {

                return product.price;

            })
        );


        // Configure price range

        priceFilter.max = maxProductPrice;

        priceFilter.value = maxProductPrice;

        priceValue.textContent = formatPrice(
            maxProductPrice
        );


        // Display categories

        displayCategories(categories);


        // Check URL category

        loadCategoryFromURL();


        // Display products

        applyFilters();


    } catch (error) {

        console.error(error);

        errorMessage.hidden = false;

        errorText.textContent =
            "Unable to load products. Check your internet connection and try again.";

        productCount.textContent =
            "Products unavailable";


    } finally {

        loading.hidden = true;

    }

}


// ==========================================
// 23. RETRY BUTTON
// ==========================================

retryBtn.addEventListener(
    "click",
    initializeProducts
);


// ==========================================
// 24. START APPLICATION
// ==========================================

initializeProducts();
