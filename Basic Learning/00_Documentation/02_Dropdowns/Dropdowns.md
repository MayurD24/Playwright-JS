# 11. Dropdowns in JavaScript Playwright

## 1. What Is a Dropdown?

A **dropdown** is a UI control that displays a list of options from which a user can select a value.

Examples:
- Selecting a country during registration.
- Selecting a state or city.
- Choosing a product category.
- Selecting skills or interests.

In Playwright, the way you interact with a dropdown depends on how it is created in the webpage.

There are two main implementation types:

1. **Native dropdown** – created using the HTML `<select>` element.
2. **Custom dropdown** – created using other elements such as `<div>`, `<button>`, `<ul>`, or `<li>`.

This is the most important distinction to understand before automating dropdowns.

---

## 2. Basic HTML Concepts

### Native dropdown

A native dropdown uses `<select>` to create the control and `<option>` to define its choices.

```html
<label for="country">Country</label>

<select id="country">
    <option value="">Select country</option>
    <option value="in">India</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
</select>
```

| HTML element / attribute | Purpose |
|---|---|
| `<select>` | Creates the dropdown |
| `<option>` | Defines an available choice |
| `value` | The value associated with an option |
| `selected` | Marks an option as selected by default |
| `disabled` | Disables a control or option |
| `multiple` | Allows more than one option to be selected |
| `<optgroup>` | Groups related options |

**Option text vs value**

In `<option value="in">India</option>`:
- Visible text (label): `India`
- Option value: `in`

Playwright can select using either the value or the visible label.

### Custom dropdown

A custom dropdown is built using other HTML elements and usually JavaScript. It may look like a native dropdown but is not a `<select>` element.

For example, a button may open a list of clickable options.

**Important:** `selectOption()` works with a real HTML `<select>` element. It does not work on a normal `<div>` or `<button>` dropdown.

---

## 3. Types of Dropdowns

Dropdowns can be classified by how they behave. These types may be native or custom, depending on the website implementation.

| Type | Description | Example |
|---|---|---|
| Single-select | Allows only one option to be selected | Country |
| Multi-select | Allows multiple options to be selected | Skills, interests |
| Searchable | Provides a search field to filter options | Search country |
| Autocomplete / suggestions | Displays matching suggestions as the user types | City search |
| Dependent / cascading | Options in one dropdown depend on another selection | Country → State → City |
| Grouped | Organizes options under headings or categories | Vehicle type → Cars / Bikes |
| Default / placeholder option | Displays an initial prompt before a valid choice is made | Select country |

### Important differences

- **Single-select:** Selecting a new option replaces the previous selection.
- **Multi-select:** More than one option can remain selected. A native HTML multi-select uses the `multiple` attribute.
- **Searchable:** The user types to filter a list of available options.
- **Autocomplete:** The application suggests matching values as the user types. Suggestions may come from a server.
- **Dependent:** Selecting a parent value updates the available options in a child dropdown.
- **Grouped:** Related options are organized into sections, often using `<optgroup>` in native HTML.

---

## 4. How to Identify the Dropdown Type

Before writing a test, inspect the dropdown in browser Developer Tools:

1. Right-click the dropdown and select **Inspect**.
2. Check the HTML element.
3. If it is `<select>`, it is a native dropdown.
4. If it uses elements such as `<div>`, `<button>`, or `<li>`, it is likely a custom dropdown.
5. Check whether it supports multiple selections, search, or dependent options.

Custom dropdowns may also expose accessibility roles:

| Role | Meaning |
|---|---|
| `combobox` | A control for choosing or entering a value |
| `listbox` | A list of selectable options |
| `option` | An individual option |
| `button` | May be used to open a dropdown |

These roles are useful with Playwright's `getByRole()` locator when the webpage implements them correctly.

---

## 5. Handling Native Dropdowns in Playwright

For a native HTML `<select>`, Playwright provides the `selectOption()` method.

### Syntax

```javascript
await locator.selectOption('optionValue');
```

You can select an option in three common ways:

| Selection method | Example | Meaning |
|---|---|---|
| By value | `selectOption('in')` | Selects the option whose value is `in` |
| By label | `selectOption({ label: 'India' })` | Selects the option displaying India |
| By index | `selectOption({ index: 1 })` | Selects the option at zero-based index 1 |

Example using a labelled dropdown:

```javascript
await page.getByLabel('Country').selectOption('in');
```

### Multi-select

For a native `<select multiple>`, pass an array of values:

```javascript
await page.getByLabel('Skills').selectOption(['js', 'python']);
```

The HTML control must support multiple selection. Passing an array does not turn a single-select dropdown into a multi-select.

