# Mouse Actions in Playwright (JavaScript)

## 1. Overview

Playwright provides the `page.mouse` API for mouse interactions using viewport coordinates.

Common actions include moving, clicking, double-clicking, pressing/releasing buttons, and scrolling.

**Tip:** Prefer locator actions such as `locator.click()` or `locator.hover()` for normal element interactions. Use `page.mouse` when coordinate-based control is needed.

## 2. Mouse API Methods

| Method | Purpose |
|---|---|
| `page.mouse.move(x, y)` | Move pointer to viewport coordinates |
| `page.mouse.click(x, y)` | Click at coordinates |
| `page.mouse.dblclick(x, y)` | Double-click at coordinates |
| `page.mouse.down()` | Press the mouse button |
| `page.mouse.up()` | Release the mouse button |
| `page.mouse.wheel(deltaX, deltaY)` | Scroll horizontally or vertically |

Coordinates are CSS pixels measured from the top-left corner of the page viewport.

## 3. Move and Click

```js
await page.mouse.move(300, 200);
await page.mouse.click(300, 200);
```

Specify a button or click count:

```js
await page.mouse.click(300, 200, { button: 'right' });
await page.mouse.click(300, 200, { clickCount: 2 });
```

Supported buttons include `left`, `right`, and `middle`.

For normal element interaction, prefer:

```js
await page.locator('#submit').click();
```

## 4. Double-Click

```js
await page.mouse.dblclick(300, 200);

// Locator alternative
await page.locator('#item').dblclick();
```

## 5. Mouse Down and Up

These methods allow you to separate the press and release actions:

```js
await page.mouse.move(100, 150);
await page.mouse.down();
await page.mouse.move(400, 150);
await page.mouse.up();
```

For standard drag-and-drop, consider:

```js
await page.locator('#source').dragTo(page.locator('#target'));
```

## 6. Mouse Wheel / Scrolling

```js
await page.mouse.wheel(0, 500);   // Scroll down
await page.mouse.wheel(0, -500);  // Scroll up
await page.mouse.wheel(300, 0);   // Scroll horizontally
```

The first argument is the horizontal delta; the second is the vertical delta.

## 7. Mouse Actions vs Locator Actions

| Requirement | Recommended method |
|---|---|
| Click an element | `locator.click()` |
| Double-click an element | `locator.dblclick()` |
| Hover over an element | `locator.hover()` |
| Drag and drop | `locator.dragTo()` |
| Click at exact coordinates | `page.mouse.click(x, y)` |
| Custom coordinate-based gesture | `page.mouse` |
| Scroll by a specified amount | `page.mouse.wheel(x, y)` |

## 8. Important Points

1. `page.mouse` uses coordinates, not selectors.
2. Coordinates are relative to the viewport, not the full document.
3. Coordinate-based actions can be unreliable if the page layout changes.
4. Prefer locator actions when an element can be identified.
5. Use `mouse.down()` and `mouse.up()` for actions requiring separate press and release steps.

## 9. Quick Revision

```js
await page.mouse.move(300, 200);
await page.mouse.click(300, 200);
await page.mouse.dblclick(300, 200);
await page.mouse.down();
await page.mouse.up();
await page.mouse.wheel(0, 500);

// Element-based alternatives
await page.locator('#submit').click();
await page.locator('#menu').hover();
await page.locator('#source').dragTo(page.locator('#target'));
```

## 10. Official References

- [Playwright Mouse API](https://playwright.dev/docs/api/class-mouse)
- [Playwright Locator API](https://playwright.dev/docs/api/class-locator)
