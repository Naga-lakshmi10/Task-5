// --- PRODUCT CARD COMPONENT ---

export function createProductCard(product) {
    const badgeHTML = product.badge 
        ? `<div class="product-card-badge">${product.badge}</div>` 
        : '';

    return `
        <article class="product-card" data-id="${product.id}">
            ${badgeHTML}
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">
                    <a href="#/product/${product.id}">${product.title}</a>
                </h3>
                <div class="product-meta">
                    <span class="product-price">$${product.price}</span>
                    <button class="add-cart-btn" data-product-id="${product.id}" aria-label="Add ${product.title} to cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </article>
    `;
}
