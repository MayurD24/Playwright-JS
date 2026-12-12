# 11. Dropdowns in JavaScript Playwright

## 1. Introduction

A **dropdown** is a user-interface control that allows a user to choose one or more values from a list of available options.

Examples include:

- Selecting a country while creating an account.
- Selecting a state after choosing a country.
- Choosing a product category.
- Selecting one or more skills.
- Choosing a date, month, or year.
- Searching for a city from suggestions.

Dropdowns are common in forms and web applications. In Playwright, the way you interact with a dropdown depends on **how the dropdown is built in the webpage**.

The most important distinction is:

1. **Native HTML dropdown** — built using the HTML `<select>` element.
2. **Custom dropdown** — built using other HTML elements such as `<div>`, `<button>`, `<li>`, or elements with ARIA roles.

These two types may look similar to a user, but they are handled differently in Playwright.

---

## 2. What Does a Dropdown Look Like in HTML?

Before automating dropdowns, understand the HTML elements that make them work.

### 2.1 Native `<select>` element

A standard HTML dropdown uses the `<select>` element. Each available choice is represented by an `<option>` element.

```html
<label for="country">Country</label>

<select id="country" name="country">
    <option value="">Select a country</option>
    <option value="in">India</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
</select>
```

Important HTML elements and attributes:

| HTML element / attribute | Purpose |
|---|---|
| `<select>` | Creates the dropdown control |
| `<option>` | Defines an individual choice |
| `value` | The value submitted by the form |
| Option text | The text displayed to the user |
| `selected` | Makes an option selected by default |
| `disabled` | Prevents an option or control from being selected |
| `multiple` | Allows multiple options to be selected |
| `label` | Provides a label for the dropdown |

For example:

```html
<option value="in">India</option>
```

- Displayed text: `India`
- Option value: `in`

The displayed text and the value do not have to be identical.

### 2.2 Custom dropdown

A custom dropdown is created using normal HTML elements and JavaScript rather than a native `<select>` element.

Example:

```html
<div class="country-dropdown">
    <button type="button" aria-haspopup="listbox" aria-expanded="false">
        Select a country
    </button>

    <ul role="listbox">
        <li role="option">India</li>
        <li role="option">United States</li>
        <li role="option">United Kingdom</li>
    </ul>
</div>
```

The developer controls how this dropdown opens, displays options, handles selection, and closes.

**Important:** `selectOption()` works with a real HTML `<select>` element. It does not select an option from an ordinary custom `<div>` or `<ul>` dropdown.

---

## 3. Types of Dropdowns

Dropdowns can be grouped by their behaviour and implementation. A website can also combine multiple types.

### 3.1 Single-select dropdown

Allows the user to select only one option at a time.

Example: selecting a country.

```html
<select id="country">
    <option value="">Choose country</option>
    <option value="in">India</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
</select>
```

When the user selects India and then United States, United States replaces India as the selected value.

**Playwright method for a native dropdown:**

```javascript
await page.locator('#country').selectOption('in');
```

### 3.2 Multi-select dropdown

Allows the user to select more than one option.

A native HTML multi-select uses the `multiple` attribute.

```html
<label for="skills">Skills</label>

<select id="skills" multiple>
    <option value="js">JavaScript</option>
    <option value="java">Java</option>
    <option value="python">Python</option>
    <option value="sql">SQL</option>
</select>
```

**Playwright example:**

```javascript
await page.locator('#skills').selectOption(['js', 'python', 'sql']);
```

All three values are selected.

A custom multi-select may instead use checkboxes, clickable tags, or selected-value chips. For that type, interact with the visible options just as a user would.

### 3.3 Searchable dropdown

Allows the user to type into a search field to filter available choices.

Example:

- Click the country dropdown.
- Type `Ind`.
- Select `India` from the filtered results.

A searchable dropdown is often a custom component. It may contain an input field and a list of suggestions.

Example HTML:

