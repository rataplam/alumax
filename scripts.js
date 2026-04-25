// --- Initialize Lenis (Smooth Scroll) ---
const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// --- GSAP Animations ---
gsap.registerPlugin(ScrollTrigger);

// 1. Header Animation
const tlHeader = gsap.timeline();
tlHeader
    .from("header", { y: -80, opacity: 0, duration: 0.8, ease: "power4.out" }, 0)
    .from(".brand-logo", { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.5)" }, 0.2)
    .from(".nav-links li", { y: -20, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0.3);

// 2. Hero Section Reveal
const tlHero = gsap.timeline();
tlHero
    .from(".hero h1", { x: -80, opacity: 0, duration: 1.4, ease: "power4.out", delay: 0.4 })
    .from(".hero p", { y: 40, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.9")
    .from(".hero-btns", { y: 30, scale: 0.95, opacity: 0, duration: 1, ease: "back.out(1.4)" }, "-=0.7")
    .from(".scroll-indicator", { opacity: 0, duration: 0.8 }, "-=0.5");

// 3. Feature Items Stagger with Enhanced Animation
gsap.from(".feature-item", {
    scrollTrigger: {
        trigger: ".features",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    opacity: 0,
    y: 50,
    stagger: 0.15,
    duration: 1.2,
    ease: "power3.out"
});

// 4. Image Showcase Reveal
gsap.from(".showcase-text", {
    scrollTrigger: {
        trigger: ".image-showcase",
        start: "top 70%"
    },
    x: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.from(".showcase-img", {
    scrollTrigger: {
        trigger: ".image-showcase",
        start: "top 70%"
    },
    x: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2
});

// 5. Model Cards Entrance with Advanced Stagger
gsap.from(".model-card", {
    scrollTrigger: {
        trigger: ".models-grid",
        start: "top 75%"
    },
    opacity: 0,
    scale: 0.92,
    y: 50,
    stagger: {
        amount: 0.4,
        from: "start"
    },
    duration: 1.2,
    ease: "expo.out"
});

// Model card image parallax on scroll
gsap.utils.toArray(".model-img-wrapper img").forEach(img => {
    gsap.to(img, {
        scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            markers: false
        },
        y: 50,
        ease: "none"
    });
});

// 6. Section Fade In
gsap.utils.toArray("section").forEach((section, index) => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out"
    });
});

// 7. CTA Section Animations
gsap.from(".cta-box h2", {
    scrollTrigger: {
        trigger: ".cta-box",
        start: "top 70%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.from(".cta p, .contact-form", {
    scrollTrigger: {
        trigger: ".cta-box",
        start: "top 70%"
    },
    y: 40,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out",
    delay: 0.2
});

// 8. Footer Link Animation
document.querySelectorAll(".footer-links a").forEach(link => {
    link.addEventListener("mouseenter", () => {
        gsap.to(link, { duration: 0.3, x: 5, ease: "power2.out" });
    });
    link.addEventListener("mouseleave", () => {
        gsap.to(link, { duration: 0.3, x: 0, ease: "power2.out" });
    });
});

// 9. Form Input Focus Animation
document.querySelectorAll(".contact-form input").forEach(input => {
    input.addEventListener("focus", () => {
        gsap.to(input, { duration: 0.3, paddingLeft: "2rem", ease: "power2.out" });
    });
    input.addEventListener("blur", () => {
        gsap.to(input, { duration: 0.3, paddingLeft: "1.8rem", ease: "power2.out" });
    });
});

// 11. Parallax Hero Background
gsap.to(".hero", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        markers: false
    },
    backgroundPositionY: "40%",
    ease: "none"
});

// 12. Stats Counter Animation
gsap.from(".stat-card h3", {
    scrollTrigger: {
        trigger: ".stats",
        start: "top 80%"
    },
    textContent: "0",
    duration: 1.5,
    ease: "power2.out",
    stagger: 0.1
});

gsap.from(".stat-card", {
    scrollTrigger: {
        trigger: ".stats",
        start: "top 80%"
    },
    opacity: 0,
    scale: 0.9,
    stagger: 0.1,
    duration: 0.8,
    ease: "back.out(1.5)"
});

// 13. Specs Card Reveal
gsap.from(".spec-card", {
    scrollTrigger: {
        trigger: ".specs",
        start: "top 75%"
    },
    opacity: 0,
    x: (i) => (i % 2 === 0 ? -60 : 60),
    duration: 1,
    ease: "power3.out",
    stagger: 0.2
});

// 14. Gallery Image Animation
gsap.from(".gallery-item", {
    scrollTrigger: {
        trigger: ".gallery",
        start: "top 75%"
    },
    opacity: 0,
    scale: 0.85,
    stagger: 0.1,
    duration: 1,
    ease: "back.out(1.4)"
});

// 15. Testimonials Slide In
gsap.from(".testimonial-card", {
    scrollTrigger: {
        trigger: ".testimonials",
        start: "top 75%"
    },
    opacity: 0,
    y: 50,
    stagger: 0.15,
    duration: 1,
    ease: "power3.out"
});

// 16. Timeline Items Reveal
gsap.from(".timeline-content", {
    scrollTrigger: {
        trigger: ".process",
        start: "top 70%"
    },
    opacity: 0,
    x: (i) => (i % 2 === 0 ? -50 : 50),
    stagger: 0.15,
    duration: 0.9,
    ease: "power3.out"
});

gsap.from(".timeline-marker", {
    scrollTrigger: {
        trigger: ".process",
        start: "top 70%"
    },
    opacity: 0,
    scale: 0.5,
    stagger: 0.15,
    duration: 0.8,
    ease: "back.out(1.5)"
});

// 17. Why Us Cards Grid
gsap.from(".why-card", {
    scrollTrigger: {
        trigger: ".why-us",
        start: "top 75%"
    },
    opacity: 0,
    scale: 0.9,
    y: 40,
    stagger: 0.1,
    duration: 1,
    ease: "expo.out"
});

console.log("🚤 ALUMINAUTIC Premium Experience Loaded | Luxury Industrial Design");
