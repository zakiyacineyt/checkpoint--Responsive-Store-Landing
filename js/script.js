/* ========================================
   SCRIPT JAVASCRIPT - BOUTIQUE MODERNE
   ======================================== */

// ========================================
// INITIALISATION ET VARIABLES GLOBALES
// ========================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const backToTopBtn = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

// ========================================
// MENU MOBILE
// ========================================

/**
 * Toggle du menu mobile
 * Affiche ou cache le menu de navigation sur mobile
 */
function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
}

// Event listener pour le bouton menu mobile
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================

/**
 * Configuration du défilement fluide pour tous les liens d'ancrage
 * Ferme automatiquement le menu mobile après navigation
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fermer le menu mobile après le clic
                if (mobileMenu) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// Initialiser le smooth scroll
setupSmoothScroll();

// ========================================
// BOUTON "RETOUR EN HAUT"
// ========================================

/**
 * Affiche/cache le bouton "retour en haut" selon la position du scroll
 */
function handleBackToTop() {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.remove('hidden');
    } else {
        backToTopBtn.classList.add('hidden');
    }
}

// Event listener pour le scroll
window.addEventListener('scroll', handleBackToTop);

// Event listener pour le clic sur le bouton
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// ANIMATIONS AU SCROLL - PRODUITS
// ========================================

/**
 * Configuration de l'Intersection Observer pour les animations
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

/**
 * Initialise les animations pour les cartes de produits
 */
function initProductAnimations() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialiser les animations produits
initProductAnimations();

// ========================================
// GESTION DU PANIER
// ========================================

/**
 * Gère l'ajout de produits au panier
 */
function handleAddToCart() {
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.product-price span:first-child').textContent;
            
            // Animation du bouton
            this.innerHTML = '<i class="fas fa-check mr-2"></i>Ajouté !';
            this.classList.add('bg-green-600');
            this.classList.remove('bg-indigo-600');
            
            // Réinitialiser après 2 secondes
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart mr-2"></i>Acheter maintenant';
                this.classList.remove('bg-green-600');
                this.classList.add('bg-indigo-600');
            }, 2000);
            
            // Notification
            showNotification(`${productName} (${productPrice}) ajouté au panier !`);
        });
    });
}

/**
 * Affiche une notification toast
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fade-in';
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-check-circle mr-3 text-2xl"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialiser la gestion du panier
handleAddToCart();

// ========================================
// FORMULAIRES
// ========================================

/**
 * Gestion du formulaire de contact
 */
function handleContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#name').value;
            const email = this.querySelector('#email').value;
            
            showNotification(`Merci ${name} ! Nous vous répondrons sur ${email} bientôt.`);
            this.reset();
        });
    }
}

/**
 * Gestion du formulaire newsletter
 */
function handleNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            showNotification(`Abonnement confirmé pour ${email} !`);
            this.reset();
        });
    }
}

// Initialiser les formulaires
handleContactForm();
handleNewsletterForm();

// ========================================
// FAQ ACCORDÉON
// ========================================

/**
 * Gestion de l'accordéon FAQ
 */
function initFAQAccordion() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            // Fermer toutes les autres réponses
            document.querySelectorAll('.faq-answer').forEach(a => {
                if (a !== answer) {
                    a.classList.add('hidden');
                    const otherIcon = a.previousElementSibling.querySelector('i');
                    otherIcon.classList.remove('fa-chevron-up');
                    otherIcon.classList.add('fa-chevron-down');
                }
            });
            
            // Toggle la réponse actuelle
            answer.classList.toggle('hidden');
            icon.classList.toggle('fa-chevron-down');
            icon.classList.toggle('fa-chevron-up');
        });
    });
}

// Initialiser l'accordéon FAQ
initFAQAccordion();

// ========================================
// COMPTEURS ANIMÉS
// ========================================

/**
 * Animation des compteurs de statistiques
 */
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        if (!target) return;
        
        const duration = 2000; // 2 secondes
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString() + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        
        // Observer pour démarrer l'animation au scroll
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(counter);
    });
}

// Initialiser les compteurs
animateCounters();

// ========================================
// ANIMATIONS TÉMOIGNAGES
// ========================================

/**
 * Animation d'apparition séquentielle des témoignages
 */
function initTestimonialAnimations() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    
    testimonials.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });

    testimonials.forEach(card => testimonialObserver.observe(card));
}

// Initialiser les animations témoignages
initTestimonialAnimations();

// ========================================
// ANIMATIONS STATISTIQUES
// ========================================

/**
 * Animation d'apparition des statistiques
 */
function initStatsAnimations() {
    const stats = document.querySelectorAll('.stat-item');
    
    stats.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 100);
            }
        });
    }, { threshold: 0.3 });

    stats.forEach(item => statsObserver.observe(item));
}

// Initialiser les animations stats
initStatsAnimations();

// ========================================
// EFFET PARALLAXE
// ========================================

/**
 * Effet de parallaxe sur la section hero
 */
function handleParallax() {
    const heroSection = document.querySelector('.hero-section');
    const scrolled = window.pageYOffset;
    
    if (heroSection && scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
}

// Event listener pour le parallaxe
window.addEventListener('scroll', handleParallax);

// ========================================
// NAVIGATION ACTIVE
// ========================================

/**
 * Met à jour le lien de navigation actif selon la section visible
 */
function updateActiveNavigation() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('border-b-2', 'border-indigo-600');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('border-b-2', 'border-indigo-600');
        }
    });
}

// Event listener pour la navigation active
window.addEventListener('scroll', updateActiveNavigation);

// ========================================
// CHARGEMENT DE LA PAGE
// ========================================

/**
 * Actions à effectuer au chargement de la page
 */
window.addEventListener('DOMContentLoaded', () => {
    console.log('🛍️ Boutique Moderne chargée avec succès !');
    
    // Animation du logo au chargement
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.opacity = '0';
        logo.style.transform = 'scale(0.8)';
        setTimeout(() => {
            logo.style.transition = 'all 0.5s ease';
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1)';
        }, 100);
    }
});

// ========================================
// PERFORMANCE ET OPTIMISATIONS
// ========================================

/**
 * Debounce function pour optimiser les événements scroll
 */
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimiser les événements scroll
const optimizedScroll = debounce(() => {
    handleBackToTop();
    handleParallax();
    updateActiveNavigation();
});

window.addEventListener('scroll', optimizedScroll);

// ========================================
// FIN DU SCRIPT
// ========================================

console.log('✅ Tous les scripts sont initialisés');
