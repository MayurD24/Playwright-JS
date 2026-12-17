# Playwright Locator Documentation

This folder contains detailed reference notes for Playwright locators. The numbering continues after the earlier `getByRole()` (01) and `getByLabel()` (02) documents.

## Contents

| No. | Document | Main topic |
|---:|---|---|
| 01 | [getByRole()](01_getByRole.md) | Locate form controls by Role |
| 02 | [getByLabel()](02_getByLabel.md) | Locate form controls by Label |
| 03 | [getByPlaceholder()](03_getByPlaceholder.md) | Locate form controls by placeholder |
| 04 | [getByText()](04_getByText.md) | Locate elements by visible text |
| 05 | [getByAltText()](05_getByAltText.md) | Locate images and image-like elements by alternative text |
| 06 | [getByTitle()](06_getByTitle.md) | Locate elements by their `title` attribute |
| 07 | [getByTestId()](07_getByTestId.md) | Locate elements by dedicated test IDs |
| 08 | [CSS Locators](08_CSS_Locators.md) | Standard CSS selectors with Playwright |
| 09 | [XPath Locators](09_XPath_Locators.md) | XPath expressions and relationship axes |
| 10 | [Extended CSS and Layout Selectors](10_Playwright_Extended_CSS_and_Layout_Locators.md) | Playwright-specific CSS extensions |

## General locator recommendations

1. Prefer user-facing locators such as `getByRole()` and `getByLabel()` when they identify the target clearly.
2. Use `getByPlaceholder()`, `getByText()`, `getByAltText()`, and `getByTitle()` when the corresponding user-facing attribute or text is the best identifier.
3. Use `getByTestId()` when the application provides stable test attributes and user-facing information is insufficient.
4. Use CSS or XPath when a semantic locator is not practical, or when DOM relationships are important.
5. Avoid brittle selectors that depend on generated class names, deep DOM structure, or visual positions.
6. Prefer a locator that describes the element's purpose over one that merely happens to match it today.

## Common examples

```javascript
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Email').fill('alex@example.com');
await page.getByPlaceholder('Search products').fill('laptop');
await expect(page.getByText('Order placed')).toBeVisible();
await page.getByTestId('checkout-button').click();
await page.locator('#email').fill('alex@example.com');
```

These examples use JavaScript with CommonJS-compatible Playwright Test style. If you use Playwright Test, import its APIs with `require()` in a project configured as CommonJS.
