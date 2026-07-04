// --- HOME VIEW RENDERER ---
import { renderHero } from '../components/hero.js';
import { createProductCard } from '../components/productCard.js';
import { PRODUCTS, store } from '../store.js';

export function renderHome(parentElement, params = {}) {
    const selectedCategory = params.category || 'all';
    let currentSort = 'featured';

    // Helper to get filtered and sorted products
    const getProducts = () => {
        let list = [...PRODUCTS];
        
        // Filter by category
        if (selectedCategory !== 'all') {
            list = list.filter(p => p.category === selectedCategory);
        }

        // Filter by Search Query
        const searchQuery = parentElement.querySelector('#catalog-search')?.value.toLowerCase() || '';
        if (searchQuery) {
            list = list.filter(p => p.title.toLowerCase().includes(searchQuery) || p.description.toLowerCase().includes(searchQuery));
        }

        // Sort
        if (currentSort === 'price-low') {
            list.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-high') {
            list.sort((a, b) => b.price - a.price);
        }
        
        return list;
    };

    // Render static structure first
    const heroHTML = renderHero();
    
    const viewHTML = `
        ${heroHTML}
        <section class="catalog-section">
            <div class="section-header">
                <div class="section-title-wrap">
                    <h2>Premium Hardware</h2>
                    <p>Select devices designed for tomorrow.</p>
                </div>
            </div>

            <!-- Filters Bar -->
            <div class="filters-bar">
                <div class="filter-group">
                    <a href="#/" class="filter-btn ${selectedCategory === 'all' ? 'active' : ''}">All</a>
                    <a href="#/?category=wearables" class="filter-btn ${selectedCategory === 'wearables' ? 'active' : ''}">Wearables</a>
                    <a href="#/?category=audio" class="filter-btn ${selectedCategory === 'audio' ? 'active' : ''}">Audio</a>
                    <a href="#/?category=home" class="filter-btn ${selectedCategory === 'home' ? 'active' : ''}">Smart Home</a>
                    <a href="#/?category=workspace" class="filter-btn ${selectedCategory === 'workspace' ? 'active' : ''}">Workspace</a>
                    <a href="#/?category=vision" class="filter-btn ${selectedCategory === 'vision' ? 'active' : ''}">Vision</a>
                </div>
                <div class="search-sort-group" style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;">
                    <div class="search-input-wrapper">
                        <i class="fa-solid fa-magnifying-glass search-icon"></i>
                        <input type="text" id="catalog-search" class="search-input" placeholder="Search devices...">
                    </div>
                    <select id="catalog-sort" class="sort-select" aria-label="Sort products">
                        <option value="featured" ${currentSort === 'featured' ? 'selected' : ''}>Sort by: Featured</option>
                        <option value="price-low" ${currentSort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                        <option value="price-high" ${currentSort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                    </select>
                </div>
            </div>

            <!-- Grid Container -->
            <div class="product-grid" id="catalog-grid">
                <!-- Cards will render here -->
            </div>
        </section>
    `;

    parentElement.innerHTML = viewHTML;

    const gridEl = parentElement.querySelector('#catalog-grid');
    const sortSelect = parentElement.querySelector('#catalog-sort');
    const searchInput = parentElement.querySelector('#catalog-search');

    // Function to render just the card grid
    const renderGrid = () => {
        const products = getProducts();
        if (products.length === 0) {
            gridEl.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                    <p>No products found in this category.</p>
                </div>
            `;
            return;
        }
        gridEl.innerHTML = products.map(product => createProductCard(product)).join('');

        // Wire Add to Cart buttons
        gridEl.querySelectorAll('.add-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const productId = btn.dataset.productId;
                store.addToCart(productId);
                
                // Fire a custom event to open the sidebar automatically
                window.dispatchEvent(new CustomEvent('open-cart'));
            });
        });
    };

    // Initial grid render
    renderGrid();

    // Sort event listener
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderGrid();
    });

    // Search event listener
    searchInput.addEventListener('input', () => {
        renderGrid();
    });

    // Wire up "Philosophy" click in hero just for visual feedback
    const philosophyBtn = parentElement.querySelector('#hero-learn-more');
    if (philosophyBtn) {
        philosophyBtn.addEventListener('click', () => {
            alert("Aura Design Philosophy: To combine bio-synthetic harmony with hyper-conductive glass arrays, creating a truly unified aesthetic experience.");
        });
    }
}
