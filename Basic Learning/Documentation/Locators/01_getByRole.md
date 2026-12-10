# Playwright Locator -- getByRole()

## 1. What is getByRole()?

`getByRole()` identifies elements using their ARIA role and accessible
name. It helps tests interact with a page in a way that reflects how
users and assistive technologies understand it.

### Syntax

``` javascript
page.getByRole('role', { name: 'accessible name' });
```

Example:

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

-   `button` is the element's role.
-   `Submit` is its accessible name.

## 2. Best Use Cases

## Best Use Cases for getByRole()
- Buttons
- Links
- Headings (h1, h2, h3, etc.)
- Textboxes
- Checkboxes
- Radio buttons
- Dropdowns (comboboxes)
- Lists
- List items
- Tables
- Images
- Other elements with accessible roles


**Recommendation:** Prefer `getByRole()` for buttons, links, headings
and other elements with meaningful roles and accessible names.

## 3. Common ARIA Roles

  HTML element                Common implicit role
  --------------------------- ---------------------------
  `<button>`                  button
  `<a href="">`               link
  `<h1>`, `<h2>`, etc.        heading
  `<input type="text">`       textbox
  `<input type="email">`      textbox
  `<input type="password">`   textbox
  `<input type="number">`     spinbutton
  `<input type="checkbox">`   checkbox
  `<input type="radio">`      radio
  `<input type="search">`     searchbox
  `<select>`                  combobox
  `<textarea>`                textbox
  `<img alt="...">`           img
  `<ul>` / `<ol>`             list
  `<li>`                      listitem
  `<table>`                   table
  `<tr>`                      row
  `<th>`                      columnheader or rowheader
  `<td>`                      cell

**Note:** These are common implicit roles. The actual role depends on
HTML semantics and attributes. A plain `<div>` or `<span>` does not
automatically have an interactive role.

## 4. Examples

### A. Button

HTML:

``` html
<button>Submit</button>
```

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

### B. Link

HTML:

``` html
<a href="/home">Home</a>
```

``` javascript
await page.getByRole('link', { name: 'Home' }).click();
```

### C. Heading

HTML:

``` html
<h1>Welcome to Playwright</h1>
```

``` javascript
await expect(
    page.getByRole('heading', { name: 'Welcome to Playwright' })
).toBeVisible();
```

### D. Textbox

HTML:

``` html
<input type="text" aria-label="First Name">
```

``` javascript
await page.getByRole('textbox', { name: 'First Name' }).fill('Alex');
```

### E. Checkbox

HTML:

``` html
<label>
    <input type="checkbox"> Remember Me
</label>
```

``` javascript
await page.getByRole('checkbox', { name: 'Remember Me' }).check();
```

### F. Radio button

HTML:

``` html
<label>
    <input type="radio" name="choice"> Option One
</label>
```

``` javascript
await page.getByRole('radio', { name: 'Option One' }).check();
```

### G. Dropdown

HTML:

``` html
<label for="country">Country</label>
<select id="country">
    <option value="india">India</option>
    <option value="usa">USA</option>
</select>
```

``` javascript
await page.getByRole('combobox', { name: 'Country' }).selectOption('india');
```

### H. Image

HTML:

``` html
<img src="logo.png" alt="Company Logo">
```

``` javascript
await expect(
    page.getByRole('img', { name: 'Company Logo' })
).toBeVisible();
```

## 5. Using Heading Level

HTML:

``` html
<h1>Login Page</h1>
<h2>User Details</h2>
<h3>Personal Information</h3>
```

``` javascript
await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
await expect(page.getByRole('heading', { level: 2 })).toBeVisible();
await expect(page.getByRole('heading', { level: 3 })).toBeVisible();
```

Combine the heading name and level:

``` javascript
await expect(
    page.getByRole('heading', { name: 'Login Page', level: 1 })
).toBeVisible();
```

## 6. Useful Options

### A. name

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

### B. exact

Accessible-name matching is case-insensitive and can match a substring
by default. Use `exact: true` for an exact match.

