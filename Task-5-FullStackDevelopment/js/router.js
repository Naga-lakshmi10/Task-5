// --- CLIENT-SIDE ROUTER ---

export class Router {
    constructor() {
        this.routes = {};
        this.currentView = null;
        
        // Listen to hash changes
        window.addEventListener('hashchange', () => this.handleRouting());
        // Handle initial load
        window.addEventListener('DOMContentLoaded', () => this.handleRouting());
    }

    // Add route mapping
    addRoute(path, renderFunction) {
        this.routes[path] = renderFunction;
    }

    // Parse URL and load appropriate view
    handleRouting() {
        const hash = window.location.hash || '#/';
        
        // Scroll to top on navigation
        window.scrollTo(0, 0);

        // Separate path and query string
        const [path, queryString] = hash.split('?');
        const queryParams = {};
        if (queryString) {
            queryString.split('&').forEach(pair => {
                const [key, val] = pair.split('=');
                if (key) queryParams[key] = decodeURIComponent(val || '');
            });
        }

        // Check if there is an exact route match
        if (this.routes[path]) {
            this.routes[path](queryParams);
            return;
        }

        // Match dynamic routes like #/product/:id
        // We look for patterns like /product/aura-watch-1
        for (const route in this.routes) {
            if (route.includes(':')) {
                const routeParts = route.split('/');
                const pathParts = path.split('/');

                if (routeParts.length === pathParts.length) {
                    let match = true;
                    const params = { ...queryParams };

                    for (let i = 0; i < routeParts.length; i++) {
                        if (routeParts[i].startsWith(':')) {
                            const paramName = routeParts[i].slice(1);
                            params[paramName] = pathParts[i];
                        } else if (routeParts[i] !== pathParts[i]) {
                            match = false;
                            break;
                        }
                    }

                    if (match) {
                        this.routes[route](params);
                        return;
                    }
                }
            }
        }

        // Default or Fallback route (Home)
        if (this.routes['#/']) {
            this.routes['#/'](queryParams);
        } else {
            console.error(`Route fallback failed: ${hash}`);
        }
    }

    // Navigate programmatically
    navigate(path) {
        window.location.hash = path;
    }
}

export const router = new Router();
export default router;
