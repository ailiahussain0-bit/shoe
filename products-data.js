// ─── PRODUCT DATA ───
const PRODUCTS = [
  // ADIDAS SAMBA OG VARIANTS
  {
    id: 'samba-og-white',
    name: 'Adidas Samba OG White/Black',
    brand: 'Adidas',
    category: 'adidas',
    price: 4500,
    badge: 'HOT',
    colors: ['#ffffff','#1a1a1a','#c8a84b'],
    sizes: [39,40,41,42,43,44,45],
    rating: 4.9,
    reviews: 324,
    img: 'Adidas OG Samba 02/01.jpg',
    imgs: ['Adidas OG Samba 02/01.jpg','Adidas OG Samba 02/02.jpg','Adidas OG Samba 02/03.jpg','Adidas OG Samba 02/04.jpg'],
   
  },
  {
    id: 'samba-og-black',
    name: 'Adidas Samba OG Brown White',
    brand: 'Adidas',
    category: 'adidas',
    price: 4500,
    badge: 'NEW',
    colors: ['#1a1a1a','#ffffff','#8B4513'],
    sizes: [39,40,41,42,43,44,45],
    rating: 4.8,
    reviews: 218,
    img: 'Adidas OG Samba 02/02.jpg',
    imgs: ['Adidas OG Samba 02/02.jpg','Adidas OG Samba 02/01.jpg','Adidas OG Samba 02/03.jpg','Adidas OG Samba 02/04.jpg'],
    
  },
  {
    id: 'samba-og-green',
    name: 'Adidas Samba OG Cloud White blue',
    brand: 'Adidas',
    category: 'adidas',
    price: 4500,
    badge: 'EXCLUSIVE',
    colors: ['#f5f5f0','#4a7c59','#1a1a1a'],
    sizes: [39,40,41,42,43,44,45],
    rating: 4.7,
    reviews: 89,
    img: 'Adidas OG Samba 02/03.jpg',
    imgs: ['Adidas OG Samba 02/03.jpg','Adidas OG Samba 02/01.jpg','Adidas OG Samba 02/02.jpg','Adidas OG Samba 02/04.jpg'],
   
  },
  {
    id: 'samba-adv-brown',
    name: 'Adidas Samba  Brown',
    brand: 'Adidas',
    category: 'adidas',
    price: 4500,
    badge: 'SALE',
    colors: ['#8B6347','#1a1a1a','#d4a96a'],
    sizes: [39,40,41,42,43,44,45],
    rating: 4.6,
    reviews: 145,
    img: 'Adidas OG Samba 02/04.jpg',
    imgs: ['Adidas OG Samba 02/04.jpg','Adidas OG Samba 02/01.jpg','Adidas OG Samba 02/02.jpg','Adidas OG Samba 02/03.jpg'],
    
  },
  // NIKE
  {
    id: 'nike-af1-white',
    name: 'Nike Air Force 1 Low White',
    brand: 'Nike',
    category: 'nike',
    price: 12000,
    badge: 'CLASSIC',
    colors: ['#ffffff'],
    sizes: [38,39,40,41,42,43,44,45],
    rating: 4.8,
    reviews: 512,
    img: 'Adidas OG Samba 02/05.jpg',
    imgs: ['Adidas OG Samba 02/02.jpg'],
   
  }
];

// Make globally available
window.PRODUCTS = PRODUCTS;

function getProductById(id) { return PRODUCTS.find(p => p.id === id); }
function getProductsByCategory(cat) { return cat === 'all' || !cat ? PRODUCTS : PRODUCTS.filter(p => p.category === cat); }
function getFeaturedProducts(n = 8) { return PRODUCTS.slice(0, n); }

function renderProductCard(product, wishlistedIds = []) {
  const wishlisted = wishlistedIds.includes(product.id);
  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');
  
  // Clean single quotes out of names to prevent JS modal render crashes
  const safeName = product.name.replace(/'/g, "\\'");

  return `
    <div class="product-card" data-category="${product.category}">
      <div class="product-img-wrap">
        <img src="${product.img}" alt="${product.name}" onerror="this.src='Adidas OG Samba 02/01.jpg'">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <div class="product-name"><a href="product_detail.html?id=${product.id}">${product.name}</a></div>
        <div class="product-price">
          <span class="price-current">Rs. ${product.price.toLocaleString()}</span>
          ${product.oldPrice ? `<span class="price-old">Rs. ${product.oldPrice.toLocaleString()}</span>` : ''}
        </div>
        <div class="product-stars">${stars} <span>(${product.reviews})</span></div>
        <div class="product-card-buttons" style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px;">
          <button class="btn-card-action btn-add-cart" style="width: 100%; padding: 10px; background: #111; color: #fff; font-weight: 700; border-radius: 6px; cursor: pointer; border: none; text-transform: uppercase; font-size: 0.85rem;" onclick="addToCart({id:'${product.id}',name:'${safeName}',price:${product.price},img:'${product.img}',brand:'${product.brand}',size:'42',color:'Default'})">
            Add to Cart
          </button>
          <button class="btn-card-action btn-cod" style="width: 100%; padding: 10px; background: #ffd000; color: #111; font-weight: 700; border-radius: 6px; cursor: pointer; border: none; text-transform: uppercase; font-size: 0.85rem;" onclick="openCodModal('${product.id}', '${safeName}', ${product.price})">
            Cash on Delivery
          </button>
        </div>
      </div>
    </div>
  `;
}

window.getProductById = getProductById;
window.getProductsByCategory = getProductsByCategory;
window.getFeaturedProducts = getFeaturedProducts;
window.renderProductCard = renderProductCard;