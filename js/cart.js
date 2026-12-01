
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

const cartItems = document.getElementById(
    "cart-items"
);

const cartLayout = document.getElementById(
    "cart-layout"
);

const emptyCart = document.getElementById(
    "empty-cart"
);

const cartItemCount = document.getElementById(
    "cart-item-count"
);

const cartCount = document.getElementById(
    "cart-count"
);

const subtotalElement = document.getElementById(
    "subtotal"
);

const discountElement = document.getElementById(
    "discount"
);

const shippingElement = document.getElementById(
    "shipping"
);

const finalTotal = document.getElementById(
    "final-total"
);

const shippingMessage = document.getElementById(
    "shipping-message"
);

const couponInput = document.getElementById(
    "coupon-input"
);

const couponMessage = document.getElementById(
    "coupon-message"
);

const applyCouponBtn = document.getElementById(
    "apply-coupon-btn"
);

const removeCouponBtn = document.getElementById(
    "remove-coupon-btn"
);

const clearCartBtn = document.getElementById(
    "clear-cart-btn"
);

const checkoutBtn = document.getElementById(
    "checkout-btn"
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

let cart = readStorage("cart");

let appliedCoupon =
    localStorage.getItem("coupon") === "VIORA10"
        ? "VIORA10"
        : "";


// Demo shipping and discount rules

const FREE_SHIPPING_MINIMUM = 1999;

const SHIPPING_CHARGE = 99;

const DISCOUNT_PERCENTAGE = 10;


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
// 7. TOAST NOTIFICATION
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
// 8. SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ==========================================
// 9. UPDATE NAVBAR CART COUNT
// ==========================================

function updateCartCount() {

    const totalQuantity = cart.reduce(
        function (total, product) {

            return total + product.quantity;

        }, 0
    );

    cartCount.textContent = totalQuantity;

    cartItemCount.textContent =
        `${totalQuantity} item(s) in your cart`;

}


// ==========================================
// 10. DISPLAY CART PRODUCTS
// ==========================================

function displayCart() {

    updateCartCount();


    // Check whether cart is empty

    if (cart.length === 0) {

        emptyCart.hidden = false;

        cartLayout.hidden = true;

        cartItems.innerHTML = "";

        appliedCoupon = "";

        localStorage.removeItem("coupon");

        updateCouponUI();

        calculateTotal();

        return;

    }


    // Display cart layout

    emptyCart.hidden = true;

    cartLayout.hidden = false;


    // Generate cart product rows

    cartItems.innerHTML = cart.map(
        function (product) {

            const itemTotal =
                product.price * product.quantity;

            return `

                <tr>

                    <!-- Product Information -->

                    <td>

                        <div class="cart-product">

                            <a href="product-details.html?id=${product.id}">

                                <img
                                    src="${escapeHTML(product.image)}"
                                    alt="${escapeHTML(product.name)}">

                            </a>

                            <div class="cart-product-info">

                                <a href="product-details.html?id=${product.id}">

                                    <h3>

                                        ${escapeHTML(product.name)}

                                    </h3>

                                </a>

                                <p>

                                    ${escapeHTML(
                                        (product.category || "")
                                            .replaceAll("-", " ")
                                    )}

                                </p>

                            </div>

                        </div>

                    </td>


                    <!-- Unit Price -->

                    <td class="cart-product-price">

                        ${formatPrice(product.price)}

                    </td>


                    <!-- Quantity -->

                    <td>

                        <div class="cart-quantity">

                            <button
                                class="decrease-btn"
                                data-id="${product.id}"
                                aria-label="Decrease quantity"
                                ${product.quantity <= 1 ? "disabled" : ""}>

                                −

                            </button>

                            <span>

                                ${product.quantity}

                            </span>

                            <button
                                class="increase-btn"
                                data-id="${product.id}"
                                aria-label="Increase quantity"
                                ${product.quantity >= product.stock ? "disabled" : ""}>

                                +

                            </button>

                        </div>

                    </td>


                    <!-- Product Total -->

                    <td class="item-total">

                        ${formatPrice(itemTotal)}

                    </td>


                    <!-- Remove Product -->

                    <td>

                        <button
                            class="remove-btn"
                            data-id="${product.id}"
                            aria-label="Remove product">

                            <i class="bi bi-trash"></i>

                        </button>

                    </td>

                </tr>

            `;

        }

    ).join("");


    // Update order summary

    calculateTotal();

}


// ==========================================
// 11. INCREASE PRODUCT QUANTITY
// ==========================================

function increaseQuantity(productId) {

    const product = cart.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }


    // Validate available stock

    if (product.quantity >= product.stock) {

        showToast("Maximum available stock reached");

        return;

    }


    // Increase quantity

    product.quantity++;


    // Save and display updated cart

    saveCart();

    displayCart();

}


// ==========================================
// 12. DECREASE PRODUCT QUANTITY
// ==========================================

function decreaseQuantity(productId) {

    const product = cart.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }


    // Minimum quantity is 1

    if (product.quantity > 1) {

        product.quantity--;

        saveCart();

        displayCart();

    }

}


// ==========================================
// 13. REMOVE INDIVIDUAL PRODUCT
// ==========================================

function removeProduct(productId) {

    const product = cart.find(
        function (item) {

            return item.id === productId;

        }
    );

    if (!product) {

        return;

    }


    // Remove selected product

    cart = cart.filter(
        function (item) {

            return item.id !== productId;

        }
    );


    // Save updated cart

    saveCart();

    displayCart();

    showToast(product.name + " removed from cart");

}


// ==========================================
// 14. CLEAR ENTIRE CART
// ==========================================

