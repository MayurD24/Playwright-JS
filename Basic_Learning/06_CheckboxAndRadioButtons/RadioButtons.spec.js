import {test, expect} from "@playwright/test";

// Radio Buttons =>
// - Allows the user to select only one option from a group of related options.
// - Methods used -> check(), isChecked(), toBeChecked()
// Do not use uncheck() method for Radio buttons

test.beforeEach('Navigate to Radio Button',async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
    await page.getByRole('link', {name: 'Radio Button'}).first().click();
    await expect(
        page.getByRole('heading', {level : 1})
    ).toHaveText('Radio Button Demo');
});

test.describe('Radio Test Cases', async() => {

    test('Test Case 1: Check Radio Button', async({page}) => {
        await page.getByTestId('radio-gender-male').check();
        await expect(
            page.getByTestId('radio-gender-male')
        ).toBeChecked();
    })

    test('Test Case 2: Check if Radio button is enabled or disabled', async({page}) => {
        // Disabled
        await expect(
            page.getByLabel('Disabled Radio Button')
        ).toBeDisabled();

        // Enabled
        await expect(
            page.getByLabel('Radio Button 1')
        ).toBeEnabled();
    })


    test('Test Case 3: Check another Radio Button', async({page}) => {
        // Check Male Radio button
        await page.getByTestId('radio-combo-gender-male').check();
        await expect(
            page.getByTestId('radio-combo-gender-male')
        ).toBeChecked();

        // Check Female Radio button
        await page.getByTestId('radio-combo-gender-female').check();
        await expect(
            page.getByTestId('radio-combo-gender-female')
        ).toBeChecked();

        // Check Male Radio button is unchecked
        await expect(
            page.getByTestId('radio-combo-gender-male')
        ).not.toBeChecked();
    })
})