// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
  }, 1800);
});

// CUSTOM CURSOR
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursor-dot');
let mx = 0, my = 0, cx = 0, cy = 0;

window.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
});

function animateCursor() {
  cx += (mx - cx) * 0.15;
  cy += (my - cy) * 0.15;
  cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .project').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

// NAV HIDE ON SCROLL DOWN
let lastScroll = 0;
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const s = window.pageYOffset;
  if (s > lastScroll && s > 100) nav.classList.add('hidden');
  else nav.classList.remove('hidden');
  lastScroll = s;
});

// PARALLAX ORBS
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  document.querySelectorAll('.orb').forEach((orb, i) => {
    const factor = (i + 1) * 0.5;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// TILT EFFECT
document.querySelectorAll('[data-tilt]').forEach(card => {
  const visual = card.querySelector('.project-visual');
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    visual.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(0.98)`;
  });
  card.addEventListener('mouseleave', () => {
    visual.style.transform = '';
  });
});

// ANIMATED COUNTERS
const counters = document.querySelectorAll('.stat-num');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.count;
      let current = 0;
      const step = target / 60;
      const tick = () => {
        current += step;
        if (current < target) {
          el.textContent = Math.floor(current);
          requestAnimationFrame(tick);
        } else {
          el.textContent = target;
        }
      };
      tick();
      obs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => obs.observe(c));

// LIVE CLOCKS
function updateClocks() {
  const opts = { hour: '2-digit', minute: '2-digit', hour12: false };
  try {
    document.getElementById('clock-lisbon').textContent =
      new Date().toLocaleTimeString('en-GB', { ...opts, timeZone: 'Europe/Lisbon' });
    document.getElementById('clock-tokyo').textContent =
      new Date().toLocaleTimeString('en-GB', { ...opts, timeZone: 'Asia/Tokyo' });
  } catch (e) {}
}
updateClocks();
setInterval(updateClocks, 1000);