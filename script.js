/* ============================================
   INNSOLE - JavaScript Functionality
   Form Submission, Smooth Scrolling, Navigation
   ============================================ */

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// NAVIGATION ACTIVE STATE
// ============================================
const navItems = document.querySelectorAll('.nav-item');
const headerNavLinks = document.querySelectorAll('.header-nav .nav-link');
const sections = document.querySelectorAll('.section');

// Update active nav item on scroll
function updateActiveNav() {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 150) {
            currentSection = section.getAttribute('id');
        }
    });

    // Update bottom nav (mobile)
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === currentSection) {
            item.classList.add('active');
        }
    });

    // Update header nav (desktop)
    headerNavLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Throttle scroll event for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveNav();
    });
});

// ============================================
// PRE-BOOKING FORM SUBMISSION (DUMMY MODE)
// ============================================
const prebookForm = document.getElementById('prebookForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

prebookForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Hide previous messages
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';

    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        city: document.getElementById('city').value,
        medicineType: document.getElementById('medicineType').value,
        quantity: document.getElementById('quantity').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    // Disable submit button during submission
    const submitButton = prebookForm.querySelector('.btn-submit');
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

    // ============================================
    // DUMMY SUBMISSION (Demo Mode)
    // ============================================
    // Simulate API call with setTimeout
    setTimeout(() => {
        // Log form data to console (for demo purposes)
        console.log('📋 Pre-Booking Submitted (Demo Mode):');
        console.log('=====================================');
        console.log('Name:', formData.fullName);
        console.log('Phone:', formData.phone);
        console.log('Email:', formData.email);
        console.log('City:', formData.city);
        console.log('Medicine Type:', formData.medicineType);
        console.log('Quantity:', formData.quantity);
        console.log('Message:', formData.message);
        console.log('Timestamp:', formData.timestamp);
        console.log('=====================================');

        // Show success message
        successMessage.style.display = 'flex';

        // Reset form
        prebookForm.reset();

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;

        // Hide success message after 8 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 8000);

    }, 1500); // Simulate 1.5 second API call

    // ============================================
    // BACKEND INTEGRATION (For Production)
    // ============================================
    // Uncomment the code below when backend is ready:
    /*
    try {
        const BACKEND_URL = 'YOUR_BACKEND_URL/api/prebooking';
        
        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const result = await response.json();
        
        // Show success message
        successMessage.style.display = 'flex';
        
        // Reset form
        prebookForm.reset();
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
        
    } catch (error) {
        console.error('Error submitting form:', error);
        
        // Show error message
        errorMessage.style.display = 'flex';
        
        // Scroll to error message
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Hide error message after 5 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    } finally {
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    }
    */
});

// ============================================
// FORM VALIDATION ENHANCEMENTS
// ============================================
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');

// Phone number validation (Indian format)
phoneInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }
    e.target.value = value;
});

// Email validation feedback
emailInput.addEventListener('blur', function (e) {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email)) {
        e.target.style.borderColor = 'var(--error)';
    } else {
        e.target.style.borderColor = 'var(--gray-200)';
    }
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================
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

// Observe all cards and feature items
document.querySelectorAll('.highlight-card, .feature-item, .contact-card, .founder-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🏥 INNSOLE - Medical-Grade Cooling Device', 'color: #2A7CC7; font-size: 20px; font-weight: bold;');
console.log('%c✅ Website loaded successfully!', 'color: #10B981; font-size: 14px;');
console.log('%c📝 Demo Mode Active:', 'color: #F59E0B; font-size: 14px; font-weight: bold;');
console.log('Form submissions will show success message without backend (check console for form data)');