```html
<div class="country-control">
    <input type="text" placeholder="Search country">

    <ul role="listbox">
        <li role="option">India</li>
        <li role="option">Indonesia</li>
    </ul>
</div>
```

**Playwright example:**

```javascript
await page.getByPlaceholder('Search country').fill('Ind');

await page.getByRole('option', { name: 'India' }).click();
```

This example assumes the website exposes its suggestions with the accessible `option` role.

### 3.4 Autocomplete / suggestion dropdown

Autocomplete controls show suggestions while the user types.

Example: entering a city name into an address form.

The user might type `Pun`, and the application displays:

- Pune, Maharashtra
- Punalur, Kerala
- Punganur, Andhra Pradesh

The user then selects the required suggestion.

**Playwright example:**

```javascript
await page.getByPlaceholder('Enter city').fill('Pun');

await page.getByText('Pune, Maharashtra', { exact: true }).click();
```

Autocomplete and searchable dropdowns are related, but they are not always identical. Autocomplete may suggest values from a remote service or may allow free-form text.

### 3.5 Dependent / cascading dropdown

The available options in one dropdown depend on the selection made in another dropdown.

Example:

1. Select Country.
2. State dropdown loads states for that country.
3. Select State.
4. City dropdown loads cities for that state.

This is also called a cascading dropdown.

**Playwright example:**

```javascript
await page.getByLabel('Country').selectOption('in');

await page.getByLabel('State').selectOption('mh');

await page.getByLabel('City').selectOption('pune');
```

The application may need time to load the next dropdown's options. Playwright's locator actions and assertions auto-wait for relevant conditions, but the test should still verify that the expected option or state is available before continuing.

```javascript
await expect(
    page.getByLabel('State').locator('option', { hasText: 'Maharashtra' })
).toHaveCount(1);
```

Use the actual labels, values, and option text from the application under test.

### 3.6 Dropdown with grouped options

A native dropdown can group related options using `<optgroup>`.

```html
<label for="vehicle">Vehicle</label>

<select id="vehicle">
    <optgroup label="Cars">
        <option value="sedan">Sedan</option>
        <option value="suv">SUV</option>
    </optgroup>

    <optgroup label="Bikes">
        <option value="sports">Sports Bike</option>
        <option value="cruiser">Cruiser</option>
    </optgroup>
</select>
```

The options are still selected with `selectOption()`:

```javascript
await page.getByLabel('Vehicle').selectOption('suv');
```

### 3.7 Dropdown with a default / placeholder option

Many dropdowns initially show a prompt such as `Select country`.

```html
<select id="country">
    <option value="">Select country</option>
    <option value="in">India</option>
    <option value="us">United States</option>
</select>
```

The first option is often a placeholder, not a valid selection.

You can verify the initial value:

```javascript
await expect(page.locator('#country')).toHaveValue('');
```

Then select a real option:

```javascript
await page.locator('#country').selectOption('in');
```

---

## 4. How to Identify the Dropdown Type

Before writing Playwright code, inspect the dropdown in the browser.

### 4.1 Inspect using browser developer tools

1. Open the webpage.
2. Right-click the dropdown.
3. Select **Inspect**.
4. Look at the HTML in the Elements panel.

Check whether the control is:

- A `<select>` element — native dropdown.
- A `<select multiple>` element — native multi-select.
- An `<input>` with suggestions — often autocomplete/searchable.
- A `<button>`, `<div>`, or `<li>` with options elsewhere in the DOM — likely custom dropdown.
- A component using roles such as `combobox`, `listbox`, and `option` — an accessible custom dropdown may be present.

Do not decide the type only by how it looks. A custom dropdown can be styled to look exactly like a native dropdown.

### 4.2 Understand common ARIA roles

Custom dropdowns may expose accessibility roles.

| ARIA role | Meaning |
|---|---|
| `combobox` | A control that lets the user choose or enter a value |
| `listbox` | A list of selectable options |
| `option` | An individual selectable item in a listbox |
| `button` | A button that may open a dropdown |
| `textbox` | A text input, often used to search options |

