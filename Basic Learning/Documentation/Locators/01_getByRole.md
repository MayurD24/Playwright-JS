# Playwright `getByRole()` Reference

## 1. What is `getByRole()`?

`getByRole()` locates an element by its **ARIA role** and, optionally,
its **accessible name**.

It is a user-facing locator and is usually a good first choice when the
page exposes meaningful accessibility semantics.

## 2. Syntax

``` javascript
page.getByRole(role, options)
```

Commonly:

``` javascript
page.getByRole('button', { name: 'Login' })
```

-   `role`: the element's ARIA role, such as `button`, `link`,
    `textbox`, or `heading`.
-   `name`: optional accessible name used to identify the intended
    element.

`getByRole()` returns a Locator. Use an action or assertion on that
locator:

``` javascript
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
```

## 3. How roles and accessible names work

An element can get its role implicitly from its HTML element, or
explicitly through ARIA.

Example:

``` html
<button>Login</button>
```

The button has an implicit `button` role and an accessible name of
`Login`:

``` javascript
await page.getByRole('button', { name: 'Login' }).click();
```

A label can provide the accessible name of a form control:

``` html
<label for="firstname">First Name:</label>
<input id="firstname" type="text">
```

``` javascript
await page.getByRole('textbox', { name: 'First Name:' }).fill('Mayur');
```

The accessible name is not necessarily the same as a CSS selector, `id`,
`name` attribute, or placeholder. It is calculated from the page's
accessibility semantics.

## 4. Common HTML elements and implicit roles

These are common mappings, not a complete list. The role can depend on
the element's attributes and context.

  -----------------------------------------------------------------------
  HTML example                        Common implicit role
  ----------------------------------- -----------------------------------
  `<button>`                          `button`

  `<a href="/home">`                  `link`

  `<input type="text">`               `textbox`

  `<input type="email">`              `textbox`

  `<input type="password">`           `textbox`

  `<input type="tel">`                `textbox`

  `<input type="url">`                `textbox`

  `<input type="search">`             `searchbox`

  `<input type="number">`             `spinbutton`

  `<input type="checkbox">`           `checkbox`

  `<input type="radio">`              `radio`

  `<input type="range">`              `slider`

  `<input type="button">`             `button`

  `<input type="submit">`             `button`

  `<input type="reset">`              `button`

  `<textarea>`                        `textbox`

  `<select>`                          Usually `combobox`; a `multiple`
                                      select or a select with a size
                                      greater than 1 generally has
                                      `listbox`

  `<option>`                          `option`

  `<h1>` through `<h6>`               `heading`

  `<img alt="...">`                   `img`

  `<ul>` / `<ol>`                     `list`

  `<li>`                              `listitem`

  `<table>`                           `table`

  `<tr>`                              `row`

  `<td>`                              `cell`

  `<th>`                              Usually `columnheader` or
                                      `rowheader`, depending on context

  `<main>`                            `main`

  `<nav>`                             `navigation`

  `<article>`                         `article`

  `<aside>`                           `complementary`
  -----------------------------------------------------------------------

Some elements do not have a useful implicit role for `getByRole()`. For
example, a plain `<div>` or `<span>` usually has no implicit role.
Specialized inputs such as `date`, `time`, `color`, and `file` should
not be assumed to map to `textbox`; inspect the page's accessibility
semantics or use another suitable locator.

## 5. Common roles to know

The following are common ARIA roles that can be used with `getByRole()`
when the page exposes them:

  Role           Typical use
  -------------- -----------------------------------------------------
  `alert`        Important message announced to assistive technology
  `button`       Button control
  `checkbox`     Checkbox
  `combobox`     Select or autocomplete control
  `dialog`       Dialog window
  `heading`      Heading
  `img`          Image
  `link`         Link
  `list`         List
  `listitem`     Item in a list
  `main`         Main content
  `menu`         Menu
  `menuitem`     Item in a menu
  `navigation`   Navigation region
  `option`       Option in a listbox
  `radio`        Radio button
  `searchbox`    Search input
  `slider`       Slider control
  `spinbutton`   Numeric input
  `status`       Status message
  `tab`          Tab
  `tablist`      Container of tabs
  `tabpanel`     Tab content
  `table`        Table
  `textbox`      Text input
  `tree`         Tree control
  `treeitem`     Item in a tree

Use the role that the element actually exposes. Do not choose a role
simply because its name sounds similar to the HTML tag.

## 6. Practical examples

### Button

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

### Link

``` javascript
await page.getByRole('link', { name: 'Form Authentication' }).click();
```

### Textbox

``` javascript
await page.getByRole('textbox', { name: 'City' }).fill('Pune');
```

### Number input

For `<input type="number">`, use the `spinbutton` role:

``` javascript
await page.getByRole('spinbutton', { name: 'Pin Code' }).fill('411014');
```

