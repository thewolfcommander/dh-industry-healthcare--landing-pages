// ===== MOBILE NAVIGATION =====
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', !isExpanded);

    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'white';
        navLinks.style.padding = '2rem';
        navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    }
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// ===== ANIMATED COUNTER =====
const animateCounter = (element) => {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    const isDecimal = target % 1 !== 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = isDecimal ? target.toFixed(1) : target;
        }
    };

    updateCounter();
};

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value').forEach(counter => {
    counterObserver.observe(counter);
});

// ===== PROGRESS BAR ANIMATION =====
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.progress-bar');
            const width = progressBar.style.width;
            progressBar.style.width = '0';
            setTimeout(() => {
                progressBar.style.width = width;
            }, 100);
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.workout-card').forEach(card => {
    progressObserver.observe(card);
});

// ===== PROGRAM CARDS ANIMATION =====
const programObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            programObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.program-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    programObserver.observe(card);
});

// Program card keyboard navigation
document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const button = card.querySelector('button');
            if (button) button.click();
        }
    });
});

// ===== FEATURES SECTION ANIMATION =====
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
            featureObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.feature-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
    item.style.transition = 'all 0.8s ease';
    featureObserver.observe(item);
});

// ===== SUCCESS STORIES CAROUSEL =====
const storiesTrack = document.querySelector('.stories-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const storyCards = document.querySelectorAll('.story-card');

let currentStory = 0;
const totalStories = storyCards.length;

const updateCarousel = () => {
    storiesTrack.style.transform = `translateX(-${currentStory * 100}%)`;
};

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentStory = (currentStory - 1 + totalStories) % totalStories;
        updateCarousel();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentStory = (currentStory + 1) % totalStories;
        updateCarousel();
    });
}

// Auto-play carousel
let carouselInterval = setInterval(() => {
    currentStory = (currentStory + 1) % totalStories;
    updateCarousel();
}, 6000);

// Pause on hover
const carousel = document.querySelector('.stories-carousel');
if (carousel) {
    carousel.addEventListener('mouseenter', () => {
        clearInterval(carouselInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        carouselInterval = setInterval(() => {
            currentStory = (currentStory + 1) % totalStories;
            updateCarousel();
        }, 6000);
    });
}

// ===== PRICING TOGGLE =====
const toggleButtons = document.querySelectorAll('.toggle-btn');
const monthlyPrices = document.querySelectorAll('.monthly');
const annualPrices = document.querySelectorAll('.annual');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        toggleButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const plan = button.getAttribute('data-plan');

        if (plan === 'monthly') {
            monthlyPrices.forEach(price => price.style.display = 'inline');
            annualPrices.forEach(price => price.style.display = 'none');
        } else {
            monthlyPrices.forEach(price => price.style.display = 'none');
            annualPrices.forEach(price => price.style.display = 'inline');
        }
    });
});

// ===== EMAIL CAPTURE FORM =====
const emailForm = document.querySelector('.email-capture');

emailForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailForm.querySelector('input[type="email"]').value;

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.textContent = `🎉 Welcome aboard! Check ${email} for your free trial details.`;
    successMessage.style.cssText = `
        background: white;
        color: var(--dark);
        padding: 1.5rem;
        border-radius: 50px;
        margin-top: 1.5rem;
        font-weight: 700;
        animation: slideUp 0.5s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    const existingMessage = emailForm.parentElement.querySelector('.success-msg');
    if (existingMessage) {
        existingMessage.remove();
    }

    successMessage.className = 'success-msg';
    emailForm.parentElement.appendChild(successMessage);
    emailForm.querySelector('input[type="email"]').value = '';

    setTimeout(() => {
        successMessage.style.animation = 'slideDown 0.5s ease';
        setTimeout(() => successMessage.remove(), 500);
    }, 5000);
});

// ===== CTA BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-cta').forEach(button => {
    button.addEventListener('click', (e) => {
        if (!button.closest('form')) {
            e.preventDefault();
            const ctaSection = document.querySelector('#contact');
            ctaSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Hero cards parallax
    const cards = document.querySelectorAll('.workout-card');
    cards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed / 10);
        card.style.transform = `translateY(${yPos}px)`;
    });
});

// ===== TRAINERS ANIMATION =====
const trainerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
            trainerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.trainer-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) scale(0.95)';
    card.style.transition = 'all 0.6s ease';
    trainerObserver.observe(card);
});

// ===== PRICING CARDS ANIMATION =====
const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 150);
            pricingObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.pricing-card').forEach(card => {
    if (!card.classList.contains('featured')) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        pricingObserver.observe(card);
    }
});

// ===== ACCESSIBILITY =====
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
        outline: 3px solid var(--primary);
        outline-offset: 3px;
    }
`;
document.head.appendChild(focusStyle);

// ===== INTERSECTION OBSERVER FOR GENERAL ANIMATIONS =====
const generalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            generalObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    generalObserver.observe(section);
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based animations handled here
    });
}, { passive: true });

// ===== CONSOLE MESSAGE =====
console.log('%c💪 VitalFit', 'color: #FF6B6B; font-size: 28px; font-weight: bold;');
console.log('%cTransform Your Body & Mind', 'color: #4ECDC4; font-size: 16px;');
console.log('%cBuilt with Vanilla JavaScript & Accessibility First', 'color: #2D3142; font-size: 12px;');
