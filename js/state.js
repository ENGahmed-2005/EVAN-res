// ============================================================
// js/state.js — Global Application State & Event System
// ============================================================
const tableExpire = localStorage.getItem('EVAN_table_expire');

if (tableExpire && Date.now() > parseInt(tableExpire)) {
  localStorage.removeItem('EVAN_table');
  localStorage.removeItem('EVAN_table_expire');
}
const Toast = {
  show(msg, type = 'info') {
    const root = document.getElementById('toast-root');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    root.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 350);
    }, 2800);
  }
};

const State = {
  cart:           JSON.parse(localStorage.getItem('EVAN_cart')          || '[]'),
  tableNumber:    localStorage.getItem('EVAN_table') ? parseInt(localStorage.getItem('EVAN_table')) : null,
  theme:          localStorage.getItem('EVAN_theme') || 'dark',
  pendingOrder:   JSON.parse(localStorage.getItem('EVAN_pending_order') || 'null'),
  confirmedOrder: JSON.parse(localStorage.getItem('EVAN_confirmed_order') || 'null'),
  favorites:      JSON.parse(localStorage.getItem('EVAN_favorites')     || '[]'),
  discountAmount: 0,
  appliedCoupon:  null,

  coupons: {
    'WELCOME10': { type: 'percent', value: 10, label: 'خصم 10%' },
    'EVAN20':     { type: 'fixed',   value: 20, label: 'خصم 20₪' },
    'SPECIAL15': { type: 'percent', value: 15, label: 'خصم 15%' },
  },

  // ── Computed ──────────────────────────────────────────────
  get cartTotal()  { return this.cart.reduce((s, i) => s + i.price * i.qty, 0); },
  get cartCount()  { return this.cart.reduce((s, i) => s + i.qty, 0); },
  get taxAmount()  { return Math.max(0, this.cartTotal - this.discountAmount) * 0.05; },
  get finalTotal() { return Math.max(0, (this.cartTotal - this.discountAmount) * 1.05); },

  // ── Access guards ─────────────────────────────────────────
  canAccessMenu()     { return !!this.tableNumber; },
  canAccessCheckout() { return this.cart.length > 0 && !this.pendingOrder && !this.confirmedOrder; },
  canAccessStatus()   { return !!(this.pendingOrder || this.confirmedOrder); },

  // ── Cart ──────────────────────────────────────────────────
  saveCart() {
    localStorage.setItem('EVAN_cart', JSON.stringify(this.cart));
    this.recalcDiscount();
    this._emit('cart-updated');
  },

  addToCart(item) {
    const ex = this.cart.find(i => i.id === item.id);
    if (ex) ex.qty++;
    else this.cart.push({ ...item, qty: 1 });
    this.saveCart();
    Toast.show(`✓ تمت إضافة "${item.name}"`, 'success');
  },

  removeFromCart(id) {
    this.cart = this.cart.filter(i => i.id !== id);
    this.saveCart();
  },

  updateQty(id, delta) {
    const it = this.cart.find(i => i.id === id);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) this.removeFromCart(id);
    else this.saveCart();
  },

  clearCart() {
    this.cart = [];
    this.discountAmount = 0;
    this.appliedCoupon  = null;
    localStorage.removeItem('EVAN_discount');
    this.saveCart();
  },

  // ── Favorites ────────────────────────────────────────────
  toggleFavorite(id) {
    this.favorites = this.favorites.includes(id)
      ? this.favorites.filter(f => f !== id)
      : [...this.favorites, id];
    localStorage.setItem('EVAN_favorites', JSON.stringify(this.favorites));
    this._emit('fav-updated');
  },
  isFavorite(id) { return this.favorites.includes(id); },

  // ── Coupons ───────────────────────────────────────────────
  applyCoupon(code) {
    const c = this.coupons[code.toUpperCase()];
    if (!c) return { ok: false, msg: 'رمز الكوبون غير صالح' };
    const disc = c.type === 'percent'
      ? this.cartTotal * c.value / 100
      : Math.min(c.value, this.cartTotal);
    this.discountAmount = disc;
    this.appliedCoupon  = code.toUpperCase();
    return { ok: true, msg: `تم تطبيق ${c.label} 🎉` };
  },
  recalcDiscount() {
    if (this.appliedCoupon) this.applyCoupon(this.appliedCoupon);
    else this.discountAmount = 0;
  },

  // ── Table ────────────────────────────────────────────────
  setTable(num) {
    const n = parseInt(num);

    if (!n || n < 1 || n > 99) return false;

    this.tableNumber = n;

    localStorage.setItem('EVAN_table', n);

    localStorage.setItem('EVAN_table_expire', Date.now() + (2 * 60 * 60 * 1000));

    Toast.show(`✅ تم تسجيل طاولة رقم ${n}`, 'success');

    return true;
  },

  // ── Orders ───────────────────────────────────────────────
  createOrder(data) {
    const order = {
      ...data,
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      status: 'pending_approval',
      createdAt: new Date().toISOString()
    };
    this.pendingOrder = order;
    localStorage.setItem('EVAN_pending_order', JSON.stringify(order));
    this.clearCart();
    return order;
  },

  confirmOrder() {
    if (!this.pendingOrder) return false;
    this.confirmedOrder = {
      ...this.pendingOrder,
      status: 'preparing',
      confirmedAt: new Date().toISOString()
    };
    const hist = this.getHistory();
    hist.unshift(this.confirmedOrder);
    localStorage.setItem('EVAN_orders',           JSON.stringify(hist.slice(0, 50)));
    localStorage.setItem('EVAN_confirmed_order',  JSON.stringify(this.confirmedOrder));
    localStorage.removeItem('EVAN_pending_order');
    this.pendingOrder = null;
    this._emit('order-confirmed');
    return true;
  },

  clearOrder() {
    this.pendingOrder = this.confirmedOrder = null;
    localStorage.removeItem('EVAN_pending_order');
    localStorage.removeItem('EVAN_confirmed_order');
  },

  getHistory() { return JSON.parse(localStorage.getItem('EVAN_orders') || '[]'); },

  // ── Event bus ────────────────────────────────────────────
  _listeners: {},
  on(ev, fn)  { (this._listeners[ev] = this._listeners[ev] || []).push(fn); },
  _emit(ev)   { (this._listeners[ev] || []).forEach(fn => fn()); },
};
