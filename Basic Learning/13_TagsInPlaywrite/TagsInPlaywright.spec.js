import{test, expect} from "@playwright/test";

// Tags =>
// - `@smoke` — important tests that quickly check critical functionality.
// - `@regression` — tests used for broader regression checks.
// - `@sanity` — focused tests for a particular change or area.
// - Every tag must begin with `@`.
// - Tags can be added in the test title or in the test details object.
// - Prefer the `tag` property when you want test titles to remain readable.
// - A group-level tag is inherited by tests in that group.
// - A test can have multiple tags.

test('Tag in Title @smoke', async ({ page }) => {
    // Test steps
});

test('Single Tag with tag parameter', {tag: '@smoke'}, async ({ page }) => {
    // Test steps
});

test('Multiple Tags: Use Array', {tag: ['@smoke', '@regression']}, async ({ page }) => {
    // Test steps
});

test.describe('Tag for a Group: Belongs to all Test Cases in that Group',
    {tag: ['@smoke', '@sanity']}, () => {

    test('Test Case 1', async ({ page }) => {
        // Inherits @smoke & @sanity
    });

    test('ITest Case 2', {tag: '@regression'}, async ({ page }) => {
        // Has inherited @smoke & @sanity and its own @regression
    });
});