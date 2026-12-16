# 24. Hooks in Playwright

## 1. What are Hooks?

Hooks are functions used to run setup or cleanup steps automatically at specific points during test execution.

For example, before testing different login scenarios, we may need to open the login page. Instead of repeating `page.goto()` in every test, we can place it inside `test.beforeEach()`.

Playwright Test provides four main hooks:

- `test.beforeEach()`
- `test.afterEach()`
- `test.beforeAll()`
- `test.afterAll()`

## 2. `test.beforeEach()`

Runs before **each test** in its scope.

### Syntax

```js
test.beforeEach(async ({ page }) => {
    // Runs before every test
});
```

### Example

```js
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Valid Login', async ({ page }) => {
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('.title')).toHaveText('Products');
});

test('Invalid Login', async ({ page }) => {
    await page.locator('#user-name').fill('invalid_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
});
```

**Execution:** The login page is opened separately before each test.

Use `beforeEach()` for actions that every test needs, such as navigating to a page or establishing a common starting state.

## 3. `test.afterEach()`

Runs after **each test** in its scope, whether the test passes or fails.

### Syntax

```js
test.afterEach(async ({ page }) => {
    // Runs after every test
});
```

### Example

```js
test.afterEach(async ({ page }) => {
    console.log('Test execution completed');
});
```

Typical uses:

- Logging test completion.
- Performing test-specific cleanup.
- Recording information after a test.

Playwright's fixtures already manage resources such as the page and browser context. You generally do not need to manually close the `page` in `afterEach()`.

## 4. `test.beforeAll()`

Runs **once before the tests** in its scope.

### Syntax

```js
test.beforeAll(async () => {
    // Runs once before tests in this scope
});
```

### Example

```js
test.beforeAll(async () => {
    console.log('Starting Login Test Suite');
});

test('Test 1', async ({ page }) => {
    // Test steps
});

test('Test 2', async ({ page }) => {
    // Test steps
});
```

The message is logged once for this test scope, not once for each test.

Typical uses include one-time setup that is safe to share, such as preparing test data or starting a required service.

**Important:** `page` and other test-scoped fixtures are not normally available in `beforeAll()`. If a shared browser resource is genuinely required, Playwright supports worker-scoped fixtures or creating a browser context and page manually using the `browser` fixture. Avoid sharing mutable page state between tests.

## 5. `test.afterAll()`

Runs **once after the tests** in its scope.

### Syntax

```js
test.afterAll(async () => {
    // Runs once after tests in this scope
});
```

### Example

```js
test.afterAll(async () => {
    console.log('Login Test Suite completed');
});
```

Typical uses:

- Cleaning up shared test data created by `beforeAll()`.
- Stopping a service started for the test suite.
- Releasing resources created for the suite.

## 6. Hooks Inside `test.describe()`

Hooks can be placed inside a `test.describe()` group. They then apply to tests in that group and its nested groups, according to Playwright's hook scoping rules.

```js
test.describe('Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test.afterEach(async () => {
        console.log('Login test completed');
    });

    test('Valid Login', async ({ page }) => {
        // Test steps
    });

    test('Invalid Login', async ({ page }) => {
        // Test steps
    });

});
```

A hook inside one `describe()` group does not apply to unrelated tests outside that group.

## 7. Global Hooks vs Group-Level Hooks

| Hook location | Scope |
|---|---|
| Outside `test.describe()` | Applies to tests in the file |
| Inside `test.describe()` | Applies to tests in that group and nested groups |

You can use both file-level and group-level hooks. When multiple hooks apply, Playwright follows its documented hook ordering and scope rules.

## 8. Hook Execution Order

For a simple test file with all four hooks at file level, the usual order is:

```text
beforeAll()       -> Once before the tests

beforeEach()      -> Before Test 1
Test 1
afterEach()       -> After Test 1

beforeEach()      -> Before Test 2
Test 2
afterEach()       -> After Test 2

afterAll()        -> Once after the tests
```

If a test fails, `afterEach()` still runs. Playwright also runs applicable teardown hooks when cleaning up after failures, subject to the test runner's execution lifecycle.

## 9. Hooks vs Fixtures

Hooks and fixtures are related but serve different purposes.

| Hooks | Fixtures |
|---|---|
| Run setup or cleanup at defined test lifecycle points | Provide test resources and dependencies |
| Examples: `beforeEach`, `afterAll` | Examples: `page`, `browser`, `context` |
| Useful for common actions and lifecycle tasks | Useful for reusable, isolated setup and teardown |
| Use a hook when an action should happen at a particular point | Use a fixture when a test needs a resource or prepared object |

Playwright's built-in fixtures such as `page` and `context` are automatically created and cleaned up for each test.

## 10. Important Points and Best Practices

1. Use `beforeEach()` for setup required by every test.
2. Use `afterEach()` for cleanup or reporting required after every test.
3. Use `beforeAll()` and `afterAll()` for one-time setup and teardown.
4. Keep tests independent; do not rely on a previous test having run successfully.
5. Avoid sharing a single page between tests. Each test normally receives an isolated page and browser context.
6. Do not put every test action into hooks. Keep scenario-specific steps inside the test itself.
7. Hooks can be declared at file level or inside `test.describe()`.
8. Use fixtures for reusable resources and dependencies; use hooks for lifecycle actions.

## 11. Quick Reference

| Hook | When it runs | Frequency |
|---|---|---|
| `test.beforeEach()` | Before each test | Every test in scope |
| `test.afterEach()` | After each test | Every test in scope |
| `test.beforeAll()` | Before tests start | Once per relevant worker/scope execution |
| `test.afterAll()` | After tests finish | Once per relevant worker/scope execution |

**Note:** Playwright may run tests in multiple workers or repeat them for retries. Therefore, `beforeAll()` and `afterAll()` are not necessarily guaranteed to run exactly once for an entire multi-worker test command.

## 12. Official Documentation

- [Playwright - Hooks](https://playwright.dev/docs/api/class-test#test-before-each)
- [Playwright - Fixtures](https://playwright.dev/docs/test-fixtures)
