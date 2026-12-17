# Keyboard Actions in Playwright (JavaScript)

## 1. Overview

Playwright provides the `page.keyboard` API to simulate keyboard input, including typing text, pressing keys, holding keys, and using shortcuts.

You can also use locator methods such as `locator.press()` and `locator.fill()` for element-specific actions.

## 2. Keyboard API Methods

| Method | Purpose |
|---|---|
| `page.keyboard.type(text)` | Types text character by character |
| `page.keyboard.insertText(text)` | Inserts text without individual key events |
| `page.keyboard.press(key)` | Presses and releases a key |
| `page.keyboard.down(key)` | Holds a key down |
| `page.keyboard.up(key)` | Releases a key |

## 3. Typing Text

The intended element must be focused before using the page-level keyboard:

```js
await page.locator('#username').focus();
await page.keyboard.type('Ganesh Pandey');
```

For normal form filling, prefer:

```js
await page.locator('#username').fill('Ganesh Pandey');
```

`fill()` sets the input value directly, while `keyboard.type()` simulates individual key input.

## 4. Insert Text

```js
await page.locator('#message').focus();
await page.keyboard.insertText('Hello Playwright');
```

`insertText()` inserts text without generating individual key-down and key-up events for each character.

## 5. Press a Key

```js
await page.locator('#search').press('Enter');
```

Or focus the element first:

```js
await page.locator('#search').focus();
await page.keyboard.press('Enter');
```

Common key names:

| Key | Playwright key name |
|---|---|
| Enter | `'Enter'` |
| Tab | `'Tab'` |
| Escape | `'Escape'` |
| Space | `'Space'` |
| Backspace | `'Backspace'` |
| Delete | `'Delete'` |
| Arrow Down | `'ArrowDown'` |
| Arrow Up | `'ArrowUp'` |
| Home | `'Home'` |
| End | `'End'` |

## 6. Keyboard Shortcuts

```js
await page.locator('#username').focus();

await page.keyboard.press('Control+A'); // Select all
await page.keyboard.press('Control+C'); // Copy
await page.keyboard.press('Control+V'); // Paste
```

On macOS, use `Meta` for the Command key:

```js
await page.keyboard.press('Meta+A');
```

You can also use locator-level shortcuts:

```js
await page.locator('#username').press('Control+A');
```

## 7. Key Down and Key Up

Use these when a key must remain held during another action:

```js
await page.keyboard.down('Shift');
await page.keyboard.press('ArrowDown');
await page.keyboard.up('Shift');
```

For a simple shortcut, `press('Control+A')` is usually clearer.

## 8. Common Input Tasks

### Replace the input value

```js
await page.locator('#username').fill('Ganesh Pandey');
```

### Select all and type sequentially

```js
const username = page.locator('#username');

await username.press('Control+A');
await username.pressSequentially('Ganesh Pandey');
```

`pressSequentially()` sends keyboard events for each character. Use it when the application responds to individual keystrokes.

### Navigate using Tab

```js
await page.locator('#first-name').focus();
await page.keyboard.press('Tab');
await page.keyboard.type('Pandey');
```

## 9. `fill()` vs `type()` vs `insertText()`

| Method | Behaviour | Typical use |
|---|---|---|
| `locator.fill(text)` | Sets the input value | Normal form filling |
| `locator.pressSequentially(text)` | Sends keyboard events for each character | Apps reacting to each keystroke |
| `page.keyboard.type(text)` | Types into the focused element | Keyboard-driven input |
| `page.keyboard.insertText(text)` | Inserts text without individual key events | Direct text insertion |
| `locator.press(key)` | Presses a key for a locator | Enter, Tab, shortcuts |

## 10. Important Points & Common Mistakes

1. Page-level keyboard actions operate on the currently focused element. Focus the intended element first.
2. Prefer `locator.fill()` for ordinary text fields.
3. Use `press()` for keys such as Enter, Tab, Escape, and shortcuts.
4. Use `pressSequentially()` or `keyboard.type()` when individual keyboard events matter.
5. Use `Control` for common Windows/Linux shortcuts and `Meta` for macOS Command shortcuts.
6. Pair manual `down()` and `up()` calls appropriately.

## 11. Quick Revision

```js
await page.locator('#username').fill('Ganesh');

await page.locator('#username').focus();
await page.keyboard.type('Pandey');

await page.keyboard.insertText('Hello');
await page.locator('#search').press('Enter');

await page.keyboard.press('Control+A');

await page.keyboard.down('Shift');
await page.keyboard.press('ArrowDown');
await page.keyboard.up('Shift');

await page.keyboard.press('Tab');
```

## 12. Official References

- [Playwright Keyboard API](https://playwright.dev/docs/api/class-keyboard)
- [Playwright Locator API](https://playwright.dev/docs/api/class-locator)
