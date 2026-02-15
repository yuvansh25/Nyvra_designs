// ===================================
// NYVRA Website JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Navbar Scroll Effect
    // ===================================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('visible');
        }
    });
    
    // ===================================
    // Back to Top Button
    // ===================================
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===================================
    // Smooth Scroll for Navigation Links
    // ===================================
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // Scroll Animation Observer (AOS-like)
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // ===================================
    // CTA Form Submission
    // ===================================
    const ctaForm = document.getElementById('ctaForm');
    

    const emailInput = document.getElementById('emailInput');
    const formMessage = document.getElementById('formMessage');
    
    ctaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showMessage('Please enter your email address.', 'error');
            return;
        }
        
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        
    });
    
   
    
    // ===================================
    // Parallax Effect for Hero Section
    // ===================================
    const hero = document.querySelector('.hero');
    const pixelHearts = document.querySelectorAll('.pixel-heart');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY < window.innerHeight) {
            const scrolled = window.scrollY;
            
            // Move pixel hearts at different speeds
            pixelHearts.forEach((heart, index) => {
                const speed = (index + 1) * 0.3;
                heart.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }
    });
    
    // ===================================
    // Service Cards Hover Effect Enhancement
    // ===================================
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // ===================================
    // Dynamic Year in Footer
    // ===================================
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        footerText.innerHTML = footerText.innerHTML.replace('2026', currentYear);
    }
    
    // ===================================
    // Loading Animation
    // ===================================
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // ===================================
    // Mobile Menu Enhancement (if needed)
    // ===================================
    const navContact = document.querySelector('.nav-contact');
    
    navContact.addEventListener('click', function(e) {
        // Add a subtle feedback animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
    
    // ===================================
    // Lazy Loading Enhancement for Images
    // ===================================
   const images = document.querySelectorAll('section img');

    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                img.onload = function() {
                    img.style.opacity = '1';
                };
                
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ===================================
    // About Cards Animation Enhancement
    // ===================================
    const aboutCards = document.querySelectorAll('.about-card');
    
    aboutCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // ===================================
    // Process Timeline Progress
    // ===================================
    const processSteps = document.querySelectorAll('.process-step');
    
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.2 });
    
    processSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transition = 'all 0.6s ease';
        processObserver.observe(step);
    });
    
    // ===================================
    // Benefit Cards Stagger Animation
    // ===================================
    const benefitCards = document.querySelectorAll('.benefit-card');
    
    benefitCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // ===================================
    // Console Welcome Message
    // ===================================
    console.log('%c🎨 Welcome to NYVRA! ', 'color: #8B4049; font-size: 20px; font-weight: bold; background: #f4d7d7; padding: 10px; border-radius: 5px;');
    console.log('%cYour Vision, Our Design 💜', 'color: #6B2C33; font-size: 14px; font-weight: 600;');
    console.log('%cInterested in working with us? Email: contact@nyvra.com', 'color: #666666; font-size: 12px;');
    
    // ===================================
    // Keyboard Accessibility Enhancement
    // ===================================
    document.addEventListener('keydown', function(e) {
        // ESC key to close any modals or reset forms
        if (e.key === 'Escape') {
            if (emailInput === document.activeElement) {
                emailInput.blur();
            }
        }
        
        // Ctrl/Cmd + K for quick contact
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // ===================================
    // Performance Monitoring (Optional)
    // ===================================
    if ('performance' in window && 'PerformanceObserver' in window) {
        try {
            const perfObserver = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 100) {
                        console.log(`⚡ Long task detected: ${entry.duration.toFixed(2)}ms`);
                    }
                }
            });
            
            perfObserver.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            // PerformanceObserver not fully supported
        }
    }
    
    // ===================================
    // Social Links Tracking (Analytics Ready)
    // ===================================
    const socialLinks = document.querySelectorAll('.social-links a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.querySelector('i').className;
            console.log(`Social link clicked: ${platform}`);
            // Add your analytics tracking here
            // Example: gtag('event', 'social_click', { platform: platform });
        });
    });
    
    // ===================================
    // Service Links Click Enhancement
    // ===================================
    const serviceLinks = document.querySelectorAll('.service-link');
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            console.log(`Service interested: ${serviceName}`);
            // Add your analytics tracking here
        });
    });
    
    // ===================================
    // Viewport Height Fix for Mobile
    // ===================================
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    
    // ===================================
    // Prefetch Critical Resources
    // ===================================
    const prefetchLinks = [
        'https://fonts.googleapis.com',
        'https://cdn.jsdelivr.net'
    ];
    
    prefetchLinks.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = url;
        document.head.appendChild(link);
    });
    
    // ===================================
    // Initialize Complete
    // ===================================
    console.log('%c✨ NYVRA website initialized successfully!', 'color: #8B4049; font-weight: bold;');
});

// ===================================
// Utility Functions
// ===================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===================================
// Export for potential module use
// ===================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { debounce, throttle };
}
