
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
// 2. FORMAT PRICE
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
// 3. ESCAPE HTML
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
// 4. GET ORDER ID FROM URL
// ==========================================

const params = new URLSearchParams(
    window.location.search
);

const orderId = params.get("id");


// ==========================================
// 5. RETRIEVE ORDER HISTORY
// ==========================================

const orders = readStorage("orders");


// ==========================================
// 6. FIND SELECTED ORDER
// ==========================================

const order = orders.find(
    function (item) {

        return item.orderId === orderId;

    }
);


// ==========================================
// 7. SELECT HTML ELEMENTS
// ==========================================

const successCard = document.getElementById(
    "success-card"
);

const orderNotFound = document.getElementById(
    "order-not-found"
);


// ==========================================
// 8. UPDATE CART COUNT
// ==========================================

function updateCartCount() {

    const cart = readStorage("cart");

    const count = cart.reduce(
        function (total, product) {

            return total + product.quantity;

        }, 0
    );

    document.getElementById(
        "cart-count"
    ).textContent = count;

}


// ==========================================
// 9. DISPLAY ORDER CONFIRMATION
// ==========================================

function displayOrder() {

    updateCartCount();


    // Check order availability

    if (!order) {

        orderNotFound.hidden = false;

        successCard.hidden = true;

        return;

    }

    orderNotFound.hidden = true;

    successCard.hidden = false;


    // Customer Message

    document.getElementById(
        "success-message"
    ).textContent =
        `Thank you, ${order.customerName}!`;


    // Order ID

    document.getElementById(
        "order-id"
    ).textContent = order.orderId;


    // Order Date

    document.getElementById(
        "order-date"
    ).textContent = new Date(
        order.orderDate
    ).toLocaleString("en-IN");


    // Customer Name

    document.getElementById(
        "customer-name"
    ).textContent = order.customerName;


    // Delivery City

    document.getElementById(
        "delivery-city"
    ).textContent = order.deliveryCity;


    // Payment Method

    document.getElementById(
        "payment-method"
    ).textContent = order.paymentMethod;


    // Payment Status

    document.getElementById(
        "payment-status"
    ).textContent = order.paymentStatus;


    // Order Status

    document.getElementById(
        "order-status"
    ).textContent = order.orderStatus;


    // Subtotal

    document.getElementById(
        "order-subtotal"
    ).textContent = formatPrice(
        order.subtotal
    );


    // Discount

    document.getElementById(
        "order-discount"
    ).textContent = "-" + formatPrice(
        order.discount
    );


    // Shipping

    document.getElementById(
        "order-shipping"
    ).textContent = order.shipping === 0
        ? "FREE"
        : formatPrice(order.shipping);


    // Final Total

    document.getElementById(
        "order-total"
    ).textContent = formatPrice(
        order.total
    );


    // Display Ordered Products

    document.getElementById(
        "ordered-items"
    ).innerHTML = order.products.map(
        function (product) {

            return `

                <div class="checkout-product">

                    <div class="checkout-product-image">

                        <img
                            src="${escapeHTML(product.image)}"
                            alt="${escapeHTML(product.name)}">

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

                    <strong class="checkout-product-price">

                        ${formatPrice(
                            product.price *
                            product.quantity
                        )}

                    </strong>

                </div>

            `;

        }

    ).join("");

}


// ==========================================
// 10. PRINT ORDER CONFIRMATION
// ==========================================

document.getElementById("print-order-btn")
    .addEventListener("click", function () {

        window.print();

    });


// ==========================================
// 11. START APPLICATION
// ==========================================

displayOrder();
