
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

const wishlistItems = document.getElementById(
    "wishlist-items"
);

const wishlistContent = document.getElementById(
    "wishlist-content"
);

const emptyWishlist = document.getElementById(
    "empty-wishlist"
);

const wishlistItemCount = document.getElementById(
    "wishlist-item-count"
);

const wishlistCount = document.getElementById(
    "wishlist-count"
);

const cartCount = document.getElementById(
    "cart-count"
);

const clearWishlistBtn = document.getElementById(
    "clear-wishlist-btn"
);

const moveAllBtn = document.getElementById(
    "move-all-btn"
);


// ==========================================
// 3. READ LOCAL STORAGE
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


// ==========================================
// 4. APPLICATION DATA
// ==========================================

let wishlist = readStorage("wishlist");

let cart = readStorage("cart");


// ==========================================
// 5. FORMAT PRICE
// ==========================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// ==========================================
// 6. ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

}


// ==========================================
// 7. FORMAT CATEGORY
// ==========================================

function formatCategory(category) {

    return (category || "")
        .replaceAll("-", " ");

}


// ==========================================
// 8. TOAST NOTIFICATION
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
// 9. SAVE WISHLIST
// ==========================================

function saveWishlist() {

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

}


// ==========================================
// 10. SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ==========================================
// 11. UPDATE WISHLIST AND CART COUNTERS
// ==========================================

function updateCounters() {

    // Wishlist count

    wishlistCount.textContent = wishlist.length;

    wishlistItemCount.textContent =
        `${wishlist.length} saved product(s)`;


    // Cart count

    const totalQuantity = cart.reduce(
        function (total, product) {

            return total + product.quantity;

        }, 0
    );

    cartCount.textContent = totalQuantity;

}


// ==========================================
// 12. CHECK AVAILABLE STOCK
// ==========================================

function canMoveToCart(product) {

    const existingProduct = cart.find(
        function (item) {

            return item.id === product.id;

        }
    );

    const cartQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    return product.stock > cartQuantity;

}


// ==========================================
// 13. DISPLAY WISHLIST PRODUCTS
// ==========================================

function displayWishlist() {

    updateCounters();


    // Check empty wishlist

    if (wishlist.length === 0) {

        emptyWishlist.hidden = false;

        wishlistContent.hidden = true;

        wishlistItems.innerHTML = "";

        return;

    }


    // Display wishlist content

    emptyWishlist.hidden = true;

    wishlistContent.hidden = false;


    // Generate product cards

    wishlistItems.innerHTML = wishlist.map(
        function (product) {

            const discount = Math.round(
                product.discount || 0
            );

            const available = canMoveToCart(product);

            const hasDiscount =
                product.oldPrice > product.price;

            return `

                <article class="wishlist-card">

                    <!-- Product Image -->

                    <div class="wishlist-image">

                        <a href="product-details.html?id=${product.id}">

                            <img
                                src="${escapeHTML(product.image)}"
                                alt="${escapeHTML(product.name)}"
                                loading="lazy">

                        </a>


                        <!-- Discount Badge -->

                        ${discount > 0 ? `

                            <span class="wishlist-discount">

                                ${discount}% OFF

                            </span>

                        ` : ""}


                        <!-- Remove Favourite -->

                        <button
                            class="remove-wishlist-btn"
                            data-id="${product.id}"
                            aria-label="Remove from wishlist">

                            <i class="bi bi-heart-fill"></i>

                        </button>

                    </div>


                    <!-- Product Information -->

                    <div class="wishlist-info">

                        <p class="wishlist-category">

                            ${escapeHTML(
                                formatCategory(product.category)
                            )}

                        </p>


                        <!-- Product Name -->

                        <a href="product-details.html?id=${product.id}">

                            <h3>

                                ${escapeHTML(product.name)}

                            </h3>

                        </a>


                        <!-- Rating -->

                        <div class="wishlist-rating">

                            <i class="bi bi-star-fill"></i>

                            <span>

                                ${Number(product.rating || 0).toFixed(1)}
                                / 5

                            </span>

                        </div>


                        <!-- Product Price -->

                        <div class="wishlist-price">

                            <span class="current-price">

                                ${formatPrice(product.price)}

                            </span>

                            ${hasDiscount ? `

                                <span class="original-price">

                                    ${formatPrice(product.oldPrice)}

                                </span>

                            ` : ""}

                        </div>


                        <!-- Stock Status -->

                        <p class="wishlist-stock
                            ${available ? "" : "out-of-stock"}">

                            ${product.stock <= 0
                                ? "Out of Stock"
                                : available
                                    ? "✓ In Stock"
                                    : "Stock limit reached in cart"}

                        </p>


                        <!-- Move to Cart Button -->

                        <button
                            class="move-cart-btn"
                            data-id="${product.id}"
                            ${available ? "" : "disabled"}>

                            <i class="bi bi-bag"></i>

                            ${available
                                ? "Move to Cart"
                                : "Unavailable"}

                        </button>

                    </div>

                </article>

            `;

        }

    ).join("");


    // Disable Move All if no products are available

    moveAllBtn.disabled = !wishlist.some(
        function (product) {

            return canMoveToCart(product);

        }
    );

}


