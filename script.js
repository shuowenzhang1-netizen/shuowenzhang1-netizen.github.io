const header = document.querySelector('[data-header]');
const progress = document.querySelector('.page-progress i');

const updateScrollState = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? scrollY / max : 0;
  header.classList.toggle('scrolled', scrollY > 40);
  progress.style.transform = `scaleX(${ratio})`;
};

addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

// The complete resume is visible even when JavaScript cannot run.
// Hide content for animation only after the observer is ready.
if ('IntersectionObserver' in window) {
  try {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -36px' });

    document.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.transitionDelay = `${(index % 3) * 65}ms`;
      revealObserver.observe(element);
    });
    document.documentElement.classList.add('reveal-ready');
  } catch {
    document.documentElement.classList.remove('reveal-ready');
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
