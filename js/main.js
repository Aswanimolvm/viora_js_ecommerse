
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


// Close mobile menu after clicking a link

const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// 2. BANNER DATA
// ==========================================

const banners = [

    {
        title: "Discover Your Style",

        description:
            "Timeless fashion for your everyday elegance.",

        image:
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&auto=format&fit=crop&q=85"
    },

    {
        title: "Elegance in Every Detail",

        description:
            "Explore our carefully curated fashion collection.",

        image:
            "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1800&auto=format&fit=crop&q=85"
    },

    {
        title: "Your Everyday Luxury",

        description:
            "Discover beauty essentials that inspire confidence.",

        image:
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1800&auto=format&fit=crop&q=85"
    }

];


// ==========================================
// 3. SELECT BANNER ELEMENTS
// ==========================================

const hero = document.getElementById("hero");

const heroTitle = document.getElementById("hero-title");

const heroDescription = document.getElementById(
    "hero-description"
);

const prevBtn = document.getElementById("prev-btn");

const nextBtn = document.getElementById("next-btn");

const sliderDots = document.getElementById("slider-dots");

let currentIndex = 0;


// ==========================================
// 4. DISPLAY SLIDER DOTS
// ==========================================

function displayDots() {

    sliderDots.innerHTML = banners.map(function (banner, index) {

        return `
            <button
                class="dot ${index === currentIndex ? "active" : ""}"
                data-index="${index}"
                aria-label="Show banner ${index + 1}"
                aria-current="${index === currentIndex}">
            </button>
        `;

    }).join("");

}


// ==========================================
// 5. DISPLAY CURRENT BANNER
// ==========================================

function showBanner() {

    const banner = banners[currentIndex];

    heroTitle.textContent = banner.title;

    heroDescription.textContent = banner.description;

    hero.style.backgroundImage = `
        linear-gradient(90deg, #0008, #0001),
        url("${banner.image}")
    `;

    displayDots();

}


// ==========================================
// 6. NEXT AND PREVIOUS BANNER
// ==========================================

function nextBanner() {

    currentIndex++;

    if (currentIndex === banners.length) {

        currentIndex = 0;

    }

    showBanner();

}


function previousBanner() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = banners.length - 1;

    }

    showBanner();

}


// Button Events

nextBtn.addEventListener("click", nextBanner);

prevBtn.addEventListener("click", previousBanner);


// Slider Dot Events

sliderDots.addEventListener("click", function (event) {

    if (event.target.classList.contains("dot")) {

        currentIndex = Number(event.target.dataset.index);

        showBanner();

    }

});


// Automatic Slider

showBanner();

setInterval(nextBanner, 5000);


// ==========================================
// 7. CATEGORY DATA
// ==========================================

const categories = [

    {
        name: "Women",

        category: "womens-dresses",

        image:
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80"
    },

    {
        name: "Men",

        category: "mens-shirts",

        image:
            "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop&q=80"
    },

    {
        name: "Beauty",

        category: "beauty",

        image:
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=80"
    },

    {
        name: "Accessories",

        category: "womens-bags",

        image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80"
    }

];


// ==========================================
// 8. DISPLAY CATEGORIES
// ==========================================

const categoryContainer = document.getElementById(
    "category-container"
);

function displayCategories() {

    categoryContainer.innerHTML = categories.map(function (item) {

        return `

            <a class="category-card"
               href="products.html?category=${item.category}">

                <img src="${item.image}"
                     alt="${item.name}"
                     loading="lazy">

                <div class="category-overlay">

                    <h3>${item.name}</h3>

                    <p>
                        Shop Now
                        <i class="bi bi-arrow-right"></i>
                    </p>

                </div>

            </a>

        `;

    }).join("");

}

displayCategories();


// ==========================================
// 9. FEATURED PRODUCT DATA
// ==========================================

const products = [

    {
        id: 1001,

        name: "Elegant Midi Dress",

        category: "Women",

        price: 1499,

        oldPrice: 1999,

        badge: "SALE",

        rating: 4.8,

        image:
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80"
    },

    {
        id: 1002,

        name: "Classic Handbag",

        category: "Accessories",

        price: 1299,

        oldPrice: 1599,

        badge: "NEW",

        rating: 4.7,

        image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80"
    },

    {
        id: 1003,

        name: "Luxury Perfume",

        category: "Beauty",

        price: 899,

        oldPrice: 1199,

        badge: "SALE",

        rating: 4.9,

        image:
            "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80"
    },

    {
        id: 1004,

        name: "Premium Heels",

        category: "Footwear",

        price: 1999,

        oldPrice: 2499,

        badge: "TRENDING",

        rating: 4.6,

        image:
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80"
    }

];


