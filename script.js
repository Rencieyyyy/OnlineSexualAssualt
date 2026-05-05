document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SELECTIONS ---
    const burger      = document.getElementById('burger-trigger');
    const sideDrawer  = document.getElementById('side-drawer');
    const overlay     = document.getElementById('menu-overlay');
    const drawerClose = document.getElementById('drawer-close');
    const regBtn      = document.getElementById('reg-btn');
    const dropMenu    = document.getElementById('drop-menu');
    const logoImg     = document.getElementById('logo-display');
    const parallaxTarget = document.getElementById('parallax-target');
    const videoBtn    = document.getElementById('open-video');

    // --- 2. BURGER / DRAWER ---
    const openMenu = () => {
        burger.classList.add('open');
        burger.setAttribute('aria-expanded', 'true');
        sideDrawer.classList.add('active');
        sideDrawer.setAttribute('aria-hidden', 'false');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        sideDrawer.classList.remove('active');
        sideDrawer.setAttribute('aria-hidden', 'true');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    const isMenuOpen = () => sideDrawer.classList.contains('active');

    // Burger click — toggle
    if (burger) burger.addEventListener('click', () => {
        isMenuOpen() ? closeMenu() : openMenu();
    });

    // X button inside drawer
    if (drawerClose) drawerClose.addEventListener('click', closeMenu);

    // Overlay click — close
    if (overlay) overlay.addEventListener('click', closeMenu);

    // Close when any drawer link is clicked
    document.querySelectorAll('.drawer-link, .case-btn').forEach(el => {
        el.addEventListener('click', closeMenu);
    });

    // Keyboard: Escape closes menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen()) closeMenu();
    });

    // --- 3. DESKTOP DROPDOWN ---
    if (regBtn && dropMenu) {
        regBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropMenu.classList.toggle('show');
            // Rotate arrow to match state
            regBtn.classList.toggle('active', isOpen);
        });
    }

    // Close dropdown when clicking anywhere else
    document.addEventListener('click', (e) => {
        if (dropMenu && !regBtn.contains(e.target)) {
            dropMenu.classList.remove('show');
            regBtn.classList.remove('active');
        }
    });

    // --- 4. LOGO AUTO-CYCLE ---
    const logos = ['logo1.png', 'logo2.png', 'logo3.png', 'logo4.png'];
    let logoIdx = 0;

    if (logoImg) {
        setInterval(() => {
            logoImg.classList.add('logo-fade');
            setTimeout(() => {
                logoIdx = (logoIdx + 1) % logos.length;
                logoImg.src = logos[logoIdx];
                logoImg.classList.remove('logo-fade');
            }, 400);
        }, 3500);
    }

    // --- 5. PARALLAX ---
    if (parallaxTarget) {
        window.addEventListener('scroll', () => {
            requestAnimationFrame(() => {
                parallaxTarget.style.transform =
                    `translate3d(0, ${window.pageYOffset * 0.4}px, 0)`;
            });
        });
    }

    // --- 6. VIDEO PLACEHOLDER ---
    if (videoBtn) {
        videoBtn.addEventListener('click', () => {
            alert('Video Player coming soon! Replace this alert with your embed code.');
        });
    }

    // --- 7. RESIZE SAFETY ---
    // If user widens screen while drawer is open, reset cleanly
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && isMenuOpen()) closeMenu();
    });

    // --- 8. SMOOTH ANCHOR SCROLLING ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
// Inside your existing script.js DOMContentLoaded block
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.speaker-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});