 // Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    document.querySelector('.layer1').style.transform = `translateY(${scroll * 0.3}px)`;
    document.querySelector('.layer2').style.transform = `translateY(${scroll * 0.5}px)`;
});

// Smooth Section Transitions (Fade-in/Slide-up)
const sections = document.querySelectorAll('.section');
const observerOptions = {
    threshold: 0.1
};
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);
sections.forEach(section => sectionObserver.observe(section));

// Hover already in CSS, this is for click zoom with 3D
function zoomCard(element) {
    element.classList.toggle('zoom');
}

// Contact Button Toggle
document.getElementById('contact-btn').addEventListener('click', () => {
    const info = document.getElementById('contact-info');
    info.classList.toggle('contact-visible');
    info.classList.toggle('contact-hidden');
});

// Scroll to Section
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Eco-Inspired Particle Animation (floating leaves/petals as simple circles for subtlety)
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = 'rgba(0, 179, 161, 0.5)'; // Greenish for eco theme
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 100; i++) { // Subtle number
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});