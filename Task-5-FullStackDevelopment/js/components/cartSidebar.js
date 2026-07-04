// --- CART SIDEBAR DRAWER COMPONENT ---
import store from '../store.js';
import { openCheckoutModal } from './checkoutModal.js';

export function initCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const openBtn = document.getElementById('open-cart-btn');

    if (!sidebar || !overlay) return;

    // Helper functions to toggle drawer
    const openCart = () => {
        sidebar.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeCart = () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    // Attach Toggle triggers
    if (openBtn) openBtn.addEventListener('click', openCart);
    overlay.addEventListener('click', closeCart);

    // Global listener to programmatically trigger cart opening
    window.addEventListener('open-cart', openCart);

    // Render logic
    const renderCartContents = (items) => {
        if (items.length === 0) {
            sidebar.innerHTML = `
                <div class="cart-header">
                    <h2>Your Bag</h2>
                    <button class="cart-close-btn" id="close-cart-btn">&times;</button>
                </div>
                <div class="cart-items">
                    <div class="empty-cart-state">
                        <i class="fa-solid fa-bag-shopping"></i>
                        <p>Your bag is currently empty.</p>
                        <a href="#/" class="btn btn-secondary" style="margin-top: 10px;" id="cart-start-shopping">Start Shopping</a>
                    </div>
                </div>
            `;
        } else {
            const itemsHTML = items.map(item => `
                <div class="cart-item">
                    <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h3 class="cart-item-title">${item.product.title}</h3>
                        <span class="cart-item-price">$${item.product.price}</span>
                        <div class="cart-item-qty">
                            <button class="qty-btn dec-qty-btn" data-id="${item.product.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn inc-qty-btn" data-id="${item.product.id}">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.product.id}" aria-label="Remove item">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `).join('');

            const total = store.getCartTotal();

            sidebar.innerHTML = `
                <div class="cart-header">
                    <h2>Your Bag</h2>
                    <button class="cart-close-btn" id="close-cart-btn">&times;</button>
                </div>
                <div class="cart-items">
                    ${itemsHTML}
                </div>
                <div class="cart-footer">
                    <div class="cart-total-row">
                        <span class="cart-total-label">Subtotal</span>
                        <span class="cart-total-val">$${total}</span>
                    </div>
                    <button class="btn btn-primary checkout-btn" id="checkout-trigger-btn">
                        Proceed to Checkout
                    </button>
                </div>
            `;
        }

        // Attach buttons after render
        const closeBtn = sidebar.querySelector('#close-cart-btn');
        if (closeBtn) closeBtn.addEventListener('click', closeCart);

        const startShopping = sidebar.querySelector('#cart-start-shopping');
        if (startShopping) startShopping.addEventListener('click', closeCart);

        // Quantity controls
        sidebar.querySelectorAll('.inc-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const currentItem = store.cart.find(i => i.product.id === id);
                if (currentItem) store.updateQuantity(id, currentItem.quantity + 1);
            });
        });

        sidebar.querySelectorAll('.dec-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const currentItem = store.cart.find(i => i.product.id === id);
                if (currentItem) store.updateQuantity(id, currentItem.quantity - 1);
            });
        });

        sidebar.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                store.removeFromCart(btn.dataset.id);
            });
        });

        // Checkout Button trigger
        const checkoutBtn = sidebar.querySelector('#checkout-trigger-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                closeCart();
                openCheckoutModal();
            });
        }
    };

    // Keep it synchronized
    store.subscribe(renderCartContents);
}
export default initCartSidebar;
