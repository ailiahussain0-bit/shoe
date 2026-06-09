// ─── SHARED COMPONENTS ───

const NAV_HTML = `
<div class="topbar">
  Free shipping on orders above <span>Rs. 5,000</span> &nbsp;|&nbsp; New Arrivals: Adidas Samba OG Collection 2024
</div>
<nav class="navbar">
  <div class="nav-inner">
    <a href="index.html" class="nav-logo">
      <img src="./images/logo.png" alt="ShoeCarto Logo" class="brand-logo-img">
    </a>
    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="products.html">All Products</a>
      <a href="collections.html">Collections</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </div>
    <div class="nav-actions">
      <a href="wishlist.html" class="nav-icon" title="Wishlist">
        <i class="far fa-heart"></i>
        <span class="cart-badge wish-count" style="display:none">0</span>
      </a>
      <a href="cart.html" class="nav-icon" title="Cart">
        <i class="fas fa-shopping-bag"></i>
        <span class="cart-badge cart-count" style="display:none">0</span>
      </a>
      <a href="account.html" class="nav-icon" title="Account">
        <i class="far fa-user"></i>
      </a>
    </div>
  </div>
</nav>
`;

const FOOTER_HTML = `
<div class="features-strip">
  <div class="features-grid">
    <div class="feature-item">
      <div class="feature-icon"><i class="fas fa-shipping-fast"></i></div>
      <div class="feature-text"><h4>Free Shipping</h4><p>On all orders above Rs. 5,000</p></div>
    </div>
    <div class="feature-item">
      <div class="feature-icon"><i class="fas fa-undo-alt"></i></div>
      <div class="feature-text"><h4>Easy Returns</h4><p>30-day hassle-free return policy</p></div>
    </div>
    <div class="feature-item">
      <div class="feature-icon"><i class="fas fa-shield-alt"></i></div>
      <div class="feature-text"><h4>100% Authentic</h4><p>Genuine branded products only</p></div>
    </div>
    <div class="feature-item">
      <div class="feature-icon"><i class="fas fa-headset"></i></div>
      <div class="feature-text"><h4>24/7 Support</h4><p>Always here to help you</p></div>
    </div>
  </div>
</div>
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="nav-logo">
        <img src="./images/logo.png" alt="ShoeCarto Logo" class="brand-logo-img" style="height: 35px;">
      </div>
      <p>Pakistan's premier destination for authentic branded footwear. We bring the world's best sneaker brands to your doorstep.</p>
      <div class="footer-social">
        <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
        <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
        <a href="#" class="social-link"><i class="fab fa-tiktok"></i></a>
        <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Shop</h4>
      <ul>
        <li><a href="products.html">All Products</a></li>
        <li><a href="collections.html">New Arrivals</a></li>
        <li><a href="collections.html">Adidas Samba</a></li>
        <li><a href="collections.html">Nike</a></li>
        <li><a href="collections.html">Sale</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Help</h4>
      <ul>
        <li><a href="faq.html">FAQs</a></li>
        <li><a href="returns.html">Returns & Refunds</a></li>
        <li><a href="track.html">Track Order</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms of Service</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 ShoeCarto. All rights reserved.</span>
    <span>Made with ♥ in Pakistan</span>
  </div>
</footer>
`;

document.addEventListener('DOMContentLoaded', () => {
  const navContainer = document.getElementById('nav-placeholder');
  if (navContainer) navContainer.innerHTML = NAV_HTML;

  const footerContainer = document.getElementById('footer-placeholder');
  if (footerContainer) footerContainer.innerHTML = FOOTER_HTML;

  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });
});