# Playwright Locator — `getByPlaceholder()`

## 1. What is `getByPlaceholder()`?

`getByPlaceholder()` locates a form control using the text displayed inside its HTML `placeholder` attribute.

A placeholder is usually a short hint shown inside an empty input, such as `Enter your email` or `Search products`.

### Syntax

```javascript
page.getByPlaceholder('placeholder text');
page.getByPlaceholder('placeholder text', { exact: true });
```

The method returns a Locator. It does not perform an action until you call an action or assertion such as `fill()`, `click()`, or `toBeVisible()`.

## 2. HTML example

```html
<input type="text" placeholder="Enter your first name">
<input type="email" placeholder="Enter your email">
<input type="password" placeholder="Enter your password">
<textarea placeholder="Write your comments"></textarea>
```

## 3. Basic examples

```javascript
await page.getByPlaceholder('Enter your first name').fill('Alex');
await page.getByPlaceholder('Enter your email').fill('alex@example.com');
await page.getByPlaceholder('Enter your password').fill('Password@123');
await page.getByPlaceholder('Write your comments').fill('This is a sample comment.');
```

`fill()` clears the existing value and enters the supplied value.

## 4. Matching behaviour

By default, placeholder matching is case-insensitive and substring-based.

```javascript
// Can match a placeholder such as "Enter your email address"
page.getByPlaceholder('email');

// Exact matching
page.getByPlaceholder('Enter your email', { exact: true });
```

Use `exact: true` when partial matching could identify more than one field.

## 5. Best Use Cases

- Search fields
- First-name and last-name inputs
- Email fields
- Password fields when a placeholder is provided
- Phone-number and address fields
- Textareas with a useful placeholder
- Other form controls whose placeholder is the clearest available identifier

## 6. Complete Playwright Test example

HTML:

```html
<label for="email">Email address</label>
<input id="email" type="email" placeholder="Enter your email">
<button type="submit">Continue</button>
```

Test:

```javascript
const { test, expect } = require('@playwright/test');

test('Enter email using placeholder locator', async ({ page }) => {
    await page.goto('https://example.com');

    const emailField = page.getByPlaceholder('Enter your email');

    await expect(emailField).toBeVisible();
    await emailField.fill('alex@example.com');
    await expect(emailField).toHaveValue('alex@example.com');
});
```

Replace the example URL with the application under test.

## 7. Important Points

- A placeholder is not the same as a label. It is a hint inside a control, not a substitute for a properly associated `<label>`.
- Placeholder text may disappear or change after the user enters a value.
- Not every input has a placeholder.
- If a field has a proper label, prefer `getByLabel()` because it reflects the field's accessible label.
- If the control has a clear role and accessible name, `getByRole()` can also be a good choice.
- If multiple controls share the same placeholder, scope the locator to a container or use another identifying attribute.
- `getByPlaceholder()` is not intended for ordinary paragraph text or button text.

## 8. `getByPlaceholder()` vs `getByLabel()`

| Locator | Matches | Example |
|---|---|---|
| `getByPlaceholder()` | `placeholder` attribute | `page.getByPlaceholder('Enter email')` |
| `getByLabel()` | Associated label or accessible label | `page.getByLabel('Email address')` |

Prefer `getByLabel()` when a meaningful label exists. Use `getByPlaceholder()` when the placeholder is the most useful available identifier.
