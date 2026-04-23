/**
 * KALİYELİ YAŞAM - Helal Yaşam Sitesi
 * JavaScript Dosyası
 */

// ========================================
// DOM Content Loaded
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initScrollToTop();
    initContactForm();
    initCurrentYear();
    initSmoothScroll();
});

// ========================================
// Loading Screen
// ========================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    if (!loadingScreen) return;
    
    // Sayfa tamamen yüklendikten sonra loading screen'i gizle
    window.addEventListener('load', function() {
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
            
            // Tamamen kaldırmak için
            setTimeout(function() {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll durumuna göre navbar stilini değiştir
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // İlk kontrol
    
    // Mobil menü toggle
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Body scroll engelleme
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Menü linklerine tıklandığında menüyü kapat
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Aktif menü öğesini belirle (scroll position'a göre)
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavLink, { passive: true });
}

// ========================================
// Scroll Animations (AOS-like)
// ========================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    if (animatedElements.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Delay varsa bekle
                const delay = entry.target.getAttribute('data-aos-delay');
                
                if (delay) {
                    setTimeout(function() {
                        entry.target.classList.add('aos-animate');
                    }, parseInt(delay));
                } else {
                    entry.target.classList.add('aos-animate');
                }
                
                // Bir kez animasyon çalıştıktan sonra observer'dan kaldır
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
}

// ========================================
// Scroll to Top Button
// ========================================
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    function toggleScrollTop() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// Contact Form
// ========================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form verilerini al
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Form doğrulama
        if (!data.name || !data.email || !data.subject || !data.message) {
            showNotification('Lütfen tüm alanları doldurun.', 'error');
            return;
        }
        
        // Email doğrulama
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Lütfen geçerli bir e-posta adresi girin.', 'error');
            return;
        }
        
        // Simülasyon: Başarılı gönderim
        showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
        contactForm.reset();
    });
}

// Bildirim göster
function showNotification(message, type) {
    // Var olan bildirimi kaldır
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Yeni bildirim oluştur
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.innerHTML = '\
        <span class="notification-icon">' + (type === 'success' ? '✓' : '✗') + '</span>\
        <span class="notification-message">' + message + '</span>\
        <button class="notification-close">×</button>\
    ';
    
    // Stil ekle
    notification.style.cssText = '\
        position: fixed;\
        top: 100px;\
        right: 20px;\
        padding: 16px 24px;\
        background: ' + (type === 'success' ? '#22c55e' : '#ef4444') + ';\
        color: white;\
        border-radius: 12px;\
        box-shadow: 0 10px 40px -10px rgba(0,0,0,0.3);\
        display: flex;\
        align-items: center;\
        gap: 12px;\
        z-index: 9999;\
        animation: slideIn 0.3s ease;\
        max-width: 400px;\
    ';
    
    // CSS animasyon ekle
    const style = document.createElement('style');
    style.textContent = '\
        @keyframes slideIn {\
            from { transform: translateX(100%); opacity: 0; }\
            to { transform: translateX(0); opacity: 1; }\
        }\
        @keyframes slideOut {\
            from { transform: translateX(0); opacity: 1; }\
            to { transform: translateX(100%); opacity: 0; }\
        }\
        .notification-close {\
            background: none;\
            border: none;\
            color: white;\
            font-size: 20px;\
            cursor: pointer;\
            padding: 0 4px;\
            margin-left: 8px;\
        }\
    ';
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Kapat butonu
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(function() {
            notification.remove();
        }, 300);
    });
    
    // Otomatik kapat
    setTimeout(function() {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// ========================================
// Current Year
// ========================================
function initCurrentYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Performance: Passive Event Listeners
// ========================================
// Touch events için passive listener desteği
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {}, { passive: true });
    document.addEventListener('touchmove', function() {}, { passive: true });
}
