// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.remove('active');
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced IntersectionObserver for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered animation delay
            entry.target.style.animationDelay = `${index * 0.1}s`;
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            
            // Animate progress bars for skill cards
            if (entry.target.classList.contains('skill-card')) {
                const progressBar = entry.target.querySelector('.progress');
                if (progressBar) {
                    const width = progressBar.style.width;
                    progressBar.style.width = '0';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 100);
                }
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(el => {
    observer.observe(el);
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero::before, .hero::after');
    
    if (document.querySelector('.hero')) {
        const heroSection = document.querySelector('.hero');
        const offset = scrolled * 0.5;
        heroSection.style.backgroundPosition = `0% ${offset}px`;
    }
});

// Active navbar link indicator
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.style.color = 'var(--text-dark)';
            });
            const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.style.color = 'var(--primary-color)';
            }
        }
    });
});

// Scroll reveal animations for numbers and stats
const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('[data-reveal]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    revealOnScroll.observe(el);
});

// Counter animation for numbers
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate numbers on scroll
const numberElements = document.querySelectorAll('[data-number]');
const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.getAttribute('data-number'));
            animateCounter(entry.target, target);
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

numberElements.forEach(el => numberObserver.observe(el));

// Page load animations
window.addEventListener('load', () => {
    // Stagger element animations on load
    const elementsToAnimate = document.querySelectorAll('h1, .greeting, .bio, .btn');
    elementsToAnimate.forEach((el, index) => {
        if (!el.style.animation) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100);
        }
    });
});

// Mouse follow effect (subtle)
document.addEventListener('mousemove', (e) => {
    const profileCircle = document.querySelector('.profile-circle');
    if (profileCircle && window.innerWidth > 768) {
        const mouseX = (e.clientX / window.innerWidth) - 0.5;
        const mouseY = (e.clientY / window.innerHeight) - 0.5;
        
        profileCircle.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px)`;
    }
});

// Disable mouse follow on mobile to save performance
if (window.innerWidth <= 768) {
    document.removeEventListener('mousemove', () => {});
}

// Skill card hover effect enhancement
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.setProperty('--rotation', 'rotateY(360deg)');
    });
});

// Project card detail expand
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        const card = this.closest('.project-card');
        card.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    });
    
    link.addEventListener('mouseleave', function() {
        const card = this.closest('.project-card');
        card.style.backgroundColor = 'white';
    });
});

// Prevent layout shift on scroll
document.addEventListener('scroll', () => {
    // Smooth scroll behavior is handled by CSS
}, { passive: true });

// Expand/collapse bio text
const bioToggle = document.getElementById('bioToggle');
const bioExpanded = document.querySelector('.bio-expanded');
const bioContainer = document.querySelector('.bio');
if (bioToggle && bioExpanded && bioContainer) {
    bioToggle.addEventListener('click', () => {
        const isExpanded = bioExpanded.classList.toggle('hidden') === false;
        bioToggle.setAttribute('aria-expanded', String(isExpanded));
        bioToggle.innerHTML = isExpanded ? '<i class="fas fa-chevron-up"></i>' : '<i class="fas fa-chevron-down"></i>';

        bioContainer.classList.toggle('expanded', isExpanded);
    });
}

// Add smooth scroll behavior to the page
document.documentElement.style.scrollBehavior = 'smooth';
