const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const {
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
  registerAccount,
  authenticateAccount,
  createAddress,
  validateAddressInput,
  saveAddress,
  deleteAddress,
  getDefaultAddress,
  canCheckout,
  getCheckoutAddressSelection
} = require('./script.js');

test('商品数据包含 8 个商品且覆盖四个分类', () => {
  assert.equal(products.length, 8);
  assert.deepEqual(
    [...new Set(products.map((product) => product.category))].sort(),
    ['chicken', 'dental', 'freeze-dried', 'training'].sort()
  );
});

test('每个商品都包含非负销量', () => {
  assert.ok(products.every((product) => Number.isFinite(product.sales) && product.sales >= 0));
});

test('商品数据包含宠物类型且犬猫通用商品在两类宠物下可见', () => {
  assert.ok(products.every((product) => Array.isArray(product.petTypes)));
  assert.equal(filterProducts(products, 'all', 'all').length, 8);
  assert.equal(filterProducts(products, 'cat', 'all').length, 6);
  assert.equal(filterProducts(products, 'dog', 'all').length, 8);
  assert.ok(filterProducts(products, 'cat', 'all').every((product) => product.petTypes.includes('cat')));
  assert.ok(filterProducts(products, 'dog', 'all').every((product) => product.petTypes.includes('dog')));
  assert.ok(filterProducts(products, 'cat', 'all').every((product) => product.category !== 'dental'));
});

test('食品分类只返回当前宠物可用的分类并按切换重置为全部', () => {
  assert.deepEqual(getAvailableCategories(products, 'cat'), ['chicken', 'freeze-dried', 'training']);
  assert.deepEqual(getAvailableCategories(products, 'dog'), ['chicken', 'freeze-dried', 'dental', 'training']);
  assert.deepEqual(getAvailableCategories(products, 'all'), ['chicken', 'freeze-dried', 'dental', 'training']);
  assert.equal(filterProducts(products, 'cat', 'dental').length, 0);
});

test('热销榜始终按全站销量排序，不受宠物筛选影响', () => {
  assert.deepEqual(
    getTopSellingProducts(products, 3).map((product) => product.id),
    ['training-chicken-bites', 'freeze-dried-chicken', 'chicken-breast']
  );
  assert.deepEqual(
    getTopSellingProducts(filterProducts(products, 'cat', 'all'), 3).map((product) => product.id),
    ['training-chicken-bites', 'freeze-dried-chicken', 'chicken-breast']
  );
});

test('热销榜渲染只更新商品列表并保留标题', () => {
  const hotProducts = { innerHTML: '<div class="hot-heading">全站热销榜</div>' };
  const hotProductList = { innerHTML: '' };
  const previousDocument = global.document;

  global.document = {
    getElementById(id) {
      return { hotProducts, hotProductList }[id] || null;
    }
  };

  try {
    renderHotProducts();
    assert.equal(hotProducts.innerHTML, '<div class="hot-heading">全站热销榜</div>');
    assert.equal((hotProductList.innerHTML.match(/class="hot-product"/g) || []).length, 3);
  } finally {
    global.document = previousDocument;
  }
});

test('购物车数量和总价按商品单价重新计算', () => {
  const cart = { 'chicken-breast': 2, 'freeze-dried-salmon': 1 };
  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartTotal(cart), 143);
});

test('购物车数量减到 0 时移除商品', () => {
  const cart = { 'chicken-breast': 1 };
  assert.deepEqual(changeCartQuantity(cart, 'chicken-breast', -1), {});
});

test('注册拒绝重复账号、短密码和不一致确认密码', () => {
  assert.equal(validateCredentials('moss', '123', '123').valid, false);
  assert.equal(registerAccount([{ username: 'moss', password: '123456', addresses: [] }], 'moss', '654321', '654321').error, '该账号已存在');
  assert.equal(registerAccount([], 'new-user', '123456', '654321').error, '两次输入的密码不一致');
});

test('账号注册和登录只返回匹配的账号', () => {
  const result = registerAccount([], 'moss', '123456', '123456');
  assert.equal(result.error, null);
  assert.equal(authenticateAccount(result.accounts, 'moss', '123456').username, 'moss');
  assert.equal(authenticateAccount(result.accounts, 'moss', 'wrong'), null);
});

