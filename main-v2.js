/* ============================================================
   해양마루 V2 — main-v2.js
   ============================================================ */

// ── 장바구니 카운트 ──
let cartCount = 0;
const cartBadge = document.getElementById('cartBadge');

function addToCart(btn) {
  const original = btn.textContent;
  btn.textContent = '담겼습니다 ✓';
  btn.classList.add('added');
  btn.disabled = true;

  cartCount++;
  cartBadge.textContent = cartCount;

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

// ── 전체 카테고리 드롭다운 ──
const catTrigger  = document.getElementById('catTrigger');
const catDropdown = document.getElementById('catDropdown');

catTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = catDropdown.classList.toggle('open');
  catTrigger.setAttribute('aria-expanded', isOpen);
});

document.addEventListener('click', () => {
  catDropdown.classList.remove('open');
  catTrigger.setAttribute('aria-expanded', 'false');
});

catDropdown.addEventListener('click', (e) => e.stopPropagation());

function filterCategory(cat) {
  catDropdown.classList.remove('open');
  catTrigger.setAttribute('aria-expanded', 'false');

  // 카테고리 탭으로 이동
  const target = document.querySelector(`[data-tab="${cat}"]`);
  if (target) {
    target.click();
    document.getElementById('category').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ── 카테고리 탭 필터링 ──
const categoryTabs   = document.querySelectorAll('.category-tab');
const categoryPanels = document.querySelectorAll('.category-panel');

categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    categoryTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    categoryPanels.forEach(panel => {
      if (panel.dataset.panel === target) {
        panel.classList.add('active');
        // 새로 보인 카드에 stagger 애니메이션 적용
        animateCards(panel);
      } else {
        panel.classList.remove('active');
      }
    });
  });
});

// ── 이달의 수산물 탭 ──
const seasonTabs   = document.querySelectorAll('.season__tab');
const seasonPanels = document.querySelectorAll('.season__panel');

seasonTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.season;

    seasonTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    seasonPanels.forEach(panel => {
      if (panel.dataset.season === target) {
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
const observerOptions = { threshold: 0.1 };

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children);
      const i = siblings.indexOf(el);
      el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
      el.classList.add('visible');
      cardObserver.unobserve(el);
    }
  });
}, observerOptions);

document.querySelectorAll('.product-card, .review-card').forEach(el => {
  cardObserver.observe(el);
});

// trust-item, flash-card, map-card 개별 페이드인
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.trust-item, .flash-card, .map-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

// ── 당일특가 카운트다운 타이머 ──
function updateTimer() {
  const now   = new Date();
  const end   = new Date();
  end.setHours(23, 59, 59, 0);
  const diff  = Math.max(0, Math.floor((end - now) / 1000));

  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;

  const pad = n => String(n).padStart(2, '0');

  const th = document.getElementById('timer-h');
  const tm = document.getElementById('timer-m');
  const ts = document.getElementById('timer-s');
  if (th) th.textContent = pad(h);
  if (tm) tm.textContent = pad(m);
  if (ts) ts.textContent = pad(s);
}

updateTimer();
setInterval(updateTimer, 1000);

// ── 뉴스레터 ──
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn   = e.target.querySelector('button');

  if (input.value.trim()) {
    btn.textContent = '구독 완료! 🎉';
    input.value = '';
    input.placeholder = '구독해 주셔서 감사합니다';
    setTimeout(() => {
      btn.textContent = '구독하기';
      input.placeholder = '이메일 주소를 입력해 주세요';
    }, 3000);
  }
}

// ── 모바일 메뉴 토글 ──
const menuToggle = document.getElementById('menuToggle');
const nav        = document.querySelector('.nav');
let mobileMenuOpen = false;

menuToggle.addEventListener('click', () => {
  mobileMenuOpen = !mobileMenuOpen;

  if (mobileMenuOpen) {
    nav.style.cssText = `
      display: flex; flex-direction: column; gap: 4px;
      position: absolute; top: 72px; left: 0; right: 0;
      background: #fff; padding: 12px 24px 20px;
      border-bottom: 1px solid var(--border);
      box-shadow: 0 8px 24px rgba(0,0,0,.08);
      z-index: 98;
    `;
  } else {
    nav.style.cssText = 'display: none;';
  }
});

// 초기 상태 — 모바일에서는 nav 숨김
if (window.innerWidth < 768) {
  nav.style.display = 'none';
}
