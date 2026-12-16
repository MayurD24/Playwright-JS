# 25. Design Pattern - Page Object Model (POM)

## 1. What is Page Object Model?

Page Object Model (POM) is a design pattern used in test automation to organize page-related locators and actions into separate classes.

Instead of writing locators and page interactions directly inside every test, we create a class for a page. The class contains:

- **Locators:** Elements on the page, such as username, password, and login button.
- **Methods:** Actions that can be performed on the page, such as entering credentials and clicking Login.

The test file then uses the page class methods to perform actions and verify results.

### Without POM

```js
test('Login Test', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('.title')).toHaveText('Products');
});
```

If many tests use the same page elements, the same locators and actions may be repeated.

### With POM

```js
test('Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page.locator('.title')).toHaveText('Products');
});
```

The page-specific details are moved into a separate class.

## 2. Advantages of POM

- **Reusability:** Reuse the same page methods across multiple tests.
- **Maintainability:** Update a locator in one place when the page changes.
- **Readability:** Test files focus on scenarios rather than implementation details.
- **Organization:** Keep page interactions separate from test logic.
- **Scalability:** Easier to manage as the automation project grows.

## 3. Recommended Folder Structure

A common JavaScript Playwright project structure is:

```text
Playwright JS
│
├── src
│   └── pages
│       ├── LoginPage.js
│       └── HomePage.js
│
├── test
│   └── tests
│       └── Login.spec.js
│
├── playwright.config.js
└── package.json
```

You can adapt this to your existing `Framework/src/pages` and test folder structure.

- `pages` contains page object classes.
- Test files contain test scenarios and assertions.
- `playwright.config.js` contains Playwright configuration.

## 4. Create a Page Object Class

Let's create a POM class for the SauceDemo login page.

### Step 1: Create `LoginPage.js`

Location:

```text
src/pages/LoginPage.js
```

```js
export class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    // Navigate to Login Page
    async goto() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    // Login Action
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Get Error Message Text
    async getErrorMessage() {
        return await this.errorMessage.textContent();
    }
}
```

### Understanding the Code

**Constructor**

```js
constructor(page) {
    this.page = page;
}
```

- The test passes its Playwright `page` object to the class.
- `this.page` stores that page so the class methods can interact with it.
- The constructor runs when you create an instance using `new LoginPage(page)`.

**Locators**

```js
this.usernameInput = page.locator('#user-name');
this.passwordInput = page.locator('#password');
this.loginButton = page.locator('#login-button');
```

Locators are defined once in the page class and reused by its methods.

**Methods**

```js
async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
}
```

The `login()` method groups the steps required to log in. A test can call it with different credentials.

## 5. Use the Page Object in a Test

### Step 2: Create `Login.spec.js`

Location:

```text
test/tests/Login.spec.js
```

```js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';

test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page.locator('.title')).toHaveText('Products');

});

test('Invalid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();

});
```

### How It Works

1. Playwright provides the `page` fixture to the test.
2. `new LoginPage(page)` creates a page object and passes the page to its constructor.
3. `loginPage.goto()` opens the login page.
4. `loginPage.login()` fills the fields and clicks the button.
5. The test verifies the expected outcome.

The page class performs page interactions. The test remains responsible for deciding what to verify.

## 6. Keep Assertions in the Test or in the Page Object?

A common approach is:

- Keep scenario-specific assertions in the test.
- Keep locators and page interactions in the page object.
- Add page-level verification methods when they make the page class easier to reuse.

Example of an assertion in the test:

```js
await expect(loginPage.errorMessage).toBeVisible();
```

A page object can also provide a method that returns a locator or a value:

```js
getErrorMessageLocator() {
    return this.errorMessage;
}
```

Then the test can use:

```js
await expect(loginPage.getErrorMessageLocator()).toBeVisible();
```

There is no single mandatory rule. The important point is to keep responsibilities clear and avoid hiding important test expectations inside complicated page methods.

## 7. Using POM with `test.beforeEach()`

You can combine POM with hooks to avoid repeating page-object creation and navigation.

```js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';

test.describe('Login Tests', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Valid Login', async ({ page }) => {
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page.locator('.title')).toHaveText('Products');
    });

    test('Invalid Login', async () => {
        await loginPage.login('invalid_user', 'wrong_password');

        await expect(loginPage.errorMessage).toBeVisible();
    });

});
```

Each test receives its own isolated `page`. The `beforeEach()` hook creates a new `LoginPage` object for that test and navigates to the login page.

## 8. Create Multiple Page Objects

In a larger application, different pages can have their own classes.

Example:

```text
src/pages
│
├── LoginPage.js
├── HomePage.js
├── CartPage.js
└── CheckoutPage.js
```

Each class should contain the locators and actions relevant to that page.

For example, `HomePage.js`:

```js
export class HomePage {

    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('.title');
        this.shoppingCart = page.locator('.shopping_cart_link');
    }

    async openCart() {
        await this.shoppingCart.click();
    }

    async getPageTitle() {
        return await this.pageTitle.textContent();
    }
}
```

A test can use more than one page object as it moves through an application:

```js
const loginPage = new LoginPage(page);
const homePage = new HomePage(page);

await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
await homePage.openCart();
```

Both page objects operate on the same Playwright `page` instance.

## 9. POM Best Practices

1. Create one page class for each meaningful application page or component.
2. Keep locators and page-specific interactions inside the relevant page class.
3. Use meaningful locator and method names, such as `usernameInput`, `loginButton`, and `openCart()`.
4. Keep test scenarios and their expected results in test files.
5. Avoid creating a separate method for every single locator action if it makes the class unnecessarily large.
6. Reuse common methods, but avoid making one page class responsible for the entire application.
7. Pass the Playwright `page` fixture into the page object; do not launch a separate browser inside every page class.
8. Use imports and exports consistently.
9. Keep test data separate when it becomes large or is reused across tests.
10. Avoid making tests depend on the execution order of other tests.

## 10. POM vs Normal Test Structure

| Normal test structure | Page Object Model |
|---|---|
| Locators are written in test files | Locators are maintained in page classes |
| Actions are written directly in tests | Page methods contain reusable actions |
| Repeated code can increase | Common actions can be reused |
| Can be suitable for small learning tests | Helpful for larger and growing frameworks |
| Page changes may require updates in many tests | Centralized page locators are easier to update |

## 11. Important Points

- POM is a design pattern, not a built-in Playwright feature.
- A page object is a JavaScript class created by the project.
- `constructor(page)` receives the Playwright page fixture.
- `this.page` stores the page for use in class methods.
- Use `new ClassName(page)` to create a page object.
- A page object does not automatically create a browser, context, or page.
- POM does not replace assertions; tests still need to verify expected outcomes.
- Use POM where it adds clarity and reuse. For a very small one-off test, a separate page class may not be necessary.

## 12. Official Documentation

- [Playwright - Page Object Models](https://playwright.dev/docs/pom)
- [Playwright - Fixtures](https://playwright.dev/docs/test-fixtures)