clearCartBtn.addEventListener("click", function () {

    const confirmed = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (confirmed) {

        cart = [];

        appliedCoupon = "";

        localStorage.removeItem("coupon");

        saveCart();

        updateCouponUI();

        displayCart();

        showToast("Shopping cart cleared");

    }

});


// ==========================================
// 15. CART BUTTON EVENTS
// ==========================================

cartItems.addEventListener("click", function (event) {

    const increaseButton = event.target.closest(
        ".increase-btn"
    );

    const decreaseButton = event.target.closest(
        ".decrease-btn"
    );

    const removeButton = event.target.closest(
        ".remove-btn"
    );


    // Increase quantity

    if (increaseButton) {

        const productId = Number(
            increaseButton.dataset.id
        );

        increaseQuantity(productId);

    }


    // Decrease quantity

    if (decreaseButton) {

        const productId = Number(
            decreaseButton.dataset.id
        );

        decreaseQuantity(productId);

    }


    // Remove product

    if (removeButton) {

        const productId = Number(
            removeButton.dataset.id
        );

        removeProduct(productId);

    }

});


// ==========================================
// 16. CALCULATE SUBTOTAL
// ==========================================

function calculateSubtotal() {

    const subtotal = cart.reduce(
        function (total, product) {

            return total +
                (product.price * product.quantity);

        }, 0
    );

    return subtotal;

}


// ==========================================
// 17. CALCULATE DISCOUNT
// ==========================================

function calculateDiscount(subtotal) {

    if (appliedCoupon === "VIORA10") {

        return Math.round(
            subtotal * DISCOUNT_PERCENTAGE / 100
        );

    }

    return 0;

}


// ==========================================
// 18. CALCULATE SHIPPING
// ==========================================

function calculateShipping(subtotal) {

    if (cart.length === 0) {

        return 0;

    }

    if (subtotal >= FREE_SHIPPING_MINIMUM) {

        return 0;

    }

    return SHIPPING_CHARGE;

}


// ==========================================
// 19. CALCULATE FINAL TOTAL
// ==========================================

function calculateTotal() {

    const subtotal = calculateSubtotal();

    const discount = calculateDiscount(subtotal);

    const shipping = calculateShipping(subtotal);

    const total = subtotal - discount + shipping;


    // Update order summary

    subtotalElement.textContent =
        formatPrice(subtotal);

    discountElement.textContent =
        "-" + formatPrice(discount);

    shippingElement.textContent =
        shipping === 0
            ? "FREE"
            : formatPrice(shipping);

    finalTotal.textContent =
        formatPrice(total);


    // Shipping message

    if (cart.length === 0) {

        shippingMessage.textContent = "";

    } else if (subtotal >= FREE_SHIPPING_MINIMUM) {

        shippingMessage.textContent =
            "Congratulations! You qualify for free shipping.";

    } else {

        const remaining =
            FREE_SHIPPING_MINIMUM - subtotal;

        shippingMessage.textContent =
            `Add ${formatPrice(remaining)} more to get free shipping.`;

    }


    // Return order summary

    return {

        subtotal: subtotal,

        discount: discount,

        shipping: shipping,

        total: total

    };

}


// ==========================================
// 20. UPDATE COUPON INTERFACE
// ==========================================

function updateCouponUI() {

    if (appliedCoupon === "VIORA10") {

        couponInput.value = appliedCoupon;

        couponInput.disabled = true;

        applyCouponBtn.disabled = true;

        removeCouponBtn.hidden = false;

        couponMessage.textContent =
            "Coupon applied successfully!";

        couponMessage.className =
            "coupon-success";

    } else {

        couponInput.value = "";

        couponInput.disabled = false;

        applyCouponBtn.disabled = false;

        removeCouponBtn.hidden = true;

        couponMessage.textContent = "";

        couponMessage.className = "";

    }

}


// ==========================================
// 21. APPLY COUPON
// ==========================================

applyCouponBtn.addEventListener("click", function () {

    const coupon = couponInput.value
        .trim()
        .toUpperCase();


    // Check empty input

    if (coupon === "") {

        couponMessage.textContent =
            "Please enter a coupon code.";

        couponMessage.className =
            "coupon-error";

        return;

    }


    // Validate coupon

    if (coupon === "VIORA10") {

        appliedCoupon = coupon;

        localStorage.setItem(
            "coupon",
            appliedCoupon
        );

        updateCouponUI();

        calculateTotal();

        showToast("10% discount applied!");

    } else {

        couponMessage.textContent =
            "Invalid coupon code.";

        couponMessage.className =
            "coupon-error";

    }

});


// ==========================================
// 22. REMOVE COUPON
// ==========================================

removeCouponBtn.addEventListener("click", function () {

    appliedCoupon = "";

    localStorage.removeItem("coupon");

    updateCouponUI();

    calculateTotal();

    showToast("Coupon removed");

});


// ==========================================
// 23. PROCEED TO CHECKOUT
// ==========================================

checkoutBtn.addEventListener("click", function () {

    if (cart.length === 0) {

        showToast("Your cart is empty");

        return;

    }

    const orderSummary = calculateTotal();

    const checkoutData = {

        products: cart,

        coupon: appliedCoupon,

        subtotal: orderSummary.subtotal,

        discount: orderSummary.discount,

        shipping: orderSummary.shipping,

        total: orderSummary.total

    };


    // Save checkout information

    localStorage.setItem(
        "checkout",
        JSON.stringify(checkoutData)
    );


    // Navigate to checkout page

    window.location.href = "checkout.html";

});


// ==========================================
// 24. START APPLICATION
// ==========================================

updateCouponUI();

displayCart();
