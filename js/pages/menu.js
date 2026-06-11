// ============================================================
// js/pages/menu.js — Menu Page
// ============================================================

let menuState = { cat: 'all', q: '', sort: 'default', favOnly: false };

function renderMenu() {
  const el = document.getElementById('menu-page');

  const cats = MENU.categories.map(c => `
    <button class="tag ${menuState.cat === c.id ? 'active' : ''}"
            onclick="setMenuCat('${c.id}')">${c.icon} ${c.label}</button>`
  ).join('');

  el.innerHTML = `
  <div class="container">

    <!-- Header -->
    <div class="section-head">
      <div class="section-title">قائمة <span>الطعام</span></div>
    </div>

    <!-- Controls row -->
    <div class="tw-flex tw-gap-3 tw-flex-wrap tw-items-center tw-mb-5">
      <div class="search-wrap tw-flex-1 tw-min-w-[200px]">
        <span class="tw-text-[var(--text-2)]">🔍</span>
        <input type="text" id="menu-q" placeholder="ابحث عن صنف..."
               value="${menuState.q}" oninput="menuFilter()">
      </div>
      <select id="menu-sort" class="input tw-w-auto tw-min-w-[140px]" onchange="menuFilter()">
        <option value="default"    ${menuState.sort==='default'    ? 'selected':''}>الترتيب الافتراضي</option>
        <option value="price-asc"  ${menuState.sort==='price-asc'  ? 'selected':''}>السعر: تصاعدي</option>
        <option value="price-desc" ${menuState.sort==='price-desc' ? 'selected':''}>السعر: تنازلي</option>
        <option value="name"       ${menuState.sort==='name'       ? 'selected':''}>الاسم أ-ي</option>
      </select>
      <button class="icon-btn ${menuState.favOnly ? 'tw-border-[var(--gold)] tw-text-[var(--gold)]' : ''}"
              onclick="toggleFavFilter()" title="المفضلة">❤️</button>
    </div>

    <!-- Category tabs -->
    <div class="filter-bar">${cats}</div>

    <!-- Grid -->
    <div class="menu-grid" id="menu-grid"></div>

  </div>`;

  renderMenuItems();
}

function setMenuCat(cat) { menuState.cat = cat; renderMenu(); }
function toggleFavFilter() { menuState.favOnly = !menuState.favOnly; renderMenu(); }

function menuFilter() {
  menuState.q    = document.getElementById('menu-q')?.value.toLowerCase() || '';
  menuState.sort = document.getElementById('menu-sort')?.value || 'default';
  renderMenuItems();
}

function renderMenuItems() {
  let items = MENU.items.filter(i =>
    (menuState.cat === 'all' || i.category === menuState.cat) &&
    (!menuState.favOnly || State.isFavorite(i.id)) &&
    (!menuState.q || i.name.includes(menuState.q) || i.desc.includes(menuState.q))
  );

  if (menuState.sort === 'price-asc')  items.sort((a, b) => a.price - b.price);
  if (menuState.sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (menuState.sort === 'name')       items.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  if (!items.length) {
    grid.innerHTML = `
      <div class="no-items">
        <div class="no-items-icon">🔍</div>
        <p>لا توجد أصناف مطابقة للبحث</p>
      </div>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const fav     = State.isFavorite(item.id);
    const itemStr = JSON.stringify(item).replace(/"/g, '&quot;');
    return `
    <div class="food-card" onclick="quickAdd(${itemStr})">
      <div class="food-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'">
        ${item.badge ? `<span class="food-badge">${item.badge}</span>` : ''}
        <button class="fav-btn" role="button" title="${fav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}"
                onclick="event.stopPropagation(); toggleFav('${item.id}')">
          ${fav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="food-body">
        <div class="food-name">${item.name}</div>
        <div class="food-desc">${item.desc.substring(0, 65)}${item.desc.length > 65 ? '…' : ''}</div>
        <div class="food-foot">
          <span class="price">₪${item.price.toFixed(2)}</span>
          <button class="add-circle" role="button"
                  onclick="event.stopPropagation(); State.addToCart(${itemStr}); updateCartBadge();"
                  title="إضافة للفاتورة">+</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function quickAdd(item) {
  State.addToCart(item);
  updateCartBadge();
}

function toggleFav(id) {
  State.toggleFavorite(id);
  renderMenuItems();
}
