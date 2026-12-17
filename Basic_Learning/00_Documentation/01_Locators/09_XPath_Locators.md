# XPath Locators in Playwright

## 1. What is XPath?

XPath is a language for navigating elements and attributes in an XML or HTML document. It can locate elements by tag, attributes, text, and relationships such as parent, child, ancestor, and sibling.

In Playwright, use XPath through `page.locator()`.

### Syntax

```javascript
page.locator('xpath=//input');
```

Playwright also recognizes XPath expressions that begin with `//` or `..`:

```javascript
page.locator('//input');
page.locator('..');
```

## 2. Basic XPath expressions

| XPath | Meaning |
|---|---|
| `//input` | Any input element anywhere in the document |
| `//div` | Any div element anywhere |
| `//button` | Any button element anywhere |
| `//input[@id="email"]` | Input whose ID is `email` |
| `//*[@id="email"]` | Any element whose ID is `email` |
| `/html/body` | Absolute path from the document root |

`//` searches through the document, while `/` expresses a path from the current/root location. Prefer relative XPath over long absolute paths.

## 3. Locate by ID

HTML:

```html
<input id="username" type="text">
```

XPath:

```javascript
page.locator('//input[@id="username"]');
page.locator('//*[@id="username"]');
```

The first expression requires an `input`; the second can match any element with that ID.

## 4. Locate by class

HTML:

```html
<button class="login-button primary">Log in</button>
```

Exact class attribute match:

```javascript
page.locator('//button[@class="login-button primary"]');
```

This exact comparison can fail if the class order changes or another class is added.

Class-token match:

```javascript
page.locator(
    '//button[contains(concat(" ", normalize-space(@class), " "), " login-button ")]'
);
```

The class-token expression checks for `login-button` as a separate class token rather than as part of a longer class name.

## 5. Locate by attributes

HTML:

```html
<input type="email" name="email" placeholder="Enter email">
```

```javascript
page.locator('//input[@type="email"]');
page.locator('//input[@name="email"]');
page.locator('//input[@placeholder="Enter email"]');
```

Multiple conditions:

```javascript
page.locator('//input[@type="email" and @name="email"]');
```

Alternative conditions:

```javascript
page.locator('//input[@type="email" or @type="text"]');
```

## 6. `contains()`

`contains()` checks whether a string contains another string.

Attribute example:

```javascript
page.locator('//input[contains(@placeholder, "email")]');
page.locator('//button[contains(@class, "submit")]');
```

Text example:

```javascript
page.locator('//p[contains(., "successfully")]');
```

Use a specific tag or a meaningful attribute when possible. A broad expression can match more elements than expected.

## 7. Text matching

HTML:

```html
<button>Submit Order</button>
<p>Your order was saved successfully</p>
```

Exact direct text:

```javascript
page.locator('//button[text()="Submit Order"]');
```

Partial text:

```javascript
page.locator('//button[contains(text(), "Submit")]');
```

Normalized exact text:

```javascript
page.locator('//button[normalize-space(.)="Submit Order"]');
```

### Difference between `text()` and `.`

- `text()` refers to direct text-node children of the element.
- `.` represents the element's string value, including text from descendants.
- `normalize-space()` trims leading/trailing whitespace and collapses runs of whitespace.

For nested markup, `normalize-space(.)` is often more useful than `text()`.

## 8. `starts-with()`

`starts-with()` checks whether a value begins with the supplied text.

```javascript
page.locator('//input[starts-with(@id, "user")]');
```

This can be useful when IDs share a predictable prefix. Avoid depending on generated IDs that may change between runs.

## 9. XPath relationship axes

Example HTML:

```html
<div class="form">
    <label for="email">Email</label>
    <input id="email" type="email">
    <input id="phone" type="tel">
    <button id="submit">Submit</button>
</div>
```

### A. Parent

Select the parent of the email input:

```javascript
page.locator('//input[@id="email"]/..');
```

You can also use the explicit parent axis:

```javascript
page.locator('//input[@id="email"]/parent::*');
```

### B. Child

Select direct input children of the form:

```javascript
page.locator('//div[@class="form"]/input');
```

### C. Descendant

Select input elements at any depth inside the form:

```javascript
page.locator('//div[@class="form"]/descendant::input');
```

### D. Ancestor

Select ancestor div elements of the email input:

```javascript
page.locator('//input[@id="email"]/ancestor::div');
```

### E. Following sibling

Select following input siblings:

```javascript
page.locator('//input[@id="email"]/following-sibling::input');
```

Select the immediately following element sibling:

```javascript
page.locator('//label[@for="email"]/following-sibling::*[1]');
```

### F. Preceding sibling

Select input siblings before the submit button:

```javascript
page.locator('//button[@id="submit"]/preceding-sibling::input');
```

## 10. XPath indexes

XPath positions are one-based:

```javascript
page.locator('(//input)[1]'); // first input
page.locator('(//input)[2]'); // second input
```

Playwright's `.nth()` method is zero-based:

```javascript
page.locator('input').nth(0); // first matched input
page.locator('input').nth(1); // second matched input
```

Be careful with XPath grouping: `(//input)[2]` means the second input in the complete result set. The expression `//div/input[2]` means the second input child of each matching div.

## 11. Use XPath with actions and assertions

```javascript
const emailField = page.locator('//input[@id="email"]');

await expect(emailField).toBeVisible();
await emailField.fill('alex@example.com');
await expect(emailField).toHaveValue('alex@example.com');
```

## 12. Best Use Cases for XPath Locators

- Complex attribute conditions
- Text conditions when XPath is appropriate
- Parent, child, ancestor, and sibling navigation
- Locating elements based on relationships in the DOM
- Existing automation projects that already use XPath

## 13. Important Points and Recommendations

- Avoid long absolute XPath paths because small page-structure changes can break them.
- Prefer relative XPath expressions.
- XPath indexes are one-based; Playwright `.nth()` indexes are zero-based.
- XPath can be powerful, but complex expressions can be difficult to maintain.
- Prefer `getByRole()`, `getByLabel()`, and other user-facing locators when they clearly identify the target.
- Use CSS for straightforward ID, class, attribute, and relationship selectors.
- Use XPath when its relationship or text capabilities make the locator clearer—not simply because XPath is familiar.
