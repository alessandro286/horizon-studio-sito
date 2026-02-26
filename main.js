// ===== SIDEBAR TOGGLE =====
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const toggle = document.getElementById('menuToggle');

function openMenu() {
  sidebar.classList.add('open');
  overlay.classList.add('visible');
  toggle.classList.add('active');
}
function closeMenu() {
  sidebar.classList.remove('open');
  overlay.classList.remove('visible');
  toggle.classList.remove('active');
}

toggle.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeMenu() : openMenu();
});
overlay.addEventListener('click', closeMenu);

// Close on link click
document.querySelectorAll('.sidebar-nav a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== FADE IN ANIMATIONS =====
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => observer.observe(el));

// ===== CLOSE ON ESC =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});
