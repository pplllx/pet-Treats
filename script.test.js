const test = require('node:test');
const assert = require('node:assert/strict');

const {
  products,
  getCartCount,
  getCartTotal,
  changeCartQuantity,
  canDismissAuthModal,
  getCheckoutGate,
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
  canCheckout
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
  assert.equal(addressGate.reopenCartAfterGate, false);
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
