// --- APPLICATION ENTRY POINT ---
import router from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderHome } from './views/home.js';
import { renderDetail } from './views/detail.js';
import { initCartSidebar } from './components/cartSidebar.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Global UI Shell elements
    const navbarHeader = document.getElementById('main-nav');
    const mainViewContainer = document.getElementById('app-view');

    if (navbarHeader) {
        renderNavbar(navbarHeader);
    }

    // 2. Initialize Cart Sidebar and handlers
    initCartSidebar();

    // 3. Register Routes with the custom router
    router.addRoute('#/', (params) => {
        renderHome(mainViewContainer, params);
    });

    router.addRoute('#/product/:id', (params) => {
        renderDetail(mainViewContainer, params);
    });

    // 4. Trigger router execution to match initial load hash
    router.handleRouting();
});
