// ============================================================
// js/pages/about.js — About Restaurant Page
// ============================================================

function renderAbout() {
  const el = document.getElementById('about-page');
  el.innerHTML = `
  <div class="container">

    <!-- Hero section -->
    <div class="hero" style="padding:48px 0 40px;">
      <div class="hero-glow"></div>
      <div class="hero-badge">✦ قصتنا ✦</div>
      <h1 class="hero-title" style="font-size:clamp(36px,6vw,64px);">عن EVAN</h1>
      <p class="hero-subtitle">RESTAURANT & LOUNGE</p>
      <div class="ornament">— ✦ —</div>
      <p class="hero-desc">
        مطعم EVAN وجهة فريدة تجمع أصالة المطبخ الشرقي برقي المأكولات الغربية، في أجواء تجمع الدفء والفخامة
      </p>
    </div>

    <!-- Story cards -->
    <div class="features-grid" style="margin-bottom:32px;">
      ${[
        { icon:'🌟', title:'قصتنا',
          desc:'تأسس مطعم EVAN برؤية واضحة: تقديم تجربة طعام استثنائية تجمع بين الأصالة والحداثة. بدأنا صغاراً بحلم كبير، وها نحن اليوم نخدم مئات الزبائن يومياً.' },
        { icon:'👨‍🍳', title:'طهاتنا',
          desc:'فريق من أمهر الطهاة المدربين على أرقى المدارس الطهوية، يمزجون بين الوصفات التراثية الأصيلة والتقنيات العصرية لتقديم أشهى الأطباق.' },
        { icon:'🌿', title:'مكوناتنا',
          desc:'نؤمن بأن الطعام الجيد يبدأ بمكونات جيدة. نختار يومياً أطازج المنتجات من المزارع المحلية لضمان أعلى جودة وأفضل نكهة.' },
        { icon:'🏆', title:'جوائزنا',
          desc:'حصلنا على جائزة أفضل مطعم شرق أوسطي 2024، وتقييم 4.9 نجوم من أكثر من 5000 زبون راضٍ عن تجربته معنا.' },
      ].map(f => `
        <div class="feature-card card-hover">
          <div class="feature-icon">${f.icon}</div>
          <div class="feature-title">${f.title}</div>
          <div class="feature-desc">${f.desc}</div>
        </div>`).join('')}
    </div>

    <!-- Stats -->
    <div class="stats-row" style="margin-bottom:32px;">
      ${[
        { icon:'🍽️', val:'30+',   label:'صنف متنوع'       },
        { icon:'👥',  val:'500+',  label:'زبون يومياً'      },
        { icon:'⭐',  val:'4.9',   label:'تقييم عام'        },
        { icon:'🏅',  val:'5+',    label:'سنوات خبرة'       },
        { icon:'📍',  val:'20',    label:'طاولة'            },
        { icon:'⏱️', val:"15′",   label:'متوسط التحضير'    },
        { icon:'🎁',  val:'3',     label:'عروض متاحة'       },
        { icon:'💳',  val:'3',     label:'طرق دفع'          },
      ].map(s => `
        <div class="stat-card">
          <div class="stat-icon">${s.icon}</div>
          <div class="stat-value">${s.val}</div>
          <div class="stat-label">${s.label}</div>
        </div>`).join('')}
    </div>

    <!-- Coupons section -->
    <div class="card" style="margin-bottom:24px;">
      <div class="section-title tw-mb-4">🎁 كوبونات الخصم المتاحة</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px;">
        ${[
          { code:'WELCOME10', label:'خصم 10٪',  desc:'للزوار الجدد',            color:'var(--gold)' },
          { code:'EVAN20',     label:'خصم 20₪',  desc:'على أي طلب',             color:'var(--success)' },
          { code:'SPECIAL15', label:'خصم 15٪',  desc:'عروض موسمية خاصة',      color:'var(--warning)' },
        ].map(c => `
          <div class="card" style="margin:0; border-color:${c.color}33; cursor:pointer;"
               onclick="navigator.clipboard.writeText('${c.code}').then(()=>Toast.show('تم نسخ الكوبون: ${c.code}','success'))">
            <div style="font-family:'Cinzel',serif; font-size:18px; font-weight:700; color:${c.color}; margin-bottom:6px;">${c.code}</div>
            <div style="font-size:15px; font-weight:600;">${c.label}</div>
            <div style="font-size:12px; color:var(--text-2); margin-top:4px;">${c.desc}</div>
            <div style="font-size:10px; color:var(--text-3); margin-top:8px;">اضغط لنسخ الكوبون</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Contact -->
    <div class="card" style="text-align:center; margin-bottom:24px;">
      <div class="section-title tw-mb-4" style="justify-content:center;">📞 تواصل معنا</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin-bottom:20px;">
        ${[
          { icon:'📍', label:'العنوان',   val:'غزة، شارع الرشيد، بجانب الكورنيش' },
          { icon:'📞', label:'الهاتف',    val:'+970 59-XXX-XXXX' },
          { icon:'🕐', label:'أوقات العمل', val:'السبت - الخميس: 11ص – 12م' },
          { icon:'📧', label:'البريد',    val:'info@EVANrestaurant.ps' },
        ].map(c => `
          <div style="background:var(--bg-2); border-radius:var(--r-lg); padding:16px;">
            <div style="font-size:24px; margin-bottom:8px;">${c.icon}</div>
            <div style="font-size:11px; color:var(--text-2); letter-spacing:1px; margin-bottom:4px;">${c.label}</div>
            <div style="font-size:13px; font-weight:600;">${c.val}</div>
          </div>`).join('')}
      </div>
      <button class="btn btn-gold" onclick="navigate('${State.tableNumber ? 'menu' : 'qr-scan'}')">
        🍽️ ${State.tableNumber ? 'تصفح المنيو الآن' : 'اختر طاولتك للبدء'}
      </button>
    </div>

  </div>`;
}
