
// ==========================================
// 1. READ LOCAL STORAGE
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
// 2. APPLICATION DATA
// ==========================================

let cart = readStorage("cart");

let appliedCoupon =
    localStorage.getItem("coupon") === "VIORA10"
        ? "VIORA10"
        : "";

const FREE_SHIPPING_MINIMUM = 1999;

const SHIPPING_CHARGE = 99;

const DISCOUNT_PERCENTAGE = 10;


// ==========================================
// 3. SELECT HTML ELEMENTS
// ==========================================

const checkoutForm = document.getElementById(
    "checkout-form"
);

const checkoutItems = document.getElementById(
    "checkout-items"
);

const checkoutLayout = document.getElementById(
    "checkout-layout"
);

const emptyCheckout = document.getElementById(
    "empty-checkout"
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

const placeOrderBtn = document.getElementById(
    "place-order-btn"
);

const orderError = document.getElementById(
    "order-error"
);


// ==========================================
// 4. FORMAT PRICE
// ==========================================

function formatPrice(price) {

    return "₹" + Number(price).toLocaleString(
        "en-IN",
        {
            maximumFractionDigits: 2
        }
    );

}


// ==========================================
// 5. ESCAPE HTML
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
// 6. GET INPUT VALUE
// ==========================================

function getValue(id) {

    return document.getElementById(id)
        .value
        .trim();

}


// ==========================================
// 7. UPDATE CART COUNT
// ==========================================

function updateCartCount() {

    const totalQuantity = cart.reduce(
        function (total, product) {

            return total + product.quantity;

        }, 0
    );

    document.getElementById(
        "cart-count"
    ).textContent = totalQuantity;

    document.getElementById(
        "summary-item-count"
    ).textContent =
        `${totalQuantity} item(s) in your order`;

}


// ==========================================
// 8. DISPLAY CHECKOUT PRODUCTS
// ==========================================

function displayCheckout() {

    updateCartCount();


    // Check empty cart

    if (cart.length === 0) {

        checkoutLayout.hidden = true;

        emptyCheckout.hidden = false;

        checkoutItems.innerHTML = "";

        return;

    }

    checkoutLayout.hidden = false;

    emptyCheckout.hidden = true;


    // Generate product cards

    checkoutItems.innerHTML = cart.map(
        function (product) {

            const itemTotal =
                product.price * product.quantity;

            return `

                <div class="checkout-product">

                    <div class="checkout-product-image">

                        <img
                            src="${escapeHTML(product.image)}"
                            alt="${escapeHTML(product.name)}">

                        <span class="product-quantity">

                            ${product.quantity}

                        </span>

                    </div>

                    <div class="checkout-product-info">

                        <h3>

                            ${escapeHTML(product.name)}

                        </h3>

                        <p>

                            ${formatPrice(product.price)}
                            × ${product.quantity}

                        </p>

                    </div>

                    <span class="checkout-product-price">

                        ${formatPrice(itemTotal)}

                    </span>

                </div>

            `;

        }

    ).join("");

    calculateTotal();

}


// ==========================================
// 9. CALCULATE SUBTOTAL
// ==========================================

function calculateSubtotal() {

    return cart.reduce(
        function (total, product) {

            return total +
                product.price * product.quantity;

        }, 0
    );

}


// ==========================================
// 10. CALCULATE DISCOUNT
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
// 11. CALCULATE SHIPPING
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
// 12. CALCULATE FINAL TOTAL
// ==========================================

function calculateTotal() {

    const subtotal = calculateSubtotal();

    const discount = calculateDiscount(subtotal);

    const shipping = calculateShipping(subtotal);

    const total = subtotal - discount + shipping;


    // Update HTML

    document.getElementById(
        "subtotal"
    ).textContent = formatPrice(subtotal);

    document.getElementById(
        "discount"
    ).textContent = "-" + formatPrice(discount);

    document.getElementById(
        "shipping"
    ).textContent = shipping === 0
        ? "FREE"
        : formatPrice(shipping);

    document.getElementById(
        "final-total"
    ).textContent = formatPrice(total);


    // Return calculated values

    return {

        subtotal: subtotal,

        discount: discount,

        shipping: shipping,

        total: total

    };

}


// ==========================================
// 13. UPDATE COUPON UI
// ==========================================

function updateCouponUI() {

    if (appliedCoupon === "VIORA10") {

        couponInput.value = appliedCoupon;

        couponInput.disabled = true;

        applyCouponBtn.disabled = true;

        removeCouponBtn.hidden = false;

        couponMessage.textContent =
            "10% discount applied successfully!";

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
// 14. APPLY COUPON
// ==========================================

applyCouponBtn.addEventListener("click", function () {

    const coupon = couponInput.value
        .trim()
        .toUpperCase();

    if (coupon === "") {

        couponMessage.textContent =
            "Please enter a coupon code.";

        couponMessage.className =
            "coupon-error";

        return;

    }

    if (coupon === "VIORA10") {

        appliedCoupon = coupon;

        localStorage.setItem(
            "coupon",
            appliedCoupon
        );

        updateCouponUI();

        calculateTotal();

    } else {

        couponMessage.textContent =
            "Invalid coupon code.";

        couponMessage.className =
            "coupon-error";

    }

});


// ==========================================
// 15. REMOVE COUPON
// ==========================================

removeCouponBtn.addEventListener(
    "click",
    function () {

        appliedCoupon = "";

        localStorage.removeItem("coupon");

        updateCouponUI();

        calculateTotal();

    }
);


// ==========================================
// 16. DISPLAY VALIDATION ERROR
// ==========================================

function showError(id, message) {

    const input = document.getElementById(id);

    const error = document.getElementById(
        id + "-error"
    );

    input.classList.add("invalid");

    input.classList.remove("valid");

    input.setAttribute("aria-invalid", "true");

    input.setAttribute(
        "aria-describedby",
        id + "-error"
    );

    error.textContent = message;

}


// ==========================================
// 17. DISPLAY VALID INPUT
// ==========================================

function showSuccess(id) {

    const input = document.getElementById(id);

    const error = document.getElementById(
        id + "-error"
    );

    input.classList.remove("invalid");

    input.classList.add("valid");

    input.setAttribute("aria-invalid", "false");

    error.textContent = "";

}


// ==========================================
// 18. VALIDATE REQUIRED FIELD
// ==========================================

function validateRequired(id, message) {

    const value = getValue(id);

    if (value === "") {

        showError(id, message);

        return false;

    }

    showSuccess(id);

    return true;

}


// ==========================================
// 19. VALIDATE EMAIL
// ==========================================

function validateEmail() {

    const email = getValue("email");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError(
            "email",
            "Email address is required."
        );

        return false;

    }

    if (!emailPattern.test(email)) {

        showError(
            "email",
            "Enter a valid email address."
        );

        return false;

    }

    showSuccess("email");

    return true;

}


// ==========================================
// 20. VALIDATE MOBILE NUMBER
// ==========================================

function validatePhone() {

    const phone = getValue("phone");

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

        showError(
            "phone",
            "Enter a valid 10-digit Indian mobile number."
        );

        return false;

    }

    showSuccess("phone");

    return true;

}


// ==========================================
// 21. VALIDATE PIN CODE
// ==========================================

function validatePincode() {

    const pincode = getValue("pincode");

    const pincodePattern = /^[1-9]\d{5}$/;

    if (!pincodePattern.test(pincode)) {

        showError(
            "pincode",
            "Enter a valid 6-digit PIN code."
        );

        return false;

    }

    showSuccess("pincode");

    return true;

}


// ==========================================
// 22. VALIDATE TERMS
// ==========================================

function validateTerms() {

    const terms = document.getElementById(
        "terms"
    );

    if (!terms.checked) {

        showError(
            "terms",
            "Please confirm your delivery information."
        );

        return false;

    }

    showSuccess("terms");

    return true;

}


// ==========================================
// 23. VALIDATE COMPLETE FORM
// ==========================================

function validateForm() {

    const validations = [

        validateRequired(
            "first-name",
            "First name is required."
        ),

        validateRequired(
            "last-name",
            "Last name is required."
        ),

        validateEmail(),

        validatePhone(),

        validateRequired(
            "address",
            "Shipping address is required."
        ),

        validateRequired(
            "city",
            "City is required."
        ),

        validateRequired(
            "district",
            "District is required."
        ),

        validateRequired(
            "state",
            "Please select your state."
        ),

        validatePincode(),

        validateTerms()

    ];


    // Check whether all validations are true

    return validations.every(
        function (result) {

            return result === true;

        }
    );

}


// ==========================================
// 24. LIVE VALIDATION
// ==========================================

document.getElementById("email")
    .addEventListener("blur", validateEmail);

document.getElementById("phone")
    .addEventListener("blur", validatePhone);

document.getElementById("pincode")
    .addEventListener("blur", validatePincode);

document.getElementById("terms")
    .addEventListener("change", validateTerms);


// ==========================================
// 25. REMOVE NON-NUMERIC CHARACTERS
// ==========================================

document.getElementById("phone")
    .addEventListener("input", function () {

        this.value = this.value
            .replace(/\D/g, "")
            .slice(0, 10);

    });

document.getElementById("pincode")
    .addEventListener("input", function () {

        this.value = this.value
            .replace(/\D/g, "")
            .slice(0, 6);

    });


// ==========================================
// 26. GENERATE UNIQUE ORDER ID
// ==========================================

function generateOrderId() {

    return "VIORA-" + crypto.randomUUID();

}


// ==========================================
// 27. GET SELECTED PAYMENT METHOD
// ==========================================

function getPaymentMethod() {

    const selectedPayment =
        document.querySelector(
            'input[name="payment"]:checked'
        );

    return selectedPayment
        ? selectedPayment.value
        : "";

}


// ==========================================
// 28. COLLECT CUSTOMER DETAILS
// ==========================================

function getCustomerDetails() {

    return {

        firstName: getValue("first-name"),

        lastName: getValue("last-name"),

        email: getValue("email"),

        phone: getValue("phone")

    };

}


// ==========================================
// 29. COLLECT SHIPPING ADDRESS
// ==========================================

function getShippingAddress() {

    return {

        address: getValue("address"),

        landmark: getValue("landmark"),

        city: getValue("city"),

        district: getValue("district"),

        state: getValue("state"),

        pincode: getValue("pincode"),

        country: getValue("country")

    };

}


// ==========================================
// 30. SAVE ORDER HISTORY
// ==========================================

function saveOrder(order) {

    const orders = readStorage("orders");

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    localStorage.setItem(
        "latestOrderId",
        order.orderId
    );

}


// ==========================================
// 31. CLEAR CART AFTER ORDER
// ==========================================

function clearCheckoutData() {

    localStorage.removeItem("cart");

    localStorage.removeItem("coupon");

    localStorage.removeItem("checkout");

}


// ==========================================
// 32. PLACE ORDER
// ==========================================

checkoutForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        orderError.textContent = "";


        // Retrieve latest cart and coupon

        cart = readStorage("cart");

        appliedCoupon =
            localStorage.getItem("coupon") === "VIORA10"
                ? "VIORA10"
                : "";

        displayCheckout();

        updateCouponUI();


        // Check empty cart

        if (cart.length === 0) {

            return;

        }


        // Validate complete form

        if (!validateForm()) {

            const firstInvalidField =
                checkoutForm.querySelector(
                    ".invalid"
                );

            if (firstInvalidField) {

                firstInvalidField.focus();

            }

            return;

        }


        // Check payment method

        const paymentMethod = getPaymentMethod();

        if (!paymentMethod) {

            orderError.textContent =
                "Please select a payment method.";

            return;

        }


        // Prevent repeated clicks

        placeOrderBtn.disabled = true;

        placeOrderBtn.textContent =
            "Processing Order...";


        try {

            // Calculate latest order summary

            const summary = calculateTotal();


            // Collect customer information

            const customer = getCustomerDetails();

            const shippingAddress =
                getShippingAddress();


            // Create demonstration order object

            const order = {

                orderId: generateOrderId(),

                orderDate: new Date().toISOString(),

                customerName:
                    customer.firstName + " " +
                    customer.lastName,

                deliveryCity: shippingAddress.city,

                products: cart,

                paymentMethod: paymentMethod,

                paymentStatus:
                    paymentMethod === "Cash on Delivery"
                        ? "Pending - Demo COD"
                        : "Simulated Payment",

                coupon: appliedCoupon,

                subtotal: summary.subtotal,

                discount: summary.discount,

                shipping: summary.shipping,

                total: summary.total,

                orderStatus: "Demo Order Confirmed"

            };


            // Save order history

            saveOrder(order);


            // Clear shopping cart

            clearCheckoutData();


            // Navigate to confirmation page

            window.location.href =
                "order-success.html?id=" +
                encodeURIComponent(order.orderId);

        } catch (error) {

            console.error(error);

            orderError.textContent =
                "Unable to complete the demo order. " +
                "Please check your saved orders before retrying.";

            placeOrderBtn.disabled = false;

            placeOrderBtn.textContent =
                "Place Order";

        }

    }
);


// ==========================================
// 33. SYNCHRONIZE BROWSER TABS
// ==========================================

window.addEventListener("storage", function (event) {

    if (
        event.key === "cart" ||
        event.key === "coupon" ||
        event.key === null
    ) {

        cart = readStorage("cart");

        appliedCoupon =
            localStorage.getItem("coupon") === "VIORA10"
                ? "VIORA10"
                : "";

        updateCouponUI();

        displayCheckout();

    }

});


// ==========================================
// 34. START APPLICATION
// ==========================================

updateCouponUI();

displayCheckout();
