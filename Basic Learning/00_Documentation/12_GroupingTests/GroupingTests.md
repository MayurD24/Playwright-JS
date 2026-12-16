# 21. Grouping Tests in Playwright

## 1. What is Test Grouping?

Test grouping means organizing related test cases under a common group using `test.describe()`.

It helps keep test files organized and makes test reports easier to understand.

## 2. Basic Syntax

```js
import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {

    test('Valid Login', async ({ page }) => {
        // Test steps
    });

    test('Invalid Login', async ({ page }) => {
        // Test steps
    });

});
```

Both tests belong to the **Login Tests** group. The group name appears in the test report as part of each test's title.

## 3. Nested Groups

You can create groups inside other groups to organize tests by feature or scenario.

```js
test.describe('User Module', () => {

    test.describe('Login', () => {
        test('Valid Login', async ({ page }) => {
            // Test steps
        });

        test('Invalid Login', async ({ page }) => {
            // Test steps
        });
    });

    test.describe('Registration', () => {
        test('New User Registration', async ({ page }) => {
            // Test steps
        });
    });

});
```

Example hierarchy:

```text
User Module
 ├── Login
 │    ├── Valid Login
 │    └── Invalid Login
 └── Registration
      └── New User Registration
```

## 4. Hooks Inside Groups

Hooks declared inside a `test.describe()` group apply to the tests in that group.

```js
test.describe('Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://example.com/login');
    });

    test('Valid Login', async ({ page }) => {
        // Login test
    });

    test('Invalid Login', async ({ page }) => {
        // Login test
    });

});
```

- `beforeEach()` runs before every test in the group.
- `afterEach()` runs after every test in the group.
- `beforeAll()` runs once before the tests in the group.
- `afterAll()` runs once after the tests in the group.

Hooks declared outside a group apply at the file level, subject to Playwright's hook scope and execution rules.

## 5. Running a Group

Use the group name with `--grep`:

```bash
npx playwright test --grep "Login Tests"
```

Run a specific test file:

```bash
npx playwright test "Basic Learning/21_GroupingAndTags/Grouping.spec.js" --grep "Login Tests" --headed
```

`--grep` uses a regular expression and matches the combined test title, including group names.

## 6. Important Points

- `test.describe()` groups tests; it does not make them dependent on one another.
- Tests should normally remain independent and runnable in isolation.
- Groups can be nested.
- Hooks inside a group apply to tests in that group and its nested groups, according to Playwright's hook rules.
- Use descriptive group names so the test report is easy to read.
- Grouping is for organization; use tags when you need to classify and filter tests across groups or files.

## 7. Quick Reference

| Method | Purpose |
|---|---|
| `test.describe()` | Create a test group |
| Nested `test.describe()` | Create subgroups |
| `test.beforeEach()` | Run before each test in scope |
| `test.afterEach()` | Run after each test in scope |
| `test.beforeAll()` | Run once before tests in scope |
| `test.afterAll()` | Run once after tests in scope |
| `--grep` | Run tests whose combined title matches a pattern |

## 8. Official Documentation

- [Playwright - test.describe()](https://playwright.dev/docs/api/class-test#test-describe)
- [Playwright - Hooks](https://playwright.dev/docs/api/class-test#test-before-each)
