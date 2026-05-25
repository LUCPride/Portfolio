/**
 * PORTFOLIO - DOUTI Pakidame Luc
 * Institut Africain d'Informatique (IAI-Togo) - 2ème Année
 * Scripts Interactifs & Accessibilité
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions
    initTheme();
    initHamburgerMenu();
    initTypingEffect();
    initScrollEffects();
    initSkillBars();
    initProjectFilters();
    initAccessibleFormValidation();
    initParticles();
    initScrollToTop();
});

/* ==========================================================================
   THEME MANAGER (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply initial theme
    document.documentElement.setAttribute('data-theme', storedTheme);
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

/* ==========================================================================
   HAMBURGER MENU (MOBILE)
   ========================================================================== */
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

/* ==========================================================================
   DYNAMIC TYPING EFFECT (HERO)
   ========================================================================== */
function initTypingEffect() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) return;

    const words = [
        "Étudiant IAI-Togo", 
        "Développeur Fullstack", 
        "Passionné de Bases de Données", 
        "Futur Ingénieur Logiciel"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            // Add character
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }

        // State changes
        if (!isDeleting && charIndex === currentWord.length) {
            // Word finished, pause before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word completely deleted, move to next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small break before starting next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start effect
    setTimeout(type, 1000);
}

/* ==========================================================================
   SCROLL EFFECTS & NAVIGATION TRACKING
   ========================================================================== */
function initScrollEffects() {
    const header = document.querySelector('header');
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. Shrink header and add backdrop blur on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Scroll Reveal Animations (Intersection Observer)
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 3. Active Nav Menu Track on Scroll
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.4 // Highlight when 40% of the section is visible
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // 4. Fallback for Header Shrink (if CSS support checks fail for scroll animations)
    if (!CSS.supports('(animation-timeline: scroll())')) {
        // JS scroll listener covers header shrinking smoothly
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.padding = "5px 0";
            } else {
                header.style.padding = "15px 0";
            }
        });
    }
}

/* ==========================================================================
   ANIMATED SKILL BARS (Triggered on Scroll)
   ========================================================================== */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill[data-skill]');
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-skill') + '%';
                // Small timeout for staggered effect after parent reveals
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 300);
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => {
        bar.style.width = '0'; // Ensure all start at 0
        observer.observe(bar);
    });
}

/* ==========================================================================
   PROJECTS FILTER SHUFFLE
   ========================================================================== */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                // Add elegant fade out scale down transitions
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || card.classList.contains(filterValue)) {
                        card.style.display = 'flex';
                        // Small timeout to allow browser layout calculation before animating
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
}

/* ==========================================================================
   ACCESSIBLE FORM VALIDATION (Liaison :user-invalid / aria-invalid)
   ========================================================================== */
