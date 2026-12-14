# Alerts and Dialogs in Playwright (JavaScript)

## 1. Overview

JavaScript browser dialogs are messages displayed by the browser, rather than normal HTML elements.

Playwright handles three common dialog types:

1. **Alert** – Displays a message with an OK button.
2. **Confirm** – Displays a message with OK and Cancel buttons.
3. **Prompt** – Displays a message with a text input, OK and Cancel buttons.

Playwright handles these dialogs through the `dialog` event.

> Important: HTML-based popups and modals are not JavaScript dialogs. Handle those using normal locators.

## 2. Types of JavaScript Dialogs

| Dialog | Purpose | Playwright action |
|---|---|---|
| Alert | Displays an informational message | `dialog.accept()` |
| Confirm | Asks the user to confirm or cancel | `dialog.accept()` / `dialog.dismiss()` |
| Prompt | Requests text input from the user | `dialog.accept('text')` / `dialog.dismiss()` |

## 3. Handle an Alert

Register a dialog handler before performing the action that opens the alert.

```javascript
test('Handle Alert', async ({ page }) => {
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Show Alert' }).click();
});
```

- `page.on('dialog', ...)` listens for a browser dialog.
- `dialog.message()` returns the dialog message.
- `dialog.accept()` clicks OK.

## 4. Handle a Confirmation Dialog

### Accept (OK)

```javascript
test('Accept Confirmation', async ({ page }) => {
    page.on('dialog', async dialog => {
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Confirm' }).click();
});
```

### Dismiss (Cancel)

```javascript
test('Dismiss Confirmation', async ({ page }) => {
    page.on('dialog', async dialog => {
        await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Confirm' }).click();
});
```

- `accept()` selects OK.
- `dismiss()` selects Cancel.

## 5. Handle a Prompt Dialog

A prompt accepts text through `dialog.accept()`.

```javascript
test('Handle Prompt', async ({ page }) => {
    page.on('dialog', async dialog => {
        await dialog.accept('Playwright');
    });

    await page.getByRole('button', { name: 'Show Prompt' }).click();
});
```

To cancel the prompt:

```javascript
await dialog.dismiss();
```

## 6. Verify Dialog Details

The `Dialog` object provides useful information:

| Method / Property | Purpose |
|---|---|
| `dialog.type()` | Returns `alert`, `confirm`, `prompt`, or `beforeunload` |
| `dialog.message()` | Returns the dialog message |
| `dialog.defaultValue()` | Returns the prompt's default input value |
| `dialog.accept()` | Accepts the dialog |
| `dialog.dismiss()` | Dismisses the dialog |

Example with assertions:

```javascript
test('Verify Alert Message', async ({ page }) => {
    page.on('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe('Welcome!');
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'Show Alert' }).click();
});
```

For a prompt, you can also verify its default value:

```javascript
expect(dialog.defaultValue()).toBe('Enter your name');
```

## 7. Using `page.once()` for a Single Dialog

Use `page.once()` when you expect only one dialog and want the handler to run once.

```javascript
page.once('dialog', async dialog => {
    await dialog.accept();
});

await page.getByRole('button', { name: 'Show Alert' }).click();
```

Use `page.on()` when you want to listen for multiple dialogs during the test.

## 8. Important Points

- Register the dialog handler **before** clicking the button or performing the action that opens the dialog.
- A dialog can block the page until it is accepted or dismissed.
- If no dialog listener is registered, Playwright automatically dismisses dialogs.
- Do not use `getByText()` or other DOM locators to interact with native JavaScript dialogs.
- `dialog.accept()` and `dialog.dismiss()` are asynchronous; use `await`.
- For HTML modals, use normal Playwright locators and assertions instead.

## 9. JavaScript Dialogs vs HTML Modals

| Feature | JavaScript Dialog | HTML Modal |
|---|---|---|
| Created by | Browser JavaScript (`alert()`, `confirm()`, `prompt()`) | Page HTML/CSS/JavaScript |
| Handling | `page.on('dialog')` | Locators |
| Example interaction | `dialog.accept()` | `locator.click()` |
| Can inspect with DOM locators | No | Yes |

## 10. Quick Revision

| Requirement | Code |
|---|---|
| Listen for a dialog | `page.on('dialog', async dialog => {})` |
| Read dialog message | `dialog.message()` |
| Check dialog type | `dialog.type()` |
| Accept alert/confirm | `await dialog.accept()` |
| Dismiss confirm/prompt | `await dialog.dismiss()` |
| Enter prompt text | `await dialog.accept('Playwright')` |
| Handle only next dialog | `page.once('dialog', handler)` |

## 11. Official Reference

- [Playwright Dialog API](https://playwright.dev/docs/api/class-dialog)
- [Playwright Page — dialog event](https://playwright.dev/docs/api/class-page#page-event-dialog)
