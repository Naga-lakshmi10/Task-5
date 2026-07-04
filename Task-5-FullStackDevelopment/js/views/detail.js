// --- PRODUCT DETAIL VIEW RENDERER ---
import { PRODUCTS, store } from '../store.js';

export function renderDetail(parentElement, params = {}) {
    const productId = params.id;
    const product = PRODUCTS.find(p => p.id === productId);

    if (!product) {
        parentElement.innerHTML = `
            <div class="loader-container">
                <div style="text-align: center;">
                    <h2>Product Not Found</h2>
                    <p style="color: var(--text-muted); margin-top: 10px;">The product you are looking for does not exist or has been removed.</p>
                    <a href="#/" class="btn btn-primary" style="margin-top: 24px;">Back to Catalog</a>
                </div>
            </div>
        `;
        return;
    }

    const specsHTML = Object.entries(product.specs || {}).map(([key, val]) => `
        <div class="spec-row">
            <span class="spec-label">${key}</span>
            <span class="spec-val">${val}</span>
        </div>
    `).join('');

    const detailHTML = `
        <div class="detail-container">
            <div class="detail-gallery">
                <img src="${product.image}" alt="${product.title}" class="detail-img">
            </div>
            <div class="detail-info">
                <a href="#/" class="back-link" style="color: var(--text-muted); margin-bottom: 20px; display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-arrow-left-long"></i> Back to Catalog
                </a>
                <span class="detail-category">${product.category}</span>
                <h1 class="detail-title">${product.title}</h1>
                <div class="detail-price">$${product.price}</div>
                <p class="detail-desc">${product.description}</p>
                
                <div class="detail-specs">
                    <h4>Technical Specifications</h4>
                    ${specsHTML}
                </div>

                <div class="detail-actions">
                    <button class="btn btn-primary" id="detail-add-cart-btn" style="flex-grow: 1;">
                        Add to Bag <i class="fa-solid fa-bag-shopping"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    parentElement.innerHTML = detailHTML;

    // Attach Add to Cart action
    const addBtn = parentElement.querySelector('#detail-add-cart-btn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            store.addToCart(product.id);
            // Open the shopping sidebar
            window.dispatchEvent(new CustomEvent('open-cart'));
        });
    }
}
export default renderDetail;
