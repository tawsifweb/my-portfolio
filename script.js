/* ==================== PORTFOLIO WEBSITE - ADVANCED JAVASCRIPT ==================== */

// ==================== THEME MANAGER ==================== 
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        this.setupToggle();
    }

    setupToggle() {
        const toggle = document.getElementById('themeToggle');
        toggle.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.theme);
        localStorage.setItem('theme', this.theme);
    }

    applyTheme(theme) {
        const body = document.body;
        if (theme === 'light') {
            body.classList.add('light-mode');
            document.getElementById('themeToggle').querySelector('.theme-icon').textContent = '☀️';
        } else {
            body.classList.remove('light-mode');
            document.getElementById('themeToggle').querySelector('.theme-icon').textContent = '🌙';
        }
    }
}

// ==================== PRELOADER ==================== 
class Preloader {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.hidePreloader();
    }

    hidePreloader() {
        setTimeout(() => {
            if (this.preloader) {
                this.preloader.style.animation = 'fadeOut 0.6s ease-in-out forwards';
                setTimeout(() => {
                    this.preloader.style.display = 'none';
                }, 600);
            }
        }, 1000);
    }
}

// ==================== CUSTOM CURSOR ==================== 
class CursorManager {
    constructor() {
        this.canvas = document.getElementById('cursorCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.animate();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    handleMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;

        // Create particles
        if (Math.random() > 0.8) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = {
            x: this.mouseX,
            y: this.mouseY,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            life: 1,
            size: Math.random() * 3 + 1
        };
        this.particles.push(particle);
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw cursor
        this.drawCursor();

        // Update and draw particles
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;
            p.vy += 0.1; // Gravity

            if (p.life > 0) {
                this.ctx.save();
                this.ctx.globalAlpha = p.life;
                this.ctx.fillStyle = 'rgb(0, 217, 255)';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.restore();
                return true;
            }
            return false;
        });

        requestAnimationFrame(() => this.animate());
    }

    drawCursor() {
        // Draw outer circle
        this.ctx.strokeStyle = 'rgb(0, 217, 255)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(this.mouseX, this.mouseY, 12, 0, Math.PI * 2);
        this.ctx.stroke();

        // Draw inner dot
        this.ctx.fillStyle = 'rgb(0, 217, 255)';
        this.ctx.beginPath();
        this.ctx.arc(this.mouseX, this.mouseY, 4, 0, Math.PI * 2);
        this.ctx.fill();

        // Draw connecting lines
        if (this.particles.length > 0) {
            const closestParticle = this.particles.reduce((closest, p) => {
                const dist = Math.hypot(p.x - this.mouseX, p.y - this.mouseY);
                return dist < Math.hypot(closest.x - this.mouseX, closest.y - this.mouseY) ? p : closest;
            });

            const dist = Math.hypot(closestParticle.x - this.mouseX, closestParticle.y - this.mouseY);
            if (dist < 100) {
                this.ctx.strokeStyle = `rgba(0, 217, 255, ${1 - dist / 100})`;
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(this.mouseX, this.mouseY);
                this.ctx.lineTo(closestParticle.x, closestParticle.y);
                this.ctx.stroke();
            }
        }
    }
}

// ==================== TYPING ANIMATION ==================== 
class TypingAnimation {
    constructor() {
        this.textElement = document.getElementById('typingText');
        this.texts = [
            'Web Developer & Graphic Designer',
            'Creative Problem Solver',
            'UI/UX Enthusiast',
            'Full Stack Developer'
        ];
        this.currentIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.start();
    }

    start() {
        this.typeText();
    }

    typeText() {
        const currentText = this.texts[this.currentIndex];

        if (this.isDeleting) {
            this.charIndex--;
        } else {
            this.charIndex++;
        }

        this.textElement.textContent = currentText.substring(0, this.charIndex);

        let speed = this.isDeleting ? 50 : 100;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            speed = 2000; // Pause
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.currentIndex = (this.currentIndex + 1) % this.texts.length;
            speed = 500;
        }

        setTimeout(() => this.typeText(), speed);
    }
}

// ==================== SMOOTH SCROLLING ==================== 
class SmoothScroll {
    constructor() {
        this.isScrolling = false;
        this.setupScrollLinks();
    }

    setupScrollLinks() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);
                if (target && !this.isScrolling) {
                    this.smoothScrollTo(target);
                }
            });
        });
    }

    smoothScrollTo(element) {
        if (this.isScrolling) return;
        
        this.isScrolling = true;
        const targetPosition = element.getBoundingClientRect().top + window.scrollY - 100;
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        const duration = 600; // Reduced from 1000ms to 600ms for faster, smoother scrolling
        let start = null;

        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);

            // Improved easing function for smoother animation
            const easeProgress = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            window.scrollTo(0, startPosition + distance * easeProgress);

            if (elapsed < duration) {
                requestAnimationFrame(animation);
            } else {
                this.isScrolling = false;
            }
        };

        requestAnimationFrame(animation);
    }
}

