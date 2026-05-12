/* =====================================================
   CONSULTORIOS PSICOLÓGICOS VEC — JavaScript
   ===================================================== */

/* ---- AOS init ---- */
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 55,
});

/* ---- Navbar scroll ---- */
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ---- Mobile menu ---- */
function openMenu() {
  navMenu.classList.add('open');
  navToggle.classList.add('open');
  navOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  navMenu.classList.remove('open');
  navToggle.classList.remove('open');
  navOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  navMenu.classList.contains('open') ? closeMenu() : openMenu();
});
navOverlay.addEventListener('click', closeMenu);

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ---- Smooth scroll polyfill (Safari < 15.4) ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Active nav link on scroll ---- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link[href^="#"]');

const secObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.35, rootMargin: '-80px 0px 0px 0px' });

sections.forEach(s => secObserver.observe(s));

/* ---- FAQ accordion ---- */
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ---- Contact form → WhatsApp ---- */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const phone   = document.getElementById('fphone').value.trim();
  const service = document.getElementById('fservice').value;
  const msg     = document.getElementById('fmsg').value.trim();

  if (!name) {
    document.getElementById('fname').focus();
    return;
  }

  let text = `Hola! Me contacto desde la web de VEC.%0A%0A`;
  text += `*Nombre:* ${encodeURIComponent(name)}%0A`;
  if (phone)   text += `*Teléfono:* ${encodeURIComponent(phone)}%0A`;
  if (service) text += `*Servicio:* ${encodeURIComponent(service)}%0A`;
  if (msg)     text += `*Mensaje:* ${encodeURIComponent(msg)}%0A`;

  form.style.display = 'none';
  formSuccess.classList.add('show');

  setTimeout(() => {
    window.open(`https://wa.me/5491167682397?text=${text}`, '_blank');
  }, 1000);
});

/* ---- Subtle parallax on hero shapes (desktop only) ---- */
if (window.innerWidth > 900) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const shapes = document.querySelectorAll('.hero-shapes .shape');
    shapes.forEach((shape, i) => {
      const speed = [0.15, 0.08, 0.12][i] ?? 0.1;
      shape.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });
}

/* ---- Stat cards micro-hover sound (visual only) ---- */
document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'all .3s ease';
  });
});

/* ---- Service cards: ripple on click ---- */
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const circle = document.createElement('span');
    const diameter = Math.max(card.clientWidth, card.clientHeight);
    const rect = card.getBoundingClientRect();
    circle.style.cssText = `
      position:absolute; width:${diameter}px; height:${diameter}px;
      left:${e.clientX - rect.left - diameter / 2}px;
      top:${e.clientY - rect.top - diameter / 2}px;
      background:rgba(133,75,136,.1); border-radius:50%;
      transform:scale(0); animation:ripple .6s ease-out forwards;
      pointer-events:none; z-index:0;
    `;
    if (!document.querySelector('#ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = '@keyframes ripple { to { transform:scale(4); opacity:0; } }';
      document.head.appendChild(style);
    }
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  });
});

/* ---- Reveal hero content with stagger on load ---- */
window.addEventListener('load', () => {
  document.querySelector('.hero-content')?.classList.add('loaded');
});
