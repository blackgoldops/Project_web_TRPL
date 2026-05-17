/**
 * REKAYASA INTERAKSI WEBSITE - ANGKRINGAN SEDUHAN KAWAN
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCustomCursor();
    initNavigationSPA();
    initMenuFilter();
    initOrderWhatsApp();
    initNavbarScroll();
});

/* 1. MENGATUR LAYAR LOADING (LOADER) */
function initLoader() {
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            animateCounters();
        }, 1200);
    });
}

/* 2. KURSOR ANIMASI CUSTOM */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursor-ring');
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        
        requestAnimationFrame(animateRing);
    }
    animateRing();
}

/* 3. SISTEM NAVIGASI SINGLE PAGE APPLICATION (SPA) DENGAN ANIMASI */
function initNavigationSPA() {
    const navItems = document.querySelectorAll('[data-target]');
    const sections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            if (!targetSection || targetSection.classList.contains('active')) return;

            sections.forEach(sec => {
                sec.classList.remove('active');
            });

            document.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
                if (nav.getAttribute('data-target') === targetId) {
                    nav.classList.add('active');
                }
            });

            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (targetId === 'tentang') {
                setTimeout(animateCounters, 400);
            }
        });
    });
}

/* 4. ANIMASI HITUNG ANGKA STATISTIK */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-num');
    
    counters.forEach(counter => {
        if (counter.dataset.animated) return;
        counter.dataset.animated = "true";

        const target = parseInt(counter.getAttribute('data-count'), 10);
        let count = 0;
        const speed = target / 60;

        const updateCount = () => {
            count += speed;
            if (count < target) {
                counter.innerText = Math.floor(count);
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target + '+';
            }
        };
        updateCount();
    });
}

/* 5. FILTER MENU INTERAKTIF */
function initMenuFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                const category = card.getAttribute('data-cat');
                
                if (filterValue === 'semua' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });
}

/* 6. INTEGRASI WHATSAPP UNTUK TOMBOL PESAN */
function initOrderWhatsApp() {
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            const phoneNumber = "6281234567890";
            const text = `Halo Angkringan Seduhan Kawan! 🙏\n\nSaya tertarik dan ingin memesan menu: *${itemName}*.\nApakah bisa disiapkan malam ini?\n\nTerima kasih banyak!`;
            
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        });
    });
}

/* 7. EFEK NAVBAR SKROL */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}