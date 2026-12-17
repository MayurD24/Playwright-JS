# Playwright Extended CSS Selectors and Layout Locators

## 1. Overview

Playwright supports standard CSS selectors and adds selector extensions for text matching, visibility, descendant conditions, and positional matching.

Examples include:

- `:has-text()`
- `:text()`
- `:text-is()`
- `:text-matches()`
- `:has()`
- `:visible`
- `:nth-match()`
- Layout selectors such as `:right-of()`, `:left-of()`, `:above()`, `:below()`, and `:near()`

These are Playwright selector features; they are not all part of standard CSS.

Use them when they make a locator clearer. For ordinary buttons, links, and form fields, prefer user-facing locators such as `getByRole()` and `getByLabel()`.

## 2. `:has-text()`

Matches an element that contains the supplied text. The text matching is case-insensitive and substring-based.

HTML:

```html
<div class="message">Your order was saved successfully.</div>
```

Examples:

```javascript
page.locator('div.message:has-text("successfully")');
page.locator('button:has-text("Submit")');
```

Be specific. A broad selector such as `div:has-text("successfully")` may match both a small message element and one or more ancestor divs that contain the same text.

For a button, this is often clearer:

```javascript
page.getByRole('button', { name: 'Submit' });
```

## 3. `:text()`

Matches an element containing the specified text, generally preferring the smallest element that contains the text.

```javascript
page.locator('button:text("Submit")');
page.locator('div:text("Order saved")');
```

Use a tag or class before the text selector when possible to narrow the target.

## 4. `:text-is()`

Matches an element whose text is an exact match for the supplied value.

```javascript
page.locator('button:text-is("Submit")');
```

This is useful when substring matching could select an unintended element, such as matching `Submit` when the page also contains `Submit order`.

For semantic controls, consider:

```javascript
page.getByRole('button', { name: 'Submit', exact: true });
```

## 5. `:text-matches()`

Matches text using a regular expression.

Syntax:

```javascript
page.locator('selector:text-matches("regular-expression", "flags")');
```

Examples:

```javascript
page.locator('button:text-matches("submit|continue", "i")');
page.locator('p:text-matches("^Order #[0-9]+$", "")');
```

- `i` makes the regular expression case-insensitive.
- `^` means the beginning of the text.
- `$` means the end of the text.
- `[0-9]+` means one or more digits.

Keep regular expressions readable and avoid making them broader than necessary.

## 6. `:has()`

Matches an element that contains a descendant matching the selector inside `:has()`.

HTML:

```html
<div class="product-card">
    <h2>Laptop</h2>
    <p>In stock</p>
    <button>Add to cart</button>
</div>
<div class="product-card">
    <h2>Phone</h2>
    <p>Out of stock</p>
    <button>Notify me</button>
</div>
```

Examples:

```javascript
// Product cards containing a button
page.locator('.product-card:has(button)');

// Product card containing a heading with "Laptop"
page.locator('.product-card:has(h2:has-text("Laptop"))');

// Product card containing an exact text match
page.locator('.product-card:has(h2:text-is("Laptop"))');
```

A useful alternative is to locate a container and then find a descendant within it:

```javascript
const laptopCard = page.locator('.product-card')
    .filter({ has: page.getByRole('heading', { name: 'Laptop' }) });

await laptopCard.getByRole('button', { name: 'Add to cart' }).click();
```

This locator composition can be easier to understand and maintain.

## 7. `:visible`

Matches elements Playwright considers visible.

```javascript
page.locator('button:visible');
page.locator('div.message:visible');
```

This can be useful when the DOM contains multiple matching elements but only some are visible.

Playwright actions already perform actionability checks, including visibility checks where relevant. Do not add `:visible` automatically to every locator; use it when visibility is part of how you need to identify the target.

## 8. `:nth-match()`

Selects the nth element matching a selector. Its index is one-based.

```javascript
page.locator(':nth-match(button, 1)'); // first matching button
page.locator(':nth-match(button, 2)'); // second matching button
```

Compare with Playwright's `.nth()`, which is zero-based:

```javascript
page.locator('button').nth(0); // first matching button
page.locator('button').nth(1); // second matching button
```

Prefer `.nth()` when you already have a Locator and want to select a match by index.

## 9. Layout selectors

**Important:** Playwright layout selectors such as `:right-of()`, `:left-of()`, `:above()`, `:below()`, and `:near()` are deprecated. They depend on element positions and can be fragile when the page layout, viewport, or responsive design changes.

Learn these to understand older tests, but prefer semantic locators, scoped locators, or DOM relationships for new tests.

### A. `:right-of()`

Finds elements positioned to the right of a reference element.

```javascript
page.locator('input:right-of(:text("Username"))');
```

### B. `:left-of()`

Finds elements positioned to the left of a reference element.

```javascript
page.locator('button:left-of(:text("Cancel"))');
```

### C. `:above()`

Finds elements positioned above a reference element.

```javascript
page.locator('label:above(input#password)');
```

### D. `:below()`

Finds elements positioned below a reference element.

```javascript
page.locator('div.message:below(button#submit)');
```

### E. `:near()`

Finds elements near a reference element. The default proximity is 50 CSS pixels; a distance can be supplied.

```javascript
page.locator('button:near(:text("Delivery address"))');
page.locator('button:near(:text("Delivery address"), 100)');
```

Because these selectors use layout geometry, small visual changes can affect which element is considered nearby or positioned in a direction.

## 10. Best Use Cases

- Applying text conditions inside a CSS-style selector
- Finding a container based on a matching descendant with `:has()`
- Narrowing a selector to visible matches when that distinction is necessary
- Selecting a particular match with `:nth-match()`
- Understanding or maintaining existing tests that use layout selectors

## 11. Recommendations

1. Prefer `getByRole()` for buttons, links, headings, and other semantic elements.
2. Prefer `getByLabel()` for labelled form controls.
3. Use `getByText()` for visible text when text is the clearest identifier.
4. Use CSS `:has()` or locator filtering to identify a parent/container based on a child.
5. Prefer DOM relationships such as CSS `>`, `+`, `~`, XPath axes, or locator chaining over visual-position selectors.
6. Avoid deprecated layout selectors in new tests.
7. Keep selectors specific enough to avoid matching large ancestor elements unintentionally.

## 12. Quick reference

| Selector | Purpose |
|---|---|
| `:has-text("text")` | Element contains the supplied text |
| `:text("text")` | Text match, generally preferring the smallest matching element |
| `:text-is("text")` | Exact text match |
| `:text-matches("regex", "i")` | Text matches a regular expression |
| `:has(selector)` | Element contains a descendant matching the selector |
| `:visible` | Element is visible |
| `:nth-match(selector, n)` | Selects the nth match; index is one-based |
| `:right-of(selector)` | Element is positioned to the right |
| `:left-of(selector)` | Element is positioned to the left |
| `:above(selector)` | Element is positioned above |
| `:below(selector)` | Element is positioned below |
| `:near(selector)` | Element is near the reference element |
