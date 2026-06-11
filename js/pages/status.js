// ============================================================
// js/pages/status.js — Order Status Page
// ============================================================

function renderStatus() {
  const el    = document.getElementById('status-page');
  const order = State.pendingOrder || State.confirmedOrder;

  if (!order) {
    el.innerHTML = `
    <div class="container">
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <div class="empty-title">لا يوجد طلب نشط</div>
        <div class="empty-desc">قم بتقديم طلب جديد من المنيو</div>
        <button class="btn btn-gold" onclick="navigate('menu')">← تصفح المنيو</button>
      </div>
    </div>`;
    return;
  }

  const isPending = order.status === 'pending_approval';
  const progress  = isPending ? 18 : 45;

  const steps = [
    { label: 'تم الاستلام',  done: true },
    { label: 'قيد المراجعة', done: true },
    { label: 'جاري التحضير', done: !isPending },
    { label: 'جاهز للتسليم', done: false },
  ];

  const stepsHtml = steps.map(s => `
    <div class="status-step ${s.done ? 'done' : ''}">
      ${s.done ? '✓' : '○'}<br>${s.label}
    </div>`).join('');

  const itemsList = (order.items || []).map(it => `
    <div class="order-detail-row">
      <span>${it.name} ×${it.qty}</span>
      <span>₪${(it.price * it.qty).toFixed(2)}</span>
    </div>`).join('');

  const alertBox = isPending
    ? `<div class="tw-bg-yellow-500/10 tw-border tw-border-yellow-500/30
                   tw-rounded-xl tw-p-3 tw-my-4 tw-text-sm tw-text-[var(--warning)]">
         ⏰ سيتم تأكيد طلبك خلال ثوانٍ (محاكاة 5 ثوانٍ)
       </div>`
    : `<div class="tw-bg-emerald-500/10 tw-border tw-border-emerald-500/30
                   tw-rounded-xl tw-p-3 tw-my-4 tw-text-sm tw-text-[var(--success)]">
         ✅ تم تأكيد طلبك! الوقت المتوقع 15–20 دقيقة
       </div>`;

  el.innerHTML = `
  <div class="container">
    <div class="status-card">
      <div class="card tw-text-center">

        <div class="status-icon-wrap
             ${isPending ? 'tw-bg-yellow-500/10' : 'tw-bg-emerald-500/10'}">
          ${isPending ? '⏳' : '👨‍🍳'}
        </div>

        <h2 class="tw-font-cinzel tw-text-xl tw-mb-2
             ${isPending ? 'tw-text-[var(--warning)]' : 'tw-text-[var(--success)]'}">
          ${isPending ? 'في انتظار التأكيد…' : 'جاري التحضير'}
        </h2>

        <p class="tw-text-xs tw-text-[var(--text-2)] tw-mb-1">
          رقم الطلب: <span class="tw-text-[var(--gold)] tw-font-cinzel">${order.id}</span>
        </p>
        <p class="tw-text-xs tw-text-[var(--text-2)]">طاولة: ${order.tableNumber}</p>

        <div class="progress-track">
          <div class="progress-fill" style="width:${progress}%;"></div>
        </div>
        <div class="status-steps">${stepsHtml}</div>

        ${alertBox}
        ${itemsList}

        <div class="gold-line"></div>
        <div class="tw-text-lg tw-font-cinzel tw-text-[var(--gold)] tw-my-4">
          الإجمالي: ₪${order.total.toFixed(2)}
        </div>

        <div class="tw-flex tw-gap-3 tw-justify-center tw-flex-wrap">
          <button class="btn btn-outline" onclick="navigate('menu')">➕ إضافة أصناف</button>
          ${!isPending
            ? `<button class="btn btn-ghost"
                       onclick="State.clearOrder(); navigate('home'); refreshNavbar();">
                 إنهاء الجلسة
               </button>`
            : ''}
        </div>

      </div>
    </div>
  </div>`;
}
