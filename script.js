const products = [
  {
    id: 'chicken-breast',
    name: '山野鸡胸肉干',
    category: 'chicken',
    categoryLabel: '鸡肉风味',
    price: 42,
    sales: 1286,
    size: '80g',
    sellingPoint: '一整块鸡胸肉，慢慢烘出自然肉香。',
    ingredients: '100% 新鲜鸡胸肉',
    petType: '犬 / 猫',
    palatability: '肉香浓郁 · 易撕易嚼',
    image: 'assets/chicken-breast.jpg',
    featured: true
  },
  {
    id: 'chicken-pumpkin',
    name: '鸡肉南瓜软粒',
    category: 'chicken',
    categoryLabel: '鸡肉风味',
    price: 36,
    sales: 934,
    size: '90g',
    sellingPoint: '鸡肉与南瓜的温柔搭配，软糯好入口。',
    ingredients: '鸡胸肉、南瓜、燕麦',
    petType: '犬 / 猫',
    palatability: '软糯细腻 · 香气自然',
    image: 'assets/chicken-pumpkin.jpg',
    featured: false
  },
  {
    id: 'freeze-dried-chicken',
    name: '冻干鸡胸粒',
    category: 'freeze-dried',
    categoryLabel: '纯肉冻干',
    price: 49,
    sales: 1780,
    size: '60g',
    sellingPoint: '低温冻干，保留鸡胸肉原本的鲜香。',
    ingredients: '100% 新鲜鸡胸肉',
    petType: '犬 / 猫',
    palatability: '入口酥松 · 肉香饱满',
    image: 'assets/freeze-dried-chicken.jpg',
    featured: true
  },
  {
    id: 'freeze-dried-salmon',
    name: '冻干三文鱼丁',
    category: 'freeze-dried',
    categoryLabel: '纯肉冻干',
    price: 59,
    sales: 1168,
    size: '45g',
    sellingPoint: '来自深海的好味道，鲜香一口就记住。',
    ingredients: '100% 新鲜三文鱼',
    petType: '犬 / 猫',
    palatability: '鱼香鲜明 · 轻盈酥脆',
    image: 'assets/freeze-dried-salmon.jpg',
    featured: false
  },
  {
    id: 'dental-seaweed-stick',
    name: '海藻洁齿棒',
    category: 'dental',
    categoryLabel: '洁齿时光',
    price: 39,
    sales: 762,
    size: '6 支',
    sellingPoint: '自然海藻配方，边玩边享受咀嚼时光。',
    ingredients: '海藻粉、鸡肉、木薯淀粉',
    petType: '中小型犬',
    palatability: '耐嚼有韧性 · 淡淡海藻香',
    image: 'assets/dental-seaweed-stick.jpg',
    featured: false
  },
  {
    id: 'dental-chew-ring',
    name: '低敏洁齿环',
    category: 'dental',
    categoryLabel: '洁齿时光',
    price: 45,
    sales: 688,
    size: '4 枚',
    sellingPoint: '燕麦与椰蓉的温和配方，给牙齿刚刚好的陪伴。',
    ingredients: '燕麦、椰蓉、鸡肉、木薯淀粉',
    petType: '犬',
    palatability: '谷物清香 · 口感酥韧',
    image: 'assets/dental-chew-ring.jpg',
    featured: false
  },
  {
    id: 'training-chicken-bites',
    name: '迷你鸡肉奖励粒',
    category: 'training',
    categoryLabel: '训练奖励',
    price: 29,
    sales: 2146,
    size: '100g',
    sellingPoint: '一口大小，训练时刻的轻盈小奖励。',
    ingredients: '鸡胸肉、马铃薯淀粉',
    petType: '犬 / 猫',
    palatability: '小巧好喂 · 香气扑鼻',
    image: 'assets/training-chicken-bites.jpg',
    featured: true
  },
  {
    id: 'training-cheese-pumpkin',
    name: '奶酪南瓜训练粒',
    category: 'training',
    categoryLabel: '训练奖励',
    price: 32,
    sales: 1005,
    size: '90g',
    sellingPoint: '奶酪的醇厚遇上南瓜的清甜，值得每一次做得好。',
    ingredients: '南瓜、奶酪、鸡肉、燕麦',
    petType: '犬 / 猫',
    palatability: '奶香柔和 · 轻脆易咬',
    image: 'assets/training-cheese-pumpkin.jpg',
    featured: false
  }
];

