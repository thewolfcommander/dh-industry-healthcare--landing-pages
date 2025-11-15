// ===== HERO SLIDER =====
const heroSlides = document.querySelectorAll('.hero-slide');
const sliderDots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    heroSlides.forEach(slide => slide.classList.remove('active'));
    sliderDots.forEach(dot => dot.classList.remove('active'));

    heroSlides[index].classList.add('active');
    sliderDots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

// Initialize slider
showSlide(0);
startSlider();

// Slider dot controls
sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
        stopSlider();
        startSlider();
    });
});

// Pause slider on hover
const heroSection = document.querySelector('.hero');
heroSection.addEventListener('mouseenter', stopSlider);
heroSection.addEventListener('mouseleave', startSlider);

// ===== MOBILE MENU =====
const menuToggle = document.querySelector('.menu-toggle');
const navCenter = document.querySelector('.nav-center');

menuToggle.addEventListener('click', () => {
    navCenter.style.display = navCenter.style.display === 'flex' ? 'none' : 'flex';
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
});

// ===== PRODUCT FILTERING =====
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Filter products
        productCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                // Reset animation
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'productFadeIn 0.6s ease forwards';
                }, 10);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== QUICK VIEW =====
const quickViewButtons = document.querySelectorAll('.quick-view');

quickViewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'quick-view-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close" aria-label="Close modal">×</button>
                <h3>${productName}</h3>
                <p>This is a demonstration of the quick view feature.</p>
                <p>In a real implementation, this would show product details, size selection, and add to cart functionality.</p>
                <button class="btn-primary">Add to Cart</button>
            </div>
        `;

        // Style modal
        const style = document.createElement('style');
        style.textContent = `
            .quick-view-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                animation: fadeIn 0.3s ease;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .modal-content {
                position: relative;
                background: white;
                padding: 3rem;
                max-width: 600px;
                width: 90%;
                animation: slideUp 0.3s ease;
                text-align: center;
            }
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--text-light);
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-content h3 {
                font-size: 2rem;
                margin-bottom: 1rem;
            }
            .modal-content p {
                margin-bottom: 1rem;
                color: var(--text-light);
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(modal);

        // Close modal handlers
        const closeModal = () => {
            modal.remove();
            style.remove();
        };

        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.modal-overlay').addEventListener('click', closeModal);

        // Close on Escape key
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        });
    });
});

// ===== COLOR SWATCHES =====
const colorSwatches = document.querySelectorAll('.color-swatch');

colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', function() {
        const parentGroup = this.closest('.product-colors');
        const swatches = parentGroup.querySelectorAll('.color-swatch');

        swatches.forEach(s => {
            s.style.boxShadow = '0 0 0 2px transparent';
        });

        this.style.boxShadow = '0 0 0 2px var(--accent)';
    });
});

// ===== CART FUNCTIONALITY =====
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');

function updateCart(increment = 1) {
    cartCount += increment;
    cartCountElement.textContent = cartCount;

    // Animate cart icon
    const cartBtn = cartCountElement.closest('.icon-btn');
    cartBtn.style.animation = 'none';
    setTimeout(() => {
        cartBtn.style.animation = 'cartBounce 0.5s ease';
    }, 10);
}

// Add cart bounce animation
const cartStyle = document.createElement('style');
cartStyle.textContent = `
    @keyframes cartBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(cartStyle);

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.textContent = `Thank you for subscribing with ${email}!`;
    successMessage.style.cssText = `
        background: var(--accent);
        color: white;
        padding: 1rem 2rem;
        margin-top: 1.5rem;
        border-radius: 4px;
        animation: fadeIn 0.5s ease;
    `;

    const existingMessage = newsletterForm.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    successMessage.className = 'success-message';
    newsletterForm.appendChild(successMessage);
    newsletterForm.querySelector('input[type="email"]').value = '';

    setTimeout(() => {
        successMessage.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => successMessage.remove(), 500);
    }, 4000);
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe category cards
document.querySelectorAll('.category-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Observe collection items
document.querySelectorAll('.collection-large, .collection-small').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'all 0.8s ease';
    item.style.transitionDelay = `${index * 0.2}s`;
    observer.observe(item);
});

// Observe about features
document.querySelectorAll('.about-feature').forEach((feature, index) => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateX(-30px)';
    feature.style.transition = 'all 0.6s ease';
    feature.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(feature);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 100;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ===== CATEGORY CARD KEYBOARD NAVIGATION =====
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            card.click();
        }
    });

    card.addEventListener('click', () => {
        const categoryName = card.querySelector('h3').textContent;
        console.log(`Navigate to ${categoryName} category`);
        // In a real implementation, this would navigate to the category page
    });
});

// ===== PARALLAX EFFECT FOR COLLECTIONS =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const collections = document.querySelectorAll('.collection-large, .collection-small');

    collections.forEach((collection, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed / 10);
        collection.style.backgroundPosition = `center ${yPos}px`;
    });
});

// ===== SEARCH FUNCTIONALITY =====
const searchBtn = document.querySelector('.icon-btn');
searchBtn.addEventListener('click', () => {
    // Create search overlay
    const searchOverlay = document.createElement('div');
    searchOverlay.className = 'search-overlay';
    searchOverlay.innerHTML = `
        <div class="search-modal">
            <button class="search-close" aria-label="Close search">×</button>
            <input type="text" placeholder="Search products..." class="search-input" aria-label="Search">
            <p class="search-hint">Try searching for "dress", "coat", or "bag"</p>
        </div>
    `;

    const searchStyle = document.createElement('style');
    searchStyle.textContent = `
        .search-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            padding-top: 10vh;
            animation: fadeIn 0.3s ease;
        }
        .search-modal {
            width: 90%;
            max-width: 700px;
            position: relative;
        }
        .search-close {
            position: absolute;
            top: -50px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 2.5rem;
            cursor: pointer;
            width: 50px;
            height: 50px;
        }
        .search-input {
            width: 100%;
            padding: 1.5rem;
            font-size: 2rem;
            border: none;
            background: white;
            font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .search-input:focus {
            outline: 2px solid var(--accent);
        }
        .search-hint {
            color: rgba(255, 255, 255, 0.6);
            margin-top: 1rem;
            text-align: center;
            font-size: 0.9rem;
        }
    `;

    document.head.appendChild(searchStyle);
    document.body.appendChild(searchOverlay);

    const closeSearch = () => {
        searchOverlay.remove();
        searchStyle.remove();
    };

    searchOverlay.querySelector('.search-close').addEventListener('click', closeSearch);
    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) closeSearch();
    });

    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeSearch();
            document.removeEventListener('keydown', escHandler);
        }
    });

    // Focus search input
    setTimeout(() => {
        searchOverlay.querySelector('.search-input').focus();
    }, 100);
});

// ===== ACCESSIBILITY IMPROVEMENTS =====
// Focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

const focusStyle = document.createElement('style');
focusStyle.textContent = `
    body.keyboard-nav *:focus {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ===== CONSOLE MESSAGE =====
console.log('%cLuxeWear', 'color: #D4A574; font-size: 32px; font-family: Georgia;');
console.log('%cElevate Your Style', 'color: #2C3E50; font-size: 16px;');
console.log('%cBuilt with Vanilla JavaScript & Accessibility in Mind', 'color: #666666; font-size: 12px;');
