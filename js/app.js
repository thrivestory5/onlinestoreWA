'use strict';

const WHATSAPP_NUMBER = '6285780137039'; // 085780137039

const PRODUCTS = [
  {
    id: 'bandeng-presto-original',
    name: 'Bandeng Presto Duri Lunak',
    category: 'presto',
    categoryLabel: 'Bandeng Presto',
    weight: '2 Ekor (±500g)',
    price: 45000,
    oldPrice: 52000,
    badge: 'Terlaris',
    image: 'assets/images/bandeng-presto.jpg',
    description: 'Bandeng presto empuk hingga ke tulang dengan bumbu kunyit rempah khas, sudah termasuk sambal terasi.',
    variants: ['Original', 'Extra Sambal', 'Siap Goreng']
  },
  {
    id: 'bandeng-asap-nusantara',
    name: 'Bandeng Asap Khas Nusantara',
    category: 'asap',
    categoryLabel: 'Bandeng Asap',
    weight: '1 Ekor Jumbo (±450g)',
    price: 52000,
    oldPrice: null,
    badge: 'Favorit',
    image: 'assets/images/bandeng-asap.jpg',
    description: 'Diasap perlahan menggunakan batok kelapa dan kayu pilihan sehingga menghasilkan aroma smoky yang nikmat.',
    variants: ['Asap Original', 'Asap Manis Gurih']
  },
  {
    id: 'otak-otak-bandeng',
    name: 'Otak-Otak Bandeng Bakar',
    category: 'olahan',
    categoryLabel: 'Otak-Otak & Cabut Duri',
    weight: '1 Ekor Utuh (±400g)',
    price: 48000,
    oldPrice: 55000,
    badge: 'Terlaris',
    image: 'assets/images/otak-otak-bandeng.jpg',
    description: 'Daging bandeng halus dibumbui santan dan rempah, dimasukkan kembali ke kulitnya lalu dibakar harum.',
    variants: ['Tidak Pedas', 'Sedang', 'Pedas']
  },
  {
    id: 'sambal-bandeng-suwir',
    name: 'Sambal Bandeng Suwir',
    category: 'sambal',
    categoryLabel: 'Sambal & Abon',
    weight: 'Toples 200g',
    price: 35000,
    oldPrice: null,
    badge: 'Pedas Nikmat',
    image: 'assets/images/sambal-bandeng.jpg',
    description: 'Suwiran daging bandeng tanpa duri dimasak bersama cabai rawit merah, bawang, dan daun jeruk segar.',
    variants: ['Pedas Sedang', 'Ekstra Pedas']
  },
  {
    id: 'bandeng-cabut-duri',
    name: 'Bandeng Cabut Duri Fresh Frozen',
    category: 'olahan',
    categoryLabel: 'Otak-Otak & Cabut Duri',
    weight: '2 Ekor (±500g)',
    price: 42000,
    oldPrice: null,
    badge: 'Siap Masak',
    image: 'assets/images/bandeng-presto.jpg',
    description: 'Bandeng segar yang sudah dibersihkan sisik dan dicabut durinya secara higienis, praktis untuk digoreng atau dibakar.',
    variants: ['Tanpa Bumbu', 'Marinasi Kunyit']
  },
  {
    id: 'bandeng-presto-oleholeh',
    name: 'Bandeng Presto Vacuum Pack (Oleh-Oleh)',
    category: 'presto',
    categoryLabel: 'Bandeng Presto',
    weight: 'Isi 4 Ekor (±1kg)',
    price: 85000,
    oldPrice: 98000,
    badge: 'Tahan 7 Hari',
    image: 'assets/images/bandeng-presto.jpg',
    description: 'Kemasan vakum isi 4 ekor lengkap dengan box oleh-oleh rapi, aman dikirim ke luar kota.',
    variants: ['Box Oleh-Oleh', 'Tambah Bubble Wrap']
  },
  {
    id: 'abon-ikan-bandeng',
    name: 'Abon Ikan Bandeng Gurih',
    category: 'sambal',
    categoryLabel: 'Sambal & Abon',
    weight: 'Pouch 150g',
    price: 38000,
    oldPrice: null,
    badge: 'Tanpa Pengawet',
    image: 'assets/images/sambal-bandeng.jpg',
    description: 'Abon ikan bandeng renyah dan gurih, kaya protein, cocok untuk lauk praktis keluarga dan anak-anak.',
    variants: ['Original Gurih', 'Pedas Manis']
  },
  {
    id: 'paket-hemat-keluarga',
    name: 'Paket Hemat Keluarga Lengkap',
    category: 'paket',
    categoryLabel: 'Paket Hemat',
    weight: 'Presto + Asap + Otak-Otak',
    price: 135000,
    oldPrice: 145000,
    badge: 'Hemat Rp 10rb',
    image: 'assets/images/hero-bandeng.jpg',
    description: 'Kombinasi lengkap 1 pack Bandeng Presto, 1 ekor Bandeng Asap, dan 1 ekor Otak-Otak Bandeng.',
    variants: ['Paket Reguler', 'Paket Pedas']
  }
];

