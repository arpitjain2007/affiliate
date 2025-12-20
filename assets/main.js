// Simple enhancements for the Rijksmuseum tours mockup

// Set dynamic year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

// Smooth scroll for same-page hash links
document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLAnchorElement)) return;

  const href = target.getAttribute('href');
  if (!href || !href.startsWith('#')) return;

  const section = document.querySelector(href);
  if (!section) return;

  event.preventDefault();
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Simple hero image carousel (auto-rotating)
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-carousel-dots .dot');

if (slides.length > 1) {
  let current = 0;
  const intervalMs = 4500;

  const setActive = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    current = index;
  };

  let timer = window.setInterval(() => {
    const next = (current + 1) % slides.length;
    setActive(next);
  }, intervalMs);

  // Optional: allow hovering dots to jump to a specific slide
  dots.forEach((dot, index) => {
    dot.addEventListener('mouseenter', () => {
      window.clearInterval(timer);
      setActive(index);
      timer = window.setInterval(() => {
        const next = (current + 1) % slides.length;
        setActive(next);
      }, intervalMs);
    });
  });
}


