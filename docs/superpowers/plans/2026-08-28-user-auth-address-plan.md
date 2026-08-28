# 用户登录与地址管理 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为森屿宠食静态售卖页增加登录、注册、游客门禁、本地账号持久化和多地址管理，让登录用户能够完成带收货地址校验的模拟购买。

**Architecture:** 继续使用原生 HTML/CSS/JavaScript。`script.js` 同时维护现有购物车状态和新增的 `authState`，将账号、当前用户和地址存入 `localStorage`；页面通过三个悬浮层（登录注册、账户中心、现有商品/订单弹窗）完成交互。纯数据操作和校验函数导出给 Node 测试，DOM 事件继续采用事件委托。

**Tech Stack:** HTML5、CSS3、原生 JavaScript、浏览器 `localStorage`、Node.js 内置 `node:test`。

**Spec:** `docs/superpowers/specs/2026-08-28-user-auth-address-design.md`

## Global Constraints

- 不引入框架、构建工具、CDN、后端或真实支付。
- 账号、登录状态和地址仅保存在当前浏览器 `localStorage` 中，密码不具备真实生产环境安全性。
- 游客可以浏览、查看详情和加入购物袋，但购买时必须登录。
- 登录用户结算前必须有可用地址，地址支持新增、编辑、删除和设置默认。
- 所有新增弹窗使用 `aria-hidden`、`inert`、焦点返回和 Escape 关闭；打开主弹窗时锁定页面滚动。
- 现有商品筛选、商品详情、购物袋、数量调整、移除和模拟订单成功流程必须保持可用。

### Task 1: 建立可测试的账号、会话与地址领域函数

**Files:**
- Modify: `script.test.js`
- Modify: `script.js`（新增纯函数并通过 CommonJS 导出）

**Interfaces:**
- Produces `validateCredentials(username, password, confirmation)`，返回 `{ valid, message }`。
- Produces `registerAccount(accounts, username, password, confirmation)`，返回 `{ accounts, account, error }`，不修改传入数组。
- Produces `authenticateAccount(accounts, username, password)`，返回账号对象或 `null`。
- Produces `createAddress(addressInput)`，返回带唯一 `id` 和 `isDefault` 的规范地址对象。
- Produces `saveAddress(addresses, addressInput, editingId)`，返回新的地址数组并保证最多一个默认地址。
- Produces `deleteAddress(addresses, addressId)`，返回新的地址数组并在删除默认地址后把第一条设为默认。
- Produces `getDefaultAddress(addresses)`，返回默认地址或 `null`。
- Produces `canCheckout({ isGuest, cartCount, addresses })`，返回 `{ allowed, reason }`。

- [ ] **Step 1: Write the failing tests**

在 `script.test.js` 增加以下测试，并从 `script.js` 引入同名函数：

```js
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
```

- [ ] **Step 2: Run the new tests to verify they fail**

Run: `node --test script.test.js`

Expected: FAIL because the new exported functions do not exist yet; existing商品与购物车 tests remain discoverable.

- [ ] **Step 3: Implement the minimal pure functions**

在 `script.js` 中使用不可变数组操作：账号名 `trim()` 后不能为空且最多 32 个字符，密码至少 6 位；手机号使用 `/^1[3-9]\\d{9}$/`；地址保存时只把当前地址设置为默认并清除其他默认标记。`authenticateAccount` 比较账号名和密码，不输出密码；`canCheckout` 先检查购物袋数量，再检查游客身份和默认地址。

- [ ] **Step 4: Run all tests to verify the domain layer passes**

Run: `node --test script.test.js && node --check script.js`

Expected: all tests pass and script syntax check exits with code 0。

- [ ] **Step 5: Commit the domain layer**

```bash
git add script.js script.test.js
git commit -m "feat: 添加本地账号与地址领域逻辑"
```

### Task 2: 增加登录注册与账户中心的语义化页面结构

