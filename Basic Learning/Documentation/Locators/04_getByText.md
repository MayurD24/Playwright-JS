# Playwright Locator — `getByText()`

## 1. What is `getByText()`?

`getByText()` locates an element by the text content displayed on the page. It is useful for identifying headings, paragraphs, messages, menu items, and other text-based content.

### Syntax

```javascript
page.getByText('text to find');
page.getByText('text to find', { exact: true });
```

It returns a Locator. Use an action such as `click()` or an assertion such as `toBeVisible()` to interact with or verify the match.

## 2. HTML example

```html
<h1>Welcome to the application</h1>
<p>Your account was created successfully.</p>
<button>Continue</button>
<a href="/help">Help centre</a>
```

## 3. Basic examples

```javascript
await expect(page.getByText('Welcome to the application')).toBeVisible();

await expect(page.getByText('account was created')).toBeVisible();

await page.getByText('Continue', { exact: true }).click();

await page.getByText('Help centre', { exact: true }).click();
```

For buttons and links, `getByRole()` is usually preferable because it checks both the element's semantic role and accessible name.

## 4. Partial text vs exact text

By default, `getByText()` can match a substring.

```javascript
// May match "Your order was placed successfully"
page.getByText('placed successfully');
```

Use `exact: true` to request an exact text match.

```javascript
page.getByText('Continue', { exact: true });
```

Text matching is case-insensitive by default. Whitespace is normalized: repeated spaces, line breaks, and leading/trailing whitespace are generally treated consistently.

## 5. Matching text inside nested elements

Example HTML:

```html
<button>
    <span>Continue</span>
</button>
```

You can locate the text:

```javascript
page.getByText('Continue', { exact: true });
```

For an actual button interaction, prefer:

```javascript
page.getByRole('button', { name: 'Continue' }).click();
```

This communicates the intention more clearly and is less dependent on the internal markup.

## 6. Handling duplicate text

If the same text appears in multiple places, the locator may match more than one element. Narrow it to a relevant container.

HTML:

```html
<section class="profile">
    <p>Active</p>
</section>

<section class="subscription">
    <p>Active</p>
</section>
```

Example:

```javascript
const profile = page.locator('.profile');
await expect(profile.getByText('Active', { exact: true })).toBeVisible();
```

You can also use `.first()`, `.last()`, or `.nth(index)` when the order is intentional and stable. Remember that `.nth()` uses a zero-based index.

```javascript
page.getByText('Active', { exact: true }).first();
page.getByText('Active', { exact: true }).nth(1); // second match
```

Do not use positional selection merely to hide an ambiguous locator; first consider whether a better scope or accessible locator exists.

## 7. Best Use Cases

- Page headings and subheadings
- Paragraphs and informational content
- Success and error messages
- Confirmation messages
- Menu items and visible labels
- Text in cards, panels, or lists
- Verifying that expected content appears

## 8. Complete Playwright Test example

```javascript
const { test, expect } = require('@playwright/test');

test('Verify successful account message', async ({ page }) => {
    await page.goto('https://example.com');

    const successMessage = page.getByText(
        'Your account was created successfully.',
        { exact: true }
    );

    await expect(successMessage).toBeVisible();
});
```

## 9. Important Points

- `getByText()` is for text content, not placeholder, `alt`, or `title` attributes.
- It may match text inside a child element or a larger element containing that text.
- If the page contains duplicate text, scope the locator to a container.
- Prefer `getByRole()` for buttons, links, headings, and other elements with meaningful roles.
- Prefer `getByLabel()` for labelled form controls.
- Text that is generated dynamically may change; keep expected text aligned with the application's actual user-facing wording.
