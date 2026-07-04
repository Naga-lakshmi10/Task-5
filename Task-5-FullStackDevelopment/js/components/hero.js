// --- HERO SECTION COMPONENT ---

export function renderHero() {
    return `
        <section class="hero">
            <div class="hero-container">
                <div class="hero-content">
                    <span class="hero-badge">
                        <i class="fa-solid fa-circle"></i> Tomorrow's Luxury, Today
                    </span>
                    <h1 class="hero-title">
                        <span>Step Into The</span> <br>
                        <span class="highlight">Aura Ecosystem</span>
                    </h1>
                    <p class="hero-desc">
                        A carefully curated collection of premium gadgets engineered to blend luxury design, organic ergonomics, and next-generation intelligence.
                    </p>
                    <div class="hero-actions">
                        <a href="#/" class="btn btn-primary">
                            Explore Catalog <i class="fa-solid fa-arrow-right"></i>
                        </a>
                        <button class="btn btn-secondary" id="hero-learn-more">
                            Our Philosophy
                        </button>
                    </div>
                </div>
                <div class="hero-visual">
                    <div class="hero-glow-ring"></div>
                    <div class="hero-img-wrapper">
                        <img src="https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80" 
                             alt="Luxury Aura Clock mechanism" 
                             class="hero-img">
                    </div>
                </div>
            </div>
        </section>
    `;
}