const state = {
  category: 'all',
  search: '',
  sort: 'featured',
  selectedVariants: {},
  cart: loadCart()
};

// Initialize default variants
PRODUCTS.forEach((p) => {
  state.selectedVariants[p.id] = p.variants[0];
});

// DOM Elements
const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryPills = document.querySelectorAll('.category-pills .pill');
const resetFilterBtn = document.getElementById('resetFilterBtn');

const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const openCartBtn = document.getElementById('openCartBtn');
const floatingCartBtn = document.getElementById('floatingCartBtn');
const floatingCartBadge = document.getElementById('floatingCartBadge');
const floatingCartBottomBtn = document.getElementById('floatingCartBottomBtn');
const floatingCartBottomBadge = document.getElementById('floatingCartBottomBadge');
const fabWa = document.getElementById('fabWa');
const fabWaText = document.getElementById('fabWaText');
const closeCartBtn = document.getElementById('closeCartBtn');
const browseMenuBtn = document.getElementById('browseMenuBtn');
const cartBadge = document.getElementById('cartBadge');
const cartItemsEl = document.getElementById('cartItems');
const cartEmptyEl = document.getElementById('cartEmpty');
const checkoutForm = document.getElementById('checkoutForm');
const drawerFooter = document.getElementById('drawerFooter');
const summaryCount = document.getElementById('summaryCount');
const summaryTotal = document.getElementById('summaryTotal');

