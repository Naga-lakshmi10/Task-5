// --- APP STATE & DATA STORE ---
import { showToast } from './components/toasts.js';

export const PRODUCTS = [
    {
        id: 'aura-watch-1',
        title: 'Aura Horizon Smartwatch',
        category: 'wearables',
        price: 349,
        badge: 'New',
        image: 'assets/aura_watch.png',
        description: 'The Aura Horizon Smartwatch redefines luxury wearable tech. Featuring an ultra-slim holographic AMOLED display, sapphire crystal front, and 7-day battery life. Crafted from aerospace-grade titanium, it houses state-of-the-art health monitoring, offline mapping, and a seamless tactile feedback system.',
        specs: {
            "Material": "Aerospace Titanium & Sapphire Crystal",
            "Battery Life": "Up to 7 days standard use",
            "Water Resistance": "5 ATM / 50 meters",
            "Sensors": "HR, SpO2, ECG, Ambient Light"
        }
    },
    {
        id: 'aura-buds-1',
        title: 'Aura Acoustic Pods Pro',
        category: 'audio',
        price: 249,
        badge: 'Popular',
        image: 'assets/aura_pods.png',
        description: 'Immerse yourself in pure auditory perfection. The Acoustic Pods Pro feature bespoke active noise cancelling (ANC) technology tuned by acoustics maestros. Equipped with carbon nanotube drivers, 3D spatial positioning, and touch-sensitive glass stem controls for absolute precision.',
        specs: {
            "Driver Size": "11mm Carbon Nanotube",
            "Noise Cancelling": "Up to 45dB Active ANC",
            "Connectivity": "Bluetooth 5.3 LE Audio",
            "Charge Time": "1.5h to full case charge"
        }
    },
    {
        id: 'aura-beam-1',
        title: 'Aura Beam Cinema projector',
        category: 'home',
        price: 899,
        badge: 'Elite',
        image: 'assets/aura_projector.png',
        description: 'Experience theater-quality visual magic anywhere with the Aura Beam. Using high-efficiency laser projection, it supports true 4K HDR10, auto-focus, and intelligent key-stoning. A fully integrated speaker setup by Aura Labs provides rich, multidirectional audio.',
        specs: {
            "Resolution": "True 4K (3840 x 2110) HDR10",
            "Brightness": "2200 ANSI Lumens",
            "Speaker System": "Dual 15W High-Fidelity Drivers",
            "Smart OS": "Aura OS 2.0 (OTA Updates)"
        }
    },
    {
        id: 'aura-pad-1',
        title: 'Aura Glide Trackpad Charger',
        category: 'home',
        price: 129,
        badge: 'Sleek',
        image: 'assets/aura_glide.png',
        description: 'Combine ergonomics and utility on your workspace. The Aura Glide is a precision-milled glass surface trackpad that doubles as a dual-zone high-speed wireless charging dock for your devices, utilizing MagSafe-compatible induction loops.',
        specs: {
            "Charging Rate": "Dual 15W inductive outputs",
            "Trackpad Interface": "Precision Glass Multi-touch",
            "Dimensions": "220mm x 140mm x 6mm",
            "Port": "USB-C Power Delivery"
        }
    },
    {
        id: 'aura-soundbar-1',
        title: 'Aura Soundbar Omnis',
        category: 'audio',
        price: 599,
        badge: 'Hot',
        image: 'assets/aura_soundbar.png',
        description: 'Transform your audio space. The Aura Soundbar Omnis contains an array of 12 transducers pointing in all dimensions, creating a realistic, immersive Dolby Atmos dome. Complete with room-mapping intelligence and sleek wooden trim.',
        specs: {
            "Power Output": "360W total system power",
            "Chassis": "Minimalist oak & aluminum",
            "Audio Tech": "Dolby Atmos & DTS:X",
            "Smart Link": "Apple AirPlay 2, Spotify Connect"
        }
    },
    {
        id: 'aura-band-1',
        title: 'Aura Pulse Health Tracker',
        category: 'wearables',
        price: 189,
        badge: 'Minimal',
        image: 'assets/aura_pulse.png',
        description: 'The Aura Pulse keeps track of your vital metrics with an ultra-thin stretchable composite weave band. Zero screens mean zero distractions. Seamlessly streams biosensor telemetry directly to your Aura Mobile dashboard for intelligent deep analysis.',
        specs: {
            "Weight": "Under 12 grams",
            "Sensor Array": "Photoplethysmography (PPG), EDA",
            "Strap Style": "Premium micro-weave elastic",
            "Waterproofing": "IP68 dust/water resistant"
        }
    },
    {
        id: 'aura-key-1',
        title: 'Aura Key Mechanical Keyboard',
        category: 'workspace',
        price: 219,
        badge: 'Custom',
        image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80',
        description: 'Elevate your tactical input experience. The Aura Key features a CNC-machined polycarbonate case with custom brass weight bars. Featuring hot-swappable tactile linear switches and thick double-shot PBT keycaps with custom legend tracking.',
        specs: {
            "Form Factor": "75% Minimalist layout",
            "Switches": "Pre-lubed Gateron Linear Violet",
            "Keycaps": "Double-shot PBT Cherry Profile",
            "Case Material": "Frosted Polycarbonate & Brass weight"
        }
    },
    {
        id: 'aura-glow-1',
        title: 'Aura Glow Desk Lightbar',
        category: 'workspace',
        price: 99,
        badge: 'Essential',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
        description: 'Maintain perfect desk illumination without monitor glare. The Aura Glow uses an asymmetric optical design that illuminates only your desk surface. Smart dial wireless controller lets you adjust warmth and brightness instantly.',
        specs: {
            "Light Source": "Asymmetric Dual-spectrum LED",
            "Brightness Range": "50 to 500 Lumens variable",
            "Color Temp": "2700K - 6500K dynamic tuning",
            "Controller": "Wireless 2.4Ghz tactile dial pod"
        }
    },
    {
        id: 'aura-lens-1',
        title: 'Aura Lens Glass AR',
        category: 'vision',
        price: 649,
        badge: 'New',
        image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
        description: 'Explore the overlay of smart metadata seamlessly integrated into your physical environment. Using miniature micro-LED wave-guide projector lenses, the Aura Lens delivers notifications, navigations, and object tracking overlays in full high-contrast HUD overlays.',
        specs: {
            "Optics Type": "Dual Waveguide Micro-LED projection",
            "Resolution": "1000 nits Peak daylight viewable",
            "Battery Run": "Up to 4.5 hours active tracking",
            "Chassis Weight": "48 grams titanium-acetate composite"
        }
    },
    {
        id: 'aura-reality-1',
        title: 'Aura Reality VR Headset',
        category: 'vision',
        price: 999,
        badge: 'Elite',
        image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80',
        description: 'Immerse yourself into absolute virtual rendering. The Aura Reality features dual micro-OLED 4K panels matching visual retinas perfectly. Dynamic eye-tracking technology and spatial acoustics create highly realistic rendering configurations.',
        specs: {
            "Display Config": "Dual 4K Micro-OLED panels",
            "Refresh Rate": "120Hz high fidelity sync",
            "Audio Tech": "Integrated spatial waveguide transducers",
            "Tracking Type": "6-DoF Inside-Out plus gaze tracking"
        }
    },
    {
        id: 'aura-ring-1',
        title: 'Aura Ring Biosensor',
        category: 'wearables',
        price: 299,
        badge: 'Sleek',
        image: 'https://images.unsplash.com/photo-1619086303291-0ef7b414c13e?auto=format&fit=crop&w=600&q=80',
        description: 'Discrete biosensing wrapped in elegance. The Aura Ring tracks sleep staging, temperature fluctuations, and stress patterns directly from your finger. Formed in scratch-resistant zirconia ceramic with medical grade internal sensors.',
        specs: {
            "Chassis Material": "High-gloss Zirconia Ceramic",
            "Battery Run": "Up to 6 days continuous sync",
            "Internal Memory": "Up to 1 week offline storage",
            "Width & Weight": "7.9mm width, under 4 grams"
        }
    },
    {
        id: 'aura-headphones-1',
        title: 'Aura Studio Headphones',
        category: 'audio',
        price: 449,
        badge: 'Elite',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        description: 'Master studio reference acoustics, wirelessly. Crafted with magnesium alloy gimbals and custom memory foam lambskin cups, the Studio Headphones deliver warm, linear spatial sound arrays for absolute recording masters.',
        specs: {
            "Transducer Type": "45mm Planar Magnetic",
            "Frequency Scope": "5Hz - 45,000Hz ultra wide",
            "Battery Reserve": "Up to 30 hours high resolution play",
            "Weight Config": "290 grams high comfort design"
        }
    },
    {
        id: 'aura-thermostat-1',
        title: 'Aura Nest Hub Dial',
        category: 'home',
        price: 199,
        badge: 'Smart',
        image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80',
        description: 'Command home climate patterns dynamically. The Nest Hub Dial displays air flow metrics and energy optimizations on its circular glass touch interface. Connects with home ventilation and weather telemetry arrays.',
        specs: {
            "Display Aspect": "Circular 2.4 inch OLED display",
            "Smart Protocols": "Matter & Thread native linking",
            "Sensors Config": "Temperature, Humidity, Proximity",
            "Casing Trim": "Brushed glass dial ring"
        }
    },
    {
        id: 'aura-case-1',
        title: 'Aura Core Computer Case',
        category: 'workspace',
        price: 319,
        badge: 'Pro',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
        description: 'Breathe life into high-performance components. The Aura Core is a mid-tower dual-chamber design with curved panoramic glass interfaces. Fully optimized airflow layout ensures quiet operations under heavy render configurations.',
        specs: {
            "Structure Build": "Panels matching curved tempered glass",
            "Support Type": "Mini-ITX up to E-ATX formats",
            "Radiator Space": "Up to triple 360mm structures",
            "Dimensions": "480mm x 300mm x 470mm layout"
        }
    }
];

