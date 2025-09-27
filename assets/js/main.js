const snippetButtons = document.querySelectorAll('[data-snippet]');

snippetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.snippet);
        target.classList.toggle('visible');
        btn.textContent = target.classList.contains('visible') ? 'Hide code' : 'View code';
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach((sec) => observer.observe(sec));
