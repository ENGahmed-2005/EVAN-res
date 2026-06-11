// ============================================================
// js/ui.js — Theme · Navbar · Router · Utilities
// ============================================================

// ── Theme Management ─────────────────────────────────────────
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t || 'dark');
  document.querySelectorAll('[data-theme-toggle]').forEach(b => {
    b.textContent = t === 'dark' ? '☀️' : '🌙';
  });
}



// ── Navbar Builder ───────────────────────────────────────────
function buildNavbar(active) {
  const pages = [
    { id: 'home',     label: 'الرئيسية',   ok: true },
    { id: 'menu',     label: 'المنيو',      ok: State.canAccessMenu() },
    { id: 'cart',     label: 'الفاتورة',    ok: true },
    { id: 'checkout', label: 'الدفع',        ok: State.canAccessCheckout() },
    { id: 'status',   label: 'حالة الطلب',  ok: State.canAccessStatus() },
    { id: 'history',  label: 'سجل الطلبات', ok: true },
    { id: 'about',    label: 'عن المطعم',   ok: true },
  ];

  const links = pages.map(p => {
    const isActive = active === p.id;
    const isLocked = !p.ok && p.id !== 'home';
    const clickAct = isLocked
      ? `Toast.show('لا يمكن الوصول الآن','warning')`
      : `navigate('${p.id}')`;
    return `<span
      class="nav-link ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''}"
      onclick="${clickAct}">${p.label}</span>`;
  }).join('');

  const tableChip = State.tableNumber
    ? `<div class="table-chip">📍 طاولة ${State.tableNumber}</div>` : '';

  const count = State.cartCount;

  return `
    <nav class="navbar">
      <div class="logo-wrap" onclick="navigate('home')">
        <div class="logo-emblem">EVAN</div>
        <div class="logo-title">
          <span class="logo-name">EVAN</span>
          <span class="logo-sub">Restaurant</span>
        </div>
      </div>
      <div class="nav-links">${links}</div>
      <button class="nav-hamburger" onclick="toggleMobileMenu()" aria-label="القائمة"><span></span><span></span><span></span></button>
      <div class="nav-actions">
        ${tableChip}
        <button class="icon-btn" onclick="navigate('cart')" title="الفاتورة" style="position:relative;">
          🛒
          <span class="cart-badge" id="cart-badge-nav" style="${count > 0 ? '' : 'display:none'}">${count > 0 ? count : ''}</span>
        </button>
      </div>
    </nav>`;
}

function refreshNavbar() {
  const active = document.querySelector('.page.active')?.id?.replace('-page', '') || 'home';
  document.getElementById('navbar').innerHTML = buildNavbar(active);
  applyTheme(State.theme);
  updateDesktopTableIndicator();
}

// ── Application Router ───────────────────────────────────────
const PAGE_RENDERERS = {
  home:      () => renderHome(),
  menu:      () => renderMenu(),
  cart:      () => renderCart(),
  checkout:  () => renderCheckout(),
  status:    () => renderStatus(),
  history:   () => renderHistory(),
  'qr-scan': () => renderQRScan(),
  about:     () => renderAbout(),
};

function navigate(pageId) {
  // Safely stop scanner stream if active when navigating away
  if (typeof stopCameraScanner === 'function') {
    stopCameraScanner();
  }

  // Guard: menu & checkout require a table number
  if ((pageId === 'menu' || pageId === 'checkout') && !State.canAccessMenu()) {
    Toast.show('الرجاء اختيار رقم الطاولة أولاً', 'warning');
    goQRScan();
    return;
  }
  // Guard: checkout requires active items in the cart
  if (pageId === 'checkout' && !State.canAccessCheckout()) {
    Toast.show('لا توجد أصناف في الفاتورة', 'warning');
    navigate('cart');
    return;
  }
  // Guard: status page requires an active order
  if (pageId === 'status' && !State.canAccessStatus()) {
    Toast.show('لا يوجد طلب نشط حالياً', 'warning');
    navigate('menu');
    return;
  }
  if (
    ['menu', 'cart', 'checkout', 'status'].includes(pageId)
    && !State.tableNumber
  ) {
    Toast.show('يرجى اختيار رقم الطاولة أولاً', 'warning');
    goQRScan();
    return;
  }
  
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById(`${pageId}-page`);
  if (!pg) { console.warn('Page not found:', pageId); return; }
  pg.classList.add('active');
  document.getElementById('navbar').innerHTML = buildNavbar(pageId);
  applyTheme(State.theme);
  updateDesktopTableIndicator();
  
  // Scroll to top on page transition
  window.scrollTo({ top: 0, behavior: 'smooth' });
  PAGE_RENDERERS[pageId]?.();
}

// ── Utility Functions ────────────────────────────────────────
function updateCartBadge() {
  const b = document.getElementById('cart-badge-nav');
  if (!b) return;
  const count = State.cartCount;
  b.textContent = count > 0 ? count : '';
  b.style.display = count > 0 ? 'flex' : 'none';
}

/** 
 * URL parameter checks: ?table=5 → auto-select table number
 */
function checkURL() {
  const p = new URLSearchParams(window.location.search).get('table');
  if (p && !isNaN(p)) {
    const n = parseInt(p);
    if (n >= 1 && n <= 99) { State.setTable(n); return true; }
  }
  return false;
}

// ── Mobile Responsive Menu Toggle ────────────────────────────
function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
}

// ── Desktop Table Number Identification Banner ───────────────
/**
 * Update the floating table identification badge visible on desktop layouts
 */
function updateDesktopTableIndicator() {
  let container = document.getElementById('desktop-table-indicator-root');
  if (!container) {
    container = document.createElement('div');
    container.id = 'desktop-table-indicator-root';
    document.body.appendChild(container);
  }

  if (State.tableNumber) {
    container.innerHTML = `
      <div class="desktop-table-indicator" onclick="navigate('qr-scan')">
        <span class="indicator-icon">🍽️</span>
        <span class="indicator-text">Table <strong>${State.tableNumber}</strong></span>
      </div>
    `;
    container.style.display = 'block';
  } else {
    container.style.display = 'none';
  }
}
