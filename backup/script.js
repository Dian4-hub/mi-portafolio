/* ==========================================================================
   INTERACTIVE LOGIC - DIANA FLORES PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. INITIALIZE LUCIDE ICONS
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. FIXED NAVBAR SCROLL EFFECT
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. MOBILE NAVIGATION MENU
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Open mobile menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileNav.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent body scroll when menu is open
        });
    }

    // Close mobile menu
    const closeMenu = () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileClose) {
        mobileClose.addEventListener('click', closeMenu);
    }

    // Close mobile menu when clicking any link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileNav.classList.contains('active') && 
            !mobileNav.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // 4. INTERSECTION OBSERVER FOR FADE-UP ANIMATIONS
    const fadeUpElements = document.querySelectorAll('.fade-up-init');
    
    const fadeUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the class to trigger the CSS transition
                entry.target.classList.add('fade-up-active');
                // Once it has animated in, we stop observing this element
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Margins to fine-tune trigger timing
    });

    fadeUpElements.forEach(element => {
        fadeUpObserver.observe(element);
    });

    // 5. CONTACT FORM INTERACTIVE SUBMISSION
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit');
    const submitBtnText = submitBtn.querySelector('span');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showFormStatus('Por favor, completa todos los campos requeridos.', 'error');
                return;
            }

            // Set sending state on button
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Enviando...';
            submitBtn.style.opacity = '0.7';

            // Simulate form submission (e.g. mock API request delay of 1.2 seconds)
            setTimeout(() => {
                // Reset button state
                submitBtn.disabled = false;
                submitBtnText.textContent = 'Enviar Mensaje';
                submitBtn.style.opacity = '';

                // Show success feedback
                showFormStatus(`¡Gracias por contactarme, ${name}! He recibido tu mensaje y te responderé lo antes posible.`, 'success');
                
                // Clear the form fields
                contactForm.reset();
            }, 1200);
        });
    }

    function showFormStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = `form-status ${type}`;
        
        // Auto-remove status alert after 6 seconds
        setTimeout(() => {
            formStatus.style.opacity = '0';
            setTimeout(() => {
                formStatus.style.display = 'none';
                formStatus.style.opacity = '1';
                formStatus.className = 'form-status';
            }, 300);
        }, 6000);
    }
});
