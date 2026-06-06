// Translation functionality
let currentLanguage = localStorage.getItem('selectedLanguage') || 'en';

function setLanguage(langCode) {
    console.log('setLanguage called with:', langCode);

    if (!translations[langCode]) {
        console.error('Language not found:', langCode);
        console.log('Available languages:', Object.keys(translations));
        return;
    }

    console.log('Language data found for:', langCode);

    currentLanguage = langCode;
    localStorage.setItem('selectedLanguage', langCode);
    document.documentElement.lang = langCode;

    // Update all elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    console.log(`Found ${elements.length} elements to translate`);

    elements.forEach((element, index) => {
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations[langCode], key);

        console.log(`Element ${index}: ${key} => "${translation}"`);

        if (translation) {
            // Check if element has child elements (like gradient-text span)
            if (element.children.length === 0) {
                element.textContent = translation;
            } else {
                // For elements with children, update only text nodes
                element.childNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        node.textContent = translation;
                    }
                });
            }
        } else {
            console.warn(`No translation found for key: ${key}`);
        }
    });

    console.log('Translation complete');
}

function getNestedTranslation(obj, path) {
    return path.split('.').reduce((current, key) => current && current[key], obj);
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing translations...');
    console.log('Translations available:', typeof translations !== 'undefined');

    // Initialize language selector
    const languageSelect = document.getElementById('languageSelect');

    if (languageSelect) {
        console.log('Language selector found');
        // Set initial value
        languageSelect.value = currentLanguage;

        // Apply saved language
        setLanguage(currentLanguage);

        // Listen for changes
        languageSelect.addEventListener('change', (e) => {
            console.log('Language changed to:', e.target.value);
            setLanguage(e.target.value);
        });
    } else {
        console.error('Language selector not found!');
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate feature cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe steps
    document.querySelectorAll('.step').forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(step);
    });

    // Add click tracking for download buttons
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Analytics tracking could go here
            console.log('Download button clicked');
        });
    });

    // Add audio wave animation variation
    const audioWave = document.querySelector('.audio-wave');
    if (audioWave) {
        setInterval(() => {
            const randomHeight = Math.random() * 50 + 50;
            audioWave.style.height = `${randomHeight}px`;
        }, 1000);
    }
});

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (nav && window.scrollY > 100) {
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
    } else if (nav) {
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Add dynamic gradient animation to hero
window.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        let gradientPosition = 0;

        function animateGradient() {
            gradientPosition += 0.5;
            hero.style.backgroundPosition = `${gradientPosition}% 50%`;
            requestAnimationFrame(animateGradient);
        }

        // Start gradient animation
        animateGradient();
    }
});

// Add parallax effect to phone mockup
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const phoneMockup = document.querySelector('.phone-mockup');
    if (phoneMockup) {
        const rate = scrolled * -0.3;
        phoneMockup.style.transform = `translateY(${rate}px)`;
    }
});