import {test, expect} from "@playwright/test";

// Assertions =>
// - Default timeout is 5 seconds, can increase using timeout object

// - Hard Assertions -> If failed, next steps does not execute.
//      - use expect();
// - Soft Assertion -> Even if failed, all steps gets executed & reports failure at the end.
//      - use expect.soft();
// - Locator assertions are applicable to the specific element.
// - Page assertions applies to the properties of page -> .toHaveTitle(), .toHaveUrl().
// - For Negative Assertions use .not

test.beforeEach('Navigate to the Page', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
})

test.describe('Test cases for Assertions', async() => {

    test('Test Case 1: Page Assertions', async({page}) => {
        await expect(page).toHaveTitle('Practice Playground · Playwright Automation Practice');
        await expect(page).toHaveURL('https://www.playwrightautomation.com/practice');
        await expect(page).toHaveURL(/practice/);  // To check partial use regex
    })

    test('Test Case 2: Hard Locator Assertions - Positive & Negative', async({page}) => {
        // Validate input box
        const input = await page.locator('#name');

        await expect(input).toBeVisible();
        await expect(input).not.toBeHidden();
        await expect(input).toBeAttached();
        await expect(input).toBeInViewport();
        await expect(input).toBeEnabled();
        await expect(input).toBeEditable({timeout: 10000});  // User defined timeout
        await expect(input).toHaveCount(1);
        await expect(input).toHaveAttribute('placeholder','Enter your name');

        await input.fill('Test Name');

        await expect(input).toBeFocused();
        await expect(input).toHaveValue('Test Name');
        await expect(input).toHaveId('name');
        await expect(input).not.toHaveClass('test');

        // Validate Radio Button
        const radioButton = await page.locator('#gender-male');

        await expect(radioButton).not.toBeChecked();
        await radioButton.check();
        await expect(radioButton).toBeChecked();

        // Validate Text Field
        const heading = await page.locator('#section-text-inputs h2');

        await expect(heading).toHaveText('Text Inputs');
        await expect(heading).toContainText('Inputs');
        await expect(heading).toContainClass('text-lg');
        await expect(heading).not.toContainClass('text');
    })

    test('Test Case 3: Soft Assertions - Positive & Negative', async({page}) => {
        // Validate input box
        const input = await page.locator('#name');

        await expect.soft(input).toBeVisible();
        await expect.soft(input).not.toBeHidden();
        await expect.soft(input).toBeAttached();
        await expect.soft(input).toBeInViewport();
        await expect.soft(input).toBeEnabled();
        await expect.soft(input).toBeEditable();
        await expect.soft(input).toHaveCount(2);  // Failed Intentionally
        await expect.soft(input).toHaveAttribute('placeholder','Enter your name');

        await input.fill('Test Name');

        await expect.soft(input).toBeFocused();
        await expect.soft(input).toHaveValue('Test Name');
        await expect.soft(input).toHaveId('name');
        await expect.soft(input).not.toHaveClass('test');

        // Validate Radio Button
        const radioButton = await page.locator('#gender-male');

        await expect.soft(radioButton).not.toBeChecked();
        await radioButton.check();
        await expect.soft(radioButton).toBeChecked();

        // Validate Text Field
        const heading = await page.locator('#section-text-inputs h2');

        await expect.soft(heading).toHaveText('Inputs');  // Failed Intentionally
        await expect.soft(heading).toContainText('Inputs');
        await expect.soft(heading).toContainClass('text-lg');
        await expect.soft(heading).not.toContainClass('text');
    })
})