test('地址新增、编辑、删除和默认地址保持一致', () => {
  const first = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const second = createAddress({ recipient: '林二', phone: '13900139000', region: '上海市 上海市 静安区', detail: '南京西路 2 号', isDefault: true });
  const saved = saveAddress([first], second);
  assert.equal(getDefaultAddress(saved).id, second.id);
  const edited = saveAddress(saved, { ...second, recipient: '林三', isDefault: false }, second.id);
  assert.equal(edited.find((address) => address.id === second.id).recipient, '林三');
  assert.equal(getDefaultAddress(deleteAddress(edited, first.id)).recipient, '林三');
});

test('游客或无地址时禁止结算，有默认地址时允许结算', () => {
  const address = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  assert.equal(canCheckout({ isGuest: true, cartCount: 1, addresses: [address] }).allowed, false);
  assert.equal(canCheckout({ isGuest: false, cartCount: 1, addresses: [] }).allowed, false);
  assert.equal(canCheckout({ isGuest: false, cartCount: 1, addresses: [address] }).allowed, true);
});

test('结算地址默认选中默认地址，也支持切换其他地址', () => {
  const first = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const second = createAddress({ recipient: '林二', phone: '13900139000', region: '上海市 上海市 静安区', detail: '南京西路 2 号', isDefault: false });

  assert.equal(getCheckoutAddressSelection([first, second]).selectedAddressId, first.id);
  assert.equal(getCheckoutAddressSelection([first, second], second.id).selectedAddressId, second.id);
  assert.equal(getCheckoutAddressSelection([first, second], 'missing').selectedAddressId, first.id);
  assert.equal(getCheckoutAddressSelection([]).selectedAddress, null);
});

test('checkout 门禁会先关闭购物袋并保留正确的恢复意图', () => {
  const address = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const guestGate = getCheckoutGate({
    currentUser: null,
    isGuest: false,
    cartCount: 1,
    addresses: [address],
    cartOpen: true
  });
  const addressGate = getCheckoutGate({
    currentUser: { username: 'moss' },
    isGuest: false,
    cartCount: 1,
    addresses: [],
    cartOpen: true
  });

  assert.equal(guestGate.action, 'auth');
  assert.equal(guestGate.closeCartBeforeGate, true);
  assert.equal(guestGate.reopenCartAfterGate, true);
  assert.equal(addressGate.action, 'account');
  assert.equal(addressGate.closeCartBeforeGate, true);
  assert.equal(addressGate.reopenCartAfterGate, true);
});

test('已有收货地址时结算先进入地址确认，而不是直接下单', () => {
  const address = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const gate = getCheckoutGate({
    currentUser: { username: 'moss' },
    isGuest: false,
    cartCount: 1,
    addresses: [address],
    cartOpen: true
  });

  assert.deepEqual(gate, {
    action: 'confirm-address',
    reason: null,
    closeCartBeforeGate: true,
    reopenCartAfterGate: true
  });
});

test('checkout 门禁关闭时只在购物袋仍有商品时恢复抽屉', () => {
  assert.deepEqual(
    getGateDismissalIntent({ reason: 'checkout', reopenCartAfterGate: true, cartCount: 2 }),
    { reopenCart: true, restoreModalTrigger: false }
  );
  assert.deepEqual(
    getGateDismissalIntent({ reason: 'checkout', reopenCartAfterGate: true, cartCount: 0 }),
    { reopenCart: false, restoreModalTrigger: true }
  );
  assert.deepEqual(
    getGateDismissalIntent({ reason: 'account', reopenCartAfterGate: true, cartCount: 2 }),
    { reopenCart: false, restoreModalTrigger: true }
  );
});

test('登录后缺少默认地址时继续账户门禁而不是结束 checkout 流程', () => {
  assert.equal(getPostAuthAction({ reason: 'checkout', checkoutAllowed: false }), 'account');
  assert.equal(getPostAuthAction({ reason: 'checkout', checkoutAllowed: true }), 'confirm-address');
  assert.equal(getPostAuthAction({ reason: 'account', checkoutAllowed: false }), 'account');
});

test('焦点恢复会跳过断开、禁用、inert 或不可见目标', () => {
  const visibleCartTrigger = { id: 'mobile-cart', isConnected: true, disabled: false, hidden: false, inert: false, visible: true };
  const selected = selectFocusReturnTarget([
    { id: 'detached', isConnected: false, visible: true },
    { id: 'disabled', isConnected: true, disabled: true, visible: true },
    { id: 'inert', isConnected: true, inert: true, visible: true },
    { id: 'hidden', isConnected: true, hidden: true, visible: true },
    { id: 'css-hidden', isConnected: true, visible: false },
    visibleCartTrigger
  ], (candidate) => candidate.visible);

  assert.equal(selected, visibleCartTrigger);
});

