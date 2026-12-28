// ============================================================
// js/pages/home.js — Main Page
// ============================================================

function renderHome() {
  const el = document.getElementById('home-page');
  el.innerHTML = `
  <div class="container">

    <!-- Hero -->
    <div class="hero">
      <div class="hero-glow"></div>
      <div class="hero-badge">✦ تجربة طعام لا تُنسى ✦</div>
      <h1 class="hero-title">EVAN</h1>
      <p class="hero-subtitle">RESTAURANT & LOUNGE</p>
      <div class="ornament">— ✦ —</div>
      <p class="hero-desc">تجربة تدريبية لواجهة مطعم تحاكي خدمة الطاولات عبر QR والمنيو والطلب، ببيانات محلية دون إرسال طلبات فعلية.</p>
      <p class="tw-text-sm tw-mb-4"><a class="tw-underline" href="https://ahmed-kahlout-portfolio.vercel.app/ar/profile/#archive">ضمن معرض أعمال أحمد الكحلوت</a></p>
      <div class="hero-actions">
        <button class="btn btn-gold btn-lg" onclick="navigate('${State.tableNumber ? 'menu' : 'qr-scan'}')">
          ${State.tableNumber ? '🍽️ تصفح المنيو' : '📱 ابدأ بمسح QR'}
        </button>
        ${State.tableNumber ? '' : '<button class="btn btn-outline btn-lg" onclick="goQRScan()">📷 اختر طاولة</button>'}
      </div>
    </div>

    <!-- Stats -->
    <div class="stats-row">
      ${[
        { icon:'🍽️', val:'30+',  label:'صنف متنوع'      },
        { icon:'⭐',  val:'4.9',  label:'تقييم افتراضي'  },
        { icon:'⏱️', val:"15′",  label:'وقت تحضير افتراضي'  },
        { icon:'📍',  val:'20',   label:'طاولة تجريبية'   },
      ].map(s => `
        <div class="stat-card">
          <div class="stat-icon">${s.icon}</div>
          <div class="stat-value">${s.val}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `).join('')}
    </div>

    <!-- Features -->
    <div class="features-grid">
      ${[
        { icon: '📱', title: 'خدمة QR الذكية', desc: 'امسح رمز QR على طاولتك وطلب مباشرة دون انتظار النادل' },
        { icon: '🔥', title: 'مشويات على الفحم', desc: 'مشاوي فاخرة تُحضَّر أمامك على الفحم الطبيعي بأيدي أمهر الطهاة' },
        { icon: '🌿', title: 'مكونات طازجة', desc: 'جميع المكونات طازجة يومياً ومحلية المصدر لأفضل جودة وطعم' },
        { icon: '🎁', title: 'عروض وكوبونات', desc: 'استخدم كوبونات: WELCOME10 أو EVAN20 أو SPECIAL15' },
      ].map(f => `
        <div class="feature-card">
          <div class="feature-icon">${f.icon}</div>
          <div class="feature-title">${f.title}</div>
          <div class="feature-desc">${f.desc}</div>
        </div>
      `).join('')}
    </div>

    <!-- Quick table picker -->
    <div class="qr-section">
      <div class="qr-icon-big">📱</div>
      <h2 class="tw-font-cinzel tw-text-xl tw-mb-2">اختر طاولتك للبدء</h2>
      <p class="tw-text-sm tw-text-[var(--text-2)] tw-mb-1">اضغط على رقم طاولتك لمحاكاة مسح رمز QR</p>
      <div class="table-pills" id="home-table-pills"></div>
      <div class="tw-mt-4">
        <button class="btn btn-outline btn-sm" onclick="goQRScan()">عرض كل الطاولات ←</button>
      </div>
    </div>

  </div>`;

  // Build quick table pills 1-12
  const pills = el.querySelector('#home-table-pills');
  for (let i = 1; i <= 12; i++) {
    const b = document.createElement('div');
    const selected = State.tableNumber === i;
    b.className = 'table-pill' + (selected ? ' selected' : '');
    if (selected) b.style.cssText = 'border-color:var(--gold);color:var(--gold);background:var(--gold-glow);';
    b.textContent = i;
    b.onclick = () => { if (State.setTable(i)) navigate('menu'); };
    pills.appendChild(b);
  }
}