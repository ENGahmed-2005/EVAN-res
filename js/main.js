// ============================================================
// js/main.js — Event Listeners + App Init
// ============================================================

// ── Reactive listeners ───────────────────────────────────────
State.on('cart-updated', () => {
  updateCartBadge();
  const active = document.querySelector('.page.active')?.id?.replace('-page', '');
  if (active === 'cart') renderCart();
  refreshNavbar();
});

State.on('fav-updated', () => {
  if (document.querySelector('.page.active')?.id === 'menu-page') renderMenuItems();
});

State.on('order-confirmed', () => {
  if (document.querySelector('.page.active')?.id === 'status-page') renderStatus();
  refreshNavbar();
});

// Delegated [data-nav] clicks
document.addEventListener('click', e => {
  const link = e.target.closest('[data-nav]');
  if (link) navigate(link.dataset.nav);
});

// ── Bootstrap ────────────────────────────────────────────────
(function init() {
  applyTheme(State.theme);
  const hadURL = checkURL();

  // Expose all globals for inline onclick handlers
  Object.assign(window, {
    // Core
    navigate, refreshNavbar, updateCartBadge,
    State, Toast,
    // QR
    goQRScan, selectTable, confirmManualTable,
    // Menu
    renderMenu, renderMenuItems, setMenuCat, menuFilter, toggleFavFilter, toggleFav, quickAdd,
    // Cart
    renderCart, applyCoupon,
    // Checkout
    renderCheckout, choosePayment, placeOrder,
    // Status
    renderStatus,
    // History
    renderHistory, repeatOrder,
    // About
    renderAbout,
  });

  if (!State.tableNumber) {
    // First visit: show QR scan page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('qr-scan-page').classList.add('active');
    document.getElementById('navbar').innerHTML = buildNavbar('qr-scan');
    applyTheme(State.theme);
    renderQRScan();
  } else {
    // Returning visit: go home
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('home-page').classList.add('active');
    document.getElementById('navbar').innerHTML = buildNavbar('home');
    applyTheme(State.theme);
    renderHome();
    if (hadURL) navigate('menu');
  }

  // Hide custom loading screen
  const loader = document.getElementById('loading-screen');
  if (loader) {
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 10000);
  }
})();