// ==========================================
// 14. REMOVE PRODUCT FROM WISHLIST
// ==========================================

function removeFromWishlist(productId) {

    const product = wishlist.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }


    // Remove selected product

    wishlist = wishlist.filter(
        function (item) {

            return item.id !== productId;

        }
    );


    // Save and display updated wishlist

    saveWishlist();

    displayWishlist();

    showToast(
        product.name + " removed from wishlist"
    );

}


// ==========================================
// 15. ADD WISHLIST PRODUCT TO CART
// ==========================================

function addProductToCart(product) {

    const existingProduct = cart.find(
        function (item) {

            return item.id === product.id;

        }
    );


    // Check available stock

    if (!canMoveToCart(product)) {

        return false;

    }


    // Product already exists in cart

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        // Add new product with quantity 1

        cart.push({

            ...product,

            quantity: 1

        });

    }

    return true;

}


// ==========================================
// 16. MOVE INDIVIDUAL PRODUCT TO CART
// ==========================================

function moveToCart(productId) {

    // Retrieve latest cart data

    cart = readStorage("cart");


    // Find selected wishlist product

    const product = wishlist.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }


    // Add product to cart

    const added = addProductToCart(product);


    // Stop if stock is unavailable

    if (!added) {

        showToast("Product stock limit reached");

        displayWishlist();

        return;

    }


    // Remove product from wishlist

    wishlist = wishlist.filter(
        function (item) {

            return item.id !== productId;

        }
    );


    // Save both arrays

    saveCart();

    saveWishlist();


    // Update interface

    displayWishlist();

    showToast(
        product.name + " moved to cart!"
    );

}


// ==========================================
// 17. MOVE ALL PRODUCTS TO CART
// ==========================================

moveAllBtn.addEventListener("click", function () {

    if (wishlist.length === 0) {

        return;

    }


    // Retrieve latest cart data

    cart = readStorage("cart");


    // Store unavailable products

    const remainingProducts = [];

    let movedCount = 0;


    // Loop through wishlist products

    wishlist.forEach(function (product) {

        const added = addProductToCart(product);

        if (added) {

            movedCount++;

        } else {

            remainingProducts.push(product);

        }

    });


    // Keep unavailable products in wishlist

    wishlist = remainingProducts;


    // Save both arrays

    saveCart();

    saveWishlist();


    // Update interface

    displayWishlist();


    // Display notification

    if (movedCount === 0) {

        showToast("No products available to move");

    } else if (remainingProducts.length > 0) {

        showToast(
            `${movedCount} moved to cart. ` +
            `${remainingProducts.length} unavailable.`
        );

    } else {

        showToast(
            "All products moved to cart!"
        );

    }

});


// ==========================================
// 18. CLEAR ENTIRE WISHLIST
// ==========================================

clearWishlistBtn.addEventListener(
    "click",
    function () {

        const confirmed = confirm(
            "Are you sure you want to clear your wishlist?"
        );

        if (confirmed) {

            wishlist = [];

            saveWishlist();

            displayWishlist();

            showToast("Wishlist cleared");

        }

    }
);


// ==========================================
// 19. EVENT DELEGATION
// ==========================================

wishlistItems.addEventListener(
    "click",
    function (event) {

        const removeButton = event.target.closest(
            ".remove-wishlist-btn"
        );

        const moveButton = event.target.closest(
            ".move-cart-btn"
        );


        // Remove product

        if (removeButton) {

            const productId = Number(
                removeButton.dataset.id
            );

            removeFromWishlist(productId);

        }


        // Move product to cart

        if (moveButton) {

            const productId = Number(
                moveButton.dataset.id
            );

            moveToCart(productId);

        }

    }
);


// ==========================================
// 20. SYNC DATA BETWEEN BROWSER TABS
// ==========================================

window.addEventListener("storage", function (event) {

    if (
        event.key === "cart" ||
        event.key === "wishlist" ||
        event.key === null
    ) {

        cart = readStorage("cart");

        wishlist = readStorage("wishlist");

        displayWishlist();

    }

});


// ==========================================
// 21. START APPLICATION
// ==========================================

displayWishlist();
