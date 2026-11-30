document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        heroSection.classList.add('loaded');
    }

    const reveals = document.querySelectorAll('.reveal:not(.revealed)');
    if (reveals.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(el => io.observe(el));
    }
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }
});