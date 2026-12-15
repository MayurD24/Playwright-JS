# Assertions in Playwright (JavaScript)

## 1. Overview

Assertions verify that an application behaves as expected during a test. Playwright Test provides the `expect` function:

```js
import { test, expect } from '@playwright/test';
```

An assertion passes when the actual result matches the expected result. A failed assertion is reported by Playwright.

## 2. Types of Assertions

| Type | Purpose | Example |
|---|---|---|
| Locator assertions | Verify elements and their properties | `toBeVisible()` |
| Page assertions | Verify page-level properties | `toHaveTitle()` |
| Generic assertions | Verify JavaScript values | `toBe()` |

Locator and page assertions auto-retry until they pass or reach their timeout. Generic assertions check immediately and do not auto-retry.

## 3. Locator Assertions

Common locator assertions:

| Assertion | Purpose |
|---|---|
| `toBeVisible()` | Element is visible |
| `toBeHidden()` | Element is hidden or not visible |
| `toBeAttached()` | Element is attached to the DOM |
| `toBeInViewport()` | Element is within the viewport |
| `toBeEnabled()` / `toBeDisabled()` | Verify enabled or disabled state |
| `toBeEditable()` | Element is editable |
| `toBeChecked()` | Checkbox or radio is checked |
| `toBeFocused()` | Element has focus |
| `toHaveText()` | Verify exact text |
| `toContainText()` | Verify text is contained |
| `toHaveValue()` | Verify input value |
| `toHaveAttribute()` | Verify an attribute |
| `toHaveClass()` | Verify CSS class |
| `toHaveCount()` | Verify number of matching elements |
| `toHaveCSS()` | Verify a CSS property |
| `toHaveId()` | Verify element ID |
| `toHaveJSProperty()` | Verify a JavaScript property |
| `toHaveScreenshot()` | Compare against a screenshot baseline |

Examples:

```js
await expect(page.locator('#welcome')).toBeVisible();
await expect(page.locator('h1')).toHaveText('Welcome');
await expect(page.locator('#message')).toContainText('Success');
await expect(page.locator('#username')).toHaveValue('Ganesh');
await expect(page.locator('#subscribe')).toBeChecked();
await expect(page.locator('#submit')).toBeEnabled();
await expect(page.locator('.product')).toHaveCount(3);
await expect(page.locator('#logo')).toHaveAttribute('alt', 'Company Logo');
```

**Important:** `toBeSelected()` is not a standard Playwright Test assertion. To verify the selected value of a native `<select>`, use `toHaveValue()`:

```js
await expect(page.locator('#country')).toHaveValue('united-states');
```

## 4. Page Assertions

| Assertion | Purpose |
|---|---|
| `toHaveTitle()` | Verify page title |
| `toHaveURL()` | Verify current page URL |

```js
await expect(page).toHaveTitle('Practice Playground');
await expect(page).toHaveURL('https://example.com/home');

// Regular expression matching
await expect(page).toHaveURL(/home/);
await expect(page).toHaveTitle(/Practice/);
```

## 5. Generic Assertions

Generic assertions verify JavaScript values, variables, arrays, and objects.

| Assertion | Purpose |
|---|---|
| `toBe()` | Strict equality |
| `toEqual()` | Deep equality for objects and arrays |
| `toContain()` | Check array item or string substring |
| `toHaveLength()` | Verify array or string length |
| `toBeTruthy()` / `toBeFalsy()` | Verify truthy or falsy value |
| `toBeNull()` / `toBeUndefined()` | Verify null or undefined |
| `toBeGreaterThan()` / `toBeGreaterThanOrEqual()` | Numeric comparison |
| `toBeLessThan()` / `toBeLessThanOrEqual()` | Numeric comparison |
| `toMatch()` | Match a string against a regular expression |
| `toThrow()` | Verify a function throws |

