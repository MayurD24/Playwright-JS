# Playwright `getByLabel()` Reference

## 1. What is `getByLabel()`?

`getByLabel()` locates a form control using its associated label or
accessible label.

It is especially useful for form fields such as text inputs, email
inputs, password inputs, checkboxes, radio buttons, dropdowns, and
textareas.

## 2. Syntax

``` javascript
page.getByLabel(label, options)
```

Example:

``` javascript
await page.getByLabel('First Name:').fill('Mayur');
```

-   `label`: the label text or a regular expression to match.
-   `options`: optional locator options, including `exact`.

`getByLabel()` returns a Locator, so it can be used with actions and
assertions.

## 3. How `getByLabel()` identifies a control

### Method 1: A `<label>` associated through `for` and `id`

HTML:

``` html
<label for="firstname">First Name:</label>
<input type="text" id="firstname">
```

Playwright:

``` javascript
await page.getByLabel('First Name:').fill('Mayur');
```

The label's `for` value matches the input's `id`.

### Method 2: The control is nested inside its label

HTML:

``` html
<label>
  First Name:
  <input type="text">
</label>
```

Playwright:

``` javascript
await page.getByLabel('First Name:').fill('Mayur');
```

### Method 3: An `aria-label` supplies the accessible label

HTML:

``` html
<input type="text" aria-label="First Name">
```

Playwright:

``` javascript
await page.getByLabel('First Name').fill('Mayur');
```

### Method 4: An `aria-labelledby` reference supplies the accessible label

HTML:

``` html
<span id="firstname-label">First Name</span>
<input type="text" aria-labelledby="firstname-label">
```

Playwright:

``` javascript
await page.getByLabel('First Name').fill('Mayur');
```

## 4. Practical examples

### Text input

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

``` javascript
await page.getByLabel('First Name').fill('Mayur');
```

### Email input

``` html
<label for="email">Email</label>
<input type="email" id="email">
```

``` javascript
await page.getByLabel('Email').fill('mayur@example.com');
```

### Password input

``` html
<label for="password">Password</label>
<input type="password" id="password">
```

``` javascript
await page.getByLabel('Password').fill('Example@123');
```

### Number input

``` html
<label for="age">Age</label>
<input type="number" id="age">
```

``` javascript
await page.getByLabel('Age').fill('30');
```

### Checkbox

``` html
<input type="checkbox" id="terms">
<label for="terms">I agree to the terms</label>
```

``` javascript
await page.getByLabel('I agree to the terms').check();
```

### Radio button

``` html
<input type="radio" id="male" name="gender" value="male">
<label for="male">Male</label>
```

``` javascript
await page.getByLabel('Male').check();
```

### Select dropdown

``` html
<label for="country">Country</label>
<select id="country">
  <option value="india">India</option>
  <option value="usa">USA</option>
</select>
```

``` javascript
await page.getByLabel('Country').selectOption('india');
```

### Textarea

``` html
<label for="address">Address</label>
<textarea id="address"></textarea>
```

``` javascript
await page.getByLabel('Address').fill('Pune, Maharashtra');
```

## 5. Useful options

### Exact matching

``` javascript
await page.getByLabel('First Name', { exact: true }).fill('Mayur');
```

By default, string matching is case-insensitive and substring-based.
`exact: true` requires an exact label match.

### Regular expression

``` javascript
await page.getByLabel(/first name/i).fill('Mayur');
```

The `i` flag makes the regular expression case-insensitive.

## 6. Assertions with `getByLabel()`

``` javascript
// Visible
await expect(page.getByLabel('First Name')).toBeVisible();

// Enabled
await expect(page.getByLabel('First Name')).toBeEnabled();

// Disabled
await expect(page.getByLabel('First Name')).toBeDisabled();

// Checkbox is checked
await expect(page.getByLabel('I agree to the terms')).toBeChecked();
```

## 7. `getByLabel()` compared with `getByRole()`

Consider this HTML:

``` html
<label for="firstname">First Name:</label>
<input type="text" id="firstname">
```

Using `getByLabel()`:

``` javascript
await page.getByLabel('First Name:').fill('Mayur');
```

Using `getByRole()`:

``` javascript
await page.getByRole('textbox', { name: 'First Name:' }).fill('Mayur');
```

Both can locate the same input, but their locator strategies differ:

  Locator          Identifies the control using
  ---------------- --------------------------------------
  `getByLabel()`   Associated label or accessible label
  `getByRole()`    ARIA role and accessible name

Use `getByLabel()` when the form control has a meaningful label. Use
`getByRole()` when you want to identify an element by its role and
accessible name.

## 8. Important points

1.  `getByLabel()` is primarily intended for form controls.
2.  A label can be associated using `<label for="...">`, by nesting the
    control inside a label, or through accessible labelling such as
    `aria-label` and `aria-labelledby`.
3.  A placeholder is not the same as a label.
4.  `getByLabel()` does not locate an input merely because its
    placeholder matches the supplied string.
5.  If multiple controls match, make the locator more specific.
6.  `getByLabel()` supports exact matching and regular expressions.
7.  If a control has no associated or accessible label, consider another
    suitable locator such as `getByRole()`, `getByPlaceholder()`, or
    `getByTestId()`.

## 9. Common mistakes

### Mistake 1: Trying to use the placeholder as a label

HTML:

``` html
<input type="text" placeholder="Enter your first name">
```

This does not provide a label named `Enter your first name`.

Use:

``` javascript
await page.getByPlaceholder('Enter your first name').fill('Mayur');
```

Or, preferably, add a proper accessible label to the form control.

### Mistake 2: Label is not associated with the input

HTML:

``` html
<label>First Name:</label>
<input type="text" id="firstname">
```

The label is not programmatically associated with the input. A visible
label alone is not enough; associate it correctly using `for` and `id`,
nesting, or an appropriate ARIA labelling attribute.

### Mistake 3: Confusing the locator with an action

`getByLabel()` only finds the element. Use an action such as `.fill()`,
`.check()`, or `.selectOption()` to interact with it.

``` javascript
const firstName = page.getByLabel('First Name');
await firstName.fill('Mayur');
```

## 10. Practice exercises

Using a practice form, try to:

1.  Fill the First Name field.
2.  Fill the Email field.
3.  Fill the Pin Code number field.
4.  Check the terms checkbox.
5.  Select a country from a dropdown.
6.  Verify that the First Name field is visible.
7.  Verify that the terms checkbox is checked.

## 11. Interview questions

1.  What is `getByLabel()` in Playwright?
2.  How does Playwright associate a label with an input?
3.  What is the difference between `getByLabel()` and
    `getByPlaceholder()`?
4.  Can `getByLabel()` locate a checkbox?
5.  What are `aria-label` and `aria-labelledby`?
6.  Does a placeholder count as a label?
7.  What does the `exact` option do?
8.  What is the difference between `getByLabel()` and `getByRole()`?

## Official documentation

-   [Playwright Page API ---
    getByLabel()](https://playwright.dev/docs/api/class-page#page-get-by-label)
-   [Playwright Locators guide](https://playwright.dev/docs/locators)
