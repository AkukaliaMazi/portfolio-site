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
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Intersection Observer for animations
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

// Observe elements for animation
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Dynamic typing effect for hero subtitle
const subtitle = document.querySelector('.hero p');
const texts = [
    'Cloud Engineer & Infrastructure Architect',
    'AWS Solutions Architect',
    'DevOps & Automation Expert',
    'Multi-Cloud Specialist'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        subtitle.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        subtitle.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

// Start typing effect after page load
setTimeout(typeEffect, 2000);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.3;
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
});

// Mobile menu functionality
const createMobileMenu = () => {
    const nav = document.querySelector('nav .container');
    const navLinks = document.querySelector('.nav-links');
    
    // Check if hamburger already exists
    let hamburger = document.querySelector('.hamburger');
    
    if (window.innerWidth <= 768) {
        if (!hamburger) {
            // Create hamburger menu button
            hamburger = document.createElement('div');
            hamburger.className = 'hamburger';
            hamburger.innerHTML = '☰';
            
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                hamburger.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
            });
            
            nav.appendChild(hamburger);
        }
    } else {
        // Remove hamburger on larger screens
        if (hamburger) {
            hamburger.remove();
        }
        navLinks.classList.remove('active');
        navLinks.style.display = 'flex';
    }
};

// Initialize mobile menu on load
document.addEventListener('DOMContentLoaded', createMobileMenu);
window.addEventListener('resize', createMobileMenu);

// Add active state to current section in navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Add cursor trail effect (optional - can be removed if too much)
const createCursorTrail = () => {
    let lastX = 0;
    let lastY = 0;
    let trails = [];

    document.addEventListener('mousemove', (e) => {
        if (Math.abs(e.clientX - lastX) > 5 || Math.abs(e.clientY - lastY) > 5) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                opacity: 0.6;
                left: ${e.clientX - 4}px;
                top: ${e.clientY - 4}px;
                transition: opacity 0.5s ease;
            `;
            
            document.body.appendChild(trail);
            trails.push(trail);
            
            setTimeout(() => {
                trail.style.opacity = '0';
            }, 100);
            
            setTimeout(() => {
                trail.remove();
                trails = trails.filter(t => t !== trail);
            }, 600);
            
            // Limit number of trails
            if (trails.length > 10) {
                const oldTrail = trails.shift();
                if (oldTrail) oldTrail.remove();
            }
            
            lastX = e.clientX;
            lastY = e.clientY;
        }
    });
};

// Uncomment to enable cursor trail effect
// createCursorTrail();

// Add scroll reveal animation for about section
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const profileImage = entry.target.querySelector('.profile-image');
            const aboutText = entry.target.querySelector('.about-text');
            
            if (profileImage) {
                profileImage.style.animation = 'fadeInUp 0.8s ease forwards';
            }
            if (aboutText) {
                aboutText.style.animation = 'fadeInUp 0.8s ease 0.3s forwards';
                aboutText.style.opacity = '0';
            }
        }
    });
}, { threshold: 0.2 });

const aboutSection = document.querySelector('#about .about-content');
if (aboutSection) {
    aboutObserver.observe(aboutSection);
}

// Console message for developers
console.log('%c👋 Hello Developer!', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cInterested in the code? Check out my GitHub!', 'font-size: 14px; color: #764ba2;');
console.log('%chttps://github.com/AkukaliaMazi', 'font-size: 12px; color: #333;');