# Screenshots in Playwright (JavaScript)

## 1. Overview

Playwright can capture screenshots of a web page or a specific element. Screenshots are useful for:
- Debugging test failures.
- Recording the state of an application.
- Visual comparison (visual regression testing).
- Keeping evidence of a test result.

In Playwright Test, use the `screenshot()` method on a `Page` or `Locator`.

## 2. Types of Screenshots

| Type | Method | What it captures |
|---|---|---|
| Page screenshot | `page.screenshot()` | The currently visible viewport by default |
| Full-page screenshot | `page.screenshot({ fullPage: true })` | The complete scrollable page |
| Element screenshot | `locator.screenshot()` | Only the selected element |
| Visual comparison screenshot | `toHaveScreenshot()` | Compares the current screenshot with a stored baseline |

## 3. Page Screenshot

Captures the current browser viewport.

```javascript
test('Page Screenshot', async ({ page }) => {
    await page.goto('https://example.com');

    await page.screenshot({ path: 'screenshots/page.png' });
});
```

- `path` specifies where the image is saved.
- Create the `screenshots` folder before running the test if it does not exist.
- PNG is the default screenshot format when the file extension is `.png`.

## 4. Full-Page Screenshot

Captures the entire page, including content outside the visible viewport.

```javascript
await page.screenshot({
    path: 'screenshots/full-page.png',
    fullPage: true
});
```

Use `fullPage: true` when you need a screenshot of the complete page rather than only the visible area.

## 5. Element Screenshot

Captures only a particular element.

```javascript
test('Element Screenshot', async ({ page }) => {
    await page.goto('https://example.com');

    const element = page.locator('h1');

    await element.screenshot({
        path: 'screenshots/heading.png'
    });
});
```

Use this for a button, form, table, card, image, or any other specific element.

## 6. Important Screenshot Options

| Option | Purpose | Example |
|---|---|---|
| `path` | Saves the screenshot to a file | `{ path: 'screenshots/page.png' }` |
| `fullPage` | Captures the full scrollable page | `{ fullPage: true }` |
| `type` | Sets image format (`png` or `jpeg`) | `{ type: 'jpeg' }` |
| `quality` | Sets JPEG quality from 0 to 100 | `{ type: 'jpeg', quality: 80 }` |
| `omitBackground` | Makes a supported page screenshot background transparent | `{ omitBackground: true }` |
| `timeout` | Sets the maximum time to take the screenshot | `{ timeout: 10000 }` |
| `animations` | Controls CSS/Web Animations during capture | `{ animations: 'disabled' }` |
| `mask` | Covers specified locator(s) in the screenshot | `{ mask: [page.locator('.email')] }` |

**Notes:**
- `quality` applies to JPEG, not PNG.
- `omitBackground` is useful when a transparent background is needed; it is not applicable to JPEG.
- `mask` is useful for hiding dynamic or sensitive page content in a screenshot.
- Screenshot options can be combined when appropriate.

Example:

```javascript
await page.screenshot({
    path: 'screenshots/page.jpg',
    fullPage: true,
    type: 'jpeg',
    quality: 80,
    animations: 'disabled'
});
```

## 7. Screenshot of an Element with Options

```javascript
const profileCard = page.locator('.profile-card');

await profileCard.screenshot({
    path: 'screenshots/profile-card.png',
    animations: 'disabled'
});
```

Element screenshots support relevant screenshot options too. `fullPage` is a page screenshot option and is not used for element screenshots.

## 8. Visual Comparison (Screenshot Assertion)

Playwright Test can compare a screenshot with a previously saved baseline.

```javascript
test('Visual Comparison', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveScreenshot('homepage.png');
});
```

- On the first run, Playwright creates the expected baseline when configured to update snapshots.
- On later runs, it compares the new screenshot with the baseline.
- Differences can cause the test to fail.
- Run with `--update-snapshots` when you intentionally want to update approved baselines.

Element comparison:

```javascript
await expect(page.locator('.profile-card'))
    .toHaveScreenshot('profile-card.png');
```

Visual comparisons can be affected by browser version, operating system, fonts, animations, and dynamic content. Keep the test environment consistent.

## 9. Screenshot on Test Failure

You can configure Playwright to capture screenshots automatically when a test fails.

In `playwright.config.js`:

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    use: {
        screenshot: 'only-on-failure'
    }
});
```

Common values:

| Value | Behaviour |
|---|---|
| `'off'` | Never capture automatically |
| `'on'` | Capture for every test |
| `'only-on-failure'` | Capture when a test fails |

This configuration is separate from manually calling `page.screenshot()` in a test.

## 10. Common Mistakes

1. **Folder does not exist:** Ensure the target directory exists before saving a screenshot.
2. **Screenshot taken too early:** Wait for the page or relevant element to reach the required state before capturing.
3. **Using `fullPage` on an element:** `fullPage` is intended for `page.screenshot()`, not `locator.screenshot()`.
4. **Expecting `quality` to affect PNG:** The `quality` option applies to JPEG.
5. **Unstable visual comparison:** Disable animations and control dynamic content where necessary.

## 11. Quick Revision

| Requirement | Code |
|---|---|
| Viewport screenshot | `await page.screenshot({ path: 'page.png' });` |
| Full-page screenshot | `await page.screenshot({ path: 'page.png', fullPage: true });` |
| Element screenshot | `await page.locator('.card').screenshot({ path: 'card.png' });` |
| Screenshot comparison | `await expect(page).toHaveScreenshot('page.png');` |
| Screenshot on failure | `screenshot: 'only-on-failure'` |

## 12. Official References

- [Playwright Screenshots](https://playwright.dev/docs/screenshots)
- [Playwright Page API — screenshot](https://playwright.dev/docs/api/class-page#page-screenshot)
- [Playwright Locator API — screenshot](https://playwright.dev/docs/api/class-locator#locator-screenshot)
- [Playwright Test Assertions — toHaveScreenshot](https://playwright.dev/docs/api/class-pageassertions#page-assertions-to-have-screenshot)
- [Playwright Test Configuration](https://playwright.dev/docs/test-configuration)
