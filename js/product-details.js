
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

const mainImage = document.getElementById("main-image");

const thumbnailContainer = document.getElementById(
    "thumbnail-container"
);

const productName = document.getElementById(
    "product-name"
);

const productCategory = document.getElementById(
    "product-category"
);

const productDescription = document.getElementById(
    "product-description"
);

const productPrice = document.getElementById(
    "product-price"
);

const oldPrice = document.getElementById("old-price");

const discountText = document.getElementById(
    "discount-text"
);

const discountBadge = document.getElementById(
    "discount-badge"
);

const stars = document.getElementById("stars");

const ratingValue = document.getElementById(
    "rating-value"
);

const stockStatus = document.getElementById(
    "stock-status"
);

const stockCount = document.getElementById(
    "stock-count"
);

const quantityElement = document.getElementById(
    "quantity"
);

const totalPrice = document.getElementById(
    "total-price"
);

const decreaseBtn = document.getElementById(
    "decrease-btn"
);

const increaseBtn = document.getElementById(
    "increase-btn"
);

const addCartBtn = document.getElementById(
    "add-cart-btn"
);

const wishlistBtn = document.getElementById(
    "wishlist-btn"
);

const buyNowBtn = document.getElementById(
    "buy-now-btn"
);

const loading = document.getElementById("loading");

const errorMessage = document.getElementById(
    "error-message"
);

const errorText = document.getElementById(
    "error-text"
);

const productDetails = document.getElementById(
    "product-details"
);


// ==========================================
// 3. APPLICATION DATA
// ==========================================

let product = null;

let quantity = 1;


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
// 6. FORMAT CATEGORY
// ==========================================

function formatCategory(category) {

    return category
        .replaceAll("-", " ")
        .replace(/\b\w/g, function (letter) {

            return letter.toUpperCase();

        });

}


// ==========================================
// 7. GET PRODUCT ID FROM URL
// ==========================================

function getProductId() {

    const params = new URLSearchParams(
        window.location.search
    );

    const id = Number(params.get("id"));

    if (!Number.isInteger(id) || id <= 0) {

        throw new Error("Invalid product ID");

    }

    return id;

}


// ==========================================
// 8. DISPLAY PRODUCT IMAGES
// ==========================================

function displayImages() {

    const images = product.images &&
                   product.images.length > 0

        ? product.images

        : [product.image];


    // Display first image

    mainImage.src = images[0];

    mainImage.alt = product.name;


    // Clear previous thumbnails

    thumbnailContainer.innerHTML = "";


    // Create thumbnail buttons

    images.forEach(function (image, index) {

        const button = document.createElement("button");

        button.className = "thumbnail";

        button.setAttribute(
            "aria-label",
            `View product image ${index + 1}`
        );

        if (index === 0) {

            button.classList.add("active");

        }


        const img = document.createElement("img");

        img.src = image;

        img.alt = `${product.name} - Image ${index + 1}`;

        button.appendChild(img);


        // Thumbnail click event

        button.addEventListener("click", function () {

            mainImage.src = image;

            const thumbnails =
                thumbnailContainer.querySelectorAll(
                    ".thumbnail"
                );

            thumbnails.forEach(function (item) {

                item.classList.remove("active");

            });

            button.classList.add("active");

        });


        thumbnailContainer.appendChild(button);

    });

}


// ==========================================
// 9. DISPLAY PRODUCT RATING
// ==========================================

function displayRating() {

    stars.innerHTML = "";

    const roundedRating = Math.round(
        product.rating * 2
    ) / 2;

    for (let i = 1; i <= 5; i++) {

        const icon = document.createElement("i");

        if (roundedRating >= i) {

            icon.className = "bi bi-star-fill";

        } else if (roundedRating >= i - 0.5) {

            icon.className = "bi bi-star-half";

        } else {

            icon.className = "bi bi-star";

        }

        stars.appendChild(icon);

    }

    ratingValue.textContent =
        product.rating.toFixed(1) + " / 5";

}


// ==========================================
// 10. DISPLAY PRODUCT DETAILS
// ==========================================

function displayProduct() {

    document.title = product.name + " | VIORA";

    document.getElementById("breadcrumb-name")
        .textContent = product.name;


    // Basic Information

    productName.textContent = product.name;

    productCategory.textContent =
        formatCategory(product.category);

    productDescription.textContent =
        product.description;


    // Price

    productPrice.textContent =
        formatPrice(product.price);

    oldPrice.textContent =
        formatPrice(product.oldPrice);


    // Discount

    const discount = Math.round(product.discount);

    discountText.textContent =
        discount + "% OFF";

    discountBadge.textContent =
        discount + "% OFF";

    oldPrice.hidden =
        product.oldPrice <= product.price;

    discountText.hidden = discount <= 0;

    discountBadge.hidden = discount <= 0;


    // Images and Rating

    displayImages();

    displayRating();


    // Stock Information

    if (product.stock > 0) {

        stockStatus.textContent = "✓ In Stock";

        stockStatus.classList.remove("out-of-stock");

        stockCount.textContent =
            product.stock + " items available";

    } else {

        stockStatus.textContent = "Out of Stock";

        stockStatus.classList.add("out-of-stock");

        stockCount.textContent = "Currently unavailable";

    }


    // Initial Quantity

    quantity = product.stock > 0 ? 1 : 0;


    // Update Interface

    updateQuantity();

    updateWishlistButton();

}


