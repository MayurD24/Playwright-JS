# CSS Locators in Playwright

## 1. What is a CSS locator?

A CSS selector identifies HTML elements using their tag names, IDs, classes, attributes, relationships, and pseudo-classes.

In Playwright, use `page.locator()` with a CSS selector:

```javascript
page.locator('input');
page.locator('#email');
page.locator('.login-button');
```

Playwright also supports CSS selectors with its own extensions. Those are covered in document 10.

## 2. Locate by tag name

HTML:

```html
<input type="text">
<button>Submit</button>
```

```javascript
page.locator('input');
page.locator('button');
```

A tag selector matches every element with that tag unless narrowed further.

## 3. Locate by ID (`#`)

HTML:

```html
<input id="email" type="email">
```

```javascript
page.locator('#email');
```

An ID should normally be unique within the document. If it is unique and stable, it is often a straightforward CSS locator.

## 4. Locate by class (`.`)

HTML:

```html
<button class="login-button">Log in</button>
```

```javascript
page.locator('.login-button');
```

Multiple classes:

```html
<button class="login-button primary">Log in</button>
```

```javascript
page.locator('.login-button.primary');
```

There is no space between `.login-button` and `.primary` because both classes must be present on the same element.

## 5. Locate by attributes

HTML:

```html
<input type="email" name="email" placeholder="Enter email">
```

```javascript
page.locator('[type="email"]');
page.locator('input[name="email"]');
page.locator('[placeholder="Enter email"]');
```

### Common attribute selector operators

| Selector | Meaning | Example |
|---|---|---|
| `[name]` | Element has the attribute | `page.locator('[name]')` |
| `[name="email"]` | Attribute value equals `email` | `page.locator('[name="email"]')` |
| `[name^="user"]` | Value starts with `user` | `page.locator('[name^="user"]')` |
| `[name$="name"]` | Value ends with `name` | `page.locator('[name$="name"]')` |
| `[name*="mail"]` | Value contains `mail` | `page.locator('[name*="mail"]')` |
| `[class~="active"]` | Space-separated class list contains `active` | `page.locator('[class~="active"]')` |
| `[lang|="en"]` | Value is `en` or starts with `en-` | `page.locator('[lang|="en"]')` |

## 6. Combine tag, ID, class, and attributes

HTML:

```html
<input id="email" class="form-control" type="email">
```

```javascript
page.locator('input#email');
page.locator('input.form-control');
page.locator('input#email.form-control[type="email"]');
```

The more conditions you add, the more specific the selector becomes. Avoid adding unnecessary conditions that make it fragile.

## 7. CSS relationship selectors (combinators)

Example HTML:

```html
<div class="form">
    <label for="email">Email</label>
    <input id="email" type="email">
    <input id="phone" type="tel">
    <div class="actions">
        <button class="submit">Submit</button>
    </div>
</div>
```

### A. Descendant selector (space)

Selects matching elements at any depth inside the parent.

```javascript
page.locator('.form input');
```

This can match both the email and phone inputs.

### B. Direct-child selector (`>`)

Selects only matching direct children.

```javascript
page.locator('.form > input');
```

This matches the inputs that are direct children of `.form`, not inputs nested deeper inside another element.

### C. Adjacent-sibling selector (`+`)

Selects the immediately following sibling.

```javascript
page.locator('label[for="email"] + input');
```

This selects the input immediately after the label, assuming they are siblings.

### D. General-sibling selector (`~`)

Selects matching following siblings under the same parent.

```javascript
page.locator('#email ~ input');
```

This selects following input siblings after `#email`.

### E. Grouping selector (`,`)

Selects elements matching either selector.

```javascript
page.locator('input, button');
```

This matches all inputs and buttons.

## 8. Common CSS pseudo-classes

```javascript
page.locator('input:first-child');
page.locator('input:last-child');
page.locator('input:nth-child(2)');
page.locator('input:checked');
page.locator('input:disabled');
page.locator('input:not([type="hidden"])');
```

| Pseudo-class | Meaning |
|---|---|
| `:first-child` | Element is the first child of its parent |
| `:last-child` | Element is the last child of its parent |
| `:nth-child(n)` | Element is the nth child of its parent |
| `:checked` | Checkbox or radio control is checked |
| `:disabled` | Form control is disabled |
| `:not(selector)` | Element does not match the supplied selector |

Important: `input:nth-child(2)` means an `input` that is the second child of its parent. It does not necessarily mean the second input in the page.

For the second matched input, use Playwright's zero-based `.nth()`:

```javascript
page.locator('input').nth(1);
```

## 9. Use CSS locators with actions and assertions

```javascript
const emailField = page.locator('#email');

await expect(emailField).toBeVisible();
await emailField.fill('alex@example.com');
await expect(emailField).toHaveValue('alex@example.com');
```

## 10. Best Use Cases for CSS Locators

- Locating elements by stable IDs, classes, and attributes
- Selecting elements through parent-child relationships
- Selecting adjacent or following siblings
- Narrowing elements using multiple HTML attributes
- Working with markup where a semantic locator is not practical

## 11. Important Points and Recommendations

- Prefer stable IDs and meaningful attributes over generated class names.
- A class may be shared by many elements; scope the locator if necessary.
- Avoid long chains of nested elements such as `body > div:nth-child(...) > ...`.
- Standard CSS does not select elements by ordinary visible text.
- For buttons, links, headings, and labelled controls, prefer user-facing locators such as `getByRole()` and `getByLabel()` when possible.
- CSS selectors are evaluated against the current DOM. If the application changes its structure, a structural selector may need updating.
- Use Playwright's extended CSS selectors only when they add clarity; see document 10.
