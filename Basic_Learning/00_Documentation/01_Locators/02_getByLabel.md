# Playwright Locator -- getByLabel()

## 1. What is getByLabel()?

`getByLabel()` is a Playwright locator used to identify form controls
using their associated accessible label.

It is particularly useful when interacting with input fields and other
labelled form elements.

### Syntax

``` javascript
page.getByLabel('Label Name');
```

Example:

``` javascript
await page.getByLabel('First Name').fill('Alex');
```

-   `First Name` is the associated label of the form control.
-   `fill('Alex')` enters the specified value into the field.

## 2. Best Use Cases

## Best Use Cases for getByLabel()
- Text input fields
- Email fields
- Password fields
- Number fields
- Checkboxes
- Radio buttons
- Textareas
- Other labelled form controls


**Recommendation:** Prefer `getByLabel()` when a form control has a
meaningful associated label.

## 3. How getByLabel() Works

`getByLabel()` identifies form controls using their associated
accessible label. There are different ways to associate a label with a
form control.

### A. Using for and id attributes

HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

``` javascript
await page.getByLabel('First Name').fill('Alex');
```

-   `for="firstname"` connects the label to the input.
-   `id="firstname"` identifies the input field.

### B. Wrapping the input inside a label

HTML:

``` html
<label>
    Email
    <input type="email">
</label>
```

``` javascript
await page.getByLabel('Email').fill('alex@example.com');
```

### C. Using aria-label

HTML:

``` html
<input type="text" aria-label="First Name">
```

``` javascript
await page.getByLabel('First Name').fill('Alex');
```

### D. Using aria-labelledby

HTML:

``` html
<span id="email-label">Email Address</span>
<input type="email" aria-labelledby="email-label">
```

``` javascript
await page.getByLabel('Email Address').fill('alex@example.com');
```

## 4. Examples of getByLabel()

### A. Text input field

HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

``` javascript
await page.getByLabel('First Name').fill('Alex');
```

### B. Email field

HTML:

``` html
<label for="email">Email</label>
<input type="email" id="email">
```

``` javascript
await page.getByLabel('Email').fill('alex@example.com');
```

### C. Password field

HTML:

``` html
<label for="password">Password</label>
<input type="password" id="password">
```

``` javascript
await page.getByLabel('Password').fill('example-password');
```

### D. Number field

HTML:

``` html
<label for="age">Age</label>
<input type="number" id="age">
```

``` javascript
await page.getByLabel('Age').fill('30');
```

### E. Checkbox

HTML:

``` html
<label for="remember">Remember Me</label>
<input type="checkbox" id="remember">
```

``` javascript
await page.getByLabel('Remember Me').check();
```

To uncheck:

``` javascript
await page.getByLabel('Remember Me').uncheck();
```

### F. Radio button

HTML:

``` html
<label for="option-one">Option One</label>
<input type="radio" id="option-one" name="choice">

<label for="option-two">Option Two</label>
<input type="radio" id="option-two" name="choice">
```

``` javascript
await page.getByLabel('Option One').check();
```

### G. Textarea

HTML:

``` html
<label for="address">Address</label>
<textarea id="address"></textarea>
```

``` javascript
await page.getByLabel('Address').fill('Example address');
```

### H. Dropdown

HTML:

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

## 5. Useful Options in getByLabel()

### A. exact

By default, Playwright performs case-insensitive substring matching for
the label. Use `exact: true` for an exact match.

``` javascript
await page.getByLabel('Email', { exact: true })
    .fill('alex@example.com');
```

This helps distinguish labels named `Email` and `Email Address`.

### B. includeHidden

By default, hidden labels are not considered. Use `includeHidden: true`
to include hidden labels when locating a form control.

``` javascript
page.getByLabel('Email', { includeHidden: true });
```

**Note:** This option concerns hidden labels. It does not make a hidden
input field visible or actionable.

## 6. Assertions

