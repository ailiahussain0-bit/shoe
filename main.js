// ─── CART STATE ───
let cart = JSON.parse(localStorage.getItem('nbb_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('nbb_wishlist') || '[]');

function saveCart() { localStorage.setItem('nbb_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('nbb_wishlist', JSON.stringify(wishlist)); }

function getCartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function getWishlistCount() { return wishlist.length; }

function updateBadges() {
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = getCartCount();
    el.style.display = getCartCount() > 0 ? 'flex' : 'none';
  });
  document.querySelectorAll('.wish-count').forEach(el => {
    el.textContent = getWishlistCount();
    el.style.display = getWishlistCount() > 0 ? 'flex' : 'none';
  });
}

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id && i.size === product.size);
  if (existing) { existing.qty += 1; }
  else { cart.push({ ...product, qty: 1 }); }
  saveCart();
  updateBadges();
  showToast(`Added "${product.name}" to cart!`, 'success');
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart();
  updateBadges();
  renderCartItems && renderCartItems();
}

function updateQty(id, size, delta) {
  const item = cart.find(i => i.id === id && i.size === size);
  if (item) {
    item.qty = Math.max(1, item.qty + delta);
    saveCart();
    renderCartItems && renderCartItems();
  }
}

function toggleWishlist(product) {
  const idx = wishlist.findIndex(i => i.id === product.id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast(`Removed from wishlist`, 'info');
  } else {
    wishlist.push(product);
    showToast(`Added "${product.name}" to wishlist!`, 'success');
  }
  saveWishlist();
  updateBadges();
}

function isWishlisted(id) { return wishlist.some(i => i.id === id); }

// ─── TOAST ───
function showToast(msg, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : 'ℹ'}</span> ${msg}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3000);
}

// Inject toast CSS
const toastCSS = document.createElement('style');
toastCSS.textContent = `
.toast {
  position: fixed; bottom: 28px; right: 28px; z-index: 9999;
  background: #1a1a1a; color: #fff;
  padding: 14px 22px; border-radius: 8px;
  font-size: 0.88rem; font-family: 'DM Sans', sans-serif;
  display: flex; align-items: center; gap: 10px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.2);
  transform: translateY(20px); opacity: 0;
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.toast.show { transform: translateY(0); opacity: 1; }
.toast-success span { color: #4ade80; font-size: 1rem; }
.toast-info span { color: #60a5fa; font-size: 1rem; }
`;
document.head.appendChild(toastCSS);

// ─── MOBILE NAV ───
function initMobileNav() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const btn = document.createElement('button');
  btn.innerHTML = '<i class="fas fa-bars"></i>';
  btn.className = 'mobile-nav-toggle';
  btn.style.cssText = 'display:none; padding:8px 12px; border-radius:6px; font-size:1.1rem; color:#333;';
  navbar.querySelector('.nav-inner').appendChild(btn);

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  const links = navbar.querySelector('.nav-links').cloneNode(true);
  menu.appendChild(links);
  navbar.appendChild(menu);

  const menuCSS = document.createElement('style');
  menuCSS.textContent = `
    @media (max-width: 768px) {
      .mobile-nav-toggle { display:flex !important; align-items:center; justify-content:center; }
    }
    .mobile-menu {
      display:none; background:#fff; border-top: 1px solid #e8e8e8;
      padding: 16px 24px; flex-direction: column; gap: 0;
    }
    .mobile-menu.open { display: flex; }
    .mobile-menu .nav-links { display: flex; flex-direction: column; gap: 0; }
    .mobile-menu .nav-links a { padding: 14px 0; border-bottom: 1px solid #f0f0f0; font-size: 0.95rem; }
  `;
  document.head.appendChild(menuCSS);

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.innerHTML = menu.classList.contains('open') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });
}

// ─── FAQ ───
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ─── PRODUCT GALLERY ───
function initGallery() {
  const thumbs = document.querySelectorAll('.product-thumb');
  const mainImg = document.querySelector('.product-main-img img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImg) mainImg.src = thumb.querySelector('img').src;
    });
  });
}

// ─── SIZE SELECT ───
function initSizeSelect() {
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.size-grid').querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ─── COLOR SELECT ───
function initColorSelect() {
  document.querySelectorAll('.color-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      sw.closest('.color-swatches').querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
    });
  });
}

// ─── FILTER TAGS ───
function initFilterTags() {
  document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const parent = tag.closest('.filter-tags');
      parent.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
    });
  });
}

// ─── SCROLL ANIMATIONS ───
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card, .cat-card, .feature-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ─── CART PAGE RENDER ───
function renderCartItems() {
  const container = document.querySelector('.cart-items-container');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:60px;color:#888;">
      <i class="fas fa-shopping-bag" style="font-size:3rem;display:block;margin-bottom:16px;"></i>
      <h3 style="font-family:'Bebas Neue',sans-serif;font-size:1.8rem;letter-spacing:0.05em;margin-bottom:10px;">Your cart is empty</h3>
      <p style="margin-bottom:24px;">Looks like you haven't added anything yet.</p>
      <a href="products.html" class="btn-primary" style="display:inline-flex;">Shop Now</a>
    </div>`;
    updateCartSummary();
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-product">
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'"></div>
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-variant">Size: ${item.size || 'N/A'} · ${item.color || 'Default'}</div>
        </div>
      </div>
      <div>Rs. ${item.price.toLocaleString()}</div>
      <div>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateQty('${item.id}','${item.size}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}','${item.size}',1)">+</button>
        </div>
      </div>
      <div style="font-weight:700;">Rs. ${(item.price * item.qty).toLocaleString()}</div>
      <button class="cart-remove" onclick="removeFromCart('${item.id}','${item.size}')"><i class="fas fa-trash-alt"></i></button>
    </div>
  `).join('');
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;
  const sub = document.querySelector('.summary-subtotal');
  const ship = document.querySelector('.summary-shipping');
  const tot = document.querySelector('.summary-total-val');
  if (sub) sub.textContent = `Rs. ${subtotal.toLocaleString()}`;
  if (ship) ship.textContent = shipping === 0 ? 'FREE' : `Rs. ${shipping}`;
  if (tot) tot.textContent = `Rs. ${total.toLocaleString()}`;
}

// ─── WISHLIST PAGE RENDER ───
function renderWishlistItems() {
  const container = document.querySelector('.wishlist-grid');
  if (!container) return;
  if (wishlist.length === 0) {
    container.innerHTML = `<div class="wishlist-empty" style="grid-column:1/-1">
      <i class="far fa-heart"></i>
      <h3>Your wishlist is empty</h3>
      <p>Save items you love to your wishlist</p>
      <a href="products.html" class="btn-primary" style="display:inline-flex;">Discover Products</a>
    </div>`;
    return;
  }
  container.innerHTML = wishlist.map(item => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
        <div class="product-actions">
          <button class="btn-cart" onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})">Add to Cart</button>
          <button class="btn-wish" onclick="toggleWishlist(${JSON.stringify(item).replace(/"/g, '&quot;')}); renderWishlistItems();" style="background:#ff4444;color:#fff">♥</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${item.brand}</div>
        <div class="product-name">${item.name}</div>
        <div class="product-price"><span class="price-current">Rs. ${item.price.toLocaleString()}</span></div>
      </div>
    </div>
  `).join('');
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  initMobileNav();
  initFAQ();
  initGallery();
  initSizeSelect();
  initColorSelect();
  initFilterTags();
  initScrollAnimations();
  renderCartItems();
  renderWishlistItems();
});