const state = {
  activeCategory: 'all',
  cart: {},
  selectedProductId: null,
  cartOpen: false,
  focusReturn: {
    cart: null,
    product: null,
    success: null
  }
};

const productById = Object.fromEntries(products.map((product) => [product.id, product]));
const money = (value) => `¥${value.toLocaleString('zh-CN')}`;
const getCartCount = (cart) => Object.values(cart).reduce((count, quantity) => count + quantity, 0);
const getCartTotal = (cart) => Object.entries(cart).reduce((total, [productId, quantity]) => total + (productById[productId]?.price || 0) * quantity, 0);

function changeCartQuantity(cart, productId, delta) {
  const nextCart = { ...cart };
  const nextQuantity = (nextCart[productId] || 0) + delta;

  if (nextQuantity <= 0) {
    delete nextCart[productId];
  } else {
    nextCart[productId] = nextQuantity;
  }

  return nextCart;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#039;',
    '"': '&quot;'
  }[character]));
}

function byId(id) {
  return document.getElementById(id);
}

function normalizeText(value) {
  return String(value ?? '').trim();
}

function createUniqueId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `address_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function sanitizeAddressRecord(address) {
  return {
    ...address,
    recipient: normalizeText(address?.recipient),
    phone: normalizeText(address?.phone),
    region: normalizeText(address?.region),
    detail: normalizeText(address?.detail),
    isDefault: Boolean(address?.isDefault)
  };
}

function normalizeAddressDefaults(addresses, preferredDefaultId = null) {
  const targetDefaultId = preferredDefaultId ?? addresses.find((address) => address.isDefault)?.id ?? null;

  return addresses.map((address) => ({
    ...address,
    isDefault: address.id === targetDefaultId
  }));
}

function validateCredentials(username, password, confirmation) {
  const normalizedUsername = normalizeText(username);
  const normalizedPassword = String(password ?? '');
  const normalizedConfirmation = confirmation === undefined ? undefined : String(confirmation ?? '');

  if (!normalizedUsername) {
    return { valid: false, message: '账号不能为空' };
  }

  if (normalizedUsername.length > 32) {
    return { valid: false, message: '账号不能超过 32 个字符' };
  }

  if (normalizedPassword.length < 6) {
    return { valid: false, message: '密码至少 6 位' };
  }

  if (normalizedConfirmation !== undefined && normalizedPassword !== normalizedConfirmation) {
    return { valid: false, message: '两次输入的密码不一致' };
  }

  return { valid: true, message: '' };
}

function validateAddressInput(addressInput) {
  const recipient = normalizeText(addressInput?.recipient);
  const phone = normalizeText(addressInput?.phone);
  const region = normalizeText(addressInput?.region);
  const detail = normalizeText(addressInput?.detail);

  if (!recipient) {
    return { valid: false, message: '收货人不能为空' };
  }

  if (!phone) {
    return { valid: false, message: '手机号不能为空' };
  }

  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return { valid: false, message: '手机号格式不正确' };
  }

  if (!region) {
    return { valid: false, message: '地区不能为空' };
  }

  if (!detail) {
    return { valid: false, message: '详细地址不能为空' };
  }

  return { valid: true, message: '' };
}

function registerAccount(accounts, username, password, confirmation) {
  const validation = validateCredentials(username, password, confirmation);
  const normalizedUsername = normalizeText(username);

  if (!validation.valid) {
    return { accounts, account: null, error: validation.message };
  }

  if (accounts.some((account) => normalizeText(account.username) === normalizedUsername)) {
    return { accounts, account: null, error: '该账号已存在' };
  }

  const account = {
    username: normalizedUsername,
    password: String(password ?? ''),
    addresses: []
  };

  return { accounts: [...accounts, account], account, error: null };
}

function authenticateAccount(accounts, username, password) {
  const normalizedUsername = normalizeText(username);
  const normalizedPassword = String(password ?? '');

  return accounts.find((account) => normalizeText(account.username) === normalizedUsername && String(account.password ?? '') === normalizedPassword) || null;
}

function createAddress(addressInput) {
  return {
    id: createUniqueId(),
    recipient: normalizeText(addressInput?.recipient),
    phone: normalizeText(addressInput?.phone),
    region: normalizeText(addressInput?.region),
    detail: normalizeText(addressInput?.detail),
    isDefault: Boolean(addressInput?.isDefault)
  };
}

function saveAddress(addresses, addressInput, editingId) {
  const sanitizedAddresses = normalizeAddressDefaults(addresses.map(sanitizeAddressRecord));
  const existingAddress = editingId ? sanitizedAddresses.find((address) => address.id === editingId) : null;
  const validation = validateAddressInput(addressInput);

  if (!validation.valid) {
    return sanitizedAddresses;
  }

  const normalizedAddress = createAddress(addressInput);
  const normalizedId = editingId || addressInput?.id || normalizedAddress.id;
  const nextAddress = {
    ...normalizedAddress,
    id: normalizedId,
    isDefault: editingId ? Boolean(addressInput?.isDefault) || Boolean(existingAddress?.isDefault) : Boolean(addressInput?.isDefault)
  };
  const nextAddresses = editingId
    ? sanitizedAddresses.map((address) => (address.id === editingId ? nextAddress : { ...address }))
    : [...sanitizedAddresses, nextAddress];
  const preferredDefaultId = nextAddress.isDefault ? nextAddress.id : nextAddresses.find((address) => address.isDefault)?.id ?? null;

  return normalizeAddressDefaults(nextAddresses, preferredDefaultId);
}

function deleteAddress(addresses, addressId) {
  const sanitizedAddresses = normalizeAddressDefaults(addresses.map(sanitizeAddressRecord));
  const removedAddress = sanitizedAddresses.find((address) => address.id === addressId);
  const remainingAddresses = sanitizedAddresses.filter((address) => address.id !== addressId);
  const preferredDefaultId = removedAddress?.isDefault && remainingAddresses.length > 0
    ? remainingAddresses[0].id
    : remainingAddresses.find((address) => address.isDefault)?.id ?? null;

  return normalizeAddressDefaults(remainingAddresses, preferredDefaultId);
}

function getDefaultAddress(addresses) {
  return addresses.find((address) => address.isDefault) || null;
}

function canCheckout({ isGuest, cartCount, addresses }) {
  if (cartCount <= 0) {
    return { allowed: false, reason: '购物袋为空' };
  }

  if (isGuest) {
    return { allowed: false, reason: '登录后才能购买' };
  }

  if (!getDefaultAddress(Array.isArray(addresses) ? addresses : [])) {
    return { allowed: false, reason: '请先填写收货地址' };
  }

  return { allowed: true, reason: null };
}

function renderProducts() {
  const grid = byId('productGrid');
  const visibleProducts = state.activeCategory === 'all'
    ? products
    : products.filter((product) => product.category === state.activeCategory);

  if (!visibleProducts.length) {
    grid.innerHTML = '<p class="empty-products">这个分类暂时没有商品，换个分类看看吧。</p>';
    return;
  }

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <button class="product-image-button" type="button" data-product="${product.id}" aria-label="查看 ${escapeHtml(product.name)} 详情">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
        ${product.featured ? '<span class="product-badge">本季精选</span>' : ''}
      </button>
      <div class="product-info">
        <div class="product-meta"><p class="product-category">${escapeHtml(product.categoryLabel)}</p><span class="product-size">${escapeHtml(product.size)}</span></div>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <div class="product-sales-line"><span class="product-sales-pill"><span>月销</span> ${product.sales.toLocaleString('zh-CN')}</span></div>
        <p class="product-selling">${escapeHtml(product.sellingPoint)}</p>
        <div class="product-bottom"><strong class="product-price">${money(product.price)}</strong><button class="product-add" type="button" data-add="${product.id}" aria-label="将 ${escapeHtml(product.name)} 加入购物袋">+</button></div>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  const content = byId('cartContent');
  const entries = Object.entries(state.cart).filter(([productId, quantity]) => productById[productId] && quantity > 0);

  if (!entries.length) {
    content.innerHTML = '<div class="cart-empty"><span class="cart-empty-icon" aria-hidden="true">⌁</span><strong>购物袋还是空的</strong><p>去挑一份它会喜欢的小心意吧。</p></div>';
  } else {
    content.innerHTML = entries.map(([productId, quantity]) => {
      const product = productById[productId];
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" />
          <div class="cart-item-main"><p class="product-category">${escapeHtml(product.categoryLabel)}</p><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.size)}</small><div class="quantity-control"><button type="button" data-decrease="${product.id}" aria-label="减少 ${escapeHtml(product.name)} 数量">−</button><span>${quantity}</span><button type="button" data-increase="${product.id}" aria-label="增加 ${escapeHtml(product.name)} 数量">+</button></div></div>
          <strong class="cart-item-price">${money(product.price * quantity)}</strong>
          <button class="cart-item-remove" type="button" data-remove="${product.id}">移除</button>
        </div>
      `;
    }).join('');
  }

  updateCartSummary();
}

