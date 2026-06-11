// ============================================================
// js/pages/cart.js — Cart Page
// ============================================================

function renderCart() {
  const el = document.getElementById('cart-page');

  if (!State.cart.length) {
    el.innerHTML = `
    <div class="container">
      <div class="empty-state">
        <div class="empty-icon">🛒</div>
        <div class="empty-title">الفاتورة فارغة</div>
        <div class="empty-desc">لم تقم بإضافة أي أصناف بعد</div>
        <button class="btn btn-gold"
                onclick="navigate('${State.tableNumber ? 'menu' : 'qr-scan'}')">
          ${State.tableNumber ? '← تصفح المنيو' : '← اختر طاولة'}
        </button>
      </div>
    </div>`;
    return;
  }

  const itemsHtml = State.cart.map(it => `
    <div class="cart-item">
      <img src="${it.img}" alt="${it.name}" class="cart-item-img"
           onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'">
      <div class="cart-item-info">
        <div class="cart-item-name">${it.name}</div>
        <div class="cart-item-price tw-text-[var(--gold)] tw-font-cinzel tw-text-sm">
          ₪${it.price.toFixed(2)} × ${it.qty} = ₪${(it.price * it.qty).toFixed(2)}
        </div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="State.updateQty('${it.id}',-1); renderCart(); updateCartBadge();">−</button>
        <span class="qty-val">${it.qty}</span>
        <button class="qty-btn" onclick="State.updateQty('${it.id}',1);  renderCart(); updateCartBadge();">+</button>
      </div>
      <button class="del-btn" role="button" title="حذف"
              onclick="State.removeFromCart('${it.id}'); renderCart(); updateCartBadge();">🗑</button>
    </div>`).join('');

  const couponBanner = State.appliedCoupon
    ? `<div class="tw-text-[var(--success)] tw-text-xs tw-mb-2">✅ كوبون مطبق: ${State.appliedCoupon}</div>` : '';

  el.innerHTML = `
  <div class="container">

    <div class="section-head">
      <div class="section-title">فاتورة <span>الطلب</span></div>
      <button class="btn btn-ghost btn-sm"
              onclick="if(confirm('مسح كل العناصر؟')){State.clearCart();renderCart();updateCartBadge();}">
        مسح الكل 🗑
      </button>
    </div>

    <div class="cart-layout">

      <!-- Items -->
      <div>${itemsHtml}</div>

      <!-- Summary sidebar -->
      <div class="order-summary">
        <div class="summary-title">📋 ملخص الطلب</div>

        <div class="summary-row"><span>المجموع الفرعي</span><span>₪${State.cartTotal.toFixed(2)}</span></div>
        ${State.discountAmount > 0
          ? `<div class="summary-row tw-text-[var(--success)]"><span>الخصم</span><span>−₪${State.discountAmount.toFixed(2)}</span></div>`
          : ''}
        <div class="summary-row"><span>ضريبة 5%</span><span>₪${State.taxAmount.toFixed(2)}</span></div>
        <div class="gold-line"></div>
        <div class="summary-row">
          <span class="summary-total">الإجمالي</span>
          <span class="summary-total tw-text-[var(--gold)]">₪${State.finalTotal.toFixed(2)}</span>
        </div>

        <!-- Coupon -->
        <div class="tw-mt-4 tw-mb-2">
          <div class="input-label">كوبون الخصم</div>
          ${couponBanner}
          <div class="coupon-wrap">
            <input type="text" id="coupon-in" class="input tw-flex-1"
                   placeholder="أدخل الكوبون…" style="text-transform:uppercase;">
            <button class="btn btn-outline btn-sm" onclick="applyCoupon()">تطبيق</button>
          </div>
          <div id="coupon-msg" class="tw-text-xs tw-mt-1"></div>
        </div>

        <div class="gold-line"></div>

        ${State.canAccessCheckout()
          ? `<button class="btn btn-gold btn-full" onclick="navigate('checkout')">المتابعة للدفع →</button>`
          : `<div class="tw-text-center tw-text-[var(--text-2)] tw-text-sm tw-py-3">يوجد طلب نشط حالياً</div>`}

        <button class="btn btn-ghost btn-full tw-mt-2" onclick="navigate('menu')">← متابعة التسوق</button>
      </div>

    </div>
  </div>`;

  document.getElementById('coupon-in')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') applyCoupon();
  });
}

function applyCoupon() {
  const code = document.getElementById('coupon-in')?.value?.trim();
  if (!code) return;
  const res = State.applyCoupon(code);
  const msg = document.getElementById('coupon-msg');
  if (msg) {
    msg.style.color = res.ok ? 'var(--success)' : 'var(--error)';
    msg.textContent = res.ok ? `✅ ${res.msg}` : `❌ ${res.msg}`;
  }
  if (res.ok) renderCart();
}
