
// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = "https://dummyjson.com";


// Demo USD to INR conversion rate
// This is not a live exchange rate.

const USD_TO_INR = 85;


// ==========================================
// FETCH ALL PRODUCTS
// ==========================================

async function getProducts() {

    const response = await fetch(
        `${API_URL}/products?limit=0`
    );

    if (!response.ok) {

        throw new Error("Failed to fetch products");

    }

    const data = await response.json();

    return data.products;

}


// ==========================================
// FETCH ALL CATEGORIES
// ==========================================

async function getCategories() {

    const response = await fetch(
        `${API_URL}/products/categories`
    );

    if (!response.ok) {

        throw new Error("Failed to fetch categories");

    }

    const data = await response.json();

    return data;

}


// ==========================================
// FETCH SINGLE PRODUCT
// ==========================================

async function getProductById(id) {

    const response = await fetch(
        `${API_URL}/products/${id}`
    );

    if (!response.ok) {

        throw new Error("Product not found");

    }

    return await response.json();

}


// ==========================================
// CONVERT API PRODUCT DATA
// ==========================================

function normalizeProduct(product) {

    const originalPrice = Math.round(
        product.price * USD_TO_INR
    );

    const discountedPrice = Math.round(
        originalPrice *
        (1 - product.discountPercentage / 100)
    );

    return {

        id: product.id,

        name: product.title,

        category: product.category,

        description: product.description,

        price: discountedPrice,

        oldPrice: originalPrice,

        rating: product.rating,

        stock: product.stock,

        discount: product.discountPercentage,

        image: product.thumbnail,

        images: product.images

    };

}
