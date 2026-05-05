// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hide');
  }, 1500);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = Math.random() * 15 + 8;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.4 + 0.1;
    p.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      background: ${Math.random() > 0.5 ? '#c9a84c' : '#ffffff'};
      border-radius: 50%;
      left: ${x}%; top: ${y}%;
      opacity: ${opacity};
      animation: floatParticle ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    container.appendChild(p);
  }
}

const style = document.createElement('style');
style.textContent = `
  @keyframes floatParticle {
    0% { transform: translate(0, 0) scale(1); opacity: 0.1; }
    50% { opacity: 0.5; }
    100% { transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random()*40+10)}px, -${Math.floor(Math.random()*60+20)}px) scale(1.5); opacity: 0.1; }
  }
`;
document.head.appendChild(style);
createParticles();

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// Hero counters
const heroNums = document.querySelectorAll('.hs-num');
let heroCountersDone = false;

// Stats counters
const statNums = document.querySelectorAll('.stat-num');
let statsCountersDone = false;

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Hero counters
      if (entry.target.id === 'hero' && !heroCountersDone) {
        heroCountersDone = true;
        heroNums.forEach(el => {
          animateCounter(el, parseInt(el.dataset.target), 2000);
        });
      }

      // Stats counters
      if (entry.target.id === 'stats' && !statsCountersDone) {
        statsCountersDone = true;
        statNums.forEach(el => {
          animateCounter(el, parseInt(el.dataset.target), 2000);
        });
      }
    }
  });
}, { threshold: 0.2 });

// Observe sections
document.querySelectorAll('section').forEach(s => observer.observe(s));

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .project-card, .about-card, .stat-item, .ci-item, .gallery-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== FORM HANDLER =====
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#4dff99';
  btn.style.color = '#000';
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
}

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#c9a84c' : '';
  });
});

// ===== GALLERY TOGGLE =====
function toggleGallery() {
  const grid = document.getElementById('galleryGrid');
  const btn = document.getElementById('galleryToggleBtn');
  const isHidden = grid.style.display === 'none';

  if (isHidden) {
    grid.style.display = 'grid';
    grid.style.animation = 'fadeInUp 0.5s ease both';
    btn.textContent = '✕ Hide Gallery';
    btn.style.background = 'transparent';
    btn.style.color = 'var(--gold)';
    btn.style.border = '1px solid var(--gold)';
  } else {
    grid.style.display = 'none';
    btn.textContent = '📷 Show Gallery';
    btn.style.background = '';
    btn.style.color = '';
    btn.style.border = '';
  }
}

// ===== GALLERY LIGHTBOX =====
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  img.src = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
