# Task 4 Report

Date: 2026-08-28
Worktree: `/Users/pengpenglu/Documents/ChatGPT/制作一个宠物零食售卖的前端页面网站/.worktrees/user-auth-address`

## Scope completed

- Implemented the browser interaction layer in `script.js` for:
  - localStorage-backed account persistence
  - `authState`
  - auth/account modal open-close lifecycle
  - `aria-hidden` / `inert` / focus trap / Escape / body scroll lock
  - account header rendering
  - account center address rendering
  - login / register / guest / logout flows
  - checkout gating without clearing the cart
  - address create / edit / delete / set-default / persistence
  - initial login gate on page load
- Preserved existing product filtering, PDP modal, cart drawer, quantity updates, removal, toast, and success modal behavior.
- Kept event delegation by extending the existing document-level handlers and adding delegated submit handling.

## TDD evidence

Focused tests were added first in `script.test.js` for the new pure helpers introduced to support Task 4:

1. `parseStoredAccounts`
   - verifies corrupt JSON falls back to `[]`
   - verifies non-array JSON falls back to `[]`
   - verifies stored account records are normalized
2. `mergeAccountRecord`
   - verifies immutable username-based replacement
   - verifies unrelated account records stay unchanged

### RED

Command run before implementing the helpers:

```bash
node --test script.test.js
```

Observed failure:

- `parseStoredAccounts is not a function`
- `mergeAccountRecord is not a function`

Existing 10 tests still passed, so the failure was isolated to the new Task 4 expectations.

### GREEN

After implementing the helpers and browser integration:

```bash
node --test script.test.js && node --check script.js && git diff --check
```

Observed result:

- `12` tests passed
- `0` tests failed
- `node --check script.js` exited `0`
- `git diff --check` reported no whitespace errors

## Implementation notes

- Added `parseStoredAccounts(rawValue)` and `mergeAccountRecord(accounts, nextAccount)` as the new pure helpers behind storage/account updates.
- `readAccounts()` now recovers safely from damaged JSON by returning an empty account list.
- `persistCurrentUser(username)` removes the current-user storage key for guest mode and logout.
- `renderAccountCenter()` builds address cards with edit/delete/default actions from the current logged-in account.
- `checkout()` now gates by identity and default address before clearing the cart, and includes the default recipient in the success copy.
- `handleAuthSubmit()` restores the next surface from `authState.authReason`:
  - checkout path returns the user to the cart flow or address flow
  - account path opens the account center after successful auth

## Browser assumptions

- I treated the actual DOM in `index.html` as source of truth where it differed slightly from the brief. The cancel-edit button ID in the page is `#addressCancel`, so the browser wiring uses that real ID.
- I assumed the initial login gate must appear automatically on first load, but does not need to be impossible to dismiss, because the shipped markup already includes close/backdrop/Escape affordances and the brief did not require removing them.
- I assumed leaving the cart drawer state intact during checkout auth gating was preferable to auto-submitting the order after login. Successful auth restores the user to the cart flow; addressless users are redirected into the account modal.
- No real authentication, password logging, network requests, or backend integration were added.

## Verification performed

Automated verification completed:

```bash
node --test script.test.js && node --check script.js && git diff --check
```

Manual browser verification was not run in this task turn, so remaining confidence comes from:

- existing pure-domain tests
- the new storage helper tests
- syntax validation
- preserving the existing modal/cart event-delegation structure instead of replacing it

## Files changed

- `script.js`
- `script.test.js`

`script.test.js` changed because the task explicitly required TDD for any new pure logic added during the browser-integration work.

## Fix Round 1

### Review items addressed

1. `authReason === 'entry'` is now a mandatory gate and ignores normal close button, backdrop, and Escape dismissal.
2. Successful login and explicit guest entry now use a forced close path so the mandatory gate can still exit intentionally.
3. Logout now reopens the mandatory entry gate.
4. Setting a default address now restores keyboard focus to the rerendered default address card via a stable `data-address-card-id` target.
5. Added a focused pure test for the gate-dismiss decision helper.

### TDD RED

Command:

```bash
node --test script.test.js
```

Output:

```text
TAP version 13
# Subtest: entry 门禁只能通过 forced 路径关闭
not ok 13 - entry 门禁只能通过 forced 路径关闭
  ---
  failureType: 'testCodeFailure'
  error: 'canDismissAuthModal is not a function'
  code: 'ERR_TEST_FAILURE'
  name: 'TypeError'
  ...
1..13
# tests 13
# pass 12
# fail 1
```

### TDD GREEN + verification

Command:

```bash
node --test script.test.js && node --check script.js && git diff --check
```

Output:

```text
TAP version 13
# Subtest: entry 门禁只能通过 forced 路径关闭
ok 13 - entry 门禁只能通过 forced 路径关闭
1..13
# tests 13
# pass 13
# fail 0
```

`node --check script.js` produced no output and exited `0`.

`git diff --check` produced no output and exited `0`.
