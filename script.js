window.addEventListener('load', () => {
    document.body.style.visibility = "visible";
});

document.getElementById('link').addEventListener('click', function() {
    window.open('https://store.steampowered.com/publisher/mypixel-studios', '_blank');
});

document.addEventListener('DOMContentLoaded', () => {
    // Icons initialization
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Page load animation
    setTimeout(() => document.body.classList.add('loaded'), 50);

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', mobileMenu.classList.contains('hidden') ? 'menu' : 'x');
                lucide.createIcons();
            }
        });

        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // Intersection Observers
    const themeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
                });
            }
        });
    }, {
        threshold: window.innerWidth < 768 ? 0.1 : 0.2,
        rootMargin: window.innerWidth < 768 ? "-10% 0px -10% 0px" : "-20% 0px -20% 0px"
    });

    document.querySelectorAll('section[id]').forEach(section => {
        themeObserver.observe(section);
    });

    // Reveal animation with mobile optimization
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                window.requestAnimationFrame(() => {
                    entry.target.classList.add('is-visible');
                });
                revealObserver.unobserve(entry.target);
            }
        });
    }, { 
        threshold: window.innerWidth < 768 ? 0.05 : 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));

    // Video placeholder with mobile support
    document.querySelectorAll('.video-placeholder').forEach(container => {
        container.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            const isMobile = window.innerWidth < 768;
            
            this.innerHTML = `<iframe class="w-full h-full object-cover animate-in fade-in" 
                              src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1${isMobile ? '&playsinline=1' : ''}" 
                              frameborder="0" 
                              allow="autoplay; encrypted-media${isMobile ? '; fullscreen' : ''}" 
                              allowfullscreen 
                              ${isMobile ? 'playsinline' : ''}
                              style="will-change: transform"></iframe>`;
            this.classList.remove('cursor-pointer', 'group', 'group/vid');
        });
    });

    // Smooth scroll for anchor links with mobile optimization
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offset = window.innerWidth < 768 ? 80 : 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Touch gesture optimization for mobile
    if ('ontouchstart' in window) {
        document.querySelectorAll('.glass-card, .group').forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = '';
            });
        });
    }

    // Resize handler for responsive adjustments
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Reinitialize observers on resize
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 250);
    });

    // Prevent horizontal scroll on mobile
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
});