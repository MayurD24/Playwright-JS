# 22. Tags in Playwright

## 1. What are Tags?

Tags are labels used to classify tests so that selected tests can be run easily.

For example:

- `@smoke` — important tests that quickly check critical functionality.
- `@regression` — tests used for broader regression checks.
- `@sanity` — focused tests for a particular change or area.

Every tag must start with the `@` symbol.

## 2. Add a Tag to a Test

You can add a tag in the test title:

```js
test('Valid Login @smoke', async ({ page }) => {
    // Test steps
});
```

Or use the test details object (recommended for keeping the title clean):

```js
test('Valid Login', {
    tag: '@smoke'
}, async ({ page }) => {
    // Test steps
});
```

## 3. Add Multiple Tags to a Test

Use an array when a test belongs to more than one category:

```js
test('Valid Login', {
    tag: ['@smoke', '@regression']
}, async ({ page }) => {
    // Test steps
});
```

## 4. Add Tags to a Group

A tag added to a `test.describe()` group is inherited by all tests in that group.

```js
test.describe('Login Tests', {
    tag: '@smoke'
}, () => {

    test('Valid Login', async ({ page }) => {
        // Inherits @smoke
    });

    test('Invalid Login', {
        tag: '@regression'
    }, async ({ page }) => {
        // Has inherited @smoke and its own @regression
    });

});
```

A group can also have multiple tags:

```js
test.describe('Payment Tests', {
    tag: ['@smoke', '@payment']
}, () => {
    test('Successful Payment', async ({ page }) => {
        // Test steps
    });
});
```

## 5. Run Tests Using Tags

Use `--grep` (`-g`) to run tests matching a tag:

```bash
npx playwright test --grep "@smoke"
```

Run regression tests:

```bash
npx playwright test --grep "@regression"
```

Exclude a tag using `--grep-invert`:

```bash
npx playwright test --grep-invert "@slow"
```

Run a specific file with a tag:

```bash
npx playwright test "Basic Learning/22_GroupingAndTags/Tags.spec.js" --grep "@smoke" --headed
```

## 6. Combine Tags with Regular Expressions

Run tests having either `@smoke` or `@sanity`:

```bash
npx playwright test --grep "@smoke|@sanity"
```

Run tests that have both `@smoke` and `@regression`:

```bash
npx playwright test --grep "(?=.*@smoke)(?=.*@regression)"
```

Exclude tests marked `@slow` while running smoke tests:

```bash
npx playwright test --grep "@smoke" --grep-invert "@slow"
```

## 7. Grouping vs Tags

| Grouping | Tags |
|---|---|
| Uses `test.describe()` | Uses `tag` or `@tag` in title |
| Organizes tests by feature or scenario | Classifies tests by purpose or category |
| Creates a hierarchy in the report | Makes it easy to filter tests |
| Can contain nested groups | Can be applied to individual tests or groups |
| Run a group using `--grep "Group Name"` | Run a category using `--grep "@tag"` |

## 8. Important Points

- Every tag must begin with `@`.
- Tags can be added in the test title or in the test details object.
- Prefer the `tag` property when you want test titles to remain readable.
- A group-level tag is inherited by tests in that group.
- A test can have multiple tags.
- `--grep` matches the combined test title, which includes group names and tags.
- `--grep-invert` excludes tests matching the supplied pattern.
- Tags classify tests; they do not change how a test executes.

## 9. Official Documentation

- [Playwright - Tag tests](https://playwright.dev/docs/test-annotations#tag-tests)
- [Playwright - Test API](https://playwright.dev/docs/api/class-test)
- [Playwright - Test CLI](https://playwright.dev/docs/test-cli)
