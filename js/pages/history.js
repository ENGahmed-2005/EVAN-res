// ============================================================
// js/pages/history.js — Order History Page
// ============================================================

function renderHistory() {
  const el     = document.getElementById('history-page');
  const orders = State.getHistory();

  if (!orders.length) {
    el.innerHTML = `
    <div class="container">
      <div class="empty-state">
        <div class="empty-icon">📜</div>
        <div class="empty-title">لا يوجد سجل طلبات</div>
        <div class="empty-desc">ستظهر هنا طلباتك السابقة</div>
        <button class="btn btn-gold" onclick="navigate('menu')">← تصفح المنيو</button>
      </div>
    </div>`;
    return;
  }

  const ordersHtml = orders.map(o => {
    const isPreparing = o.status === 'preparing';
    const date = new Date(o.createdAt).toLocaleString('ar-EG');
    return `
    <div class="history-item">
      <div class="history-head">
        <span class="history-id">${o.id}</span>
        <span class="history-date">${date}</span>
        <span class="status-pill ${isPreparing ? 'preparing' : 'pending'}">
          ${isPreparing ? '✅ تم التحضير' : '⏳ معلق'}
        </span>
      </div>
      <p class="tw-text-xs tw-text-[var(--text-2)] tw-mb-2">
        طاولة ${o.tableNumber} •
        ${o.paymentMethod === 'cash' ? '💵 نقدي' : '🏦 بنكي'} •
        ${o.items?.length || 0} صنف
      </p>
      <p class="tw-font-cinzel tw-text-[var(--gold)] tw-text-sm tw-mb-3">
        الإجمالي: ₪${o.total.toFixed(2)}
      </p>
      <button class="btn btn-outline btn-sm" onclick="repeatOrder('${o.id}')">🔄 إعادة الطلب</button>
    </div>`;
  }).join('');

  el.innerHTML = `
  <div class="container">
    <div class="section-head">
      <div class="section-title">سجل <span>الطلبات</span></div>
      <div class="tw-text-sm tw-text-[var(--text-2)]">${orders.length} طلب</div>
    </div>
    ${ordersHtml}
  </div>`;
}

function repeatOrder(id) {
  const o = State.getHistory().find(x => x.id === id);
  if (!o?.items) return;
  o.items.forEach(i => State.addToCart(i));
  navigate('cart');
}