test('安全存储 helper 捕获 getItem、setItem 和 removeItem 异常', () => {
  const throwingStorage = {
    getItem() { throw new Error('read denied'); },
    setItem() { throw new Error('write denied'); },
    removeItem() { throw new Error('remove denied'); }
  };

  assert.deepEqual(safeStorageGet(throwingStorage, 'key'), { ok: false, value: null });
  assert.deepEqual(safeStorageSet(throwingStorage, 'key', 'value'), { ok: false });
  assert.deepEqual(safeStorageRemove(throwingStorage, 'key'), { ok: false });
});

test('地址卡片使用精确 ID 匹配而不解释坏 ID 为选择器', () => {
  const unsafeId = 'saved\"] button, [data-address-card-id=\"other';
  const unsafeCard = { dataset: { addressCardId: unsafeId } };
  const otherCard = { dataset: { addressCardId: 'other' } };

  assert.equal(findAddressCardById([otherCard, unsafeCard], unsafeId), unsafeCard);
  assert.equal(findAddressCardById([otherCard], unsafeId), null);
});

test('地址手机号校验拒绝格式错误的号码', () => {
  const saved = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const next = { recipient: '林二', phone: '123456', region: '上海市 上海市 静安区', detail: '南京西路 2 号', isDefault: false };
  assert.equal(validateAddressInput(next).valid, false);
  assert.equal(saveAddress([saved], next).length, 1);
  assert.equal(saveAddress([saved], next)[0].phone, '13800138000');
});

test('saveAddress 会把多个默认地址收敛为一个', () => {
  const first = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const second = createAddress({ recipient: '林二', phone: '13900139000', region: '上海市 上海市 静安区', detail: '南京西路 2 号', isDefault: true });
  const saved = saveAddress([first, second], { recipient: '林三', phone: '13700137000', region: '上海市 上海市 黄浦区', detail: '人民大道 3 号', isDefault: false });
  assert.equal(saved.filter((address) => address.isDefault).length, 1);
  assert.equal(getDefaultAddress(saved).id, first.id);
});

test('parseStoredAccounts 在损坏或非数组 JSON 时回退为空数组', () => {
  assert.deepEqual(parseStoredAccounts('not-json'), []);
  assert.deepEqual(parseStoredAccounts('{"username":"moss"}'), []);
  assert.deepEqual(
    parseStoredAccounts(JSON.stringify([{ username: ' moss ', password: 123456, addresses: null }])),
    [{ username: 'moss', password: '123456', addresses: [] }]
  );
});

test('mergeAccountRecord 按用户名替换账号并保持其他记录不变', () => {
  const firstAddress = createAddress({ recipient: '林一', phone: '13800138000', region: '上海市 上海市 徐汇区', detail: '漕溪北路 1 号', isDefault: true });
  const secondAddress = createAddress({ recipient: '林二', phone: '13900139000', region: '上海市 上海市 静安区', detail: '南京西路 2 号', isDefault: true });
  const accounts = [
    { username: 'moss', password: '123456', addresses: [firstAddress] },
    { username: 'paw', password: '654321', addresses: [] }
  ];
  const merged = mergeAccountRecord(accounts, { username: 'moss', password: '123456', addresses: [secondAddress] });

  assert.notEqual(merged, accounts);
  assert.deepEqual(merged[0], { username: 'moss', password: '123456', addresses: [secondAddress] });
  assert.deepEqual(merged[1], accounts[1]);
  assert.deepEqual(accounts[0].addresses, [firstAddress]);
});

test('entry 门禁只能通过 forced 路径关闭', () => {
  assert.equal(canDismissAuthModal('entry'), false);
  assert.equal(canDismissAuthModal('entry', true), true);
  assert.equal(canDismissAuthModal('checkout'), true);
  assert.equal(canDismissAuthModal(null), true);
});

test('entry 门禁隐藏关闭按钮并移除背景关闭语义', () => {
  assert.deepEqual(getAuthDismissalState('entry'), { showCloseButton: false, closeOnBackdrop: false });
  assert.deepEqual(getAuthDismissalState('checkout'), { showCloseButton: true, closeOnBackdrop: true });
});

test('登录弹窗内容层位于遮罩层之上以确保游客按钮可点击', () => {
  const css = fs.readFileSync('styles.css', 'utf8');
  assert.match(css, /\.modal-backdrop\s*\{[^}]*z-index:\s*0/);
});