function updateCartSummary() {
  const count = getCartCount(state.cart);
  const total = getCartTotal(state.cart);
  byId('cartCount').textContent = count;
  byId('cartTitleCount').textContent = `(${count})`;
  byId('cartTotal').textContent = money(total);
  byId('mobileCartTotal').textContent = money(total);
  byId('mobileCartItems').textContent = `${count} 件商品`;
  byId('checkoutButton').disabled = count === 0;
}

function showToast(message) {
  const toast = byId('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function syncBodyLock() {
  document.body.classList.toggle('is-locked', state.cartOpen || byId('productModal').classList.contains('is-visible') || byId('successModal').classList.contains('is-visible'));
}

function getFocusableElements(container) {
  return [...container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((element) => element.getClientRects().length > 0);
}

function trapFocus(event, container) {
  if (event.key !== 'Tab') return;
  const focusableElements = getFocusableElements(container);
  if (!focusableElements.length) return;
  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function updateCartTriggerState(isOpen) {
  document.querySelectorAll('[data-open-cart]').forEach((trigger) => {
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
}

function restoreFocus(surface) {
  const element = state.focusReturn[surface];
  state.focusReturn[surface] = null;
  if (element && element.isConnected && !element.hasAttribute('disabled')) element.focus();
}

function openCart(trigger = document.activeElement) {
  state.focusReturn.cart = trigger;
  state.cartOpen = true;
  const drawer = byId('cartDrawer');
  drawer.removeAttribute('inert');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  byId('drawerBackdrop').classList.add('is-visible');
  updateCartTriggerState(true);
  syncBodyLock();
  drawer.querySelector('[data-close-cart]').focus();
}

function closeCart() {
  state.cartOpen = false;
  const drawer = byId('cartDrawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  byId('drawerBackdrop').classList.remove('is-visible');
  updateCartTriggerState(false);
  syncBodyLock();
  restoreFocus('cart');
}

function addToCart(productId) {
  if (!productById[productId]) return;
  state.cart = changeCartQuantity(state.cart, productId, 1);
  renderCart();
  showToast(`${productById[productId].name} 已加入购物袋`);
}

function changeQuantity(productId, delta) {
  if (!productById[productId]) return;
  state.cart = changeCartQuantity(state.cart, productId, delta);
  renderCart();
}

function removeFromCart(productId) {
  if (!productById[productId]) return;
  const nextCart = { ...state.cart };
  delete nextCart[productId];
  state.cart = nextCart;
  renderCart();
  showToast('商品已从购物袋移除');
}

function openProductModal(productId) {
  const product = productById[productId];
  if (!product) return;
  state.focusReturn.product = document.activeElement;
  state.selectedProductId = productId;
  byId('modalProductImage').src = product.image;
  byId('modalProductImage').alt = product.name;
  byId('modalProductCategory').textContent = product.categoryLabel;
  byId('modalProductName').textContent = product.name;
  byId('modalProductPrice').textContent = money(product.price);
  byId('modalSales').textContent = `月销 ${product.sales.toLocaleString('zh-CN')}`;
  byId('modalSellingPoint').textContent = product.sellingPoint;
  byId('modalIngredients').textContent = product.ingredients;
  byId('modalPetType').textContent = product.petType;
  byId('modalSize').textContent = product.size;
  byId('modalPalatability').textContent = product.palatability;
  const modal = byId('productModal');
  modal.removeAttribute('inert');
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyLock();
  byId('modalAddButton').focus();
}

function closeModal() {
  const modal = byId('productModal');
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('inert', '');
  state.selectedProductId = null;
  syncBodyLock();
  restoreFocus('product');
}

function openSuccessModal(trigger = document.activeElement) {
  const modal = byId('successModal');
  state.focusReturn.success = trigger;
  const orderNumber = `MP${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
  byId('orderNumber').textContent = orderNumber;
  modal.removeAttribute('inert');
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyLock();
  modal.querySelector('button[data-close-success]').focus();
}

function closeSuccessModal() {
  const modal = byId('successModal');
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('inert', '');
  syncBodyLock();
  restoreFocus('success');
}

function checkout() {
  if (getCartCount(state.cart) === 0) return;
  state.cart = {};
  renderCart();
  closeCart();
  openSuccessModal(document.activeElement);
}

function setCategory(category) {
  state.activeCategory = category;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.filter === category);
  });
  renderProducts();
}

function handleClick(event) {
  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    setCategory(filterButton.dataset.filter);
    return;
  }

  const productButton = event.target.closest('[data-product]');
  if (productButton) {
    openProductModal(productButton.dataset.product);
    return;
  }

  const increaseButton = event.target.closest('[data-increase]');
  if (increaseButton) {
    changeQuantity(increaseButton.dataset.increase, 1);
    return;
  }

  const decreaseButton = event.target.closest('[data-decrease]');
  if (decreaseButton) {
    changeQuantity(decreaseButton.dataset.decrease, -1);
    return;
  }

  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
    return;
  }

  if (event.target.closest('[data-open-cart]')) {
    openCart();
    return;
  }

  if (event.target.closest('[data-close-cart]')) {
    closeCart();
    return;
  }

  if (event.target.closest('[data-close-product]')) {
    closeModal();
    return;
  }

  if (event.target.closest('[data-close-success]')) {
    closeSuccessModal();
    return;
  }

  if (event.target.closest('#modalAddButton')) {
    addToCart(state.selectedProductId);
    closeModal();
    openCart();
    return;
  }

  if (event.target.closest('#checkoutButton')) {
    checkout();
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    if (byId('successModal').classList.contains('is-visible')) closeSuccessModal();
    else if (byId('productModal').classList.contains('is-visible')) closeModal();
    else if (state.cartOpen) closeCart();
    return;
  }

  if (byId('successModal').classList.contains('is-visible')) trapFocus(event, byId('successModal'));
  else if (byId('productModal').classList.contains('is-visible')) trapFocus(event, byId('productModal'));
  else if (state.cartOpen) trapFocus(event, byId('cartDrawer'));
}

function init() {
  renderProducts();
  renderCart();
  byId('copyrightYear').textContent = new Date().getFullYear();
  document.addEventListener('click', handleClick);
  document.addEventListener('keydown', handleKeydown);
}

if (typeof document !== 'undefined') {
  init();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    products,
    getCartCount,
    getCartTotal,
    changeCartQuantity,
    validateCredentials,
    validateAddressInput,
    registerAccount,
    authenticateAccount,
    createAddress,
    saveAddress,
    deleteAddress,
    getDefaultAddress,
    canCheckout
  };
}
