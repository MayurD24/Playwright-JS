# Playwright Locator — `getByTestId()`

## 1. What is `getByTestId()`?

`getByTestId()` locates an element using a dedicated test identifier added to the application's HTML.

By default, Playwright looks for the `data-testid` attribute. A test ID is intended to provide a stable hook for automated tests when a user-facing locator is not suitable.

### Syntax

```javascript
page.getByTestId('submit-order');
```

Default HTML attribute:

```html
<button data-testid="submit-order">Submit order</button>
```

## 2. Basic examples

```javascript
await page.getByTestId('submit-order').click();

await page.getByTestId('customer-email').fill('alex@example.com');

await expect(
    page.getByTestId('order-success-message')
).toBeVisible();
```

## 3. Configure a custom test ID attribute

If the application uses a different attribute, configure it in `playwright.config.js`.

For example, if the application uses `data-qa`:

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    use: {
        testIdAttribute: 'data-qa'
    }
});
```

HTML:

```html
<button data-qa="submit-order">Submit order</button>
```

Locator:

```javascript
await page.getByTestId('submit-order').click();
```

After configuration, `getByTestId()` uses `data-qa` instead of the default `data-testid`.

## 4. Complete Playwright Test example

```javascript
const { test, expect } = require('@playwright/test');

test('Submit an order using a test ID', async ({ page }) => {
    await page.goto('https://example.com');

    const submitButton = page.getByTestId('submit-order');

    await expect(submitButton).toBeVisible();
    await expect(submitButton).toBeEnabled();

    await submitButton.click();
});
```

The example assumes the application contains an element with `data-testid="submit-order"`.

## 5. Best Use Cases

- Elements without a useful accessible name
- Complex widgets that are difficult to identify semantically
- Stable hooks for important application components
- Repeated cards or rows where each item has a unique test ID
- Elements whose visible wording changes frequently but whose test identity should remain stable

## 6. Naming recommendations

Use test IDs that describe the purpose of the element.

Good examples:

```html
<button data-testid="login-submit-button">Log in</button>
<input data-testid="billing-postal-code">
<div data-testid="payment-success-message"></div>
```

Avoid vague or positional names:

```html
<button data-testid="button1">Log in</button>
<div data-testid="div-3"></div>
```

A test ID should remain stable when practical and should not encode temporary styling or layout details.

## 7. Important Points

- `getByTestId()` uses `data-testid` by default.
- The test ID must exist in the rendered DOM.
- A test ID is not automatically added by Playwright; the application or test fixture must provide it.
- Test IDs are useful, but they do not communicate meaning to end users or assistive technology.
- Prefer `getByRole()` or `getByLabel()` when a good user-facing locator exists.
- Test IDs should be agreed between developers and test automation engineers and kept stable.
- If the test ID is duplicated, the locator may match multiple elements. Use a more specific scope or fix the duplicate IDs.

## 8. `getByTestId()` vs CSS attribute selector

Both approaches can target the same attribute:

```javascript
page.getByTestId('submit-order');
page.locator('[data-testid="submit-order"]');
```

Prefer `getByTestId()` because it clearly expresses that the attribute is a test identifier and automatically respects the configured `testIdAttribute`.
