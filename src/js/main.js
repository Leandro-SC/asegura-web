/**
 * ASEGURA - Main JavaScript
 * Funcionalidades principales del sitio
 */

// ============================================
// DOM Ready
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las funciones
    initScrollNav();
    initNavegacionFija();
    initMenuMobile();
    initWhatsappFloat();
    initAnimacionesScroll();
    initLazyLoadImages();
    initFaqAccordion();
    initFormValidation();
    initScrollTop();
});

/**
 * Navegación con scroll - cambia estilos al hacer scroll
 */
function initScrollNav() {
    const header = document.querySelector('.header');
    if (!header) return;

    const handleScroll = () => {
        const scrollY = window.scrollY || window.pageYOffset;
        
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

/**
 * Navegación fija - mantiene el header siempre visible
 */
function initNavegacionFija() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    const scrollThreshold = 100;

    const handleScroll = () => {
        const currentScroll = window.scrollY || window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > scrollThreshold) {
            // Scroll down - hide header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up - show header
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Menú mobile - toggler para dispositivos móviles
 */
function initMenuMobile() {
    const toggle = document.querySelector('.header__mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (!toggle || !mobileMenu) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Cerrar menú al hacer click en un enlace
    const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__nav-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Cerrar menú al redimensionar a desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            toggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * Botón flotante de WhatsApp
 */
function initWhatsappFloat() {
    const floatBtn = document.querySelector('.whatsapp-float');
    if (!floatBtn) return;

    // Personalizar mensaje
    const service = floatBtn.dataset.service || 'servicio';
    const messageElement = floatBtn.querySelector('.whatsapp-float__message');
    
    if (messageElement) {
        const phoneNumber = floatBtn.dataset.phone || '51999999999';
        const defaultMessage = `Hola, deseo información sobre ${service}`;
        const encodedMessage = encodeURIComponent(defaultMessage);
        
        floatBtn.href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    }

    // Animación de pulsación
    floatBtn.style.animation = 'pulse-whatsapp 2s infinite';
}

/**
 * Animaciones al hacer scroll (Intersection Observer)
 */
function initAnimacionesScroll() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if (!animatedElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animation = entry.target.dataset.animate;
                entry.target.classList.add('animate__animated', animation);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Lazy Loading de imágenes
 */
function initLazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (!images.length) return;

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('lazy-loaded');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    images.forEach(img => imageObserver.observe(img));
}

/**
 * FAQ Accordion
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Cerrar todos los demás
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle actual
            item.classList.toggle('active', !isActive);
        });
    });
}

/**
 * Validación de formularios
 */
function initFormValidation() {
    const forms = document.querySelectorAll('.contact-form, .search-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });
}

/**
 * Validar formulario
 */
function validateForm(form) {
    let isValid = true;
    const requiredInputs = form.querySelectorAll('[required]');
    
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('input--error');
            
            input.addEventListener('input', () => {
                input.classList.remove('input--error');
            }, { once: true });
        }
        
        // Validar email
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('input--error');
            }
        }
    });
    
    return isValid;
}

/**
 * Botón scroll to top
 */
function initScrollTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Smooth scroll para enlaces internos
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const slider = document.querySelector('[data-hero-slider]');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('.hero__slide'));
    const prevBtn = document.querySelector('[data-hero-prev]');
    const nextBtn = document.querySelector('[data-hero-next]');
    const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));

    let current = 0;
    let intervalId = null;
    const DELAY = 5000;

    function updateSlider(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
        });

        current = index;
    }

    function nextSlide() {
        const next = (current + 1) % slides.length;
        updateSlider(next);
    }

    function prevSlide() {
        const prev = (current - 1 + slides.length) % slides.length;
        updateSlider(prev);
    }

    function startAutoplay() {
        stopAutoplay();
        intervalId = setInterval(nextSlide, DELAY);
    }

    function stopAutoplay() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            nextSlide();
            startAutoplay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            prevSlide();
            startAutoplay();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function () {
            updateSlider(index);
            startAutoplay();
        });
    });

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    slider.addEventListener('touchstart', stopAutoplay, { passive: true });
    slider.addEventListener('touchend', startAutoplay);

    updateSlider(0);
    startAutoplay();
});

// ============================================
// Exportar funciones para uso global
// ============================================

window.asegura = {
    scrollNav: initScrollNav,
    navegacionFija: initNavegacionFija,
    menuMobile: initMenuMobile,
    whatsappFloat: initWhatsappFloat,
    animacionesScroll: initAnimacionesScroll,
    lazyLoadImages: initLazyLoadImages,
    faqAccordion: initFaqAccordion,
    formValidation: initFormValidation,
    scrollTop: initScrollTop,
    smoothScroll: initSmoothScroll
};

