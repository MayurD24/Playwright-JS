# Playwright Locator — `getByAltText()`

## 1. What is `getByAltText()`?

`getByAltText()` locates an element by its alternative text. This is most commonly the `alt` attribute on an HTML `<img>` element.

Alternative text describes the purpose or content of an image. Screen readers can use it when interpreting the page, and browsers may show it if the image cannot be displayed.

### Syntax

```javascript
page.getByAltText('Company logo');
page.getByAltText('Company logo', { exact: true });
```

## 2. HTML example

```html
<img src="/images/logo.png" alt="Company logo">
<img src="/images/profile.png" alt="User profile picture">
<img src="/images/product.png" alt="Blue running shoes">
```

## 3. Basic examples

```javascript
await expect(page.getByAltText('Company logo')).toBeVisible();

await expect(
    page.getByAltText('User profile picture', { exact: true })
).toBeVisible();

await expect(page.getByAltText('Blue running shoes'))
    .toHaveAttribute('src', '/images/product.png');
```

`toHaveAttribute()` verifies an HTML attribute on the located element.

## 4. Partial and exact matching

By default, matching is case-insensitive and can match part of the alternative text.

```javascript
// Can match alt="Blue running shoes for men"
page.getByAltText('running shoes');
```

For an exact match:

```javascript
page.getByAltText('Blue running shoes', { exact: true });
```

## 5. Best Use Cases

- Company and application logos
- Product images
- Profile pictures
- Informative images with meaningful alternative text
- Image-based controls that expose suitable alternative text
- Verifying that an important image is present and has the expected description

## 6. Complete Playwright Test example

```javascript
const { test, expect } = require('@playwright/test');

test('Verify company logo', async ({ page }) => {
    await page.goto('https://example.com');

    const logo = page.getByAltText('Company logo', { exact: true });

    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('src', '/images/logo.png');
});
```

Replace the URL and expected `src` value with those used by the application.

## 7. Important Points

- `getByAltText()` matches alternative text, not the image filename or `src` value.
- An image without meaningful alternative text cannot be located by a descriptive `alt` value.
- Decorative images commonly use `alt=""`; they are generally not meaningful targets for this locator.
- Do not confuse `alt` with `title`. Use `getByTitle()` for the HTML `title` attribute.
- For an image exposed with an accessible role and name, `getByRole('img', { name: '...' })` is another user-facing option.
- Use meaningful alternative text in the application; do not add misleading alt text only to make a test pass.

## 8. `getByAltText()` vs `getByTitle()`

| Locator | Matches | Example |
|---|---|---|
| `getByAltText()` | Alternative text, usually `alt` | `page.getByAltText('Company logo')` |
| `getByTitle()` | HTML `title` attribute | `page.getByTitle('Save changes')` |
