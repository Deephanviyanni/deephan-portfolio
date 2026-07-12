// Theme Management
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

function getInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return 'dark'; // Default to dark for 3D aesthetic
}

function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThreeJsTheme(theme);
}

setTheme(getInitialTheme());

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

// Mobile Navigation
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

function toggleMobileMenu() {
    mobileMenuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
}

mobileMenuToggle.addEventListener('click', toggleMobileMenu);

navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');

function handleScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleScroll);

// Active nav link based on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Typewriter Effect
const typewriterElement = document.getElementById('typewriter');
const roles = [
    'MBA Candidate (HR • Marketing • Logistics)',
    'Web Developer',
    'AI Enthusiast',
    'Business & Technology Professional'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterTimeout;

function typeWriter() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    typewriterTimeout = setTimeout(typeWriter, typeSpeed);
}

setTimeout(typeWriter, 500);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.section-header, .about-card, .stat-card, .skill-card, .cert-card, .timeline-item, .edu-card, .contact-card, .contact-form-wrapper');

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(element => {
    observer.observe(element);
});

// Animate skill bars and stat counters
const skillProgressBars = document.querySelectorAll('.skill-progress');
const statNumbers = document.querySelectorAll('.stat-number');
let animatedSkills = false;
let animatedStats = false;

function animateSkillBars() {
    const skillsSection = document.getElementById('skills');
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const triggerBottom = window.innerHeight * 0.8;

    if (sectionTop < triggerBottom && !animatedSkills) {
        skillProgressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
        animatedSkills = true;
    }
}

function animateStats() {
    const aboutSection = document.querySelector('.about');
    const sectionTop = aboutSection.getBoundingClientRect().top;
    const triggerBottom = window.innerHeight * 0.8;

    if (sectionTop < triggerBottom && !animatedStats) {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const start = 0;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(start + (target - start) * easeOut);
                stat.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
        animatedStats = true;
    }
}

window.addEventListener('scroll', () => {
    animateSkillBars();
    animateStats();
});

animateSkillBars();
animateStats();

// Skills tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');

        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');

        const activePanel = document.getElementById(tabId);
        const bars = activePanel.querySelectorAll('.skill-progress');
        bars.forEach(bar => {
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = bar.getAttribute('data-width') + '%';
            }, 100);
        });
    });
});

// 3D Tilt Effect
function initTilt() {
    const tiltElements = document.querySelectorAll('[data-tilt]');

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -10;
            const rotateY = (x - centerX) / centerX * 10;

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;

            const shine = element.querySelector('.card-shine');
            if (shine) {
                const shineX = ((x / rect.width) * 100);
                const shineY = ((y / rect.height) * 100);
                shine.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)`;
                shine.style.opacity = '1';
            }
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
            const shine = element.querySelector('.card-shine');
            if (shine) {
                shine.style.opacity = '0';
            }
        });
    });
}

initTilt();

// Contact Form
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    if (!name || !email || !message) {
        showFormStatus('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    setTimeout(() => {
        showFormStatus('Thank you for your message! I will get back to you soon.', 'success');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;

    setTimeout(() => {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
    }, 5000);
}

// Set footer year
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Three.js 3D Background
let scene, camera, renderer, particles, lines;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

function initThreeJS() {
    const canvas = document.getElementById('webgl-bg');
    if (!canvas) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 100;
        posArray[i + 1] = (Math.random() - 0.5) * 100;
        posArray[i + 2] = (Math.random() - 0.5) * 100;

        colorsArray[i] = 0.4;
        colorsArray[i + 1] = 0.4;
        colorsArray[i + 2] = 1.0;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Create connection lines
    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.15
    });

    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(particlesCount * particlesCount * 6);
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    lines.frustumCulled = false;
    scene.add(lines);

    document.addEventListener('mousemove', onDocumentMouseMove);
    window.addEventListener('resize', onWindowResize);

    animateThreeJS();
}

function updateThreeJsTheme(theme) {
    if (!particles || !lines) return;

    const colorsArray = particles.geometry.attributes.color.array;
    const primaryColor = new THREE.Color(0x6366f1);
    const secondaryColor = new THREE.Color(0xec4899);

    for (let i = 0; i < colorsArray.length; i += 3) {
        const color = Math.random() > 0.5 ? primaryColor : secondaryColor;
        colorsArray[i] = color.r;
        colorsArray[i + 1] = color.g;
        colorsArray[i + 2] = color.b;
    }

    particles.geometry.attributes.color.needsUpdate = true;

    if (theme === 'light') {
        lines.material.opacity = 0.08;
        lines.material.color.setHex(0x6366f1);
    } else {
        lines.material.opacity = 0.15;
        lines.material.color.setHex(0x6366f1);
    }
}

function onDocumentMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) / 2;
    mouseY = (event.clientY - windowHalfY) / 2;
}

function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

function animateThreeJS() {
    requestAnimationFrame(animateThreeJS);

    if (particles && camera && renderer) {
        particles.rotation.x += 0.0003;
        particles.rotation.y += 0.0005;

        particles.rotation.x += (mouseY * 0.00005 - particles.rotation.x) * 0.05;
        particles.rotation.y += (mouseX * 0.00005 - particles.rotation.y) * 0.05;

        updateLines();

        renderer.render(scene, camera);
    }
}

function updateLines() {
    if (!particles || !lines) return;

    const positions = particles.geometry.attributes.position.array;
    const linePositions = lines.geometry.attributes.position.array;
    let lineIndex = 0;
    const maxDistance = 15;

    for (let i = 0; i < positions.length; i += 3) {
        let connections = 0;
        for (let j = i + 3; j < positions.length && connections < 3; j += 3) {
            const dx = positions[i] - positions[j];
            const dy = positions[i + 1] - positions[j + 1];
            const dz = positions[i + 2] - positions[j + 2];
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < maxDistance) {
                linePositions[lineIndex++] = positions[i];
                linePositions[lineIndex++] = positions[i + 1];
                linePositions[lineIndex++] = positions[i + 2];
                linePositions[lineIndex++] = positions[j];
                linePositions[lineIndex++] = positions[j + 1];
                linePositions[lineIndex++] = positions[j + 2];
                connections++;
            }
        }
    }

    // Clear remaining positions
    for (let i = lineIndex; i < linePositions.length; i++) {
        linePositions[i] = 0;
    }

    lines.geometry.attributes.position.needsUpdate = true;
}

// Floating particles in hero
function createHeroParticles() {
    const heroParticles = document.getElementById('heroParticles');
    if (!heroParticles) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('span');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        heroParticles.appendChild(particle);
    }
}

createHeroParticles();

// 3D Cube Mouse Follow
function initCubeMouseFollow() {
    const cubeScene = document.getElementById('cubeScene');
    if (!cubeScene) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', (e) => {
        const rect = cubeScene.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        targetX = (e.clientY - centerY) / 20;
        targetY = (e.clientX - centerX) / 20;
    });

    function animateCube() {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        cubeScene.style.transform = `rotateX(${-currentX}deg) rotateY(${currentY}deg)`;
        requestAnimationFrame(animateCube);
    }

    animateCube();
}

initCubeMouseFollow();

// Initialize Three.js if available
if (typeof THREE !== 'undefined') {
    initThreeJS();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (typewriterTimeout) {
        clearTimeout(typewriterTimeout);
    }
});
