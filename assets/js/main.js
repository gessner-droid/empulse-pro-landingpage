/* ============================================================
   empulse PRO+® Landingpage – JavaScript
   Interaktivität: Scroll-Animationen, Sticky Nav, CTA-Bar
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ---- STICKY NAVIGATION ----
    const nav = document.getElementById('nav');
    const stickyCta = document.getElementById('sticky-cta');
    const heroSection = document.getElementById('hero');

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;

        // Nav-Hintergrund bei Scroll
        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Sticky CTA nach Hero-Section anzeigen
        if (heroSection) {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            if (scrollY > heroBottom - 100) {
                stickyCta.classList.add('visible');
            } else {
                stickyCta.classList.remove('visible');
            }
        }
    });

    // ---- SCROLL ANIMATIONS (Intersection Observer) ----
    const fadeElements = document.querySelectorAll(
        '.problem-card, .benefit-card, .target-card, .testimonial-card, ' +
        '.tech-step, .integration-step, .solution-features, .stat-item'
    );

    fadeElements.forEach(function (el) {
        el.classList.add('fade-in');
    });

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    fadeElements.forEach(function (el) {
        observer.observe(el);
    });

    // ---- SMOOTH SCROLL für Anker-Links ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = nav ? nav.offsetHeight : 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- FORMULAR-HANDLING ----
    // Wird über das onsubmit-Attribut im HTML aufgerufen
});

// ---- FORMULAR SUBMIT HANDLER ----
function handleFormSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('booking-form');
    const successMsg = document.getElementById('form-success');
    const submitBtn = form.querySelector('button[type="submit"]');

    // Button-Zustand während Übermittlung
    submitBtn.disabled = true;
    submitBtn.textContent = 'Wird übermittelt...';

    // Simulierte Übermittlung (hier kann ein echtes Backend oder Calendly-Integration eingebaut werden)
    setTimeout(function () {
        form.style.display = 'none';
        successMsg.style.display = 'block';

        // Scroll zur Erfolgsmeldung
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1200);
}
