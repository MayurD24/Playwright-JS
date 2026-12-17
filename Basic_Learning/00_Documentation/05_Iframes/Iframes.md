# Iframes in Playwright (JavaScript)

## 1. Overview

An **iframe (inline frame)** embeds another webpage or document inside the current page. Its content belongs to a separate frame, so use Playwright's frame APIs to interact with elements inside it.

## 2. Identify an Iframe

Example HTML:

```html
<iframe id="login-frame" src="/login"></iframe>
```

```javascript
const iframe = page.locator('#login-frame');
```

This locates the iframe element itself, not the elements inside it.

## 3. Use `frameLocator()` (Recommended)

`frameLocator()` lets you locate and interact with elements inside an iframe.

```javascript
test('Handle Iframe', async ({ page }) => {
    await page.goto('https://example.com');

    const frame = page.frameLocator('#login-frame');

    await frame.locator('#username').fill('testuser');
    await frame.locator('#password').fill('password123');
    await frame.getByRole('button', { name: 'Login' }).click();
});
```

Other locator methods work inside the frame too:

```javascript
await frame.getByLabel('Email').fill('test@example.com');
await frame.getByText('Continue').click();
```

**Recommendation:** Prefer `frameLocator()` for normal iframe interactions. It uses Playwright locators and their auto-waiting behaviour.

## 4. Use `page.frame()` to Access a Frame

`page.frame()` returns a `Frame` object. Identify a frame by its name or URL.

```javascript
const frame = page.frame({ name: 'login-frame' });

await frame.locator('#username').fill('testuser');
```

Or by URL:

```javascript
const frame = page.frame({ url: /login/ });
```

The frame must be available when you retrieve it. If the iframe loads later, use an appropriate wait or prefer `frameLocator()`.

## 5. Get All Frames

`page.frames()` returns all frames attached to the page, including the main frame.

```javascript
const frames = page.frames();

console.log('Total frames:', frames.length);

for (const frame of frames) {
    console.log('Frame URL:', frame.url());
    console.log('Frame name:', frame.name());
}
```

Useful frame methods:

| Method | Purpose |
|---|---|
| `page.mainFrame()` | Returns the main page frame |
| `page.frames()` | Returns all frames on the page |
| `page.frame({ name })` | Finds a frame by name |
| `page.frame({ url })` | Finds a frame by URL |
| `frame.url()` | Returns the frame URL |
| `frame.name()` | Returns the frame name |
| `frame.locator()` | Locates elements inside that frame |

## 6. Nested Iframes

An iframe can contain another iframe. Chain `frameLocator()` calls to access nested frames.

```javascript
const nestedFrame = page
    .frameLocator('#outer-frame')
    .frameLocator('#inner-frame');

await nestedFrame.locator('#username').fill('testuser');
```

## 7. Verify Elements Inside an Iframe

Use normal Playwright assertions with a frame locator.

```javascript
const frame = page.frameLocator('#login-frame');

await expect(frame.locator('h2')).toHaveText('Login');
await expect(frame.locator('#username')).toBeVisible();
```

## 8. `frameLocator()` vs `frame()`

| Feature | `frameLocator()` | `frame()` |
|---|---|---|
| Returns | `FrameLocator` | `Frame Object` |
| Locating elements | Uses locator methods | Uses frame methods |
| Auto-waiting | Supported through locators | Depends on the locator/action used |
| Recommended use | Most iframe interactions | When frame-level access is needed |

## 9. Important Points and Common Mistakes

- Elements inside an iframe cannot normally be located directly with `page.locator()`.
- Use `page.frameLocator()` to locate elements inside an iframe.
- The selector passed to `frameLocator()` identifies the iframe element.
- `frameLocator()` resolves the frame when a locator action is performed, which is useful for dynamic frames.
- `page.frames()` includes the main frame and child frames.
- For nested iframes, chain `frameLocator()` calls.
- Playwright's frame APIs can interact with cross-origin iframe content; browser same-origin restrictions do not prevent Playwright from locating its content.

## 10. Quick Revision

| Requirement | Code |
|---|---|
| Locate iframe contents | `page.frameLocator('#frame')` |
| Fill field inside iframe | `page.frameLocator('#frame').locator('#username').fill('user')` |
| Find frame by name | `page.frame({ name: 'frame-name' })` |
| Find frame by URL | `page.frame({ url: /path/ })` |
| Get all frames | `page.frames()` |
| Get main frame | `page.mainFrame()` |
| Get frame URL | `frame.url()` |
| Access nested iframe | `page.frameLocator('#outer').frameLocator('#inner')` |

## 11. Official Reference

- [Playwright Frames Guide](https://playwright.dev/docs/frames)
- [Playwright FrameLocator API](https://playwright.dev/docs/api/class-framelocator)
- [Playwright Frame API](https://playwright.dev/docs/api/class-frame)