// ==========================================
// 10. LOCAL STORAGE
// ==========================================

function readStorage(key) {

    try {

        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : [];

    } catch (error) {

        return [];

    }

}

let cart = readStorage("cart");

let wishlist = readStorage("wishlist");


// ==========================================
// 11. FORMAT PRODUCT PRICE
// ==========================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// ==========================================
// 12. DISPLAY FEATURED PRODUCTS
// ==========================================

const featuredProducts = document.getElementById(
    "featured-products"
);

function displayProducts() {

    featuredProducts.innerHTML = products.map(function (product) {

        const isWishlisted = wishlist.some(function (item) {

            return item.id === product.id;

        });

        return `

            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">

                    <span class="product-badge">

                        ${product.badge}

                    </span>

                    <button
                        class="wishlist-btn ${isWishlisted ? "active" : ""}"
                        data-id="${product.id}"
                        aria-label="Toggle wishlist for ${product.name}"
                        aria-pressed="${isWishlisted}">

                        <i class="bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}"></i>

                    </button>

                </div>

                <div class="product-info">

                    <p class="product-category">

                        ${product.category}

                    </p>

                    <h3>${product.name}</h3>

                    <div class="rating">

                        <i class="bi bi-star-fill"></i>

                        ${product.rating} / 5

                    </div>

                    <p class="price">

                        ${formatPrice(product.price)}

                        <span class="old-price">

                            ${formatPrice(product.oldPrice)}

                        </span>

                    </p>

                    <button class="cart-btn"
                            data-id="${product.id}">

                        <i class="bi bi-bag"></i>

                        Add to Cart

                    </button>

                </div>

            </div>

        `;

    }).join("");

}

displayProducts();


// ==========================================
// 13. TOAST NOTIFICATION
// ==========================================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toast-message");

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
// 14. ADD TO CART
// ==========================================

function addToCart(productId) {

    // Find selected product

    const product = products.find(function (item) {

        return item.id === productId;

    });

    if (!product) {

        return;

    }

    // Check whether product already exists

    const existingProduct = cart.find(function (item) {

        return item.id === productId;

    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    // Save cart

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    updateCartCount();

    showToast(product.name + " added to cart!");

}


// ==========================================
// 15. UPDATE CART COUNT
// ==========================================

function updateCartCount() {

    const totalQuantity = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);

    document.getElementById("cart-count").textContent =
        totalQuantity;

}

updateCartCount();


// ==========================================
// 16. ADD OR REMOVE WISHLIST
// ==========================================

function toggleWishlist(productId) {

    const product = products.find(function (item) {

        return item.id === productId;

    });

    if (!product) {

        return;

    }

    const exists = wishlist.some(function (item) {

        return item.id === productId;

    });

    if (exists) {

        wishlist = wishlist.filter(function (item) {

            return item.id !== productId;

        });

        showToast("Removed from wishlist");

    } else {

        wishlist.push(product);

        showToast("Added to wishlist");

    }

    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );

    displayProducts();

}


// ==========================================
// 17. PRODUCT BUTTON EVENTS
// ==========================================

featuredProducts.addEventListener("click", function (event) {

    const cartButton = event.target.closest(".cart-btn");

    const wishlistButton = event.target.closest(".wishlist-btn");

    if (cartButton) {

        const productId = Number(cartButton.dataset.id);

        addToCart(productId);

    }

    if (wishlistButton) {

        const productId = Number(wishlistButton.dataset.id);

        toggleWishlist(productId);

    }

});


// ==========================================
// 18. NEWSLETTER FORM
// ==========================================

const newsletterForm = document.getElementById(
    "newsletter-form"
);

const newsletterEmail = document.getElementById(
    "newsletter-email"
);

const newsletterMessage = document.getElementById(
    "newsletter-message"
);

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = newsletterEmail.value.trim();

    const subscribers = readStorage("subscribers");

    if (subscribers.includes(email.toLowerCase())) {

        newsletterMessage.textContent =
            "You have already subscribed on this device.";

        return;

    }

    subscribers.push(email.toLowerCase());

    localStorage.setItem(

        "subscribers",

        JSON.stringify(subscribers)

    );

    newsletterMessage.textContent =
        "Thank you! Your demo subscription has been saved.";

    showToast("Subscription saved!");

    newsletterForm.reset();

});