Example:

```html
<button role="combobox" aria-expanded="false">
    Select country
</button>

<ul role="listbox">
    <li role="option">India</li>
    <li role="option">United States</li>
</ul>
```

If the application provides these roles and accessible names correctly, `getByRole()` is usually a good locator choice.

---

## 5. Native Dropdowns in Playwright

For a native HTML `<select>` element, Playwright provides:

```javascript
locator.selectOption()
```

This method selects one or more options in a `<select>` element.

### 5.1 Basic syntax

```javascript
await locator.selectOption('optionValue');
```

You can also use an object:

```javascript
await locator.selectOption({ label: 'Option Text' });
```

Or select by index:

```javascript
await locator.selectOption({ index: 2 });
```

### 5.2 Locate the dropdown

You can use the locator strategies already covered in the previous locator documents.

**Using `getByLabel()` — recommended when the dropdown has a proper label:**

```javascript
await page.getByLabel('Country').selectOption('in');
```

**Using `getByRole()`:**

```javascript
await page.getByRole('combobox', { name: 'Country' }).selectOption('in');
```

**Using CSS:**

```javascript
await page.locator('#country').selectOption('in');
```

**Using a test ID:**

```javascript
await page.getByTestId('country-dropdown').selectOption('in');
```

Choose a locator that identifies the intended dropdown uniquely and is stable.

### 5.3 Select by option value

HTML:

```html
<select id="country">
    <option value="in">India</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
</select>
```

Test:

```javascript
await page.locator('#country').selectOption('in');
```

Playwright selects the option whose `value` is `in`.

Use this approach when the option values are known and stable.

### 5.4 Select by visible label

HTML:

```html
<select id="country">
    <option value="in">India</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
</select>
```

Test:

```javascript
await page.locator('#country').selectOption({ label: 'India' });
```

Here, `label` means the option's displayed text.

This is useful when you know what the user sees but do not know the underlying option value.

### 5.5 Select by index

```javascript
await page.locator('#country').selectOption({ index: 1 });
```

The index is zero-based:

| Index | Option |
|---:|---|
| 0 | India |
| 1 | United States |
| 2 | United Kingdom |

**Important:** Index-based selection can become unreliable if the application changes the order of its options. Prefer value or label when possible.

### 5.6 Select multiple options

HTML:

```html
<select id="skills" multiple>
    <option value="js">JavaScript</option>
    <option value="java">Java</option>
    <option value="python">Python</option>
    <option value="sql">SQL</option>
</select>
```

Test:

```javascript
await page.locator('#skills').selectOption(['js', 'python', 'sql']);
```

You can also use labels:

```javascript
await page.locator('#skills').selectOption([
    { label: 'JavaScript' },
    { label: 'Python' }
]);
```

The target `<select>` must support multiple selection. Passing an array to a normal single-select does not turn it into a multi-select; only the first matching option is selected.

### 5.7 Select using an option object

Playwright supports matching an option by its `value`, `label`, or `index`.

```javascript
await page.locator('#country').selectOption({ value: 'in' });
```

```javascript
await page.locator('#country').selectOption({ label: 'India' });
```

```javascript
await page.locator('#country').selectOption({ index: 0 });
```

A string passed directly to `selectOption()` matches an option by value or label. Using an object makes the matching intention explicit.

### 5.8 Capture the return value

`selectOption()` returns an array of the selected option values.

```javascript
const selectedValues = await page.locator('#country').selectOption('in');

console.log(selectedValues);
```

For a single selection, the returned array contains the selected value, for example:

```text
[ 'in' ]
```

For a multi-select, it contains the selected values.

This can be useful when debugging or checking which values were selected.

---

## 6. Verifying Native Dropdown Selection

Selecting an option is only one part of a test. You should also verify that the expected option is selected.

Use Playwright's `expect` assertions.

### 6.1 Verify selected value with `toHaveValue()`

