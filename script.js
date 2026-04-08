// Scroll Reveal Animation Strategy
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
// Check once on load
revealOnScroll();

// Nav background change on scroll
const nav = document.querySelector('.glass-nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(5, 5, 5, 0.8)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.8)';
    } else {
        nav.style.background = 'rgba(5, 5, 5, 0.4)';
        nav.style.boxShadow = 'none';
    }
});
