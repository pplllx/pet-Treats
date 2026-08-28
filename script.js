const products = [
  {
    id: 'chicken-breast',
    name: '山野鸡胸肉干',
    category: 'chicken',
    categoryLabel: '鸡肉风味',
    price: 42,
    sales: 1286,
    petTypes: ['cat', 'dog'],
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
    petTypes: ['cat', 'dog'],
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
    petTypes: ['cat', 'dog'],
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
    petTypes: ['cat', 'dog'],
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
    petTypes: ['dog'],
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
    petTypes: ['dog'],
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
    petTypes: ['cat', 'dog'],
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
    petTypes: ['cat', 'dog'],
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
  activePetType: 'all',
  activeCategory: 'all',
  cart: {},
  selectedProductId: null,
  cartOpen: false,
  checkoutAddressOpen: false,
  checkoutSelectedAddressId: null,
  focusReturn: {
    cart: null,
    product: null,
    success: null,
    checkoutAddress: null
  }
};

const ACCOUNTS_STORAGE_KEY = 'mossPawAccounts';
const CURRENT_USER_STORAGE_KEY = 'mossPawCurrentUser';
const STORAGE_ERROR_MESSAGE = '本地数据保存失败';
const authState = {
  currentUser: null,
  guest: false,
  authMode: 'login',
  authReason: null,
  accountOpen: false,
  editingAddressId: null,
  checkoutGate: {
    reopenCartAfterGate: false,
    focusTarget: null
  },
  focusReturn: {
    auth: null,
    account: null
  }
};

const productById = Object.fromEntries(products.map((product) => [product.id, product]));
const petTypeOptions = [
  { id: 'all', label: '全部宠物' },
  { id: 'cat', label: '猫猫' },
  { id: 'dog', label: '狗狗' }
];
const money = (value) => `¥${value.toLocaleString('zh-CN')}`;
const getCartCount = (cart) => Object.values(cart).reduce((count, quantity) => count + quantity, 0);
const getCartTotal = (cart) => Object.entries(cart).reduce((total, [productId, quantity]) => total + (productById[productId]?.price || 0) * quantity, 0);

function filterProducts(items, petType = 'all', category = 'all') {
  return (Array.isArray(items) ? items : []).filter((product) => {
    const matchesPet = petType === 'all' || product.petTypes?.includes(petType);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesPet && matchesCategory;
  });
}

function getAvailableCategories(items, petType = 'all') {
  return [...new Set(filterProducts(items, petType, 'all').map((product) => product.category))];
}

function getTopSellingProducts(items, limit = 3) {
  return [...(Array.isArray(items) ? items : [])]
    .sort((first, second) => second.sales - first.sales)
    .slice(0, limit);
}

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

function getCheckoutAddressSelection(addresses, selectedAddressId = null) {
  const availableAddresses = Array.isArray(addresses) ? addresses : [];
  const selectedAddress = availableAddresses.find((address) => address.id === selectedAddressId)
    || getDefaultAddress(availableAddresses)
    || availableAddresses[0]
    || null;

  return {
    selectedAddressId: selectedAddress?.id ?? null,
    selectedAddress
  };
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

function getCheckoutGate({ currentUser, isGuest, cartCount, addresses, cartOpen }) {
  if (cartCount <= 0) {
    return { action: 'none', reason: '购物袋为空', closeCartBeforeGate: false, reopenCartAfterGate: false };
  }

  if (!currentUser || isGuest) {
    return { action: 'auth', reason: '登录后才能购买', closeCartBeforeGate: Boolean(cartOpen), reopenCartAfterGate: true };
  }

  if (!Array.isArray(addresses) || addresses.length === 0) {
    return {
      action: 'account',
      reason: '请先填写收货地址',
      closeCartBeforeGate: Boolean(cartOpen),
      reopenCartAfterGate: true
    };
  }

  return { action: 'confirm-address', reason: null, closeCartBeforeGate: Boolean(cartOpen), reopenCartAfterGate: true };
}

function getGateDismissalIntent({ reason, reopenCartAfterGate, cartCount }) {
  const reopenCart = reason === 'checkout' && Boolean(reopenCartAfterGate) && cartCount > 0;
  return {
    reopenCart,
    restoreModalTrigger: !reopenCart
  };
}

function getPostAuthAction({ reason, checkoutAllowed }) {
  if (reason === 'account') return 'account';
  if (reason === 'checkout') return checkoutAllowed ? 'confirm-address' : 'account';
  return 'none';
}

function selectFocusReturnTarget(candidates, isVisible = () => true) {
  return (Array.isArray(candidates) ? candidates : []).find((candidate) => (
    candidate
      && candidate.isConnected !== false
      && !candidate.disabled
      && !candidate.hidden
      && !candidate.inert
      && isVisible(candidate)
  )) || null;
}

function canDismissAuthModal(reason, force = false) {
  return force || reason !== 'entry';
}

function getAuthDismissalState(reason) {
  const dismissible = reason !== 'entry';
  return {
    showCloseButton: dismissible,
    closeOnBackdrop: dismissible
  };
}

function normalizeAccountRecord(account) {
  return {
    username: normalizeText(account?.username),
    password: String(account?.password ?? ''),
    addresses: normalizeAddressDefaults((Array.isArray(account?.addresses) ? account.addresses : []).map(sanitizeAddressRecord))
  };
}

function parseStoredAccounts(rawValue) {
  if (typeof rawValue !== 'string' || !rawValue.trim()) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter((account) => account && typeof account === 'object')
      .map(normalizeAccountRecord)
      .filter((account) => account.username);
  } catch {
    return [];
  }
}

function mergeAccountRecord(accounts, nextAccount) {
  const normalizedAccounts = Array.isArray(accounts)
    ? accounts
      .filter((account) => account && typeof account === 'object')
      .map(normalizeAccountRecord)
      .filter((account) => account.username)
    : [];
  const normalizedNextAccount = normalizeAccountRecord(nextAccount);

  if (!normalizedNextAccount.username) {
    return normalizedAccounts;
  }

  const existingIndex = normalizedAccounts.findIndex((account) => account.username === normalizedNextAccount.username);

  if (existingIndex === -1) {
    return [...normalizedAccounts, normalizedNextAccount];
  }

  return normalizedAccounts.map((account, index) => (index === existingIndex ? normalizedNextAccount : account));
}

function getStorage() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function safeStorageGet(storage, key) {
  try {
    return { ok: true, value: storage.getItem(key) };
  } catch {
    return { ok: false, value: null };
  }
}

function safeStorageSet(storage, key, value) {
  try {
    storage.setItem(key, value);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

function safeStorageRemove(storage, key) {
  try {
    storage.removeItem(key);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

function readAccounts() {
  const storage = getStorage();
  const result = safeStorageGet(storage, ACCOUNTS_STORAGE_KEY);
  return {
    ok: result.ok,
    accounts: parseStoredAccounts(result.value ?? '')
  };
}

function writeAccounts(accounts) {
  const storage = getStorage();

  if (!storage) {
    return { ok: false };
  }

  const normalizedAccounts = (Array.isArray(accounts) ? accounts : [])
    .filter((account) => account && typeof account === 'object')
    .map(normalizeAccountRecord)
    .filter((account) => account.username);

  return safeStorageSet(storage, ACCOUNTS_STORAGE_KEY, JSON.stringify(normalizedAccounts));
}

function readCurrentUser() {
  const storage = getStorage();
  const result = safeStorageGet(storage, CURRENT_USER_STORAGE_KEY);
  return {
    ok: result.ok,
    username: normalizeText(result.value ?? '') || null
  };
}

function persistCurrentUser(username) {
  const storage = getStorage();

  if (!storage) {
    return { ok: false };
  }

  const normalizedUsername = normalizeText(username);

  if (!normalizedUsername) {
    return safeStorageRemove(storage, CURRENT_USER_STORAGE_KEY);
  }

  return safeStorageSet(storage, CURRENT_USER_STORAGE_KEY, normalizedUsername);
}

function getCurrentUserAddresses() {
  return authState.currentUser?.addresses ?? [];
}

function renderAccountSummary() {
  const accountLabel = byId('accountLabel');
  const accountStatus = byId('accountStatus');
  const accountName = byId('accountName');

  if (authState.currentUser) {
    accountLabel.textContent = '我的账户';
    accountStatus.textContent = authState.currentUser.username;
    if (accountName) accountName.textContent = authState.currentUser.username;
    return;
  }

  if (authState.guest) {
    accountLabel.textContent = '游客浏览';
    accountStatus.textContent = '仅本次会话';
    if (accountName) accountName.textContent = '游客';
    return;
  }

  accountLabel.textContent = '账户中心';
  accountStatus.textContent = '未登录';
  if (accountName) accountName.textContent = '未登录';
}

function renderProducts() {
  const grid = byId('productGrid');
  renderPetFilters();
  renderFoodFilters();
  const visibleProducts = filterProducts(products, state.activePetType, state.activeCategory);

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

function renderPetFilters() {
  const row = byId('petFilterRow');
  if (!row) return;

  row.innerHTML = petTypeOptions.map((option) => {
    const count = filterProducts(products, option.id, 'all').length;
    return `<button class="filter-button" type="button" data-pet-filter="${option.id}" aria-pressed="${state.activePetType === option.id}">${option.label} <span>${String(count).padStart(2, '0')}</span></button>`;
  }).join('');
  row.querySelector(`[data-pet-filter="${state.activePetType}"]`)?.classList.add('is-active');
}

function renderFoodFilters() {
  const row = byId('foodFilterRow');
  if (!row) return;

  const availableCategories = getAvailableCategories(products, state.activePetType);
  const allProducts = filterProducts(products, state.activePetType, 'all');
  const categoryLabels = Object.fromEntries(products.map((product) => [product.category, product.categoryLabel]));
  const options = [{ id: 'all', label: '全部食品', count: allProducts.length }, ...availableCategories.map((category) => ({
    id: category,
    label: categoryLabels[category],
    count: filterProducts(products, state.activePetType, category).length
  }))];

  if (!options.some((option) => option.id === state.activeCategory)) {
    state.activeCategory = 'all';
  }

  row.innerHTML = options.map((option) => `<button class="filter-button" type="button" data-filter="${option.id}" aria-pressed="${state.activeCategory === option.id}">${escapeHtml(option.label)} <span>${String(option.count).padStart(2, '0')}</span></button>`).join('');
  row.querySelector(`[data-filter="${state.activeCategory}"]`)?.classList.add('is-active');
}

function renderHotProducts() {
  const container = byId('hotProductList');
  if (!container) return;

  container.innerHTML = getTopSellingProducts(products, 3).map((product, index) => `
    <button class="hot-product" type="button" data-product="${product.id}" aria-label="查看热销第 ${index + 1} 名 ${escapeHtml(product.name)} 详情">
      <span class="hot-rank">0${index + 1}</span>
      <span class="hot-product-copy"><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.categoryLabel)} · 月销 ${product.sales.toLocaleString('zh-CN')}</small></span>
      <span class="hot-arrow" aria-hidden="true">↗</span>
    </button>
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
  document.body.classList.toggle(
    'is-locked',
    state.cartOpen
      || authState.accountOpen
      || state.checkoutAddressOpen
      || byId('authModal').classList.contains('is-visible')
      || byId('productModal').classList.contains('is-visible')
      || byId('successModal').classList.contains('is-visible')
  );
}

function getFocusableElements(container) {
  return [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter((element) => !element.closest('[hidden]') && element.getClientRects().length > 0);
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

function updateAccountTriggerState(isOpen) {
  byId('accountTrigger').setAttribute('aria-expanded', String(isOpen));
}

function isVisibleFocusTarget(element) {
  return typeof element.focus === 'function'
    && element.getClientRects().length > 0
    && !element.closest('[inert]');
}

function getPreferredCartFocusTarget(preferredTarget = null) {
  return selectFocusReturnTarget([
    preferredTarget,
    state.focusReturn.cart,
    ...document.querySelectorAll('[data-open-cart]'),
    byId('accountTrigger'),
    document.querySelector('.brand')
  ], isVisibleFocusTarget);
}

function restoreFocus(surface) {
  const collection = state.focusReturn[surface] !== undefined ? state.focusReturn : authState.focusReturn;
  const element = collection[surface];
  collection[surface] = null;
  selectFocusReturnTarget([element], isVisibleFocusTarget)?.focus();
}

function setCurrentUser(account) {
  authState.currentUser = account ? normalizeAccountRecord(account) : null;
  if (account) {
    authState.guest = false;
  }
  renderAccountSummary();
}

function syncCurrentUserFromStorage() {
  const currentUserResult = readCurrentUser();
  const username = currentUserResult.username;

  if (!currentUserResult.ok || !username) {
    setCurrentUser(null);
    return;
  }

  const accountsResult = readAccounts();
  const currentAccount = accountsResult.ok
    ? accountsResult.accounts.find((account) => account.username === username) || null
    : null;

  if (accountsResult.ok && !currentAccount) {
    persistCurrentUser(null);
  }

  setCurrentUser(currentAccount);
}

function setAuthMessage(message = '') {
  byId('authMessage').textContent = message;
}

function setAddressMessage(message = '') {
  byId('addressMessage').textContent = message;
}

function renderAuthMode() {
  const isRegisterMode = authState.authMode === 'register';
  const confirmationInput = byId('authConfirmation');
  const confirmationField = confirmationInput.closest('.field');

  byId('authTitle').textContent = isRegisterMode ? '注册新账户' : '登录账户';
  byId('authSubmit').textContent = isRegisterMode ? '注册并登录' : '立即登录';
  byId('authToggle').textContent = isRegisterMode ? '切换到登录' : '切换到注册';
  confirmationField.hidden = !isRegisterMode;
  confirmationInput.disabled = !isRegisterMode;
  confirmationInput.value = isRegisterMode ? confirmationInput.value : '';
  byId('authPassword').setAttribute('autocomplete', isRegisterMode ? 'new-password' : 'current-password');
}

function resetAuthForm() {
  byId('authForm').reset();
  setAuthMessage('');
  authState.authMode = 'login';
  renderAuthMode();
}

function renderAddressForm(address = null) {
  byId('addressRecipient').value = address?.recipient ?? '';
  byId('addressPhone').value = address?.phone ?? '';
  byId('addressRegion').value = address?.region ?? '';
  byId('addressDetail').value = address?.detail ?? '';
  byId('addressDefault').checked = Boolean(address?.isDefault);
  byId('addressSubmit').textContent = address ? '保存修改' : '保存地址';
  byId('addressCancel').hidden = !address;
}

function resetAddressForm() {
  authState.editingAddressId = null;
  renderAddressForm(null);
}

function renderAccountCenter() {
  renderAccountSummary();
  const addresses = getCurrentUserAddresses();
  const editingAddress = addresses.find((address) => address.id === authState.editingAddressId) || null;

  byId('addressList').innerHTML = addresses.map((address) => `
    <article class="address-card ${address.isDefault ? 'is-default' : ''}" data-address-card-id="${escapeHtml(address.id)}" tabindex="-1">
      <div class="address-card-head">
        <div class="address-card-name">
          <strong>${escapeHtml(address.recipient)}</strong>
          ${address.isDefault ? '<span class="address-badge">默认地址</span>' : ''}
        </div>
      </div>
      <div class="address-card-meta">
        <span>${escapeHtml(address.phone)}</span>
        <span>${escapeHtml(address.region)}</span>
        <span>${escapeHtml(address.detail)}</span>
      </div>
      <div class="address-actions">
        <button class="button" type="button" data-address-action="edit" data-address-id="${escapeHtml(address.id)}">编辑</button>
        <button class="button" type="button" data-address-action="delete" data-address-id="${escapeHtml(address.id)}">删除</button>
        <button class="button" type="button" data-address-action="default" data-address-id="${escapeHtml(address.id)}" ${address.isDefault ? 'disabled' : ''}>${address.isDefault ? '默认地址' : '设为默认'}</button>
      </div>
    </article>
  `).join('');

  byId('addressEmpty').hidden = addresses.length > 0;
  renderAddressForm(editingAddress);
}

function setCheckoutAddressMessage(message = '') {
  byId('checkoutAddressMessage').textContent = message;
}

function renderCheckoutAddressSelection(selectedAddressId = state.checkoutSelectedAddressId) {
  const addresses = getCurrentUserAddresses();
  const selection = getCheckoutAddressSelection(addresses, selectedAddressId);
  const list = byId('checkoutAddressList');

  state.checkoutSelectedAddressId = selection.selectedAddressId;
  list.innerHTML = addresses.map((address) => {
    const selected = address.id === selection.selectedAddressId;
    return `
      <label class="checkout-address-option ${selected ? 'is-selected' : ''}" data-checkout-address="${escapeHtml(address.id)}">
        <input type="radio" name="checkoutAddress" value="${escapeHtml(address.id)}" ${selected ? 'checked' : ''} aria-label="选择 ${escapeHtml(address.recipient)} 的收货地址" />
        <span class="checkout-address-option-content">
          <span class="checkout-address-option-head"><strong>${escapeHtml(address.recipient)}</strong>${address.isDefault ? '<span class="address-badge">默认地址</span>' : ''}</span>
          <span class="checkout-address-option-meta"><span>${escapeHtml(address.phone)}</span><span>${escapeHtml(address.region)} · ${escapeHtml(address.detail)}</span></span>
        </span>
      </label>
    `;
  }).join('');

  byId('checkoutAddressEmpty').hidden = addresses.length > 0;
  byId('confirmCheckoutAddress').disabled = !selection.selectedAddress;
}

function openCheckoutAddressModal(trigger = document.activeElement) {
  if (!authState.currentUser) {
    openAuthModal('checkout', trigger);
    return;
  }

  state.focusReturn.checkoutAddress = trigger;
  state.checkoutAddressOpen = true;
  setCheckoutAddressMessage('');
  renderCheckoutAddressSelection();

  const modal = byId('checkoutAddressModal');
  modal.removeAttribute('inert');
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyLock();

  window.requestAnimationFrame(() => {
    const selectedInput = modal.querySelector('input[name="checkoutAddress"]:checked');
    (selectedInput || byId('confirmCheckoutAddress')).focus();
  });
}

function closeCheckoutAddressModal({ restore = true } = {}) {
  const modal = byId('checkoutAddressModal');
  state.checkoutAddressOpen = false;
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('inert', '');
  setCheckoutAddressMessage('');
  syncBodyLock();

  if (restore) {
    restoreAfterGateOrFocus('checkout', 'checkout');
  }
}

function openAuthModal(reason = 'entry', trigger = document.activeElement) {
  const modal = byId('authModal');
  const dismissalState = getAuthDismissalState(reason);
  const closeButton = modal.querySelector('button[data-close-auth]');
  const backdrop = modal.querySelector('.modal-backdrop');
  authState.focusReturn.auth = trigger;
  authState.authReason = reason;

  closeButton.hidden = !dismissalState.showCloseButton;
  closeButton.disabled = !dismissalState.showCloseButton;
  if (dismissalState.closeOnBackdrop) {
    backdrop.setAttribute('data-close-auth', '');
  } else {
    backdrop.removeAttribute('data-close-auth');
  }

  if (!modal.classList.contains('is-visible')) {
    resetAuthForm();
  }

  renderAuthMode();
  modal.removeAttribute('inert');
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');

  if (reason === 'checkout') {
    setAuthMessage('登录后才能购买');
  } else if (reason === 'account' && authState.guest) {
    setAuthMessage('登录后即可管理收货地址');
  }

  syncBodyLock();
  window.requestAnimationFrame(() => byId('authUsername').focus());
}

function closeAuthModal({ restore = true, clearReason = true, force = false } = {}) {
  const reason = authState.authReason;
  if (!canDismissAuthModal(reason, force)) {
    return false;
  }

  const modal = byId('authModal');
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('inert', '');
  syncBodyLock();

  if (clearReason) {
    authState.authReason = null;
  }

  if (restore) {
    restoreAfterGateOrFocus('auth', reason);
  }

  return true;
}

function openAccountModal(reason = 'account', trigger = document.activeElement) {
  if (!authState.currentUser) {
    openAuthModal(reason === 'checkout' ? 'checkout' : 'account', trigger);
    return;
  }

  authState.focusReturn.account = trigger;
  authState.authReason = reason;
  authState.accountOpen = true;
  renderAccountCenter();

  const modal = byId('accountModal');
  modal.removeAttribute('inert');
  modal.classList.add('is-visible');
  modal.setAttribute('aria-hidden', 'false');
  updateAccountTriggerState(true);
  syncBodyLock();

  window.requestAnimationFrame(() => {
    const focusTarget = authState.editingAddressId || getCurrentUserAddresses().length === 0
      ? byId('addressRecipient')
      : modal.querySelector('[data-close-account]');
    focusTarget?.focus();
  });
}

function closeAccountModal({ restore = true, clearReason = true } = {}) {
  const reason = authState.authReason;
  const returnToCheckoutAddress = reason === 'checkout-address';
  const modal = byId('accountModal');
  authState.accountOpen = false;
  authState.editingAddressId = null;
  modal.classList.remove('is-visible');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('inert', '');
  updateAccountTriggerState(false);
  resetAddressForm();
  setAddressMessage('');
  syncBodyLock();

  if (clearReason) {
    authState.authReason = null;
  }

  if (restore) {
    if (returnToCheckoutAddress) {
      openCheckoutAddressModal(authState.checkoutGate.focusTarget || state.focusReturn.checkoutAddress);
    } else {
      restoreAfterGateOrFocus('account', reason);
    }
  }
}

function updateCurrentAccount(nextAccount) {
  const accountsResult = readAccounts();
  if (!accountsResult.ok) {
    return { ok: false, account: authState.currentUser };
  }

  const nextAccounts = mergeAccountRecord(accountsResult.accounts, nextAccount);
  const writeResult = writeAccounts(nextAccounts);
  if (!writeResult.ok) {
    return { ok: false, account: authState.currentUser };
  }

  const persistedAccount = nextAccounts.find((account) => account.username === nextAccount.username) || nextAccount;
  setCurrentUser(persistedAccount);
  return { ok: true, account: persistedAccount };
}

function findAddressCardById(cards, addressId) {
  if (!addressId) return null;
  return [...cards].find((card) => card?.dataset?.addressCardId === addressId) || null;
}

function focusAddressCard(addressId) {
  if (!addressId) {
    return;
  }

  window.requestAnimationFrame(() => {
    const card = findAddressCardById(document.querySelectorAll('[data-address-card-id]'), addressId);
    if (card) {
      card.focus();
      return;
    }

    const fallback = byId('addressRecipient') || byId('accountTrigger');
    fallback?.focus();
  });
}

function focusAddressFieldByMessage(message) {
  if (message.includes('收货人')) {
    byId('addressRecipient').focus();
  } else if (message.includes('手机号')) {
    byId('addressPhone').focus();
  } else if (message.includes('地区')) {
    byId('addressRegion').focus();
  } else if (message.includes('详细地址')) {
    byId('addressDetail').focus();
  }
}

function handleAddressSubmit(event) {
  event.preventDefault();

  if (!authState.currentUser) {
    openAuthModal('account', byId('accountTrigger'));
    return;
  }

  const addressInput = {
    recipient: byId('addressRecipient').value,
    phone: byId('addressPhone').value,
    region: byId('addressRegion').value,
    detail: byId('addressDetail').value,
    isDefault: byId('addressDefault').checked
  };
  const validation = validateAddressInput(addressInput);

  if (!validation.valid) {
    setAddressMessage(validation.message);
    focusAddressFieldByMessage(validation.message);
    return;
  }

  const nextAddresses = saveAddress(getCurrentUserAddresses(), addressInput, authState.editingAddressId);
  const updateResult = updateCurrentAccount({
    ...authState.currentUser,
    addresses: nextAddresses
  });
  if (!updateResult.ok) {
    setAddressMessage(STORAGE_ERROR_MESSAGE);
    return;
  }

  const shouldReturnToCheckout = authState.authReason === 'checkout' || authState.authReason === 'checkout-address';
  const checkoutFocusTarget = authState.checkoutGate.focusTarget;
  resetAddressForm();
  renderAccountCenter();

  if (shouldReturnToCheckout) {
    closeAccountModal({ restore: false, clearReason: false });
    authState.authReason = null;
    openCheckoutAddressModal(checkoutFocusTarget);
    return;
  }

  setAddressMessage('地址已保存');
}

function resumePostAuthFlow() {
  const reason = authState.authReason;
  closeAuthModal({ restore: false, clearReason: false, force: true });

  if (reason === 'account') {
    openAccountModal('account', byId('accountTrigger'));
    authState.authReason = null;
    return;
  }

  if (reason === 'checkout') {
    const addresses = getCurrentUserAddresses();
    const checkoutState = {
      allowed: addresses.length > 0,
      reason: addresses.length > 0 ? null : '请先填写收货地址'
    };
    const postAuthAction = getPostAuthAction({
      reason,
      checkoutAllowed: checkoutState.allowed
    });

    if (postAuthAction === 'account') {
      openAccountModal('checkout', authState.checkoutGate.focusTarget);
      setAddressMessage(checkoutState.reason);
      return;
    }

    if (postAuthAction === 'confirm-address') {
      authState.authReason = null;
      openCheckoutAddressModal(authState.checkoutGate.focusTarget);
      return;
    }
  }

  authState.authReason = null;
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const accountsResult = readAccounts();
  const username = byId('authUsername').value;
  const password = byId('authPassword').value;
  const confirmation = byId('authConfirmation').value;

  if (!accountsResult.ok) {
    setAuthMessage(STORAGE_ERROR_MESSAGE);
    return;
  }

  const accounts = accountsResult.accounts;

  if (authState.authMode === 'register') {
    const result = registerAccount(accounts, username, password, confirmation);

    if (result.error) {
      setAuthMessage(result.error);
      return;
    }

    const accountsWrite = writeAccounts(result.accounts);
    const currentUserWrite = accountsWrite.ok
      ? persistCurrentUser(result.account.username)
      : { ok: false };
    if (!accountsWrite.ok || !currentUserWrite.ok) {
      setAuthMessage(STORAGE_ERROR_MESSAGE);
      return;
    }

    setCurrentUser(result.account);
    resumePostAuthFlow();
    return;
  }

  const account = authenticateAccount(accounts, username, password);

  if (!account) {
    setAuthMessage('账号或密码不正确');
    byId('authPassword').focus();
    byId('authPassword').select();
    return;
  }

  if (!persistCurrentUser(account.username).ok) {
    setAuthMessage(STORAGE_ERROR_MESSAGE);
    return;
  }

  setCurrentUser(account);
  resumePostAuthFlow();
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

function closeCart({ restore = true } = {}) {
  state.cartOpen = false;
  const drawer = byId('cartDrawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  byId('drawerBackdrop').classList.remove('is-visible');
  updateCartTriggerState(false);
  syncBodyLock();
  if (restore) {
    restoreFocus('cart');
  }
}

function restoreAfterGateOrFocus(surface, reason) {
  const intent = getGateDismissalIntent({
    reason,
    reopenCartAfterGate: authState.checkoutGate.reopenCartAfterGate,
    cartCount: getCartCount(state.cart)
  });
  const focusTarget = authState.checkoutGate.focusTarget;

  if (reason === 'checkout') {
    authState.checkoutGate.reopenCartAfterGate = false;
    authState.checkoutGate.focusTarget = null;
  }

  if (intent.reopenCart) {
    openCart(getPreferredCartFocusTarget(focusTarget));
    return;
  }

  if (intent.restoreModalTrigger) {
    restoreFocus(surface);
  }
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

function openSuccessModal(trigger = document.activeElement, address = null) {
  const modal = byId('successModal');
  state.focusReturn.success = trigger;
  const orderNumber = `MP${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
  const successMessage = modal.querySelector('.success-modal > p:not(.eyebrow)');
  const safeAddress = address && typeof address === 'object' ? address : { recipient: address ?? '' };
  const addressText = [safeAddress.region, safeAddress.detail].filter(Boolean).join(' · ');
  successMessage.innerHTML = `模拟订单 <strong id="orderNumber">${orderNumber}</strong> 已提交，收货人 <strong>${escapeHtml(safeAddress.recipient)}</strong> 已确认。${addressText ? `<br /><span class="success-address">寄往：${escapeHtml(addressText)}</span>` : ''}<br />等它摇着尾巴，我们下次再见。`;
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

function confirmCheckoutAddress() {
  const selection = getCheckoutAddressSelection(getCurrentUserAddresses(), state.checkoutSelectedAddressId);
  if (!selection.selectedAddress) {
    setCheckoutAddressMessage('请先新增或选择收货地址');
    return;
  }

  const successFocusTarget = getPreferredCartFocusTarget(authState.checkoutGate.focusTarget || state.focusReturn.cart);
  closeCheckoutAddressModal({ restore: false });
  state.cart = {};
  state.checkoutSelectedAddressId = null;
  authState.checkoutGate.reopenCartAfterGate = false;
  authState.checkoutGate.focusTarget = null;
  renderCart();
  openSuccessModal(successFocusTarget, selection.selectedAddress);
}

function checkout() {
  const checkoutGate = getCheckoutGate({
    currentUser: authState.currentUser,
    isGuest: authState.guest,
    cartCount: getCartCount(state.cart),
    addresses: getCurrentUserAddresses(),
    cartOpen: state.cartOpen
  });

  if (checkoutGate.action === 'none') return;

  const cartFocusTarget = getPreferredCartFocusTarget(state.focusReturn.cart);

  if (checkoutGate.action === 'auth' || checkoutGate.action === 'account' || checkoutGate.action === 'confirm-address') {
    authState.checkoutGate.reopenCartAfterGate = checkoutGate.reopenCartAfterGate;
    authState.checkoutGate.focusTarget = cartFocusTarget;
  }

  if (checkoutGate.closeCartBeforeGate) {
    closeCart({ restore: false });
  }

  if (checkoutGate.action === 'auth') {
    openAuthModal('checkout', cartFocusTarget);
    return;
  }

  if (checkoutGate.action === 'account') {
    openAccountModal('checkout', cartFocusTarget);
    setAddressMessage(checkoutGate.reason);
    return;
  }

  if (checkoutGate.action === 'confirm-address') {
    openCheckoutAddressModal(cartFocusTarget);
  }
}

function setCategory(category) {
  if (!getAvailableCategories(products, state.activePetType).includes(category) && category !== 'all') {
    return;
  }

  state.activeCategory = category;
  renderProducts();
}

function setPetType(petType) {
  if (!petTypeOptions.some((option) => option.id === petType)) return;
  state.activePetType = petType;
  state.activeCategory = 'all';
  renderProducts();
}

function handleClick(event) {
  const accountTrigger = event.target.closest('#accountTrigger');
  if (accountTrigger) {
    if (authState.currentUser) {
      openAccountModal('account', accountTrigger);
    } else {
      openAuthModal('account', accountTrigger);
    }
    return;
  }

  if (event.target.closest('[data-close-auth]')) {
    closeAuthModal();
    return;
  }

  if (event.target.closest('[data-close-account]')) {
    closeAccountModal();
    return;
  }

  if (event.target.closest('[data-close-checkout-address]')) {
    closeCheckoutAddressModal();
    return;
  }

  if (event.target.closest('[data-checkout-address]')) {
    const addressOption = event.target.closest('[data-checkout-address]');
    state.checkoutSelectedAddressId = addressOption.dataset.checkoutAddress;
    renderCheckoutAddressSelection(state.checkoutSelectedAddressId);
    return;
  }

  if (event.target.closest('#addCheckoutAddress')) {
    closeCheckoutAddressModal({ restore: false });
    openAccountModal('checkout-address', byId('addCheckoutAddress'));
    resetAddressForm();
    setAddressMessage('请填写新的收货地址');
    return;
  }

  if (event.target.closest('#authToggle')) {
    authState.authMode = authState.authMode === 'login' ? 'register' : 'login';
    setAuthMessage('');
    renderAuthMode();
    if (authState.authMode === 'register') {
      byId('authConfirmation').closest('.field').hidden = false;
    }
    byId('authUsername').focus();
    return;
  }

  if (event.target.closest('#guestEntry')) {
    const reason = authState.authReason;
    if (!persistCurrentUser(null).ok) {
      setAuthMessage(STORAGE_ERROR_MESSAGE);
      return;
    }

    authState.guest = true;
    renderAccountSummary();
    closeAuthModal({ restore: false, force: true });

    restoreAfterGateOrFocus('auth', reason);
    return;
  }

  if (event.target.closest('#logoutButton')) {
    if (!persistCurrentUser(null).ok) {
      setAddressMessage(STORAGE_ERROR_MESSAGE);
      return;
    }

    authState.guest = false;
    setCurrentUser(null);
    closeAccountModal({ restore: false });
    openAuthModal('entry', byId('accountTrigger'));
    setAuthMessage('已退出登录');
    return;
  }

  if (event.target.closest('#addressCancel')) {
    resetAddressForm();
    setAddressMessage('');
    return;
  }

  const addressActionButton = event.target.closest('[data-address-action]');
  if (addressActionButton) {
    const { addressAction, addressId } = addressActionButton.dataset;
    const targetAddress = getCurrentUserAddresses().find((address) => address.id === addressId);

    if (!targetAddress) {
      return;
    }

    if (addressAction === 'edit') {
      authState.editingAddressId = targetAddress.id;
      renderAccountCenter();
      setAddressMessage('');
      window.requestAnimationFrame(() => byId('addressRecipient').focus());
      return;
    }

    if (addressAction === 'delete') {
      const nextAddresses = deleteAddress(getCurrentUserAddresses(), targetAddress.id);
      const updateResult = updateCurrentAccount({
        ...authState.currentUser,
        addresses: nextAddresses
      });
      if (!updateResult.ok) {
        setAddressMessage(STORAGE_ERROR_MESSAGE);
        return;
      }

      if (authState.editingAddressId === targetAddress.id || nextAddresses.length === 0) {
        resetAddressForm();
      }

      renderAccountCenter();
      setAddressMessage(nextAddresses.length === 0 ? '地址已删除，请重新填写常用地址' : '地址已删除');
      return;
    }

    if (addressAction === 'default') {
      const nextAddresses = saveAddress(getCurrentUserAddresses(), { ...targetAddress, isDefault: true }, targetAddress.id);
      const updateResult = updateCurrentAccount({
        ...authState.currentUser,
        addresses: nextAddresses
      });
      if (!updateResult.ok) {
        setAddressMessage(STORAGE_ERROR_MESSAGE);
        return;
      }

      renderAccountCenter();
      setAddressMessage('默认地址已更新');
      focusAddressCard(targetAddress.id);
      return;
    }
  }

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

  const petFilterButton = event.target.closest('[data-pet-filter]');
  if (petFilterButton) {
    setPetType(petFilterButton.dataset.petFilter);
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

  if (event.target.closest('#confirmCheckoutAddress')) {
    confirmCheckoutAddress();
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
    if (byId('authModal').classList.contains('is-visible')) closeAuthModal();
    else if (authState.accountOpen) closeAccountModal();
    else if (state.checkoutAddressOpen) closeCheckoutAddressModal();
    else if (byId('successModal').classList.contains('is-visible')) closeSuccessModal();
    else if (byId('productModal').classList.contains('is-visible')) closeModal();
    else if (state.cartOpen) closeCart();
    return;
  }

  if (byId('authModal').classList.contains('is-visible')) trapFocus(event, byId('authModal'));
  else if (authState.accountOpen) trapFocus(event, byId('accountModal'));
  else if (state.checkoutAddressOpen) trapFocus(event, byId('checkoutAddressModal'));
  else if (byId('successModal').classList.contains('is-visible')) trapFocus(event, byId('successModal'));
  else if (byId('productModal').classList.contains('is-visible')) trapFocus(event, byId('productModal'));
  else if (state.cartOpen) trapFocus(event, byId('cartDrawer'));
}

function handleSubmit(event) {
  if (event.target.id === 'authForm') {
    handleAuthSubmit(event);
    return;
  }

  if (event.target.id === 'accountForm') {
    handleAddressSubmit(event);
  }
}

function init() {
  renderProducts();
  renderHotProducts();
  renderCart();
  syncCurrentUserFromStorage();
  renderAccountSummary();
  resetAddressForm();
  renderAuthMode();
  updateAccountTriggerState(false);
  byId('copyrightYear').textContent = new Date().getFullYear();
  document.addEventListener('click', handleClick);
  document.addEventListener('keydown', handleKeydown);
  document.addEventListener('submit', handleSubmit);

  if (!authState.currentUser && !authState.guest) {
    window.requestAnimationFrame(() => openAuthModal('entry', byId('accountTrigger')));
  }
}

if (typeof document !== 'undefined') {
  init();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    products,
    filterProducts,
    getAvailableCategories,
    getTopSellingProducts,
    renderHotProducts,
    getCartCount,
    getCartTotal,
    changeCartQuantity,
    canDismissAuthModal,
    getAuthDismissalState,
    getCheckoutGate,
    getGateDismissalIntent,
    getPostAuthAction,
    selectFocusReturnTarget,
    safeStorageGet,
    safeStorageSet,
    safeStorageRemove,
    findAddressCardById,
    parseStoredAccounts,
    mergeAccountRecord,
    validateCredentials,
    validateAddressInput,
    registerAccount,
    authenticateAccount,
    createAddress,
    saveAddress,
    deleteAddress,
    getDefaultAddress,
    getCheckoutAddressSelection,
    canCheckout
  };
}
