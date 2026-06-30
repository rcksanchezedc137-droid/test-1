// ===========================
// Monthsary Website Script
// ===========================

// ---- 1. Floating hearts background (runs on every page) ----
function createFloatingHearts() {
  const container = document.querySelector('.floating-hearts');
  if (!container) return;

  const symbols = ['❤', '💕', '💗', '✨'];
  const count = 18;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.classList.add('heart');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (0.9 + Math.random() * 1.6) + 'rem';
    heart.style.animationDuration = (8 + Math.random() * 10) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(heart);
  }
}

// ---- 2. Highlight active nav link ----
function setActiveNavLink() {
  const links = document.querySelectorAll('nav a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentHash = window.location.hash.replace('#', '');

  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    const [linkPath, linkHash] = href.split('#');
    const isSectionLink = Boolean(linkHash);
    const isActive = isSectionLink
      ? currentHash === linkHash && currentPath === 'index.html'
      : linkPath === currentPath;

    link.classList.toggle('active', isActive);
  });
}

// ---- 3. Days-together counter (home page) ----
// 🔧 EDIT THIS DATE to the day you officially got together!
const RELATIONSHIP_START_DATE = '2025-12-01'; // YYYY-MM-DD

function updateDaysCounter() {
  const daysEl = document.getElementById('days-count');
  const sinceEl = document.getElementById('since-date');
  if (!daysEl) return;

  const start = new Date(RELATIONSHIP_START_DATE + 'T00:00:00');
  const now = new Date();
  const diffTime = now - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  daysEl.textContent = diffDays >= 0 ? diffDays : 0;

  if (sinceEl) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    sinceEl.textContent = 'since ' + start.toLocaleDateString('en-US', options);
  }
}

// ---- 4. Gallery lightbox ----
function setupLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || items.length === 0) return;

  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.close-btn');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return; // skip placeholder items with no image yet
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ---- 5. Envelope / letter reveal (letter page) ----
function setupEnvelope() {
  const envelope = document.getElementById('envelope');
  const letterPaper = document.getElementById('letter-paper');
  const hint = document.getElementById('envelope-hint');
  if (!envelope || !letterPaper) return;

  envelope.addEventListener('click', () => {
    const alreadyOpen = envelope.classList.contains('open');
    envelope.classList.toggle('open');

    if (!alreadyOpen) {
      setTimeout(() => {
        letterPaper.classList.add('show');
        letterPaper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 500);
      if (hint) hint.textContent = 'Tap the envelope again to close it 💌';
    } else {
      letterPaper.classList.remove('show');
      if (hint) hint.textContent = 'Tap the envelope to open your letter 💌';
    }
  });
}

// ---- Run everything once DOM is ready ----
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  setActiveNavLink();
  updateDaysCounter();
  setupLightbox();
  setupEnvelope();
  window.addEventListener('hashchange', setActiveNavLink);
});
