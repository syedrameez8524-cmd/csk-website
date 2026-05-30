const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const shopGrid = document.getElementById('shopGrid');
const shopModal = document.getElementById('shopModal');
const shopModalContent = document.getElementById('shopModalContent');
const cartToast = document.getElementById('cartToast');
const shopTabs = document.querySelectorAll('.shop-tab');

const shopItems = [
  {
    id: 0,
    category: 'jerseys',
    title: 'CSK Home Jersey 2026',
    price: 1499,
    oldPrice: 1799,
    image: 'jersey.png',
    badge: 'BESTSELLER',
    description: 'Official CSK home jersey in yellow with moisture-wicking fabric.'
  },
  {
    id: 1,
    category: 'jerseys',
    title: 'CSK Away Jersey 2026',
    price: 1599,
    oldPrice: 1899,
    image: 'dhonijr.webp',
    badge: 'NEW',
    description: 'Lightweight away jersey styled for comfort and performance.'
  },
  {
    id: 2,
    category: 'caps',
    title: 'CSK Yellow Cap',
    price: 699,
    oldPrice: 799,
    image: 'cap.jpg',
    badge: 'FAN FAVORITE',
    description: 'Classic yellow cap with the CSK logo and adjustable strap.'
  },
  {
    id: 3,
    category: 'caps',
    title: 'CSK Supporter Scarf',
    price: 499,
    image: 'scarf.jpg',
    badge: 'TRENDING',
    description: 'Show your support with this vibrant CSK scarf.'
  },
  {
    id: 4,
    category: 'collectibles',
    title: 'Champions 2021 Poster',
    price: 299,
    image: '2021.jpg',
    badge: 'LIMITED',
    description: 'Collector poster celebrating CSK’s championship journey.'
  },
  {
    id: 5,
    category: 'collectibles',
    title: 'Champions Throw Pillow',
    price: 599,
    image: 'pillow.jpg',
    badge: 'DELUXE',
    description: 'Premium throw pillow for your fan zone or living room.'
  }
];

function renderShop(category = 'jerseys') {
  if (!shopGrid) return;
  const items = shopItems.filter(item => item.category === category);
  shopGrid.innerHTML = items.map(item => `
    <div class="shop-item" onclick="openShopModal(${item.id})">
      <div class="shop-img"><img src="${item.image}" alt="${item.title}" /></div>
      <span class="shop-badge">${item.badge}</span>
      <div class="shop-info">
        <h4>${item.title}</h4>
        <span class="shop-price">${item.oldPrice ? `<span class="old">₹${item.oldPrice}</span> ` : ''}₹${item.price}</span>
        <p class="shop-desc">${item.description}</p>
      </div>
    </div>
  `).join('');
}

function setActiveShopTab(category) {
  shopTabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === category);
  });
}

function openShopModal(itemId) {
  const item = shopItems.find(product => product.id === itemId);
  if (!item || !shopModal || !shopModalContent) return;

  shopModalContent.innerHTML = `
    <div class="sm-img"><img src="${item.image}" alt="${item.title}" /></div>
    <div class="sm-body">
      <h2>${item.title}</h2>
      <p class="sm-price-row"><span class="sm-price">₹${item.price}</span> ${item.oldPrice ? `<span class="sm-old">₹${item.oldPrice}</span>` : ''}</p>
      <p class="sm-desc">${item.description}</p>
      <button class="sm-add-btn" onclick="addToCart(${item.id})">ADD TO CART</button>
    </div>
  `;

  shopModal.classList.add('open');
}

function addToCart(itemId) {
  const item = shopItems.find(product => product.id === itemId);
  if (!item || !cartToast) return;
  cartToast.textContent = `${item.title} added to cart!`;
  cartToast.classList.add('show');
  setTimeout(() => cartToast.classList.remove('show'), 2200);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');
}

if (shopTabs && shopGrid) {
  shopTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setActiveShopTab(tab.dataset.tab);
      renderShop(tab.dataset.tab);
    });
  });
  renderShop();
}

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });
}
