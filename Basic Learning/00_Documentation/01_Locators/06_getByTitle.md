# Playwright Locator — `getByTitle()`

## 1. What is `getByTitle()`?

`getByTitle()` locates an element using its HTML `title` attribute.

A browser may display the title value as a tooltip when a user hovers the pointer over the element. The title attribute can be present on many HTML elements, not only buttons.

### Syntax

```javascript
page.getByTitle('Save changes');
page.getByTitle('Save changes', { exact: true });
```

## 2. HTML example

```html
<button title="Save changes">Save</button>
<span title="More information">Info</span>
<img src="/images/help.png" title="Help information" alt="Help">
```

## 3. Basic examples

```javascript
await page.getByTitle('Save changes').click();

await expect(page.getByTitle('More information')).toBeVisible();

await expect(
    page.getByTitle('Help information', { exact: true })
).toBeVisible();
```

## 4. Partial and exact matching

By default, title matching is case-insensitive and can match a substring.

```javascript
// Can match title="Save changes to profile"
page.getByTitle('Save changes');
```

Use `exact: true` when the complete title value should match:

```javascript
page.getByTitle('Save changes', { exact: true });
```

## 5. Best Use Cases

- Buttons with descriptive `title` attributes
- Icons that expose a meaningful title
- Elements with useful tooltip text implemented using the HTML `title` attribute
- Verifying that an element has the expected title value
- Legacy applications where title attributes are the most stable available identifier

## 6. Complete Playwright Test example

```javascript
const { test, expect } = require('@playwright/test');

test('Save using the title attribute', async ({ page }) => {
    await page.goto('https://example.com');

    const saveButton = page.getByTitle('Save changes', { exact: true });

    await expect(saveButton).toBeVisible();
    await saveButton.click();
});
```

## 7. Important Points

- `getByTitle()` matches the HTML `title` attribute, not ordinary visible text.
- Not every tooltip is implemented with `title`. Applications often create custom tooltip components.
- A title tooltip may not be immediately visible in the DOM as ordinary page text.
- Prefer `getByRole()` for a button or link when it has a good accessible name.
- Prefer `getByLabel()` for labelled form controls.
- If multiple elements share the same title, scope the locator to a container or choose a more specific locator.
- Do not add a title attribute solely to make a test pass if a better user-facing locator is available.

## 8. `getByTitle()` vs `getByText()`

| Locator | Matches | Example |
|---|---|---|
| `getByTitle()` | HTML `title` attribute | `page.getByTitle('Save changes')` |
| `getByText()` | Text content displayed in the page | `page.getByText('Save')` |