```javascript
await page.locator('#country').selectOption('in');

await expect(page.locator('#country')).toHaveValue('in');
```

This verifies the value of the `<select>` element.

### 6.2 Verify selected option text

```javascript
await page.locator('#country').selectOption('in');

await expect(
    page.locator('#country option:checked')
).toHaveText('India');
```

This checks the text of the selected option.

### 6.3 Verify an option is present

```javascript
await expect(
    page.locator('#country').locator('option', { hasText: 'India' })
).toHaveCount(1);
```

This verifies that an option containing the text `India` exists. It does **not** verify that India is selected.

### 6.4 Verify the dropdown is enabled or disabled

```javascript
await expect(page.locator('#country')).toBeEnabled();

await expect(page.locator('#country')).toBeDisabled();
```

Use the assertion that matches the expected state. Do not include both in the same test unless the test deliberately changes the control's state.

### 6.5 Verify a specific option is selected

```javascript
await expect(
    page.locator('#country option[value="in"]')
).toBeSelected();
```

This checks the selected state of the India option.

---

## 7. Interacting with Custom Dropdowns

A custom dropdown is not a real HTML `<select>` element. Therefore, do not use `selectOption()` on it.

Instead, automate the same user actions:

1. Locate the dropdown control.
2. Click it to open the options.
3. Locate the required option.
4. Click the option.
5. Verify the selected value or resulting state.

### 7.1 Basic custom dropdown example

Example HTML:

```html
<div class="dropdown">
    <button type="button" aria-haspopup="listbox" aria-expanded="false">
        Select country
    </button>

    <ul role="listbox">
        <li role="option">India</li>
        <li role="option">United States</li>
        <li role="option">United Kingdom</li>
    </ul>
</div>
```

Playwright:

```javascript
await page.getByRole('button', { name: 'Select country' }).click();

await page.getByRole('option', { name: 'India' }).click();
```

The first click opens the dropdown. The second click chooses India.

The exact locator depends on the real webpage's HTML and accessible roles.

### 7.2 Custom dropdown using `getByText()`

Some custom dropdowns do not expose an `option` role.

Example HTML:

```html
<div class="dropdown">
    <button type="button">Select country</button>

    <div class="options">
        <div>India</div>
        <div>United States</div>
        <div>United Kingdom</div>
    </div>
</div>
```

Playwright:

```javascript
await page.getByRole('button', { name: 'Select country' }).click();

await page.getByText('India', { exact: true }).click();
```

Use `getByText()` when the option is identifiable by its visible text and no better semantic locator is available.

### 7.3 Custom dropdown using CSS

If the options have stable attributes:

```html
<div class="dropdown">
    <button id="countryDropdown">Select country</button>

    <div class="options">
        <div data-value="in">India</div>
        <div data-value="us">United States</div>
    </div>
</div>
```

Playwright:

```javascript
await page.locator('#countryDropdown').click();

await page.locator('[data-value="in"]').click();
```

Prefer user-facing locators such as role and label when they are available. CSS is useful when the application provides stable attributes and accessible locators are insufficient.

### 7.4 Verify a custom dropdown selection

The selected value may appear in the dropdown button after selection:

```javascript
await expect(
    page.getByRole('button', { name: 'India' })
).toBeVisible();
```

Or the application may display a selected-value element:

```javascript
await expect(page.getByTestId('selected-country')).toHaveText('India');
```

Choose the assertion based on what the application actually displays.

---

## 8. Searchable Custom Dropdowns

A searchable dropdown usually contains a text input that filters the options.

Example HTML:

```html
<div class="dropdown">
    <button type="button">Choose country</button>

    <div class="dropdown-menu">
        <input type="text" placeholder="Search country">

        <ul role="listbox">
            <li role="option">India</li>
            <li role="option">Indonesia</li>
            <li role="option">United States</li>
        </ul>
    </div>
</div>
```

Playwright:

