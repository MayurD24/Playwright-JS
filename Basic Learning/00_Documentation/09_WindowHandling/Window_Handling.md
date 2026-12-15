# 19. Window Handling in Playwright

## 1. Overview

Window handling means working with multiple browser pages or tabs opened during a test.

In Playwright, each tab or window is represented by a **Page** object. A `BrowserContext` can contain multiple pages.

Common scenarios:
- Clicking a link that opens a new tab.
- Handling a popup window.
- Switching between the original page and a newly opened page.
- Verifying the title, URL, or content of a new page.

## 2. Handle a New Tab

Use `context.waitForEvent('page')` when an action opens a new tab in the same browser context.

### Syntax

```js
const newPagePromise = context.waitForEvent('page');
await page.locator('selector').click();
const newPage = await newPagePromise;
```

### Example

```js
test('Handle New Tab', async ({ page, context }) => {
    await page.goto('https://example.com');

    const newPagePromise = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Open new tab' }).click();

    const newPage = await newPagePromise;

    await expect(newPage).toHaveURL(/new-page/);
    await expect(newPage).toHaveTitle(/New Page/);
});
```

**Important:** Start waiting for the new page before clicking. This prevents missing the page event.

## 3. Handle a Popup Window

Use `page.waitForEvent('popup')` when the new page is opened by the current page.

```js
test('Handle Popup', async ({ page }) => {
    await page.goto('https://example.com');

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open popup' }).click();

    const popup = await popupPromise;

    await expect(popup).toHaveURL(/popup/);
    await expect(popup.locator('h1')).toBeVisible();
});
```

A popup is also a `Page` object, so you can use normal Page methods and locators on it.

## 4. Switch Between Pages / Tabs

Playwright does not require a Selenium-style `switchTo().window()` command. Keep and use the relevant `Page` object.

```js
const pages = context.pages();

const firstPage = pages[0];
const secondPage = pages[1];

await firstPage.bringToFront();
await secondPage.bringToFront();
```

- `context.pages()` returns all open pages in the context.
- `bringToFront()` brings a page to the foreground.
- You can interact with a page directly through its Page object; bringing it to the foreground is usually not required.

## 5. Handle Multiple New Pages

```js
test('Handle Multiple Pages', async ({ page, context }) => {
    await page.goto('https://example.com');

    const newPagePromise = context.waitForEvent('page');
    await page.getByRole('button', { name: 'Open page' }).click();

    const newPage = await newPagePromise;

    console.log('Number of pages:', context.pages().length);
    await expect(newPage).toHaveURL(/new-page/);
});
```

## 6. Important Points

- `page.waitForEvent('popup')`: waits for a popup opened by the current page.
- `context.waitForEvent('page')`: waits for a new page in the browser context.
- Always set up the event wait **before** the click or action that opens the page.
- A new tab or popup is represented by a `Page` object.
- Use `context.pages()` to get the currently open pages.
- Use `page.close()` to close a page when required.

## 7. Quick Reference

| Requirement | Playwright API |
|---|---|
| Wait for a popup from current page | `page.waitForEvent('popup')` |
| Wait for a new page in context | `context.waitForEvent('page')` |
| Get all open pages | `context.pages()` |
| Bring a page to foreground | `page.bringToFront()` |
| Close a page | `page.close()` |
| Get page URL | `page.url()` |
| Get page title | `page.title()` |

## 8. Recommendation

Prefer `page.waitForEvent('popup')` when the current page opens the popup. Use `context.waitForEvent('page')` when you want to listen for any new page created in the context.

Official documentation: https://playwright.dev/docs/pages