**Files:**
- Modify: `index.html`

**Interfaces:**
- Produces `#authModal` with `#authForm`、`#authUsername`、`#authPassword`、`#authConfirmation`、`#authSubmit`、`#guestEntry`、`#authToggle`、`#authMessage`。
- Produces header account trigger `#accountTrigger`、`#accountLabel` 和 `#accountStatus`。
- Produces `#accountModal` with `#accountForm`、`#addressList`、`#addressEmpty`、`#addressSubmit`、`#addressMessage`、`#logoutButton`。
- All new overlay containers start with `aria-hidden="true"` and `inert`，并带有中文标题和关闭按钮。

- [ ] **Step 1: Add the login gate markup**

在现有 `site-header` 的购物袋按钮旁加入账户按钮；在现有 success modal 后加入登录注册悬浮层，包含模式标题、账号输入、密码输入、注册确认密码输入、错误提示、主按钮、登录/注册切换按钮和“游客进入”按钮。

- [ ] **Step 2: Add account center and address form markup**

加入账户中心悬浮层：显示当前账号、地址列表容器、空状态、收货人、手机号、省市区、详细地址、默认地址 checkbox、新增/保存地址按钮、取消编辑、退出登录按钮和错误提示。

- [ ] **Step 3: Check the static HTML structure**

Run: `node --check script.js` and use `rg -n "authModal|accountModal|addressList|accountTrigger" index.html`

Expected: every interface ID appears exactly once in `index.html`，没有把输入控件放在另一个 `form` 内造成嵌套表单。

- [ ] **Step 4: Commit the semantic surfaces**

```bash
git add index.html
git commit -m "feat: 添加登录注册和账户中心结构"
```

### Task 3: 添加悬浮窗、表单和地址卡片视觉样式

**Files:**
- Modify: `styles.css`

**Interfaces:**
- Consumes the IDs and classes from Task 2。
- Produces desktop、760px 以下移动端和 `prefers-reduced-motion` 下可用的 auth/account overlay styles。

- [ ] **Step 1: Add desktop styles**

复用 `.modal-layer`、`.modal-backdrop`、`.icon-button` 和现有配色，新增 `.auth-modal`、`.account-modal`、`.auth-tabs`、`.field`、`.field-error`、`.address-card`、`.address-actions`、`.account-header` 样式。登录窗控制在 `min(420px, 100%)`，账户中心控制在 `min(650px, 100%)`，内容区域可滚动，背景遮罩使用现有虚化感并保持按钮焦点态。

- [ ] **Step 2: Add mobile styles**

在 `@media (max-width: 760px)` 中让账户窗和登录窗适应 `calc(100dvh - 30px)`，地址卡片按钮可换行，输入框至少 44px 高，避免页面横向溢出。

- [ ] **Step 3: Verify CSS selectors and whitespace**

Run: `git diff --check` and `rg -n "auth-modal|account-modal|address-card|@media \(max-width: 760px\)" styles.css`

Expected: selectors exist, no whitespace errors。

- [ ] **Step 4: Commit the visual layer**

```bash
git add styles.css
git commit -m "style: 添加账号与地址管理弹窗样式"
```

### Task 4: 接入持久化、登录门禁和地址管理交互

**Files:**
- Modify: `script.js`

**Interfaces:**
- Consumes Task 1 domain functions and Task 2 DOM IDs。
- Produces `openAuthModal(reason)`、`closeAuthModal()`、`openAccountModal()`、`closeAccountModal()`、`handleAuthSubmit(event)`、`handleAddressSubmit(event)`、`checkout()` 的完整浏览器行为。

- [ ] **Step 1: Add storage helpers and auth state**

定义 `authState`：`currentUser`、`guest`、`authMode`、`authReason`、`accountOpen`、`editingAddressId`、`focusReturn`。增加 `readAccounts()`、`writeAccounts(accounts)`、`readCurrentUser()`、`persistCurrentUser(username)`；JSON 解析失败时返回空账号数组，游客不写入当前用户键。