```javascript
await page.getByRole('button', { name: 'Choose country' }).click();

await page.getByPlaceholder('Search country').fill('Ind');

await page.getByRole('option', { name: 'India' }).click();
```

### Important points

- Open the dropdown before interacting with its search field if the field is hidden initially.
- Use the actual placeholder or accessible name.
- Wait for the filtered option to appear by using a locator assertion if filtering is asynchronous.
- Match the complete option name when possible to avoid selecting a similar result such as `Indonesia`.

Example:

```javascript
await expect(
    page.getByRole('option', { name: 'India', exact: true })
).toBeVisible();
```

---

## 9. Autocomplete / Suggestion Dropdowns

Autocomplete controls often fetch suggestions after the user types.

Example HTML:

```html
<label for="city">City</label>
<input id="city" placeholder="Enter city">

<ul role="listbox">
    <li role="option">Pune, Maharashtra</li>
    <li role="option">Pune, Rajasthan</li>
</ul>
```

Playwright:

```javascript
await page.getByLabel('City').fill('Pune');

await page.getByRole('option', {
    name: 'Pune, Maharashtra',
    exact: true
}).click();
```

If suggestions load from a server, assert that the required suggestion becomes visible before clicking it:

```javascript
const puneSuggestion = page.getByRole('option', {
    name: 'Pune, Maharashtra',
    exact: true
});

await expect(puneSuggestion).toBeVisible();
await puneSuggestion.click();
```

Do not use a fixed `waitForTimeout()` as the normal solution for waiting for suggestions. Prefer an assertion or locator action that waits for the expected UI state.

---

## 10. Dependent Dropdowns

In a dependent dropdown flow, selecting one option changes the available options in another dropdown.

Example:

- Country: India
- State: Maharashtra
- City: Pune

Example HTML:

```html
<label for="country">Country</label>
<select id="country">
    <option value="">Select country</option>
    <option value="in">India</option>
    <option value="us">United States</option>
</select>

<label for="state">State</label>
<select id="state">
    <option value="">Select state</option>
    <option value="mh">Maharashtra</option>
    <option value="gj">Gujarat</option>
</select>

<label for="city">City</label>
<select id="city">
    <option value="">Select city</option>
    <option value="pune">Pune</option>
    <option value="mumbai">Mumbai</option>
</select>
```

Playwright:

```javascript
await page.getByLabel('Country').selectOption('in');

await page.getByLabel('State').selectOption('mh');

await page.getByLabel('City').selectOption('pune');
```

For a real application, the State and City options may be loaded asynchronously. Verify that the required option is available before selecting it:

```javascript
await page.getByLabel('Country').selectOption('in');

const stateDropdown = page.getByLabel('State');

await expect(
    stateDropdown.locator('option', { hasText: 'Maharashtra' })
).toHaveCount(1);

await stateDropdown.selectOption('mh');
```

Repeat the same approach for the City dropdown if its options depend on the selected State.

**Important:** The example HTML above shows the structure of the controls. A real dependent-dropdown application must implement the logic that updates the options when the parent selection changes.

---

## 11. Keyboard Interaction with Dropdowns

Some custom dropdowns support keyboard navigation.

Common keyboard keys:

| Key | Common behaviour |
|---|---|
| `ArrowDown` | Moves to the next option |
| `ArrowUp` | Moves to the previous option |
| `Enter` | Selects the focused option |
| `Escape` | Closes the dropdown |
| `Home` | Moves to the first option |
| `End` | Moves to the last option |
| `Tab` | Moves focus to the next focusable control |

Example:

```javascript
const dropdown = page.getByRole('combobox', { name: 'Country' });

await dropdown.click();

await dropdown.press('ArrowDown');
await dropdown.press('Enter');
```

This is only an example. The exact keyboard behaviour depends on how the website implements the dropdown.

For native `<select>` elements, `selectOption()` is normally simpler and more reliable than simulating keyboard interaction.

---

## 12. Complete Practical Example — Native Dropdowns

