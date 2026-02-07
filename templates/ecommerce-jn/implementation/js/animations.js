/**
 * Ecommerce JN - Advanced GSAP Animations
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    // Prevent flash of unstyled content
    document.body.classList.add('animations-ready');

    initHeroParallax();
    initTextReveals();
    initImageMasks();
    initStaggeredGrids();
});

/**
 * 1. HERO PARALLAX & ENTRANCE
 */
function initHeroParallax() {
    const hero = document.querySelector('[data-animate="hero"]');
    if (!hero) return;

    const img = hero.querySelector('.hero_image');
    const heading = hero.querySelector('.hero_heading');

    // Entrance
    const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 2 } });

    tl.from(hero.querySelector('.hero_image-container'), {
        clipPath: 'inset(10% 10% 10% 10% rounded 40px)',
        scale: 1.2,
        duration: 2.5
    })
        .from(heading, {
            y: 150,
            skewY: 7,
            opacity: 0,
        }, '-=1.8')
        .from(hero.querySelector('.button_primary'), {
            y: 50,
            opacity: 0,
        }, '-=1.5');

    // Subtle Mouse Parallax (Desktop only)
    if (window.innerWidth > 991) {
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 30;
            const yPos = (clientY / window.innerHeight - 0.5) * 30;

            gsap.to(img, {
                x: xPos,
                y: yPos,
                duration: 1.5,
                ease: 'power2.out'
            });
        });
    }
}

/**
 * 2. TEXT REVEALS (Editorial Style)
 */
function initTextReveals() {
    const headings = document.querySelectorAll('h2.uppercase');

    headings.forEach(heading => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: 'top 90%',
            },
            y: 80,
            opacity: 0,
            duration: 1.5,
            ease: 'expo.out'
        });
    });
}

/**
 * 3. IMAGE MASK REVEALS
 */
function initImageMasks() {
    const wrappers = document.querySelectorAll('.card_image-wrapper, .featured_card_img-wrap, .promo_image-wrapper');

    wrappers.forEach(wrapper => {
        gsap.from(wrapper, {
            scrollTrigger: {
                trigger: wrapper,
                start: 'top 85%',
            },
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 1.2,
            ease: 'power4.inOut'
        });
    });
}

/**
 * 4. STAGGERED GRIDS
 */
function initStaggeredGrids() {
    const grids = document.querySelectorAll('.collection_grid, .featured_grid_layout');

    grids.forEach(grid => {
        const items = grid.children;

        ScrollTrigger.batch(items, {
            onEnter: batch => gsap.from(batch, {
                opacity: 0,
                y: 100,
                stagger: 0.15,
                duration: 1.5,
                ease: 'expo.out'
            }),
            start: 'top 85%'
        });
    });
}