``` javascript
// Verify field is visible
await expect(
    page.getByLabel('First Name')
).toBeVisible();

// Verify field is enabled
await expect(
    page.getByLabel('Email')
).toBeEnabled();

// Verify checkbox is checked
await expect(
    page.getByLabel('Remember Me')
).toBeChecked();

// Verify field has a particular value
await expect(
    page.getByLabel('First Name')
).toHaveValue('Alex');
```

## 7. getByLabel() vs getByRole()

  -----------------------------------------------------------------------
  Comparison              getByLabel()            getByRole()
  ----------------------- ----------------------- -----------------------
  Main purpose            Identifies form         Identifies elements by
                          controls by associated  role
                          label                   

  Text input fields       Yes                     Yes

  Email fields            Yes                     Yes

  Password fields         Yes                     Yes

  Checkboxes              Yes                     Yes

  Radio buttons           Yes                     Yes

  Textareas               Yes                     Yes

  Dropdowns               Yes, when properly      Yes
                          labelled                

  Buttons                 Generally no            Yes

  Links                   Generally no            Yes

  Headings                No                      Yes
  -----------------------------------------------------------------------

### Example: Both locators can identify the same field

HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

Using `getByLabel()`:

``` javascript
await page.getByLabel('First Name').fill('Alex');
```

Using `getByRole()`:

``` javascript
await page.getByRole('textbox', { name: 'First Name' }).fill('Alex');
```

Both work because the input has the accessible name `First Name`.

## 8. Important Points to Remember

1.  `getByLabel()` is primarily intended for form controls.
2.  It works when the form control has an associated accessible label.
3.  Labels can be associated using `for` and `id` attributes.
4.  Wrapping an input inside a `<label>` also associates the label with
    the input.
5.  `aria-label` and `aria-labelledby` can also provide accessible
    labels.
6.  A placeholder is not the same as a label.
7.  Use `getByPlaceholder()` when you specifically want to locate an
    input using its placeholder.
8.  Prefer `getByRole()` for buttons, links and headings.
9.  Playwright automatically waits for elements to become actionable for
    actions such as `click()` and `fill()`.

## 9. Common Mistakes

### Mistake 1: Using getByLabel() for a button

HTML:

``` html
<button>Submit</button>
```

Generally, do not use:

``` javascript
await page.getByLabel('Submit').click();
```

Recommended:

``` javascript
await page.getByRole('button', { name: 'Submit' }).click();
```

### Mistake 2: Using getByLabel() for a link

HTML:

``` html
<a href="/home">Home</a>
```

Recommended:

``` javascript
await page.getByRole('link', { name: 'Home' }).click();
```

### Mistake 3: Confusing placeholder with label

HTML:

``` html
<input type="text" placeholder="Enter First Name">
```

Here, the input has a placeholder but no associated label.

Use:

``` javascript
await page.getByPlaceholder('Enter First Name').fill('Alex');
```

### Mistake 4: Incorrect label association

HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="lastname">
```

Here, the `for` and `id` values do not match. The label is not
associated with the input through that relationship, so
`getByLabel('First Name')` will not locate it through that association.

Correct HTML:

``` html
<label for="firstname">First Name</label>
<input type="text" id="firstname">
```

## 10. Practice Exercises

1.  Locate a First Name field and enter a value.
2.  Locate an Email field and enter an email address.
3.  Locate a Password field and enter a password.
4.  Locate a checkbox and check it.
5.  Locate a checkbox and uncheck it.
6.  Select a radio button.
7.  Enter an address in a textarea.
8.  Select a country from a dropdown.
9.  Verify that an input field is visible.
10. Verify that a checkbox is checked.
11. Verify that an input field contains the expected value.
12. Practise using `exact: true` with similar label names.

## 11. Official Documentation

-   [Playwright --
    getByLabel()](https://playwright.dev/docs/api/class-page#page-get-by-label)
-   [Playwright -- Locators](https://playwright.dev/docs/locators)