```js
expect(10).toBe(10);
expect({ name: 'Ganesh' }).toEqual({ name: 'Ganesh' });
expect(['India', 'France']).toContain('India');
expect('Playwright').toHaveLength(10);
expect(20).toBeGreaterThan(10);
expect('Playwright').toMatch(/wright/);
```

## 6. Negative Assertions (`not`)

Use `.not` when you expect an assertion condition not to be true.

```js
await expect(page.locator('#error')).not.toBeVisible();
await expect(page.locator('#submit')).not.toBeDisabled();

expect(10).not.toBe(20);
expect(['India', 'France']).not.toContain('USA');
```

## 7. Auto-Retrying Assertions and Timeouts

Locator and page assertions retry automatically until the condition is met or the assertion timeout expires.

```js
await expect(page.locator('#success-message')).toBeVisible();
```

The default `expect` timeout is 5 seconds. Configure it globally:

```js
import { defineConfig } from '@playwright/test';

export default defineConfig({
    expect: {
        timeout: 10000
    }
});
```

Or for one assertion:

```js
await expect(page.locator('#success-message')).toBeVisible({
    timeout: 10000
});
```

Generic assertions such as `expect(value).toBe(...)` do not retry.

## 8. Soft Assertions

A normal assertion failure stops the test at that point. A soft assertion records the failure but lets the test continue.

```js
test('Soft Assertions', async ({ page }) => {
    await expect.soft(page.locator('h1')).toHaveText('Welcome');
    await expect.soft(page.locator('#status')).toBeVisible();

    // Test continues after a soft assertion failure.
});
```

Playwright reports soft assertion failures when the test finishes. Use them when you want to check multiple independent conditions.

## 9. `expect.poll()` — Retry a Custom Condition

Use `expect.poll()` when a custom value may change asynchronously and needs to be checked repeatedly.

```js
await expect.poll(async () => {
    return await page.locator('#status').textContent();
}).toBe('Completed');
```

## 10. `toPass()` — Retry a Block

Use `toPass()` when a group of steps or assertions should be retried together.

```js
await expect(async () => {
    await expect(page.locator('#status')).toHaveText('Completed');
    await expect(page.locator('#result')).toBeVisible();
}).toPass({
    timeout: 10000
});
```

Prefer a direct locator assertion when it is sufficient.

## 11. Common Mistakes

1. **Forgetting `await`:** Locator and page assertions are asynchronous.
2. **Using `toHaveText()` on an input:** Use `toHaveValue()` for input, textarea, and select values.
3. **Checking radio text instead of state:** Use `toBeChecked()` to verify selection.
4. **Expecting generic assertions to wait:** Generic assertions check immediately; use `expect.poll()` for changing values.
5. **Using `toBeSelected()`:** This is not a standard Playwright Test matcher. For a native `<select>`, use `toHaveValue()`.

## 12. Quick Revision

```js
// Locator assertions
await expect(locator).toBeVisible();
await expect(locator).toBeEnabled();
await expect(locator).toBeChecked();
await expect(locator).toHaveText('Welcome');
await expect(locator).toContainText('Success');
await expect(locator).toHaveValue('India');
await expect(locator).toHaveCount(3);

// Page assertions
await expect(page).toHaveTitle('Practice Playground');
await expect(page).toHaveURL(/home/);

// Negative assertion
await expect(locator).not.toBeVisible();

// Generic assertions
expect(actual).toBe(expected);
expect(actual).toEqual(expected);
expect(array).toContain('India');
expect(number).toBeGreaterThan(10);

// Soft assertion
await expect.soft(locator).toBeVisible();

// Retry a custom condition
await expect.poll(async () => locator.textContent()).toBe('Completed');
```

## 13. Official References

- [Playwright Test Assertions](https://playwright.dev/docs/test-assertions)
- [Locator Assertions API](https://playwright.dev/docs/api/class-locatorassertions)
- [Page Assertions API](https://playwright.dev/docs/api/class-pageassertions)
- [Generic Assertions API](https://playwright.dev/docs/api/class-genericassertions)
