// ============================================================
// js/pages/checkout.js — Checkout Page
// ============================================================

let selectedPayment = 'cash';

function renderCheckout() {
    if (!State.canAccessCheckout()) { navigate('cart'); return; }
    const el = document.getElementById('checkout-page');

    const summaryItems = State.cart.map(it => `
    <div class="order-mini-item">
      <span>${it.name} ×${it.qty}</span>
      <span>₪${(it.price * it.qty).toFixed(2)}</span>
    </div>`).join('');

    el.innerHTML = `
  <div class="container">

    <div class="section-head">
      <div class="section-title">إتمام <span>الطلب</span></div>
      <div class="tw-text-sm tw-text-[var(--text-2)]">طاولة ${State.tableNumber}</div>
    </div>

    <div class="checkout-layout">

      <!-- Left: customer info + payment -->
      <div class="tw-flex tw-flex-col tw-gap-4">

        <!-- Customer -->
        <div class="card">
          <div class="section-title tw-text-sm tw-mb-4">معلومات العميل</div>
          <div class="input-wrap">
            <label class="input-label">الاسم الكامل *</label>
            <input id="cust-name" type="text" class="input" placeholder="أدخل اسمك الكامل">
          </div>
          <div class="input-wrap">
            <label class="input-label">رقم الهاتف *</label>
            <input id="cust-phone" type="tel" class="input" placeholder="05X-XXX-XXXX">
          </div>
          <div class="input-wrap tw-mb-0">
            <label class="input-label">ملاحظات خاصة (اختياري)</label>
            <textarea id="cust-notes" class="input" rows="2" style="resize:none;"
                      placeholder="حساسية، طلبات خاصة…"></textarea>
          </div>
        </div>

        <!-- Payment -->
        <div class="card">
          <div class="section-title tw-text-sm tw-mb-4">طريقة الدفع</div>
          <div class="payment-opts">
            <div class="payment-opt selected" id="opt-cash" onclick="choosePayment('cash')">
              <div class="payment-opt-icon">💵</div>
              <div class="payment-opt-label">دفع نقدي</div>
              <div class="payment-opt-sub">ادفع عند الاستلام</div>
            </div>
            <div class="payment-opt" id="opt-bank" onclick="choosePayment('bank')">
              <div class="payment-opt-icon">🏦</div>
              <div>
                <div class="payment-opt-label">تحويل بنكي</div>
                <div class="payment-opt-sub">ارفع إيصال التحويل بعد التحويل</div>
                <div class="tw-text-xs tw-text-[var(--text-2)] tw-mt-2">
                  رقم الحساب: <strong>0597401925</strong><br>
                  رقم الدفع: <strong>0597401925</strong>
                </div>
              </div>
            </div>
          </div>
          <div id="upload-section" style="display:none">
            <label class="input-label">صورة إيصال التحويل *</label>
            <input type="file" id="receipt-file" accept="image/*,application/pdf" class="input">
            <p class="tw-text-xs tw-text-[var(--text-2)] tw-mt-1">📎 صورة واضحة للإيصال البنكي</p>
          </div>
        </div>

      </div>

      <!-- Right: order summary -->
      <div>
        <div class="order-summary">
          <div class="summary-title">📋 ملخص الطلب</div>
          <div class="order-items-mini">${summaryItems}</div>
          <div class="gold-line"></div>
          <div class="summary-row"><span>المجموع</span><span>₪${State.cartTotal.toFixed(2)}</span></div>
          ${State.discountAmount > 0
            ? `<div class="summary-row tw-text-[var(--success)]"><span>خصم</span><span>−₪${State.discountAmount.toFixed(2)}</span></div>`
            : ''}
          <div class="summary-row"><span>ضريبة 5%</span><span>₪${State.taxAmount.toFixed(2)}</span></div>
          <div class="gold-line"></div>
          <div class="summary-row">
            <span class="summary-total">الإجمالي</span>
            <span class="summary-total tw-text-[var(--gold)]">₪${State.finalTotal.toFixed(2)}</span>
          </div>
          <button class="btn btn-gold btn-full tw-mt-4" role="button" onclick="placeOrder()">تأكيد الطلب ✓</button>
          <button class="btn btn-ghost btn-full tw-mt-2" role="button" onclick="navigate('cart')">← تعديل الفاتورة</button> 
        </div>
      </div>

    </div>
  </div>`;

  selectedPayment = 'cash';
}

function choosePayment(m) {
  selectedPayment = m;
  document.getElementById('opt-cash').classList.toggle('selected', m === 'cash');
  document.getElementById('opt-bank').classList.toggle('selected', m === 'bank');
  const up = document.getElementById('upload-section');
  if (up) { up.style.display = m === 'bank' ? 'block' : 'none'; }
}

function placeOrder() {
  const name    = document.getElementById('cust-name')?.value?.trim();
  const phone   = document.getElementById('cust-phone')?.value?.trim();
  const notes   = document.getElementById('cust-notes')?.value?.trim();
  const receipt = document.getElementById('receipt-file')?.files[0];

  if (!name)  { Toast.show('الرجاء إدخال الاسم الكامل', 'error');  return; }
  if (!phone) { Toast.show('الرجاء إدخال رقم الهاتف', 'error');    return; }
  if (selectedPayment === 'bank' && !receipt) {
    Toast.show('الرجاء رفع صورة إيصال التحويل البنكي', 'error');   return;
  }

  State.createOrder({
    tableNumber: State.tableNumber,
    customer: { name, phone, notes },
    items: [...State.cart],
    total: State.finalTotal,
    paymentMethod: selectedPayment,
    hasReceipt: !!receipt,
  });

  Toast.show('🎉 تم استلام طلبك بنجاح!', 'success');

  // Simulate kitchen confirmation after 5 s
  setTimeout(() => {
    State.confirmOrder();
    Toast.show('✅ تم تأكيد طلبك من المطعم', 'success');
    if (document.querySelector('.page.active')?.id === 'status-page') renderStatus();
    refreshNavbar();
  }, 5000);

  navigate('status');
  updateCartBadge();
}