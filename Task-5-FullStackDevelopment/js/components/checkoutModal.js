// --- CHECKOUT MODAL COMPONENT ---
import store from '../store.js';
import { showToast } from './toasts.js';

export function openCheckoutModal() {
    // Prevent duplicate modals
    let modal = document.getElementById('checkout-modal');
    if (modal) modal.remove();

    const items = store.cart;
    if (items.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    const subtotal = store.getCartTotal();
    const shipping = subtotal > 500 ? 0 : 25;
    const tax = Math.round(subtotal * 0.08);
    const total = subtotal + shipping + tax;

    modal = document.createElement('div');
    modal.id = 'checkout-modal';
    modal.className = 'checkout-modal-overlay';

    modal.innerHTML = `
        <button class="checkout-close-btn" id="close-checkout-modal" type="button" aria-label="Close Checkout">&times;</button>
        <div class="checkout-modal-card">
            <div class="checkout-modal-grid">
                <!-- Left: Form -->
                <div class="checkout-form-container" id="checkout-step-container">
                    <h2>Secure Checkout</h2>
                    <p class="checkout-subtitle">Complete your transaction securely.</p>
                    
                    <form id="checkout-form">
                        <h3 class="form-section-title">Shipping Details</h3>
                        <div class="form-row">
                            <div class="form-field">
                                <label for="co-name">Full Name</label>
                                <input type="text" id="co-name" required placeholder="John Doe">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-field">
                                <label for="co-email">Email Address</label>
                                <input type="email" id="co-email" required placeholder="john@example.com">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-field" style="flex: 2;">
                                <label for="co-address">Address</label>
                                <input type="text" id="co-address" required placeholder="123 Aura Ave">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-field">
                                <label for="co-city">City</label>
                                <input type="text" id="co-city" required placeholder="Neo City">
                            </div>
                            <div class="form-field">
                                <label for="co-zip">ZIP / Postal Code</label>
                                <input type="text" id="co-zip" required placeholder="90210">
                            </div>
                        </div>

                        <h3 class="form-section-title" style="margin-top: 24px;">Payment Credentials</h3>
                        <div class="form-row">
                            <div class="form-field">
                                <label for="co-card">Card Number</label>
                                <div class="input-icon-wrap">
                                    <i class="fa-solid fa-credit-card input-inner-icon"></i>
                                    <input type="text" id="co-card" required placeholder="4111 2222 3333 4444" pattern="[0-9\\s]{13,19}">
                                </div>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-field">
                                <label for="co-exp">Expiry Date</label>
                                <input type="text" id="co-exp" required placeholder="MM/YY" pattern="(0[1-9]|1[0-2])\\/[0-9]{2}">
                            </div>
                            <div class="form-field">
                                <label for="co-cvv">CVV</label>
                                <input type="password" id="co-cvv" required placeholder="•••" pattern="[0-9]{3,4}">
                            </div>
                        </div>

                        <button type="submit" class="btn btn-primary checkout-submit-btn">
                            Authorize Payment ($${total})
                        </button>
                    </form>
                </div>

                <!-- Right: Summary -->
                <div class="checkout-summary-container">
                    <h3>Order Details</h3>
                    <div class="checkout-summary-items">
                        ${items.map(item => `
                            <div class="co-summary-item">
                                <span class="co-item-qty">${item.quantity}x</span>
                                <span class="co-item-title">${item.product.title}</span>
                                <span class="co-item-price">$${item.product.price * item.quantity}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="co-summary-calculations">
                        <div class="co-calc-row">
                            <span>Subtotal</span>
                            <span>$${subtotal}</span>
                        </div>
                        <div class="co-calc-row">
                            <span>Shipping</span>
                            <span>${shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                        </div>
                        <div class="co-calc-row">
                            <span>Estimated Tax</span>
                            <span>$${tax}</span>
                        </div>
                        <div class="co-calc-row co-calc-total">
                            <span>Total Due</span>
                            <span>$${total}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Wire close triggers
    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    };

    modal.querySelector('#close-checkout-modal').addEventListener('click', closeModal);
    
    // Close on overlay backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Form submission processing
    const form = modal.querySelector('#checkout-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show Processing Screen
        const container = modal.querySelector('#checkout-step-container');
        container.innerHTML = `
            <div class="co-processing-state">
                <div class="loader"></div>
                <h3>Verifying Transaction</h3>
                <p>Establishing encrypted pipeline and authorizing credits...</p>
            </div>
        `;

        // Simulate payment gateway verify latency
        setTimeout(() => {
            const orderId = 'AURA-' + Math.floor(100000 + Math.random() * 900000);
            store.clearCart(); // Clean cart state

            container.innerHTML = `
                <div class="co-success-state">
                    <div class="co-success-icon"><i class="fa-solid fa-circle-check"></i></div>
                    <h3>Order Authorized</h3>
                    <p class="co-order-confirm">Transaction processed successfully.</p>
                    
                    <div class="co-receipt-box">
                        <div class="co-receipt-row">
                            <span>Reference Code</span>
                            <strong>${orderId}</strong>
                        </div>
                        <div class="co-receipt-row">
                            <span>Delivery Status</span>
                            <strong>Preparing for dispatch</strong>
                        </div>
                    </div>

                    <button class="btn btn-primary" id="co-done-btn" style="width: 100%; margin-top: 20px;">
                        Return to Catalog
                    </button>
                </div>
            `;

            container.querySelector('#co-done-btn').addEventListener('click', () => {
                closeModal();
            });

            showToast('Order completed successfully!');
        }, 2200);
    });

    // Animate open
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}
export default openCheckoutModal;