The following is a complete Playwright Test example using JavaScript and CommonJS syntax.

### 12.1 Example HTML

Imagine a page with this form:

```html
<form>
    <label for="country">Country</label>
    <select id="country">
        <option value="">Select country</option>
        <option value="in">India</option>
        <option value="us">United States</option>
        <option value="uk">United Kingdom</option>
    </select>

    <label for="skills">Skills</label>
    <select id="skills" multiple>
        <option value="js">JavaScript</option>
        <option value="java">Java</option>
        <option value="python">Python</option>
        <option value="sql">SQL</option>
    </select>
</form>
```

### 12.2 Playwright test file

Suggested filename:

`11_Dropdowns.spec.js`

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Dropdown Learning', () => {

    test.beforeEach(async ({ page }) => {
        // Replace this URL with the actual page containing your dropdowns.
        await page.goto('YOUR_PRACTICE_WEBSITE_URL');
    });

    test('Select an option by value', async ({ page }) => {

        const countryDropdown = page.getByLabel('Country');

        await countryDropdown.selectOption('in');

        await expect(countryDropdown).toHaveValue('in');

    });

    test('Select an option by visible label', async ({ page }) => {

        const countryDropdown = page.getByLabel('Country');

        await countryDropdown.selectOption({ label: 'United States' });

        await expect(countryDropdown).toHaveValue('us');

    });

    test('Select an option by index', async ({ page }) => {

        const countryDropdown = page.getByLabel('Country');

        await countryDropdown.selectOption({ index: 3 });

        await expect(countryDropdown).toHaveValue('uk');

    });

    test('Select multiple options', async ({ page }) => {

        const skillsDropdown = page.getByLabel('Skills');

        await skillsDropdown.selectOption(['js', 'python', 'sql']);

        await expect(
            skillsDropdown.locator('option:checked')
        ).toHaveCount(3);

        await expect(
            skillsDropdown.locator('option[value="js"]')
        ).toBeSelected();

        await expect(
            skillsDropdown.locator('option[value="python"]')
        ).toBeSelected();

        await expect(
            skillsDropdown.locator('option[value="sql"]')
        ).toBeSelected();

    });

});
```

**Before running:** Replace `YOUR_PRACTICE_WEBSITE_URL` with a real practice page containing controls with the same labels and options, or create a local HTML page with the example form. The test will not work against a page that does not contain these elements.

---

## 13. Complete Practical Example — Custom Dropdown

This example demonstrates the user-like interaction needed for a custom dropdown.

### 13.1 Example HTML

```html
<div>
    <button type="button" id="countryButton" aria-expanded="false">
        Select country
    </button>

    <ul role="listbox" aria-label="Country options">
        <li role="option">India</li>
        <li role="option">United States</li>
        <li role="option">United Kingdom</li>
    </ul>
</div>
```

### 13.2 Playwright test

```javascript
const { test, expect } = require('@playwright/test');

test('Select an option from a custom dropdown', async ({ page }) => {

    await page.goto('YOUR_PRACTICE_WEBSITE_URL');

    // Open the dropdown.
    await page.getByRole('button', { name: 'Select country' }).click();

    // Select an option.
    await page.getByRole('option', { name: 'India' }).click();

    // Verify the selected value.
    await expect(
        page.getByRole('button', { name: 'India' })
    ).toBeVisible();

});
```

This is an illustrative example. The actual HTML and the selected-value display must match the application being tested.

---

## 14. Important Playwright Methods and Locators for Dropdowns

| Method / locator | Purpose | Suitable for |
|---|---|---|
| `selectOption()` | Selects option(s) in a native `<select>` | Native dropdown |
| `getByLabel()` | Finds a form control using its associated label | Native or accessible custom control |
| `getByRole('combobox')` | Finds a control exposed as a combobox | Accessible dropdown |
| `getByRole('option')` | Finds an option exposed with the option role | Custom listbox / suggestions |
| `getByRole('button')` | Finds a button used to open a custom dropdown | Custom dropdown |
| `getByText()` | Finds an option by visible text | Custom dropdown |
| `getByPlaceholder()` | Finds a search input by placeholder | Searchable dropdown |
| `locator()` | Locates elements using CSS or XPath | When other locators are insufficient |
| `toHaveValue()` | Verifies the selected control value | Native select or input |
| `toBeSelected()` | Verifies that an option is selected | Native option |
| `toHaveText()` | Verifies displayed selected text | Custom dropdown |
| `toBeVisible()` | Verifies that an option or control is visible | Native or custom UI |

---

## 15. Common Mistakes and How to Avoid Them

### Mistake 1: Using `selectOption()` on a custom dropdown

Incorrect:

```javascript
await page.locator('#customDropdown').selectOption('India');
```

If `#customDropdown` is a `<div>` or `<button>`, this will fail.