function initAccessibleFormValidation() {
    const updateAriaState = (event) => {
        const input = event.target;
        if (!input.matches?.('input, textarea, select')) return;

        // Check if the browser currently considers this input "user-invalid"
        const isUserInvalid = input.matches(':user-invalid');

        if (isUserInvalid) {
            input.setAttribute('aria-invalid', 'true');
        } else {
            input.removeAttribute('aria-invalid');
        }
    };

    // Listen on the document to handle interactions dynamically
    // Use capture phase (true) because focus/blur do not bubble
    document.addEventListener('blur', updateAriaState, true);
    document.addEventListener('focus', updateAriaState, true);

    // Update on input if we've already shown an error, so the error clears immediately
    document.addEventListener('input', (event) => {
        const input = event.target;
        if (!input.matches?.('input, textarea, select')) return;

        const hasAriaInvalid = input.hasAttribute('aria-invalid');
        const ariaInvalid = input.getAttribute('aria-invalid');
        if (hasAriaInvalid && ariaInvalid === 'true') {
            updateAriaState(event);
        }
    });

    // FALLBACK for older browsers that do not support :user-invalid native selector
    const UserInvalidFallback = (() => {
        const dirtyState = new WeakMap();

        const updateState = (input) => {
            const isValid = input.checkValidity();

            // Toggle visual class and programmatic state
            input.classList.toggle('user-invalid-fallback', !isValid);
            input.classList.toggle('user-valid-fallback', isValid);

            if (!isValid) {
                input.setAttribute('aria-invalid', 'true');
            } else {
                input.removeAttribute('aria-invalid');
            }
        };

        const handleEvent = (event) => {
            const input = event.target;

            // Handle form reset
            if (event.type === 'reset' && input.matches?.('form')) {
                const controls = input.elements || [];
                for (const control of controls) {
                    dirtyState.delete(control);
                    control.classList.remove('user-invalid-fallback');
                    control.classList.remove('user-valid-fallback');
                    control.removeAttribute('aria-invalid');
                }
                return;
            }

            if (!input.matches?.('input, textarea, select')) return;

            if (event.type === 'input' || event.type === 'change') {
                const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
                state.hasInteracted = true;
                dirtyState.set(input, state);
                if (state.hasBlurred) {
                    updateState(input);
                }
            } else if (event.type === 'blur') {
                const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
                state.hasBlurred = true;
                dirtyState.set(input, state);
                if (state.hasInteracted) {
                    updateState(input);
                }
            }
        };

        const init = () => {
            if (CSS.supports('selector(:user-invalid)')) return;

            document.addEventListener('blur', handleEvent, true);
            document.addEventListener('input', handleEvent, true);
            document.addEventListener('change', handleEvent, true);
            document.addEventListener('reset', handleEvent, true);
        };

        return { init };
    })();

    // Initialize the fallback if needed
    UserInvalidFallback.init();
    
    // Add real-time user notification (alert) if they submit an invalid form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            if (!contactForm.checkValidity()) {
                e.preventDefault();
                // Find first invalid element and focus it
                const firstInvalid = contactForm.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
            } else {
                // Envoi via Mailto simple (Action locale native)
                e.preventDefault();
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = 'Ouverture de votre messagerie...';
                submitBtn.disabled = true;
                
                // Récupération des valeurs
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // Construction du sujet et du corps du mail
                const subject = `Contact Portfolio - ${name}`;
                const body = `Nom complet : ${name}\nAdresse e-mail : ${email}\n\nMessage :\n${message}`;
                
                // Encodage des caractères spéciaux
                const mailtoUrl = `mailto:doutiluc0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                
                // Déclenchement de l'application de messagerie
                window.location.href = mailtoUrl;
                
                // Succès immédiat et réinitialisation
                setTimeout(() => {
                    submitBtn.style.background = 'var(--accent-primary)';
                    submitBtn.innerHTML = '✓ Messagerie Ouverte !';
                    contactForm.reset();
                    showNotification("Votre application de messagerie a été ouverte pour envoyer l'e-mail.");
                    
                    setTimeout(() => {
                        submitBtn.style.background = '';
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 3000);
                }, 1000);
            }
        });
    }
}

/* ==========================================================================
   DYNAMIC TOAST NOTIFICATION
   ========================================================================== */
function showNotification(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.right = '30px';
    toast.style.background = 'var(--glass-bg)';
    toast.style.border = '1px solid var(--accent-primary)';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.webkitBackdropFilter = 'blur(10px)';
    toast.style.color = 'var(--text-primary)';
    toast.style.padding = '16px 24px';
    toast.style.borderRadius = 'var(--border-radius-sm)';
    toast.style.boxShadow = '0 10px 30px var(--glass-shadow)';
    toast.style.zIndex = '10000';
    toast.style.transform = 'translateY(100px)';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    
    // Add text content
    toast.innerHTML = `<div style="display:flex;align-items:center;gap:12px">
        <span style="color:var(--accent-primary);font-size:1.2rem;font-weight:700">✓</span>
        <span>${message}</span>
    </div>`;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    }, 100);
    
    // Animate out
    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 5000);
}

/* ==========================================================================
   PARTICLE CANVAS BACKGROUND (HERO)
   ========================================================================== */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        const hero = document.getElementById('hero');
        if (!hero) return;
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }

    function createParticles() {
        particles = [];
        const count = Math.min(60, Math.floor(canvas.width * canvas.height / 15000));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4,
                opacity: Math.random() * 0.4 + 0.1,
                color: Math.random() > 0.5 ? '16, 185, 129' : '245, 158, 11'
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
            // Update position
            p.x += p.speedX;
            p.y += p.speedY;

            // Wrap around edges
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Draw particle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
            ctx.fill();

            // Draw connections to nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const dx = p.x - particles[j].x;
                const dy = p.y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${p.color}, ${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });

        animationId = requestAnimationFrame(drawParticles);
    }

    // Pause animation when hero is not visible (performance)
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                drawParticles();
            } else {
                cancelAnimationFrame(animationId);
            }
        });
    }, { threshold: 0 });

    resize();
    createParticles();
    drawParticles();

    const heroSection = document.getElementById('hero');
    if (heroSection) heroObserver.observe(heroSection);

    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });
}

/* ==========================================================================
   SCROLL TO TOP BUTTON
   ========================================================================== */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