// ==================== SCROLL ANIMATIONS ==================== 
class ScrollAnimations {
    constructor() {
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe all elements that need animation
        document.querySelectorAll('.service-card, .portfolio-card, .stat-card, .skill-item').forEach(el => {
            observer.observe(el);
        });
    }
}

// ==================== ANIMATED COUNTERS ==================== 
class AnimatedCounters {
    constructor() {
        this.setupCounters();
    }

    setupCounters() {
        const options = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    this.animateCounter(counter);
                    observer.unobserve(counter);
                }
            });
        }, options);

        document.querySelectorAll('.stat-number').forEach(el => {
            observer.observe(el);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const start = Date.now();

        const updateCounter = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);

            // Easing
            const easeProgress = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            const current = Math.floor(target * easeProgress);
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        updateCounter();
    }
}

// ==================== PORTFOLIO FILTERING ==================== 
class PortfolioFilter {
    constructor() {
        this.setupFilters();
    }

    setupFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioCards = document.querySelectorAll('.portfolio-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                // Filter cards
                portfolioCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.style.display = '';
                        card.classList.add('fade-in');
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
}

// ==================== SIDEBAR NAVIGATION ==================== 
class SidebarNav {
    constructor() {
        this.sidebar = document.getElementById('sidebar');
        this.sidebarToggle = document.getElementById('sidebarToggle');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.setupToggle();
        this.setupNavLinks();
        this.setupScrollDetection();
    }

    setupToggle() {
        this.sidebarToggle.addEventListener('click', () => {
            this.sidebar.classList.toggle('active');
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.sidebar.contains(e.target) && !this.sidebarToggle.contains(e.target)) {
                this.sidebar.classList.remove('active');
            }
        });
    }

    setupNavLinks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.sidebar.classList.remove('active');
            });
        });
    }

    setupScrollDetection() {
        const sections = document.querySelectorAll('section');

        window.addEventListener('scroll', () => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 300;
                if (scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === current) {
                    link.classList.add('active');
                }
            });
        });
    }
}

// ==================== BACK TO TOP BUTTON ==================== 
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (scrollY > 300) {
                this.button.classList.add('show');
            } else {
                this.button.classList.remove('show');
            }
        });

        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==================== FORM HANDLER ==================== 
class FormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this.form);
        const data = {
            name: this.form.querySelector('input[type="text"]').value,
            email: this.form.querySelector('input[type="email"]').value,
            subject: this.form.querySelectorAll('input[type="text"]')[1].value,
            message: this.form.querySelector('textarea').value
        };

        // Validate
        if (!data.name || !data.email || !data.subject || !data.message) {
            alert('Please fill in all fields');
            return;
        }

        // Here you would typically send the data to a server
        console.log('Form submitted:', data);

        // Success message
        alert('Thank you for your message! I\'ll get back to you soon.');
        this.form.reset();
    }
}

// ==================== 3D HOVER EFFECT ==================== 
class HoverEffect3D {
    constructor() {
        this.setupCards();
    }

    setupCards() {
        const cards = document.querySelectorAll('.service-card, .portfolio-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.handleHover(e));
            card.addEventListener('mouseleave', () => this.resetCard(card));
        });
    }

    handleHover(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }

    resetCard(card) {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    }
}

// ==================== PARALLAX SCROLLING ==================== 
class ParallaxScrolling {
    constructor() {
        this.setupParallax();
    }

    setupParallax() {
        const parallaxElements = document.querySelectorAll('.gradient-blob');

        window.addEventListener('scroll', () => {
            parallaxElements.forEach((el, index) => {
                const speed = 0.5 + index * 0.1;
                el.style.transform = `translateY(${window.scrollY * speed}px)`;
            });
        });
    }
}

// ==================== INITIALIZATION ==================== 
document.addEventListener('DOMContentLoaded', () => {
    new Preloader();
    new ThemeManager();
    new CursorManager();
    new TypingAnimation();
    new SmoothScroll();
    new ScrollAnimations();
    new AnimatedCounters();
    new PortfolioFilter();
    new SidebarNav();
    new BackToTop();
    new FormHandler();
    new HoverEffect3D();
    new ParallaxScrolling();

    console.log('🚀 Portfolio website loaded successfully!');
});

// Handle skill progress animation on page load
window.addEventListener('load', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.classList.add('fade-in');
    });
});