- [ ] **Step 2: Add modal lifecycle and account rendering**

实现登录窗和账户中心的打开/关闭、`aria-hidden`、`inert`、焦点捕获、Escape 关闭和 body 滚动锁；实现 `renderAccountCenter()`，按当前用户渲染地址卡片、默认标签、编辑/删除/设为默认按钮，并同步 header 的账号文案。没有地址时显示地址空状态和表单。

- [ ] **Step 3: Add login, registration, guest and logout events**

在现有 `handleClick`/`handleKeydown`/`init` 中接入账户按钮、模式切换、游客进入、退出登录、编辑地址、删除地址、设置默认地址；`handleAuthSubmit` 注册后自动登录，登录失败把中文错误写入 `#authMessage`，登录成功后根据 `authState.authReason` 恢复购物袋或账户中心。

- [ ] **Step 4: Gate checkout without losing the cart**

更新 `checkout()`：购物袋为空直接返回；游客调用 `openAuthModal('checkout')` 并保留购物袋；登录但没有默认地址调用 `openAccountModal('checkout')` 并提示先填写地址；通过 `canCheckout` 后沿用现有清空购物袋、关闭抽屉、打开 success modal 流程，并把收货人写入成功文案。

- [ ] **Step 5: Add address form validation and persistence**

`handleAddressSubmit` 校验收货人、手机号、地区和详细地址；通过后调用 `saveAddress` 更新当前账号并写回 `mossPawAccounts`，关闭表单或清空表单，重新渲染地址列表；编辑时预填表单，删除最后一条地址后回到无地址状态。

- [ ] **Step 6: Add initial login gate**

`init()` 先渲染商品与购物袋，再读取当前用户；若无登录用户且没有本次游客身份，使用 `requestAnimationFrame(() => openAuthModal('entry'))` 打开登录窗。访客进入只设置内存态 `guest: true`，登录用户刷新后恢复。

- [ ] **Step 7: Run domain tests and syntax check**

Run: `node --test script.test.js && node --check script.js && git diff --check`

Expected: all tests pass, no syntax or whitespace errors。

- [ ] **Step 8: Commit the interaction layer**

```bash
git add script.js
git commit -m "feat: 接入登录门禁与多地址管理"
```

### Task 5: 浏览器验收与回归检查

**Files:**
- Verify: `index.html`、`styles.css`、`script.js`、`script.test.js`、`assets/*`

- [ ] **Step 1: Run the complete automated checks**

Run: `node --test script.test.js && node --check script.js && git diff --check`

Expected: tests pass, syntax check and diff check exit 0。

- [ ] **Step 2: Open the static page directly**

Open `index.html` in a browser using the `file://` path.

Expected: no server or network dependency; login窗首次出现，背景被遮罩；控制台无脚本错误。

- [ ] **Step 3: Verify account flows**

在浏览器中注册一个账号并刷新页面，确认登录状态保留；选择游客进入后加入商品、打开购物袋并点击结算，确认登录窗出现且购物袋商品仍保留；登录后确认回到购物袋流程。

- [ ] **Step 4: Verify address flows**

点击账户中心，新增两条地址，切换默认地址，编辑一条并删除另一条；刷新页面确认地址仍存在且按账号隔离。无地址时点击结算应打开账户中心并提示填写地址。

- [ ] **Step 5: Verify existing responsive interactions**

在桌面、平板和手机宽度检查无横向溢出；验证分类筛选、商品详情遮罩/Escape、购物袋数量增减/删除、带地址模拟结算和成功弹窗。

- [ ] **Step 6: Commit verification notes if needed**

若验收中发现仅影响文案或样式的问题，修正后运行完整检查，再提交：

```bash
git add index.html styles.css script.js script.test.js
git commit -m "fix: 完善登录与地址流程验收问题"
```
