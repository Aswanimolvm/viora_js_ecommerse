
const Viora = {

    // =====================================
    // 1. LOCAL STORAGE - GET DATA
    // =====================================

    getStorage(key, defaultValue = null) {

        try {

            const data = localStorage.getItem(key);

            if (data === null) {

                return defaultValue;

            }

            return JSON.parse(data);

        } catch (error) {

            console.error("Storage read error:", error);

            return defaultValue;

        }

    },


    // =====================================
    // 2. LOCAL STORAGE - SAVE DATA
    // =====================================

    setStorage(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {

            console.error("Storage save error:", error);

            return false;

        }

    },


    // =====================================
    // 3. LOCAL STORAGE - REMOVE DATA
    // =====================================

    removeStorage(key) {

        try {

            localStorage.removeItem(key);

            return true;

        } catch (error) {

            console.error("Storage remove error:", error);

            return false;

        }

    },


    // =====================================
    // 4. FORMAT PRICE
    // =====================================

    formatPrice(price) {

        return "₹" + Number(price).toLocaleString(
            "en-IN",
            {
                maximumFractionDigits: 2
            }
        );

    },


    // =====================================
    // 5. APPLY THEME
    // =====================================

    applyTheme(theme) {

        const selectedTheme =
            theme === "dark" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        const themeButton =
            document.getElementById("theme-toggle");

        if (themeButton) {

            if (selectedTheme === "dark") {

                themeButton.innerHTML =
                    '<i class="bi bi-sun"></i>';

                themeButton.setAttribute(
                    "aria-label",
                    "Switch to light mode"
                );

            } else {

                themeButton.innerHTML =
                    '<i class="bi bi-moon-stars"></i>';

                themeButton.setAttribute(
                    "aria-label",
                    "Switch to dark mode"
                );

            }

            themeButton.setAttribute(
                "aria-pressed",
                String(selectedTheme === "dark")
            );

        }

    },


    // =====================================
    // 6. INITIALIZE THEME
    // =====================================

    initializeTheme() {

        const savedTheme = this.getStorage(
            "theme",
            null
        );

        const systemPrefersDark =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;

        const theme =
            savedTheme === "dark" ||
            savedTheme === "light"
                ? savedTheme
                : systemPrefersDark
                    ? "dark"
                    : "light";

        this.applyTheme(theme);

        const themeButton =
            document.getElementById("theme-toggle");

        if (!themeButton) {

            return;

        }

        themeButton.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute(
                    "data-theme"
                );

            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";

            this.applyTheme(newTheme);

            const saved = this.setStorage(
                "theme",
                newTheme
            );

            if (saved) {

                this.showToast(
                    newTheme === "dark"
                        ? "Dark mode enabled"
                        : "Light mode enabled",
                    "info"
                );

            } else {

                this.showToast(
                    "Theme changed but could not be saved.",
                    "warning"
                );

            }

        });

    },


    // =====================================
    // 7. CREATE TOAST CONTAINER
    // =====================================

    initializeToast() {

        if (
            document.getElementById(
                "global-toast-container"
            )
        ) {

            return;

        }

        const container =
            document.createElement("div");

        container.id = "global-toast-container";

        container.className =
            "global-toast-container";

        container.setAttribute(
            "aria-live",
            "polite"
        );

        document.body.appendChild(container);

    },


    // =====================================
    // 8. DISPLAY TOAST NOTIFICATION
    // =====================================

    showToast(message, type = "success") {

        this.initializeToast();

        const container =
            document.getElementById(
                "global-toast-container"
            );

        const toastTypes = {

            success: {

                title: "Success",

                icon: "bi-check-circle-fill"

            },

            error: {

                title: "Error",

                icon: "bi-x-circle-fill"

            },

            warning: {

                title: "Warning",

                icon: "bi-exclamation-triangle-fill"

            },

            info: {

                title: "Information",

                icon: "bi-info-circle-fill"

            }

        };

        const selectedType =
            Object.hasOwn(toastTypes, type)
                ? type
                : "info";

        const toastData = toastTypes[selectedType];

        const toast = document.createElement("div");

        toast.className =
            `global-toast ${selectedType}`;

        toast.innerHTML = `

            <i class="bi ${toastData.icon} toast-icon"
               aria-hidden="true"></i>

            <div class="toast-content">

                <strong>${toastData.title}</strong>

                <p class="toast-text"></p>

            </div>

            <button type="button"
                    class="toast-close"
                    aria-label="Close notification">

                <i class="bi bi-x-lg"></i>

            </button>

            <div class="toast-progress"></div>

        `;

        // Use textContent for dynamic messages

        toast.querySelector(
            ".toast-text"
        ).textContent = message;

        container.appendChild(toast);

        // Limit the number of visible notifications

        while (container.children.length > 4) {

            container.firstElementChild.remove();

        }

        // Automatically remove after 3 seconds

        const timer = setTimeout(() => {

            toast.remove();

        }, 3000);

        // Close button

        toast.querySelector(".toast-close")
            .addEventListener("click", () => {

                clearTimeout(timer);

                toast.remove();

            });

    },


    // =====================================
    // 9. SHOW LOADING SPINNER
    // =====================================

    showLoading(containerId, message = "Loading...") {

        const container =
            document.getElementById(containerId);

        if (!container) {

            return;

        }

        container.hidden = false;

        container.setAttribute("aria-busy", "true");

        container.innerHTML = `

            <div class="global-loading"
                 role="status">

                <div class="global-spinner"
                     aria-hidden="true"></div>

                <p class="loading-text"></p>

            </div>

        `;

        container.querySelector(
            ".loading-text"
        ).textContent = message;

    },


    // =====================================
    // 10. HIDE LOADING SPINNER
    // =====================================

    hideLoading(containerId) {

        const container =
            document.getElementById(containerId);

        if (!container) {

            return;

        }

        container.hidden = true;

        container.setAttribute("aria-busy", "false");

        container.innerHTML = "";

    },


    // =====================================
    // 11. SHOW SKELETON PRODUCTS
    // =====================================

    showSkeleton(containerId, count = 6) {

        const container =
            document.getElementById(containerId);

        if (!container) {

            return;

        }

        container.hidden = false;

        container.setAttribute("aria-busy", "true");

        const skeletonCard = `

            <div class="skeleton-card"
                 aria-hidden="true">

                <div class="skeleton skeleton-image">

                </div>

                <div class="skeleton-content">

                    <div class="skeleton skeleton-text
                                skeleton-short"></div>

                    <div class="skeleton skeleton-text
                                skeleton-long"></div>

                    <div class="skeleton skeleton-text
                                skeleton-medium"></div>

                    <div class="skeleton skeleton-button">

                    </div>

                </div>

            </div>

        `;

        container.innerHTML = skeletonCard.repeat(count);

    },


    // =====================================
    // 12. DISPLAY ERROR MESSAGE
    // =====================================

    showError(containerId, message, retryFunction) {

        const container =
            document.getElementById(containerId);

        if (!container) {

            return;

        }

        container.hidden = false;

        container.setAttribute("aria-busy", "false");

        container.innerHTML = `

            <div class="global-error" role="alert">

                <i class="bi bi-exclamation-circle"></i>

                <h3>Something went wrong</h3>

                <p class="global-error-message"></p>

                <button type="button"
                        class="retry-button">

                    <i class="bi bi-arrow-clockwise"></i>

                    Try Again

                </button>

            </div>

        `;

        container.querySelector(
            ".global-error-message"
        ).textContent = message;

        const retryButton =
            container.querySelector(".retry-button");

        if (typeof retryFunction === "function") {

            retryButton.addEventListener(
                "click",
                retryFunction
            );

        } else {

            retryButton.hidden = true;

        }

    },


    // =====================================
    // 13. UPDATE CART COUNT
    // =====================================

    updateCartCount() {

        const storedCart = this.getStorage(
            "cart",
            []
        );

        const cart = Array.isArray(storedCart)
            ? storedCart
            : [];

        const totalQuantity = cart.reduce(
            (total, product) => {

                return total +
                    (Number(product.quantity) || 0);

            },
            0
        );

        const cartCount =
            document.getElementById("cart-count");

        if (cartCount) {

            cartCount.textContent = totalQuantity;

        }

    },


    // =====================================
    // 14. BACK TO TOP BUTTON
    // =====================================

    initializeBackToTop() {

        if (document.getElementById("back-to-top")) {

            return;

        }

        const button = document.createElement("button");

        button.id = "back-to-top";

        button.type = "button";

        button.className = "back-to-top";

        button.setAttribute(
            "aria-label",
            "Back to top"
        );

        button.innerHTML =
            '<i class="bi bi-arrow-up"></i>';

        document.body.appendChild(button);

        const updateVisibility = () => {

            button.classList.toggle(
                "visible",
                window.scrollY > 300
            );

        };

        window.addEventListener(
            "scroll",
            updateVisibility,
            { passive: true }
        );

        updateVisibility();

        button.addEventListener("click", () => {

            const reducedMotion =
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

            window.scrollTo({

                top: 0,

                behavior: reducedMotion
                    ? "instant"
                    : "smooth"

            });

        });

    },


    // =====================================
    // 15. NETWORK STATUS
    // =====================================

    initializeNetworkStatus() {

        window.addEventListener("offline", () => {

            this.showToast(
                "You appear to be offline.",
                "warning"
            );

        });

        window.addEventListener("online", () => {

            this.showToast(
                "Network connection restored.",
                "info"
            );

        });

    },


    // =====================================
    // 16. SYNCHRONIZE BROWSER TABS
    // =====================================

    initializeStorageSync() {

        window.addEventListener("storage", (event) => {

            if (
                event.key === "cart" ||
                event.key === null
            ) {

                this.updateCartCount();

            }

            if (
                event.key === "theme" ||
                event.key === null
            ) {

                const theme = this.getStorage(
                    "theme",
                    window.matchMedia(
                        "(prefers-color-scheme: dark)"
                    ).matches
                        ? "dark"
                        : "light"
                );

                this.applyTheme(theme);

            }

        });

    },


    // =====================================
    // 17. INITIALIZE GLOBAL FEATURES
    // =====================================

    initialize() {

        this.initializeToast();

        this.initializeTheme();

        this.updateCartCount();

        this.initializeBackToTop();

        this.initializeNetworkStatus();

        this.initializeStorageSync();

    }

};


// =========================================
// START GLOBAL APPLICATION
// =========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        () => Viora.initialize()
    );

} else {

    Viora.initialize();

}
