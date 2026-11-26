// script.js
// Handle mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Back to top button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    // Clear previous errors
    [nameInput, emailInput, messageInput].forEach(el => {
        el.classList.remove('error');
    });
    formSuccess.textContent = '';

    if (nameInput.value.trim() === '') {
        valid = false;
        nameInput.classList.add('error');
    }
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === '' || !emailRegex.test(emailVal)) {
        valid = false;
        emailInput.classList.add('error');
    }
    if (messageInput.value.trim() === '') {
        valid = false;
        messageInput.classList.add('error');
    }

    if (valid) {
        // Simulate success
        formSuccess.textContent = 'Thank you! Your message has been sent.';
        form.reset();
    }
});
// Smooth scrolling for nav links (if not using CSS scroll-behavior)
const navLinksAnchor = document.querySelectorAll('.nav-links a');
navLinksAnchor.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu after clicking
        if (navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
        }
    });
});