Correct approach:

```javascript
await page.locator('#customDropdown').click();

await page.getByText('India', { exact: true }).click();
```

Use `selectOption()` only when the target is a real `<select>` element (or a label associated with one).

### Mistake 2: Confusing option text with option value

HTML:

```html
<option value="in">India</option>
```

These are different:

- Value: `in`
- Displayed label: `India`

Both are valid:

```javascript
await page.locator('#country').selectOption('in');
```

```javascript
await page.locator('#country').selectOption({ label: 'India' });
```

### Mistake 3: Selecting by index without checking the order

```javascript
await page.locator('#country').selectOption({ index: 1 });
```

If the application inserts or rearranges options, index `1` may select a different country.

Prefer selecting by value or label.

### Mistake 4: Using `fill()` on a native `<select>`

Incorrect:

```javascript
await page.getByLabel('Country').fill('India');
```

A native `<select>` is not a text input.

Correct:

```javascript
await page.getByLabel('Country').selectOption({ label: 'India' });
```

For a searchable custom dropdown, use `fill()` on its actual search input.

### Mistake 5: Clicking an option before opening the dropdown

Some custom dropdowns keep their options hidden until the control is clicked.

Correct sequence:

```javascript
await page.getByRole('button', { name: 'Select country' }).click();

await page.getByRole('option', { name: 'India' }).click();
```

### Mistake 6: Assuming every dropdown uses the `option` role

A custom component may use `<div>` elements without ARIA roles.

Inspect the HTML and use the locator that matches the actual implementation. Do not assume `getByRole('option')` will work on every dropdown.

### Mistake 7: Using fixed waits unnecessarily

Avoid:

```javascript
await page.waitForTimeout(3000);
```

Prefer waiting for the expected option:

```javascript
const indiaOption = page.getByRole('option', { name: 'India' });

await expect(indiaOption).toBeVisible();
await indiaOption.click();
```

### Mistake 8: Selecting multiple values in a single-select dropdown

An array passed to `selectOption()` does not make a normal `<select>` support multiple selection.

The HTML must contain the `multiple` attribute to support native multi-selection.

### Mistake 9: Forgetting to verify the result

Do not stop after selecting an option. Add an assertion to confirm that the expected value or displayed selection is present.

---

## 16. Best Practices and Recommendations

1. **Identify the dropdown type first.** Check whether the element is a native `<select>` or a custom component.
2. **Use `selectOption()` for native dropdowns.** It is the purpose-built Playwright method for HTML `<select>` controls.
3. **Use user-like interactions for custom dropdowns.** Click the control, then click the required option.
4. **Prefer `getByLabel()` for properly labelled form controls.**
5. **Prefer `getByRole()` for accessible custom dropdowns.** Use `combobox`, `listbox`, and `option` roles when the application exposes them correctly.
6. **Prefer option values or labels over indexes.** They communicate the test's intention and are generally more stable.
7. **Verify the selection.** Use `toHaveValue()`, `toBeSelected()`, or an assertion on the custom component's displayed value.
8. **Handle dynamic options.** Wait for the required option to become available rather than adding arbitrary delays.
9. **Keep locators specific.** If the page has multiple dropdowns or repeated option names, scope the locator to the correct control or list.
10. **Do not force clicks by default.** Understand why an element is not actionable before considering `force: true`.
11. **Use keyboard interaction when it is part of the behaviour being tested.** Do not simulate keys unnecessarily when `selectOption()` is clearer for a native dropdown.
12. **Keep tests independent.** Each test should establish its own starting state rather than relying on a previous test's selection.

