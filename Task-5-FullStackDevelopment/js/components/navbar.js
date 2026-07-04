// --- NAVBAR COMPONENT ---
import store from '../store.js';

export function renderNavbar(parentElement) {
    const navHTML = `
        <div class="nav-container">
            <a href="#/" class="logo">
                AURA<span>TECH</span>
            </a>
            <nav class="nav-links">
                <a href="#/" id="nav-link-all">Catalog</a>
                <a href="#/?category=wearables" id="nav-link-wearables">Wearables</a>
                <a href="#/?category=audio" id="nav-link-audio">Audio</a>
                <a href="#/?category=home" id="nav-link-home">Smart Home</a>
                <a href="#/?category=workspace" id="nav-link-workspace">Workspace</a>
                <a href="#/?category=vision" id="nav-link-vision">Vision</a>
            </nav>
            <div class="nav-actions">
                <button class="cart-btn" id="open-cart-btn" aria-label="Open Shopping Cart">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <span class="cart-count" id="nav-cart-count">0</span>
                </button>
            </div>
        </div>
    `;

    parentElement.innerHTML = navHTML;

    // Manage Cart Count Badge
    const cartCountEl = parentElement.querySelector('#nav-cart-count');
    
    // Subscribe to store updates to keep cart counter live
    store.subscribe(() => {
        const count = store.getCartCount();
        cartCountEl.textContent = count;
        
        // Add animation on update
        cartCountEl.classList.remove('pulse-animation');
        void cartCountEl.offsetWidth; // Trigger reflow to restart animation
        cartCountEl.classList.add('pulse-animation');
    });

    // Handle Active Nav Links based on hash
    const updateActiveLinks = () => {
        const hash = window.location.hash || '#/';
        const links = parentElement.querySelectorAll('.nav-links a');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (hash === href) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };

    window.addEventListener('hashchange', updateActiveLinks);
    // Initial active update
    updateActiveLinks();

    // Scroll styling effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            parentElement.classList.add('scrolled');
        } else {
            parentElement.classList.remove('scrolled');
        }
    });
}
