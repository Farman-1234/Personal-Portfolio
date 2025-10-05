// ===========================
// PAGE NAVIGATION SYSTEM
// ===========================

/**
 * Shows the selected page and hides all others
 * @param {string} pageId - The ID of the page to display
 */
function showPage(pageId) {
    // Get all pages
    const pages = document.querySelectorAll('.page');
    
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Close mobile menu if open
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.remove('active');
    }
    
    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===========================
// MOBILE MENU TOGGLE
// ===========================

/**
 * Toggles the mobile navigation menu
 */
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================

/**
 * Adds/removes class on navbar when scrolling
 */
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===========================
// CLOSE MOBILE MENU ON OUTSIDE CLICK
// ===========================

/**
 * Closes mobile menu when clicking outside of it
 */
document.addEventListener('click', function(event) {
    const navLinks = document.getElementById('navLinks');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    // Check if click is outside nav and menu button
    if (navLinks && mobileMenuBtn) {
        if (!navLinks.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            navLinks.classList.remove('active');
        }
    }
});

// ===========================
// PROFILE IMAGE HANDLER
// ===========================

/**
 * Handles profile image loading
 * Shows icon if image fails to load
 */
window.addEventListener('DOMContentLoaded', function() {
    const profileImg = document.getElementById('profileImg');
    const profileIcon = document.querySelector('.profile-icon');
    
    if (profileImg) {
        profileImg.addEventListener('error', function() {
            // If image fails to load, show icon
            profileImg.style.display = 'none';
            if (profileIcon) {
                profileIcon.style.display = 'block';
            }
        });
        
        profileImg.addEventListener('load', function() {
            // If image loads successfully, hide icon
            if (profileIcon) {
                profileIcon.style.display = 'none';
            }
        });
    }
    
    // Handle about page image
    const aboutPhoto = document.querySelector('.about-photo');
    if (aboutPhoto) {
        aboutPhoto.addEventListener('error', function() {
            // Create fallback element
            const fallback = document.createElement('div');
            fallback.style.width = '100%';
            fallback.style.height = '250px';
            fallback.style.borderRadius = '15px';
            fallback.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            fallback.style.display = 'flex';
            fallback.style.alignItems = 'center';
            fallback.style.justifyContent = 'center';
            fallback.style.color = 'white';
            fallback.style.fontSize = '4rem';
            fallback.innerHTML = '<i class="fas fa-user"></i>';
            
            aboutPhoto.parentNode.replaceChild(fallback, aboutPhoto);
        });
    }
});

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================

/**
 * Adds smooth scrolling to all anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for actual anchor links, not # links that trigger functions
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// TYPING EFFECT FOR TAGLINE (Optional)
// ===========================

/**
 * Creates a typing effect for the tagline
 * Uncomment to enable
 */
/*
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Activate typing effect on page load
window.addEventListener('DOMContentLoaded', function() {
    const tagline = document.querySelector('.tagline');
    if (tagline) {
        const originalText = tagline.textContent;
        typeWriter(tagline, originalText);
    }
});
*/

// ===========================
// ANIMATE ON SCROLL (Optional Enhancement)
// ===========================

/**
 * Adds animation to elements when they come into view
 * Uncomment to enable
 */
/*
function animateOnScroll() {
    const elements = document.querySelectorAll('.skill-category, .project-card, .cert-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Activate animation on scroll
window.addEventListener('DOMContentLoaded', animateOnScroll);
*/

// ===========================
// PROJECT CARD HOVER EFFECT ENHANCEMENT
// ===========================

/**
 * Adds 3D tilt effect to project cards on hover
 * Uncomment to enable
 */
/*
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});
*/

// ===========================
// KEYBOARD NAVIGATION
// ===========================

/**
 * Allows navigation between pages using keyboard
 */
document.addEventListener('keydown', function(event) {
    // ESC key closes mobile menu
    if (event.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    }
});

// ===========================
// PRELOADER (Optional)
// ===========================

/**
 * Shows loading animation while page loads
 * Uncomment to enable
 */
/*
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});
*/

// ===========================
// CONSOLE MESSAGE
// ===========================

/**
 * Displays a message in the console
 */
console.log('%c👨‍💻 Mohd Farman - Data Analyst Portfolio', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cLooking for a passionate Data Analyst? Let\'s connect!', 'color: #764ba2; font-size: 14px;');
console.log('%c📧 Email: farmanshaikh764@gmail.com', 'color: #555; font-size: 12px;');
console.log('%c🔗 GitHub: https://github.com/Farman-1234', 'color: #555; font-size: 12px;');

// ===========================
// FORM VALIDATION (For future contact form)
// ===========================

/**
 * Validates contact form inputs
 * Ready for when you add a contact form
 */
function validateContactForm(formData) {
    const errors = [];
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Name validation
    if (formData.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    // Message validation
    if (formData.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// ===========================
// LOCAL STORAGE (Save user preferences)
// ===========================

/**
 * Saves the last visited page
 */
function saveLastPage(pageId) {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('lastVisitedPage', pageId);
    }
}

/**
 * Loads the last visited page on return
 */
function loadLastPage() {
    if (typeof(Storage) !== "undefined") {
        const lastPage = localStorage.getItem('lastVisitedPage');
        if (lastPage && document.getElementById(lastPage)) {
            showPage(lastPage);
        }
    }
}

// Optional: Uncomment to enable last page memory
// window.addEventListener('DOMContentLoaded', loadLastPage);

// ===========================
// UTILITY FUNCTIONS
// ===========================

/**
 * Copies text to clipboard
 * @param {string} text - Text to copy
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

/**
 * Formats phone number
 * @param {string} phone - Phone number to format
 */
function formatPhone(phone) {
    return phone.replace(/(\d{2})(\d{5})(\d{5})/, '+$1 $2-$3');
}

// ===========================
// PRINT FUNCTIONALITY
// ===========================

/**
 * Prepares page for printing
 */
function preparePrint() {
    window.print();
}

// Add keyboard shortcut for print (Ctrl+P)
document.addEventListener('keydown', function(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
        event.preventDefault();
        preparePrint();
    }
});