---

## 17. Native Dropdown vs Custom Dropdown — Quick Comparison

| Feature | Native dropdown | Custom dropdown |
|---|---|---|
| Typical HTML | `<select>` | `<div>`, `<button>`, `<ul>`, `<li>`, etc. |
| Options | `<option>` | Custom elements |
| Playwright selection | `selectOption()` | Click control, then click option |
| Can use `getByLabel()` | Yes, when properly labelled | Yes, if accessible naming is implemented |
| Can use `getByRole()` | Yes, commonly `combobox` | Yes, if appropriate ARIA roles are implemented |
| Search support | Not generally built in as a searchable list | Can be implemented |
| Multi-select | `<select multiple>` | Checkboxes, chips, or custom selection logic |
| Keyboard behaviour | Browser-native | Depends on component implementation |
| Verification | `toHaveValue()`, `toBeSelected()` | Assert displayed value or selected state |

---

## 18. Quick Reference — Dropdown Commands

### Native dropdown

```javascript
// Select by value
await page.getByLabel('Country').selectOption('in');

// Select by visible label
await page.getByLabel('Country').selectOption({ label: 'India' });

// Select by index (zero-based)
await page.getByLabel('Country').selectOption({ index: 1 });

// Select multiple values
await page.getByLabel('Skills').selectOption(['js', 'python']);

// Verify selected value
await expect(page.getByLabel('Country')).toHaveValue('in');

// Verify an option is selected
await expect(page.locator('#country option[value="in"]')).toBeSelected();

// Verify selected option text
await expect(page.locator('#country option:checked')).toHaveText('India');
```

### Custom dropdown

```javascript
// Open dropdown
await page.getByRole('button', { name: 'Select country' }).click();

// Select an option
await page.getByRole('option', { name: 'India' }).click();

// Verify selected display
await expect(page.getByRole('button', { name: 'India' })).toBeVisible();
```

### Searchable custom dropdown

```javascript
// Open dropdown
await page.getByRole('button', { name: 'Choose country' }).click();

// Search
await page.getByPlaceholder('Search country').fill('Ind');

// Select result
await page.getByRole('option', { name: 'India', exact: true }).click();
```

---

## 19. Final Recommendation

When you encounter a dropdown during automation, follow this decision process:

1. Inspect the HTML.
2. If it is a `<select>`, locate it and use `selectOption()`.
3. If it is a custom component, identify how it opens and how its options are represented.
4. Use `getByRole()`, `getByLabel()`, or `getByText()` where appropriate.
5. For searchable controls, fill the search field and select the matching suggestion.
6. For dependent dropdowns, select the parent value and verify that the child options have loaded.
7. Assert that the expected selection has been made.

**The key concept to remember:**

- Native HTML dropdown → `selectOption()`
- Custom dropdown → Click the dropdown, then click the option
- Searchable dropdown → Fill the search input, then select the result
- Multi-select dropdown → Use an array with native `selectOption()` or select multiple custom options according to the component's behaviour

---

## 20. Official Playwright References

- [Playwright — Input actions and select options](https://playwright.dev/docs/input#select-options)
- [Playwright — Locator API (`selectOption`)](https://playwright.dev/docs/api/class-locator#locator-select-option)
- [Playwright — Locators](https://playwright.dev/docs/locators)
- [Playwright — Assertions](https://playwright.dev/docs/test-assertions)

Use the official documentation alongside this learning guide when checking API details for the Playwright version installed in your project.