``` javascript
await page.getByRole('button', {
    name: 'Submit',
    exact: true
}).click();
```

This can distinguish `Submit` from `Submit Form`.

### C. level

``` javascript
page.getByRole('heading', { name: 'Login', level: 1 });
```

### D. checked

``` javascript
page.getByRole('checkbox', { checked: true });
```

### E. disabled

``` javascript
page.getByRole('button', { name: 'Submit', disabled: true });
```

### F. selected

``` javascript
page.getByRole('option', { selected: true });
```

### G. expanded

``` javascript
page.getByRole('button', { expanded: true });
```

## 7. Filtering and Chaining

Use other locator methods to narrow down the matching elements.

HTML:

``` html
<section>
    <h2>Login</h2>
    <button>Submit</button>
</section>
```

``` javascript
await page.locator('section')
    .filter({ has: page.getByRole('heading', { name: 'Login' }) })
    .getByRole('button', { name: 'Submit' })
    .click();
```

## 8. Assertions

``` javascript
// Verify heading is visible
await expect(
    page.getByRole('heading', { name: 'Login Page' })
).toBeVisible();

// Verify button is enabled
await expect(
    page.getByRole('button', { name: 'Submit' })
).toBeEnabled();

// Verify checkbox is checked
await expect(
    page.getByRole('checkbox', { name: 'Remember Me' })
).toBeChecked();

// Verify link is visible
await expect(
    page.getByRole('link', { name: 'Home' })
).toBeVisible();
```

## 9. getByRole() vs getByLabel()

  -----------------------------------------------------------------------
  Comparison              getByRole()             getByLabel()
  ----------------------- ----------------------- -----------------------
  Main purpose            Identifies elements by  Identifies form
                          role                    controls by associated
                                                  label

  Buttons                 Yes                     Generally no

  Links                   Yes                     Generally no

  Headings                Yes                     No

  Textboxes               Yes                     Yes

  Checkboxes              Yes                     Yes

  Radio buttons           Yes                     Yes

  Textareas               Yes                     Yes

  Dropdowns               Yes                     Yes, when properly
                                                  labelled
  -----------------------------------------------------------------------

Example HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

Both locators can identify this field:

``` javascript
await page.getByRole('textbox', { name: 'First Name' }).fill('Alex');
await page.getByLabel('First Name').fill('Alex');
```

## 10. Important Points to Remember

1.  `getByRole()` identifies elements using their role and accessible
    name.
2.  Prefer it for buttons, links, headings and other elements with
    meaningful roles.
3.  It can also identify form controls.
4.  Accessible names can come from visible text, associated labels,
    `aria-label`, `aria-labelledby`, and other accessibility naming
    mechanisms.
5.  Use `exact: true` when an exact accessible-name match is required.
6.  Use `level` to identify a particular heading level.
7.  A plain `<div>` does not automatically have a meaningful interactive
    role.
8.  Playwright automatically waits for elements to become actionable for
    actions such as `click()` and `fill()`.

## 11. Common Mistakes

### Mistake 1: Using an incorrect role

Incorrect:

``` javascript
await page.getByRole('textbox', { name: 'Submit' }).click();
```

Correct:

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

### Mistake 2: Assuming visible text is always the accessible name

The accessible name may differ from visible text. Inspect the HTML and
accessibility information when a locator does not work.

### Mistake 3: Assuming every HTML element has a role

A plain `<div>` does not automatically behave as a button. Prefer
semantic HTML and appropriate accessible roles.

## 12. Practice Exercises

1.  Locate an h1 heading using `getByRole()`.
2.  Locate an h2 heading using its heading level.
3.  Click a button using its accessible name.
4.  Click a link using its accessible name.
5.  Fill a textbox using `getByRole()`.
6.  Check a checkbox.
7.  Select a radio button.
8.  Select an option from a dropdown.
9.  Verify that a button is disabled.
10. Verify that a checkbox is checked.

## 13. Official Documentation

-   [Playwright --
    getByRole()](https://playwright.dev/docs/api/class-page#page-get-by-role)
-   [Playwright -- Locators](https://playwright.dev/docs/locators)
