/**
 * Ecommerce JN - Global App Interactions
 */

/**
 * WEBFLOW NATIVE SIMULATOR (Only for local preview)
 * Mimics IX2 interactions that are removed from CSS for native editability.
 */
function initWebflowSim() {
    // 1. Mega Menu Simulation
    const hasMegamenu = document.querySelector('.has-megamenu');
    const megamenu = document.querySelector('.megamenu');

    if (hasMegamenu && megamenu) {
        // Initial state (matches Webflow "Initial State" switch)
        gsap.set(megamenu, { opacity: 0, y: 20, display: 'none' });

        hasMegamenu.addEventListener('mouseenter', () => {
            gsap.to(megamenu, {
                display: 'block',
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });

        hasMegamenu.addEventListener('mouseleave', () => {
            gsap.to(megamenu, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                ease: 'power2.in',
                overwrite: 'auto',
                onComplete: () => gsap.set(megamenu, { display: 'none' })
            });
        });
    }

    // 2. Card Hover Simulation (Optional, if removed from CSS)
    // Add more simulations here as needed
}

document.addEventListener('DOMContentLoaded', () => {
    initWebflowSim();
    initLenis();
    initNavbar();
    initCartDrawer();
    initFilters();
    initSlider();
    initQuickView();

    // Refresh ScrollTrigger after items are ready
    setTimeout(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
        document.body.classList.add('animations-ready');
    }, 100);
});

/**
 * LENIS SMOOTH SCROLL
 */
function initLenis() {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    window.lenis = lenis;
}

/**
 * NAVBAR SCROLL EFFECT
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.querySelector('.navbar_menu-button');
    const menu = document.querySelector('.navbar_menu');

    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    if (!menuBtn || !menu) return;

    const links = menu.querySelectorAll('.navbar_link');
    const lines = menuBtn.querySelectorAll('.menu-icon_line');
    let isMenuOpen = false;

    menuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            // OPEN STATE
            menu.style.visibility = 'visible';
            gsap.set(menu, { opacity: 1 });

            // 1. Panel Reveal (Circle Effect)
            gsap.fromTo(menu,
                { clipPath: 'circle(0% at 100% 0)' },
                { clipPath: 'circle(150% at 100% 0)', duration: 1, ease: 'expo.out' }
            );

            // 2. Links Stagger
            gsap.fromTo(links,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.1, ease: 'power3.out' }
            );

            // 3. Hamburger to X
            gsap.to(lines[0], { y: 4, rotation: 45, duration: 0.4, ease: 'back.out(1.7)' });
            gsap.to(lines[1], { y: -4, rotation: -45, duration: 0.4, ease: 'back.out(1.7)' });

            document.body.style.overflow = 'hidden';
            if (window.lenis) window.lenis.stop();

        } else {
            // CLOSE STATE
            gsap.to(menu, {
                clipPath: 'circle(0% at 100% 0)',
                duration: 0.8,
                ease: 'expo.inOut',
                onComplete: () => {
                    menu.style.visibility = 'hidden';
                }
            });

            // Links Fade Out
            gsap.to(links, { y: -20, opacity: 0, duration: 0.4, stagger: 0.05 });

            // Hamburger Reset
            gsap.to(lines[0], { y: 0, rotation: 0, duration: 0.4, ease: 'power2.out' });
            gsap.to(lines[1], { y: 0, rotation: 0, duration: 0.4, ease: 'power2.out' });

            document.body.style.overflow = 'auto';
            if (window.lenis) window.lenis.start();
        }
    });

    // Close on Link Click
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen && window.innerWidth <= 991) {
                menuBtn.click();
            }
        });
    });
}

/**
 * CART DRAWER
 */
function initCartDrawer() {
    const trigger = document.getElementById('cart-trigger');
    const closeBtn = document.getElementById('close-cart');
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('drawer-overlay');

    const openCart = () => {
        drawer.classList.add('is-open');
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (window.lenis) window.lenis.stop();
    };

    const closeCart = () => {
        drawer.classList.remove('is-open');
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        if (window.lenis) window.lenis.start();
    };

    if (trigger) trigger.addEventListener('click', openCart);
    if (closeBtn) closeBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);

    // Global Add to Cart triggers (for cards)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add-cart')) {
            openCart();
            // Here you would normally update the cart state
        }
    });
}

/**
 * QUICK VIEW MODAL
 */
function initQuickView() {
    const modal = document.getElementById('quick-view-modal');
    const closeBtn = document.getElementById('close-modal');
    if (!modal || !closeBtn) return;

    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalImg = document.getElementById('modal-img');

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-quick-view')) {
            const card = e.target.closest('.card_item, .slider_item');
            if (card) {
                // Populate Modal
                modalTitle.textContent = card.dataset.productTitle;
                modalPrice.textContent = card.dataset.productPrice;
                modalDesc.textContent = card.dataset.productDesc;
                modalImg.src = card.dataset.productImg;

                // Show Modal
                modal.classList.add('is-active');
                document.body.style.overflow = 'hidden';
                if (window.lenis) window.lenis.stop();
            }
        }
    });

    const closeModal = () => {
        modal.classList.remove('is-active');
        document.body.style.overflow = '';
        if (window.lenis) window.lenis.start();
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

/**
 * FILTERS
 */
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter_button');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterBtns.forEach(b => b.classList.remove('is-active'));
            // Add to current
            btn.classList.add('is-active');

            // For now, just a visual toggle
            console.log(`Filtering by: ${btn.textContent}`);
        });
    });
}

/**
 * PREMIUM SLIDER (Latest Drops)
 */
function initSlider() {
    const track = document.querySelector('.slider_track');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    if (!track || !prevBtn || !nextBtn) return;

    let currentX = 0;
    const itemWidth = 400 + 32; // width + gap (var(--space-xl) = 32px)

    const moveSlider = (direction) => {
        const wrapWidth = track.parentElement.offsetWidth;
        const maxScroll = -(track.scrollWidth - wrapWidth);

        if (direction === 'next') {
            currentX -= itemWidth;
        } else {
            currentX += itemWidth;
        }

        // Clamp values
        if (currentX > 0) currentX = 0;
        if (currentX < maxScroll) currentX = maxScroll;

        gsap.to(track, {
            x: currentX,
            duration: 1.2,
            ease: 'expo.out'
        });
    };

    nextBtn.addEventListener('click', () => moveSlider('next'));
    prevBtn.addEventListener('click', () => moveSlider('prev'));
}