// ==========================================
// 11. GET AVAILABLE QUANTITY
// ==========================================

function getAvailableQuantity() {

    if (!product) {

        return 0;

    }

    const existingProduct = cart.find(
        function (item) {

            return item.id === product.id;

        }
    );

    const cartQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    return Math.max(
        0,
        product.stock - cartQuantity
    );

}


// ==========================================
// 12. UPDATE QUANTITY AND TOTAL PRICE
// ==========================================

function updateQuantity() {

    const availableQuantity = getAvailableQuantity();

    if (availableQuantity === 0) {

        quantity = 0;

    } else {

        quantity = Math.max(
            1,
            Math.min(quantity, availableQuantity)
        );

    }

    quantityElement.textContent = quantity;

    totalPrice.textContent = formatPrice(
        product.price * quantity
    );


    // Disable buttons when necessary

    decreaseBtn.disabled = quantity <= 1;

    increaseBtn.disabled =
        quantity >= availableQuantity;

    addCartBtn.disabled = availableQuantity === 0;

    buyNowBtn.disabled = availableQuantity === 0;

}


// ==========================================
// 13. INCREASE QUANTITY
// ==========================================

increaseBtn.addEventListener("click", function () {

    if (!product) {

        return;

    }

    if (quantity < getAvailableQuantity()) {

        quantity++;

        updateQuantity();

    }

});


// ==========================================
// 14. DECREASE QUANTITY
// ==========================================

decreaseBtn.addEventListener("click", function () {

    if (quantity > 1) {

        quantity--;

        updateQuantity();

    }

});


// ==========================================
// 15. TOAST NOTIFICATION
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
// 16. UPDATE CART COUNT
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
// 17. ADD TO CART
// ==========================================

function addToCart() {

    if (!product || quantity <= 0) {

        showToast("Product is unavailable");

        return false;

    }


    // Read latest cart data

    cart = readStorage("cart");


    // Validate available stock

    if (quantity > getAvailableQuantity()) {

        showToast("Maximum available stock reached");

        updateQuantity();

        return false;

    }


    // Find existing product

    const existingProduct = cart.find(
        function (item) {

            return item.id === product.id;

        }
    );


    // Add selected quantity

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            ...product,

            quantity: quantity

        });

    }


    // Save to localStorage

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Update UI

    updateCartCount();

    showToast(
        quantity + " item(s) added to cart!"
    );

    quantity = 1;

    updateQuantity();

    return true;

}


// ==========================================
// 18. ADD TO CART BUTTON EVENT
// ==========================================

addCartBtn.addEventListener("click", function () {

    addToCart();

});


// ==========================================
// 19. UPDATE WISHLIST BUTTON
// ==========================================

function updateWishlistButton() {

    const exists = wishlist.some(
        function (item) {

            return item.id === product.id;

        }
    );

    wishlistBtn.classList.toggle(
        "active",
        exists
    );

    wishlistBtn.setAttribute(
        "aria-pressed",
        exists
    );

    wishlistBtn.innerHTML = exists

        ? '<i class="bi bi-heart-fill"></i>'

        : '<i class="bi bi-heart"></i>';

}


// ==========================================
// 20. WISHLIST FUNCTIONALITY
// ==========================================

wishlistBtn.addEventListener("click", function () {

    if (!product) {

        return;

    }

    wishlist = readStorage("wishlist");

    const exists = wishlist.some(
        function (item) {

            return item.id === product.id;

        }
    );

    if (exists) {

        wishlist = wishlist.filter(
            function (item) {

                return item.id !== product.id;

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

    updateWishlistButton();

});


// ==========================================
// 21. BUY NOW BUTTON
// ==========================================

buyNowBtn.addEventListener("click", function () {

    const added = addToCart();

    if (added) {

        window.location.href = "cart.html";

    }

});


// ==========================================
// 22. FETCH INDIVIDUAL PRODUCT
// ==========================================

async function loadProductDetails() {

    loading.hidden = false;

    errorMessage.hidden = true;

    productDetails.hidden = true;

    try {

        // Get ID from URL

        const id = getProductId();


        // Fetch product from API

        const data = await getProductById(id);


        // Convert API data

        product = normalizeProduct(data);


        // Display product details

        displayProduct();


        // Show product section

        productDetails.hidden = false;

    } catch (error) {

        console.error(error);

        errorMessage.hidden = false;

        errorText.textContent =
            error.message || "Something went wrong";

    } finally {

        loading.hidden = true;

    }

}


// ==========================================
// 23. START APPLICATION
// ==========================================

loadProductDetails();
