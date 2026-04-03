// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    smooth: true,
    mouseMultiplier: 1,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const dot = document.querySelector('.cursor-dot');
const outline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;

    // Outline follows with slight delay
    outline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 150, fill: "forwards" });
});

// Hover effects for custom cursor
const interactables = document.querySelectorAll('a, button, .service-card, .img-wrapper');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        outline.style.width = '60px';
        outline.style.height = '60px';
        outline.style.backgroundColor = 'rgba(14, 165, 233, 0.1)';
        dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        outline.style.width = '40px';
        outline.style.height = '40px';
        outline.style.backgroundColor = 'transparent';
        dot.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// Navbar Scroll Effect & Mobile Menu Logic
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// GSAP Animations & Mobile Menu Implementation
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
                if (typeof lenis !== 'undefined') lenis.stop();
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
                if (typeof lenis !== 'undefined') lenis.start();
            }
        });
    }

    // Close mobile menu when clicking a link
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn?.querySelector('i');
            if (icon) icon.classList.replace('bx-x', 'bx-menu');
            if (typeof lenis !== 'undefined') lenis.start();
        });
    });

    // Reveal Hero Content Staggered
    const heroElements = document.querySelectorAll('[data-gsap="fade-up"]');
    heroElements.forEach(el => {
        const delay = el.getAttribute('data-delay') || 0;
        gsap.fromTo(el, 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1, delay: delay, ease: 'power3.out' }
        );
    });

    // About Section Image Reveal
    gsap.fromTo('.about-image', 
        { x: -50, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1.2, 
            scrollTrigger: {
                trigger: '.about',
                start: 'top 70%',
            }
        }
    );

    // About Content Reveal
    gsap.fromTo('.about-content', 
        { x: 50, opacity: 0 },
        { 
            x: 0, opacity: 1, duration: 1.2, delay: 0.2,
            scrollTrigger: {
                trigger: '.about',
                start: 'top 70%',
            }
        }
    );

    // Services Stagger Animation
    gsap.fromTo('.service-card', 
        { y: 50, opacity: 0 },
        { 
            y: 0, opacity: 1, duration: 0.8, stagger: 0.2,
            scrollTrigger: {
                trigger: '.services',
                start: 'top 80%',
            }
        }
    );

    // Testimonial Animation
    gsap.fromTo('.testimonial-card',
        { scale: 0.9, opacity: 0 },
        {
            scale: 1, opacity: 1, duration: 0.8, stagger: 0.2,
            scrollTrigger: {
                trigger: '.testimonials',
                start: 'top 80%'
            }
        }
    );

    // Footer Stagger Animation
    gsap.fromTo('.footer-container > div',
        { y: 30, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.1,
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%'
            }
        }
    );
});

// VanillaTilt Initialization (Cards and Images)
// VanillaTilt requires DOM load but placing it globally picks up [data-tilt] elements automatically
// The script is loaded at the bottom of body so it should auto-init.