class Store {
    constructor() {
        this.cart = this.loadCart();
        this.subscribers = [];
    }

    loadCart() {
        try {
            const stored = localStorage.getItem('aura_cart');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('Failed to load cart from localStorage:', e);
            return [];
        }
    }

    saveCart() {
        try {
            localStorage.setItem('aura_cart', JSON.stringify(this.cart));
        } catch (e) {
            console.error('Failed to save cart to localStorage:', e);
        }
    }

    // Subscribe to cart updates
    subscribe(callback) {
        this.subscribers.push(callback);
        // Call immediately to update UI with initial state
        callback(this.cart);
        
        // Return unsubscribe function
        return () => {
            this.subscribers = this.subscribers.filter(sub => sub !== callback);
        };
    }

    notify() {
        this.subscribers.forEach(callback => callback(this.cart));
    }

    // Actions
    addToCart(productId, quantity = 1) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.product.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({ product, quantity });
        }
        
        this.saveCart();
        this.notify();
        showToast(`${product.title} added to bag!`, 'success');
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.product.id === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.cart = this.cart.filter(item => item.product.id !== productId);
                showToast(`Item removed from bag.`, 'info');
            }
            this.saveCart();
            this.notify();
        }
    }

    removeFromCart(productId) {
        const item = this.cart.find(item => item.product.id === productId);
        this.cart = this.cart.filter(item => item.product.id !== productId);
        this.saveCart();
        this.notify();
        if (item) {
            showToast(`${item.product.title} removed from bag.`, 'info');
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.notify();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }
}

export const store = new Store();
export default store;