### Verify the selection

Use Playwright assertions to confirm the expected selection:

```javascript
await expect(page.getByLabel('Country')).toHaveValue('in');
```

Other useful assertions:

- `toBeSelected()` – checks whether a particular `<option>` is selected.
- `toHaveText()` – checks the displayed text.
- `toBeEnabled()` / `toBeDisabled()` – checks whether the dropdown is enabled or disabled.

---

## 6. Handling Custom Dropdowns in Playwright

A custom dropdown is not a native `<select>`, so **do not use `selectOption()`**.

Interact with it as a user would:

1. Click the dropdown control to open it.
2. Locate the required option.
3. Click the option.
4. Verify that the selection is displayed.

Example:

```javascript
await page.getByRole('button', { name: 'Select country' }).click();

await page.getByRole('option', { name: 'India' }).click();
```

The exact locator depends on the webpage's HTML and accessible roles. If the options do not have an `option` role, use an appropriate locator such as `getByText()` or a stable CSS locator.

### Searchable / autocomplete dropdown

For a custom dropdown with a search input, fill the search field and select the matching suggestion.

```javascript
await page.getByPlaceholder('Search country').fill('Ind');

await page.getByRole('option', { name: 'India', exact: true }).click();
```

### Dependent dropdown

For a Country → State → City flow:

1. Select the Country.
2. Wait for the State options to update.
3. Select the State.
4. Wait for the City options to update.
5. Select the City.

For dynamically loaded options, verify that the expected option is available before selecting it. Prefer Playwright assertions and auto-waiting over fixed delays such as `waitForTimeout()`.

---

## 7. Native vs Custom Dropdown — Quick Comparison

| Feature | Native dropdown | Custom dropdown |
|---|---|---|
| HTML | `<select>` and `<option>` | Often `<div>`, `<button>`, `<ul>`, `<li>` |
| Selection method | `selectOption()` | Click dropdown, then click option |
| Multi-select | `<select multiple>` | Depends on component implementation |
| Search | Not generally built in | Can be implemented |
| Keyboard behaviour | Browser-native | Depends on component |
| Verification | `toHaveValue()`, `toBeSelected()` | Verify displayed value or selected state |

---

## 8. Common Mistakes

1. **Using `selectOption()` on a custom dropdown:** It only works with a native `<select>` element.
2. **Confusing label and value:** In `<option value="in">India</option>`, `in` is the value and `India` is the visible label.
3. **Using `fill()` on a native dropdown:** Use `selectOption()` instead. Use `fill()` on a searchable dropdown's text input.
4. **Selecting an option before opening a custom dropdown:** Open the dropdown first if its options are hidden.
5. **Assuming every custom option has an `option` role:** Inspect the HTML and choose a locator that matches the actual element.
6. **Using index unnecessarily:** Prefer value or label because option order can change.
7. **Not verifying the selection:** Add an assertion to confirm the expected value or displayed selection.

---

## 9. Best Practices

- Identify whether the dropdown is native or custom before automating it.
- Use `selectOption()` for native `<select>` elements.
- Use user-like clicks for custom dropdowns.
- Prefer `getByLabel()` for properly labelled form controls.
- Prefer `getByRole()` when custom controls expose meaningful accessibility roles.
- Prefer option values or labels over indexes.
- Verify the selected value after interacting with the dropdown.
- For dynamic and dependent dropdowns, wait for the required option to appear instead of using arbitrary fixed waits.
- Keep locators specific when a page contains multiple dropdowns or repeated option names.

---

## 10. Quick Revision

| Requirement | Playwright approach |
|---|---|
| Select native dropdown option by value | `selectOption('in')` |
| Select by visible label | `selectOption({ label: 'India' })` |
| Select by index | `selectOption({ index: 1 })` |
| Select multiple native options | `selectOption(['js', 'python'])` |
| Verify selected value | `toHaveValue('in')` |
| Verify a native option is selected | `toBeSelected()` |
| Open a custom dropdown | Click its button/control |
| Select a custom option | Click the option |
| Search custom options | Fill the search input, then select a result |

**Remember:**

- Native dropdown → `selectOption()`
- Custom dropdown → Click to open, then click the option
- Searchable dropdown → Fill the search field, then select a result
- Dependent dropdown → Select the parent and wait for the child options to update

---

## 11. Official Playwright References

- [Playwright — Select options](https://playwright.dev/docs/input#select-options)
- [Playwright — Locator API (`selectOption`)](https://playwright.dev/docs/api/class-locator#locator-select-option)
- [Playwright — Locators](https://playwright.dev/docs/locators)
- [Playwright — Assertions](https://playwright.dev/docs/test-assertions)
