const test = require('node:test');
const assert = require('node:assert/strict');

const {
  products,
  getCartCount,
  getCartTotal,
  changeCartQuantity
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
