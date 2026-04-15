/* ============================================================
   한입(HANIP) — main-hanip.js
   ============================================================ */

// ── 장바구니 카운트 ──
let cartCount = 0;
const cartBadge = document.getElementById('cartBadge');

function addToCart(btn) {
  const original = btn.textContent;
  btn.textContent = '담겼어요 ✓';
  btn.classList.add('added');
  btn.disabled = true;

  cartCount++;
  cartBadge.textContent = cartCount;
  cartBadge.classList.add('visible');

  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove('added');
    btn.disabled = false;
  }, 1500);
}

// ── 헤더 스크롤 효과 ──
const header    = document.getElementById('header');
const quickMenu = document.getElementById('quickMenu');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 20);
  quickMenu.classList.toggle('visible', y > 200);
});

// ── 모바일 메뉴 토글 ──
const menuToggle = document.getElementById('menuToggle');
const mainNav    = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// 초기 모바일 nav 숨김
if (window.innerWidth < 768) {
  mainNav.style.display = 'none';
}
mainNav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// ── 제품 라인업 탭 (강아지 / 고양이) ──
const speciesTabs   = document.querySelectorAll('.lineup__tab');
const speciesPanels = document.querySelectorAll('.lineup__panel');

speciesTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.species;

    speciesTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    speciesPanels.forEach(panel => {
      if (panel.dataset.panel === target) {
        panel.classList.add('active');
        animateCards(panel);
      } else {
        panel.classList.remove('active');
      }
    });
  });
});

// ── 카드 Stagger 애니메이션 ──
function animateCards(container) {
  const cards = container.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.classList.add('visible');
      });
    });
  });
}

// ── Intersection Observer (스크롤 페이드인) ──
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// product-card stagger
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children);
      const i = siblings.indexOf(el);
      el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
      el.classList.add('visible');
      cardObserver.unobserve(el);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card').forEach(el => cardObserver.observe(el));

document.querySelectorAll(
  '.fade-in, .ing-card, .review-card, .sub-card'
).forEach(el => fadeObserver.observe(el));

// ── FAQ 아코디언 ──
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.toggle('open');

  // 다른 항목 닫기
  document.querySelectorAll('.faq-item').forEach(other => {
    if (other !== item) other.classList.remove('open');
  });
}

// ── 뉴스레터 ──
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn   = e.target.querySelector('button');

  if (input.value.trim()) {
    btn.textContent = '구독 완료 ✓';
    input.value = '';
    input.placeholder = '구독해 주셔서 감사합니다 🐾';
    setTimeout(() => {
      btn.textContent = '구독하기';
      input.placeholder = '이메일 주소를 입력해 주세요';
    }, 3000);
  }
}