### Checkbox and radio button

``` javascript
await page.getByRole('checkbox', { name: 'I agree' }).check();
await page.getByRole('radio', { name: 'Male' }).check();
```

### Dropdown

``` javascript
await page.getByRole('combobox', { name: 'Country' }).selectOption('india');
```

### Heading

``` javascript
const mainHeading = page.getByRole('heading', { level: 1 });
await expect(mainHeading).toHaveText('Welcome to LetCode');
```

You can also match the accessible name:

``` javascript
await expect(
  page.getByRole('heading', { name: 'Welcome to LetCode' })
).toBeVisible();
```

### Table

``` javascript
const table = page.getByRole('table');
await expect(table).toBeVisible();
```

### Status message

A plain `<div>` does not automatically have the `status` role. If the
markup exposes it:

``` html
<div role="status">Form submitted successfully</div>
```

then:

``` javascript
await expect(page.getByRole('status'))
  .toHaveText('Form submitted successfully');
```

## 7. Useful options

  -----------------------------------------------------------------------
  Option                              Purpose
  ----------------------------------- -----------------------------------
  `name`                              Match the accessible name

  `exact`                             Require an exact name match

  `checked`                           Filter by checked state

  `disabled`                          Filter by disabled state

  `expanded`                          Filter by expanded state

  `includeHidden`                     Include elements normally excluded
                                      from role matching

  `level`                             Filter headings by level

  `pressed`                           Filter by pressed state

  `selected`                          Filter by selected state
  -----------------------------------------------------------------------

Examples:

``` javascript
// Exact accessible-name match
page.getByRole('button', { name: 'Login', exact: true });

// Case-insensitive regular-expression match
page.getByRole('button', { name: /login/i });

// Only level-one headings
page.getByRole('heading', { level: 1 });

// Find a checked checkbox
page.getByRole('checkbox', { name: 'I agree', checked: true });

// Find a disabled button
page.getByRole('button', { name: 'Submit', disabled: true });
```

By default, string name matching is case-insensitive and
substring-based. Set `exact: true` when an exact match is needed.
Regular expressions can be used for flexible matching.

## 8. Assertions with `getByRole()`

``` javascript
// Visible
await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();

// Enabled
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();

// Disabled
await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();

// Checked
await expect(page.getByRole('checkbox', { name: 'I agree' })).toBeChecked();

// Text validation
await expect(page.getByRole('heading', { level: 1 }))
  .toHaveText('Welcome');
```

## 9. `getByRole()` compared with other locators

  Locator                Identifies an element using
  ---------------------- ----------------------------------------------------
  `getByRole()`          ARIA role and optionally accessible name
  `getByLabel()`         Associated label or accessible label
  `getByText()`          Text content
  `getByPlaceholder()`   Placeholder attribute
  `getByTestId()`        Test ID attribute
  `getByAltText()`       Image alternative text
  `getByTitle()`         Title attribute
  `locator()`            CSS selector, XPath, or another supported selector

Example: these can locate the same labelled text input, but use
different identifying information:

``` javascript
page.getByRole('textbox', { name: 'First Name:' });
page.getByLabel('First Name:');
page.getByPlaceholder('Enter your first name');
page.getByTestId('form-firstname');
```

## 10. Common mistakes

1.  **Using the wrong role:** `<input type="number">` is normally a
    `spinbutton`, not a `textbox`.
2.  **Assuming every tag has a role:** a plain `<div>` does not normally
    have an implicit role.
3.  **Confusing placeholder and accessible name:** a placeholder does
    not automatically become a label.
4.  **Ignoring duplicate matches:** if multiple elements have the same
    role and name, make the locator more specific.
5.  **Adding unnecessary scrolling:** actions such as `click()` and
    `fill()` automatically scroll the target into view when needed. An
    explicit `scrollIntoViewIfNeeded()` is usually unnecessary.

## 11. Practice exercises

On a practice website, try to locate:

1.  A link named `Form Authentication`.
2.  A button named `Login`.
3.  A textbox labelled `Username`.
4.  A textbox labelled `Password`.
5.  A number input labelled `Pin Code`.
6.  A heading at level 1.
7.  A checkbox labelled `I agree`.

For each one, try an appropriate action or assertion.

## 12. Interview questions

1.  What is `getByRole()` in Playwright?
2.  What is an ARIA role?
3.  What is an accessible name?
4.  What role does `<input type="number">` expose?
5.  What is the difference between `getByRole()` and `getByLabel()`?
6.  Can `getByRole()` locate a plain `<div>`?
7.  What does the `exact` option do?
8.  How do you locate an `h1` using `getByRole()`?

## Official documentation

-   [Playwright Locator API ---
    getByRole()](https://playwright.dev/docs/api/class-locator#locator-get-by-role)
-   [Playwright Locators guide](https://playwright.dev/docs/locators)
