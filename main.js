// Header scroll effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '72px';
  nav.style.left = '0';
  nav.style.right = '0';
  nav.style.background = '#fff';
  nav.style.padding = '16px 24px';
  nav.style.borderBottom = '1px solid var(--border)';
  nav.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
});

// Cart button feedback
document.querySelectorAll('.btn--full').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent = '담겼습니다!';
    this.style.background = 'linear-gradient(135deg, #27ae60, #1a8a47)';
    setTimeout(() => {
      this.textContent = original;
      this.style.background = '';
    }, 1500);
  });
});

// Newsletter form
const newsletterForm = document.querySelector('.newsletter__form');
newsletterForm.addEventListener('submit', e => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input');
  if (input.value.trim()) {
    const btn = newsletterForm.querySelector('button');
    btn.textContent = '구독 완료!';
    input.value = '';
    setTimeout(() => { btn.textContent = '구독하기'; }, 2000);
  }
});

// Intersection Observer — fade in on scroll
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  }),
  { threshold: 0.1 }
);

document.querySelectorAll(
  '.product-card, .review-card, .category-card, .trust-item, .map-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
