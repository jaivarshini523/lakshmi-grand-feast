function enterWebsite() {
    document.getElementById("welcome").classList.add("hide");
}

// GSAP CINEMATIC ANIMATIONS

document.addEventListener("DOMContentLoaded", function () {

    if (window.gsap && window.ScrollTrigger &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".welcome-small", {
            opacity: 0,
            y: 30,
            duration: 1
        });

        gsap.from(".welcome-title", {
            opacity: 0,
            y: 80,
            duration: 1.5,
            delay: 0.3,
            ease: "power3.out"
        });

        gsap.from(".welcome-tag", {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.8
        });

        gsap.from(".hero-content > *", {
            opacity: 0,
            y: 50,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        gsap.utils.toArray(".section").forEach(section => {
            gsap.from(section.querySelectorAll("h2, .food-card, .story-content, .service-grid div"), {
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    once: true
                }
            });
        });
    }
});