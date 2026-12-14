# Checkbox & Radio Buttons in Playwright (JavaScript)

## 1. Overview

Checkboxes and radio buttons are form controls used to make selections.

- **Checkbox:** Allows the user to select zero, one, or multiple options independently.
- **Radio button:** Allows the user to select only one option from a group of related options.

Playwright provides methods such as `check()`, `uncheck()`, and `isChecked()` to interact with and inspect these controls.

## 2. Basic HTML

### Checkbox

```html
<label>
    <input type="checkbox" id="subscribe">
    Subscribe to newsletter
</label>
```

### Radio buttons

```html
<label>
    <input type="radio" name="gender" value="male">
    Male
</label>

<label>
    <input type="radio" name="gender" value="female">
    Female
</label>
```

Radio buttons with the same `name` belong to the same group.

## 3. Playwright Methods

| Method | Purpose |
|---|---|
| `check()` | Selects a checkbox or radio button |
| `uncheck()` | Clears a checkbox |
| `isChecked()` | Returns `true` if the control is selected; otherwise `false` |
| `toBeChecked()` | Asserts that the control is selected |
| `not.toBeChecked()` | Asserts that the control is not selected |

**Important:** `uncheck()` is intended for checkboxes. To change a radio selection, check another radio button in the same group.

## 4. Selecting and Verifying a Checkbox

```js
test('Select Checkbox', async ({ page }) => {
    const subscribeCheckbox = page.locator('#subscribe');

    await subscribeCheckbox.check();

    await expect(subscribeCheckbox).toBeChecked();
});
```

To clear the checkbox:

```js
await subscribeCheckbox.uncheck();

await expect(subscribeCheckbox).not.toBeChecked();
```

You can also use `isChecked()` when you need a Boolean result:

```js
const checked = await subscribeCheckbox.isChecked();
console.log(checked); // true or false
```

## 5. Selecting and Verifying a Radio Button

```js
test('Select Radio Button', async ({ page }) => {
    const maleRadio = page.locator('input[name="gender"][value="male"]');

    await maleRadio.check();

    await expect(maleRadio).toBeChecked();
});
```

To select another option in the same group:

```js
const femaleRadio = page.locator('input[name="gender"][value="female"]');

await femaleRadio.check();

await expect(femaleRadio).toBeChecked();
await expect(maleRadio).not.toBeChecked();
```

## 6. Using Labels and Accessible Locators

When the HTML has properly associated labels, you can use `getByLabel()`:

```js
await page.getByLabel('Subscribe to newsletter').check();
await page.getByLabel('Female').check();
```

You can also locate controls by role and accessible name:

```js
await page.getByRole('checkbox', { name: 'Subscribe to newsletter' }).check();
await page.getByRole('radio', { name: 'Female' }).check();
```

Prefer accessible locators such as `getByRole()` or `getByLabel()` when the page exposes reliable accessible names.

## 7. Checking the Initial State

You can verify whether a control is initially selected:

```js
const checkbox = page.locator('#subscribe');

await expect(checkbox).not.toBeChecked();
```

Or read its state:

```js
const initiallyChecked = await checkbox.isChecked();
console.log(initiallyChecked);
```

## 8. Checkbox vs Radio Button

| Feature | Checkbox | Radio button |
|---|---|---|
| Selection | Multiple options can be selected | One option per group |
| Clear selection | `uncheck()` | Select another option; usually cannot clear the group by clicking the selected radio again |
| Playwright selection | `check()` | `check()` |
| Verify selection | `toBeChecked()` | `toBeChecked()` |
| Typical use | Hobbies, preferences, terms and conditions | Gender, payment method, one-choice questions |

## 9. Important Points & Common Mistakes

1. Use `check()` rather than `click()` when your intention is to ensure a checkbox or radio button is selected. `check()` is safe to call even if the control is already checked.
2. Use `uncheck()` only for checkboxes.
3. Use `toBeChecked()` to assert the selected state. `isChecked()` returns a Boolean and must be awaited.
4. `check()` and `uncheck()` automatically wait for the control to be actionable.
5. If a custom-styled control is not a native `<input>`, inspect its HTML and accessible role before choosing a locator or interaction.
6. For radio buttons, ensure the locator identifies the intended option, especially when several groups are present.

## 10. Quick Revision

```js
// Checkbox
await page.locator('#subscribe').check();
await expect(page.locator('#subscribe')).toBeChecked();

await page.locator('#subscribe').uncheck();
await expect(page.locator('#subscribe')).not.toBeChecked();

// Radio button
await page.locator('input#travel-business').check();
await expect(page.locator('input#travel-business')).toBeChecked();

// Accessible locators
await page.getByLabel('Subscribe to newsletter').check();
await page.getByRole('radio', { name: 'Business' }).check();

// Read current state
const selected = await page.locator('#subscribe').isChecked();
```

## 11. Official References

- [Playwright Locator API](https://playwright.dev/docs/api/class-locator)
- [Playwright Assertions](https://playwright.dev/docs/test-assertions)
- [Playwright Locators](https://playwright.dev/docs/locators)