const confirmModalBackdrop = document.getElementById('confirmModalBackdrop');
const orderPreviewText = document.getElementById('orderPreviewText');
const openWaLinkBtn = document.getElementById('openWaLinkBtn');
const copyOrderBtn = document.getElementById('copyOrderBtn');
const closeConfirmModalBtn = document.getElementById('closeConfirmModalBtn');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function formatRupiah(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

function loadCart() {
  try {
    const raw = localStorage.getItem('bandeng_sari_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('bandeng_sari_cart', JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchCategory = state.category === 'all' || p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();

  if (list.length === 0) {
    productGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  productGrid.innerHTML = list
    .map((p) => {
      const selectedVar = state.selectedVariants[p.id] || p.variants[0];
      const variantHtml = p.variants
        .map(
          (v) =>
            `<button type="button" class="variant-chip ${v === selectedVar ? 'active' : ''}" data-product="${p.id}" data-variant="${v}">${v}</button>`
        )
        .join('');

      return `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${p.categoryLabel}</span>
            <span>${p.weight}</span>
          </div>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="variant-row" aria-label="Pilih varian ${p.name}">
            ${variantHtml}
          </div>
          <div class="product-price-row">
            <span class="product-price">${formatRupiah(p.price)}</span>
            ${p.oldPrice ? `<span class="product-old-price">${formatRupiah(p.oldPrice)}</span>` : ''}
          </div>
          <div class="product-actions">
            <button type="button" class="btn-add-cart" data-add="${p.id}">+ Keranjang</button>
            <button type="button" class="btn-quick-wa" data-quick-wa="${p.id}" title="Pesan langsung ke WhatsApp">
              Pesan WA
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const variant = state.selectedVariants[productId] || product.variants[0];
  const existing = state.cart.find((item) => item.id === productId && item.variant === variant);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      image: product.image,
      variant,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} (${variant}) ditambahkan ke keranjang`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  renderCart();
}

function updateFloatingWhatsApp(totalQty, totalPrice) {
  if (!fabWa || !fabWaText) return;

  if (totalQty === 0) {
    fabWa.classList.remove('has-items');
    fabWaText.textContent = '';
    fabWa.setAttribute('aria-label', 'Chat WhatsApp 085780137039');
    fabWa.setAttribute('title', 'Chat WhatsApp 0857-8013-7039');
    fabWa.href = buildWhatsAppUrl(
      'Halo Bandeng Sari, saya ingin memesan olahan ikan bandeng.'
    );
    return;
  }

  const itemsText = state.cart
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.variant}) x${item.qty} = ${formatRupiah(item.price * item.qty)}`
    )
    .join('\n');

  const message = [
    '*KONFIRMASI PESANAN - BANDENG SARI NUSANTARA*',
    '==================================',
    itemsText,
    '----------------------------------',
    `Jumlah Barang : ${totalQty} item`,
    `*Total Harga  : ${formatRupiah(totalPrice)}*`,
    '==================================',
    'Mohon info ongkir dan konfirmasi pesanan saya ya Admin. Terima kasih!'
  ].join('\n');

  fabWa.classList.add('has-items');
  fabWaText.textContent = `Konfirmasi Pesanan (${totalQty} barang • ${formatRupiah(totalPrice)})`;
  fabWa.setAttribute(
    'aria-label',
    `Konfirmasi pesanan ${totalQty} barang total ${formatRupiah(totalPrice)} via WhatsApp`
  );
  fabWa.setAttribute('title', 'Klik untuk konfirmasi pesanan via WhatsApp');
  fabWa.href = buildWhatsAppUrl(message);
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalQty;
  if (floatingCartBadge) {
    floatingCartBadge.textContent = totalQty;
  }
  if (floatingCartBottomBadge) {
    floatingCartBottomBadge.textContent = totalQty;
  }
  summaryCount.textContent = `${totalQty} item`;
  summaryTotal.textContent = formatRupiah(totalPrice);
  updateFloatingWhatsApp(totalQty, totalPrice);

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = '';
    cartItemsEl.classList.add('hidden');
    checkoutForm.classList.add('hidden');
    drawerFooter.classList.add('hidden');
    cartEmptyEl.classList.remove('hidden');
    return;
  }

  cartEmptyEl.classList.add('hidden');
  cartItemsEl.classList.remove('hidden');
  checkoutForm.classList.remove('hidden');
  drawerFooter.classList.remove('hidden');

  cartItemsEl.innerHTML = state.cart
    .map(
      (item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-variant">Varian: ${item.variant} • ${item.weight}</span>
        <div class="cart-item-bottom">
          <span class="cart-item-price">${formatRupiah(item.price * item.qty)}</span>
          <div class="qty-control">
            <button type="button" data-qty-minus="${idx}" aria-label="Kurangi jumlah">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-plus="${idx}" aria-label="Tambah jumlah">+</button>
          </div>
        </div>
        <button type="button" class="remove-item-btn" data-remove="${idx}">Hapus</button>
      </div>
    </div>
  `
    )
    .join('');
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function quickOrderWhatsApp(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const variant = state.selectedVariants[productId] || product.variants[0];
  const message = [
    '*KONFIRMASI PESANAN CEPAT - BANDENG SARI*',
    '----------------------------------',
    `Produk : ${product.name}`,
    `Varian : ${variant}`,
    `Kemasan: ${product.weight}`,
    `Harga  : ${formatRupiah(product.price)}`,
    'Jumlah : 1',
    '----------------------------------',
    'Mohon info total + ongkir ya Admin. Terima kasih!'
  ].join('\n');

  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

function generateOrderCode() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(100 + Math.random() * 900);
  return `BSN-${y}${m}${d}-${rand}`;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  if (state.cart.length === 0) {
    showToast('Keranjang masih kosong!');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const address = document.getElementById('customerAddress').value.trim();
  const shipping = document.getElementById('shippingMethod').value;
  const payment = document.getElementById('paymentMethod').value;
  const notes = document.getElementById('orderNotes').value.trim();

  if (!name || !phone || !address) {
    showToast('Mohon lengkapi nama, nomor WA, dan alamat pengiriman.');
    return;
  }

  const orderCode = generateOrderCode();
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const itemsText = state.cart
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.variant}) x${item.qty} = ${formatRupiah(item.price * item.qty)}`
    )
    .join('\n');

  const messageLines = [
    '*KONFIRMASI PESANAN - BANDENG SARI NUSANTARA*',
    `No. Order : ${orderCode}`,
    '==================================',
    '*Detail Pesanan:*',
    itemsText,
    '----------------------------------',
    `*Subtotal Produk : ${formatRupiah(totalPrice)}*`,
    '(Belum termasuk ongkir jika ada)',
    '==================================',
    '*Data Pemesan:*',
    `Nama       : ${name}`,
    `No. WA     : ${phone}`,
    `Alamat     : ${address}`,
    `Pengiriman : ${shipping}`,
    `Pembayaran : ${payment}`
  ];

  if (notes) {
    messageLines.push(`Catatan    : ${notes}`);
  }

  messageLines.push('==================================');
  messageLines.push('Mohon konfirmasi ketersediaan & total ongkirnya. Terima kasih!');

  const fullMessage = messageLines.join('\n');
  const waUrl = buildWhatsAppUrl(fullMessage);

  // Show preview modal & open WhatsApp
  orderPreviewText.textContent = fullMessage;
  openWaLinkBtn.href = waUrl;
  closeCart();
  confirmModalBackdrop.classList.remove('hidden');

  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

// Event Listeners
categoryPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    categoryPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    state.category = pill.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

resetFilterBtn.addEventListener('click', () => {
  state.category = 'all';
  state.search = '';
  state.sort = 'featured';
  searchInput.value = '';
  sortSelect.value = 'featured';
  categoryPills.forEach((p) => p.classList.toggle('active', p.dataset.category === 'all'));
  renderProducts();
});

productGrid.addEventListener('click', (e) => {
  const variantBtn = e.target.closest('[data-variant]');
  if (variantBtn) {
    const { product, variant } = variantBtn.dataset;
    state.selectedVariants[product] = variant;
    renderProducts();
    return;
  }

  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }

  const quickWaBtn = e.target.closest('[data-quick-wa]');
  if (quickWaBtn) {
    quickOrderWhatsApp(quickWaBtn.dataset.quickWa);
  }
});

cartItemsEl.addEventListener('click', (e) => {
  const minusBtn = e.target.closest('[data-qty-minus]');
  if (minusBtn) {
    updateCartQty(Number(minusBtn.dataset.qtyMinus), -1);
    return;
  }

  const plusBtn = e.target.closest('[data-qty-plus]');
  if (plusBtn) {
    updateCartQty(Number(plusBtn.dataset.qtyPlus), 1);
    return;
  }

  const removeBtn = e.target.closest('[data-remove]');
  if (removeBtn) {
    removeCartItem(Number(removeBtn.dataset.remove));
  }
});

openCartBtn.addEventListener('click', openCart);
if (floatingCartBtn) {
  floatingCartBtn.addEventListener('click', openCart);
}
if (floatingCartBottomBtn) {
  floatingCartBottomBtn.addEventListener('click', openCart);
}
window.addEventListener(
  'scroll',
  () => {
    const isScrolled = window.scrollY > 90;
    if (floatingCartBtn) {
      floatingCartBtn.classList.toggle('visible', isScrolled);
    }
    if (floatingCartBottomBtn) {
      floatingCartBottomBtn.classList.toggle('visible', isScrolled);
    }
  },
  { passive: true }
);
closeCartBtn.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

browseMenuBtn.addEventListener('click', () => {
  closeCart();
  document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
});

checkoutForm.addEventListener('submit', handleCheckoutSubmit);

copyOrderBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(orderPreviewText.textContent);
    showToast('Teks pesanan berhasil disalin!');
  } catch {
    showToast('Gagal menyalin otomatis, silakan blok teks secara manual.');
  }
});

closeConfirmModalBtn.addEventListener('click', () => {
  confirmModalBackdrop.classList.add('hidden');
});

confirmModalBackdrop.addEventListener('click', (e) => {
  if (e.target === confirmModalBackdrop) {
    confirmModalBackdrop.classList.add('hidden');
  }
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Initial render
renderProducts();
renderCart();
