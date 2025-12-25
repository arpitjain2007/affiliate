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

// Approximate unique visitor counter using CountAPI + localStorage
const visitorCountEl = document.getElementById('visitor-count');

if (visitorCountEl) {
  const NAMESPACE = 'amsterdamtouristguide.com';
  const KEY = 'rijksmuseum-unique-visitors';
  const localStorageKey = 'rijksmuseum_unique_visitor_counted';

  const alreadyCounted = typeof window !== 'undefined' && window.localStorage
    ? window.localStorage.getItem(localStorageKey)
    : null;

  const endpoint = alreadyCounted
    ? `https://api.countapi.xyz/get/${encodeURIComponent(NAMESPACE)}/${encodeURIComponent(KEY)}`
    : `https://api.countapi.xyz/hit/${encodeURIComponent(NAMESPACE)}/${encodeURIComponent(KEY)}`;

  fetch(endpoint)
    .then((res) => res.json())
    .then((data) => {
      if (data && typeof data.value === 'number') {
        visitorCountEl.textContent = data.value.toLocaleString();
        if (!alreadyCounted && window.localStorage) {
          window.localStorage.setItem(localStorageKey, '1');
        }
      }
    })
    .catch(() => {
      visitorCountEl.textContent = '—';
    });
}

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


