// ===========================
// Pune Fitness Hub - JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // ===========================
    // Mobile Menu Toggle
    // ===========================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            // Toggle hamburger animation
            const icons = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                icons[0].style.transform = 'rotate(45deg)';
                icons[0].style.transformOrigin = 'center';
                icons[1].style.opacity = '0';
                icons[2].style.transform = 'rotate(-45deg)';
                icons[2].style.transformOrigin = 'center';
            } else {
                icons[0].style.transform = 'none';
                icons[1].style.opacity = '1';
                icons[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icons = menuToggle.querySelectorAll('span');
                icons[0].style.transform = 'none';
                icons[1].style.opacity = '1';
                icons[2].style.transform = 'none';
            });
        });
    }

    // ===========================
    // Smooth Scroll for Anchor Links
    // ===========================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Prevent default behavior for # links
            if (href === '#') return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();

                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===========================
    // Scroll Animation (Intersection Observer)
    // ===========================
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            element.classList.add('reveal');
            revealObserver.observe(element);
        });
    }

    // ===========================
    // Navbar Scroll Effect
    // ===========================
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(18, 18, 18, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(18, 18, 18, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // ===========================
    // Contact Form Validation
    // ===========================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const form = contactForm;
        const formGroup = form.querySelector('.form-group');
        const formWrapper = form.closest('.contact-form-wrapper');
        const submitBtn = form.querySelector('button[type="submit"]');

        // Phone number format validation
        const phoneInput = form.querySelector('#phone');
        const nameInput = form.querySelector('#name');
        const messageInput = form.querySelector('#message');

        function validatePhone(phone) {
            // Remove non-digit characters
            const cleanPhone = phone.replace(/\D/g, '');

            // Allow +91 followed by 10 digits
            if (/^[\+91][0-9]{10}$/.test(phone) ||
                /^[0-9]{10}$/.test(phone)) {
                return true;
            }
            return false;
        }

        function validatePhoneField() {
            const phone = phoneInput.value;

            if (!phone) {
                formGroup.classList.add('error');
            } else if (!validatePhone(phone)) {
                formGroup.classList.add('error');
            } else {
                formGroup.classList.remove('error');
            }

            // Validate all fields
            validateAllFields();
        }

        function validateName() {
            if (!nameInput.value.trim()) {
                formGroup.classList.add('error');
                validateAllFields();
            }
        }

        function validateMessage() {
            if (!messageInput.value.trim()) {
                formGroup.classList.add('error');
                validateAllFields();
            }
        }

        function validateAllFields() {
            const allValid = validateName() && validateMessage();
            if (allValid && validatePhoneField()) {
                showSuccessMessage();
            }
        }

        // Add event listeners
        form.addEventListener('submit', function(e) {

            validateAllFields();

            if (allValid) {
                submitForm();
            }
        });

        phoneInput.addEventListener('input', validatePhone);
        phoneInput.addEventListener('blur', validatePhone);
        nameInput.addEventListener('input', validateName);
        messageInput.addEventListener('input', validateMessage);

        // Phone formatting
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.startsWith('+91')) {
                value = '+91 ' + value.substring(2);
            } else if (value.length > 0) {
                value = '91 ' + value;
            }

            e.target.value = value;
        });

        // Show success message
        function showSuccessMessage() {
            const message = submitBtn.nextElementSibling;
            if (message) {
                message.style.display = 'none';
            }
        }

        // Submit form to backend (placeholder)
        function submitForm() {
            const formData = new FormData(form);

            // In a real application, you would send this to your backend
            console.log('Form submitted:', {
                name: formData.get('name'),
                phone: formData.get('phone'),
                message: formData.get('message')
            });

            // Show success message
            const successMsg = document.createElement('div');
            successMsg.classList.add('form-success');
            successMsg.innerHTML = `
                <div class="form-success-icon">&#10004;</div>
                <p>Thank you, ${nameInput.value}! Your message has been sent successfully.</p>
            `;

            form.appendChild(successMsg);
            successMsg.classList.add('show');

            // Reset form
            form.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.classList.remove('show');
            }, 5000);
        }
    }

    // ===========================
    // Service Cards Parallax Effect
    // ===========================
    const serviceCards = document.querySelectorAll('.service-card');

    if (window.matchMedia('(min-width: 769px)').matches) {
        const servicesSection = document.querySelector('.services');

        if (servicesSection) {
            const servicesObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const rect = entry.target.getBoundingClientRect();

                        serviceCards.forEach((card, index) => {
                            card.style.transform = `translateY(${(index * 30)}px)`;
                            card.style.opacity = '1';
                            card.style.transition = `all 0.5s ease ${index * 0.1}s`;
                        });

                        servicesObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            servicesObserver.observe(servicesSection);
        }
    }

    // ===========================
    // About Stats Counter Animation
    // ===========================
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (element, target) => {
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current);

            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    };

    const aboutSection = document.querySelector('.about');

    if (aboutSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(stat => {
                        const target = parseInt(stat.textContent);
                        animateCounter(stat, target);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(aboutSection);
    }

    // ===========================
    // Prevent horizontal scroll
    // ===========================
    if (window.innerWidth <= 992) {
        document.body.style.overflowX = 'hidden';
    }
});

// ===========================
// Handle window resize
// ===========================
window.addEventListener('resize', function() {
    if (window.innerWidth > 992) {
        document.body.style.overflowX = '';
    } else {
        document.body.style.overflowX = 'hidden';
    }
});
