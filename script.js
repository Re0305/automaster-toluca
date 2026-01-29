/* =====================================================
   AUTOMASTER TOLUCA - JavaScript
   Funcionalidades para el sitio del taller mecánico
   ===================================================== */

// ===================== SCROLL HEADER =====================
const header = document.getElementById('header');

function scrollHeader() {
    if (window.scrollY >= 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', scrollHeader);

// ===================== MOBILE MENU =====================
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Show menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    });
}

// Hide menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    });
}

// Hide menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    });
});

// ===================== ACTIVE LINK ON SCROLL =====================
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ===================== SMOOTH SCROLL =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.offsetTop;
            const offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================== SCROLL REVEAL ANIMATION =====================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.service__card, .why-us__card, .about__feature, .contact__item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ===================== COUNTER ANIMATION =====================
function animateCounter(el, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = target + (el.dataset.suffix || '');
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current) + (el.dataset.suffix || '');
        }
    }, 30);
}

// Observe stats for animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.hero__stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/\d/g, '');
                stat.dataset.suffix = suffix;
                animateCounter(stat, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero__stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================== PARALLAX EFFECT FOR HERO =====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero && scrolled < hero.offsetHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ===================== WHATSAPP CLICK TRACKING =====================
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('WhatsApp contact initiated');
        // Aquí puedes agregar tracking de Google Analytics o similar
        // gtag('event', 'click', { 'event_category': 'contact', 'event_label': 'whatsapp' });
    });
});

// ===================== PHONE CLICK TRACKING =====================
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Phone call initiated');
        // gtag('event', 'click', { 'event_category': 'contact', 'event_label': 'phone' });
    });
});

// ===================== CONSOLE BRANDING =====================
console.log(`
%c🔧 AutoMaster Toluca
%cwww.automastertoluca.com

Tu taller mecánico de confianza en Toluca.
Más de 15 años de experiencia.

%c🚀 Sitio creado por Smartizable
%chttps://smartizable.com
`,
    'font-size: 20px; font-weight: bold; color: #FF6B00;',
    'font-size: 12px; color: #666;',
    'font-size: 14px; font-weight: bold; color: #a78bfa;',
    'font-size: 11px; color: #60a5fa;'
);

// ===================== PRELOADER (OPCIONAL) =====================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
