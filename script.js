const canvas = document.getElementById("hero-canvas");
const context = canvas.getContext("2d");

const frameCount = 240;

const currentFrame = (index) =>
    `frames/frame_${(index + 1).toString().padStart(6, '0')}.jpg`;

// Preload all images
const images = [];
function preloadImages() {
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
        if (i === 0) {
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                context.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
        }
    }
}
preloadImages();

// ─── Scroll-based Frame Rendering ───────────────────
let scrollState = { current: 0, target: 0, ease: 0.07 };

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScrollTop;
    scrollState.target = Math.min(frameCount - 1, Math.max(0, Math.ceil(scrollFraction * (frameCount - 1))));
});

function renderLoop() {
    scrollState.current += (scrollState.target - scrollState.current) * scrollState.ease;
    const frameIndex = Math.round(scrollState.current);
    if (images[frameIndex] && images[frameIndex].complete) {
        context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(renderLoop);
}
requestAnimationFrame(renderLoop);

// ─── Navbar Glass on Scroll ──────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// ─── Scroll Reveal (IntersectionObserver) ────────────
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger children within a section
            entry.target.style.transitionDelay = `${(Array.from(revealElements).indexOf(entry.target) % 4) * 0.1}s`;
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));
