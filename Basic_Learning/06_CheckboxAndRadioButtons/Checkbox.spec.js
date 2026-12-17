import {test, expect} from "@playwright/test";

// Checkboxes =>
// - Allows the user to select zero, one, or multiple options independently.
// - Methods used -> check(), uncheck(), isChecked(), toBeChecked()

test.beforeEach('Navigate to Checkbox',async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
    await page.getByRole('link', {name: 'Checkbox'}).first().click();
    await expect(
        page.getByRole('heading', {level : 1})
    ).toHaveText('Checkbox Demo');
});

test.describe('Checkbox Test Cases', async() => {

    test('Test Case 1: Check Single Checkbox', async({page}) => {
        await page.getByTestId('checkbox-single').check();
        await expect(
            page.getByTestId('checkbox-single')
        ).toBeChecked();
    })

    test('Test Case 2: Uncheck the selected Checkbox', async({page}) => {
        // Check checkbox
        await page.getByTestId('checkbox-single').check();
        await expect(
            page.getByTestId('checkbox-single')
        ).toBeChecked();

        // Uncheck checkbox
        await page.getByTestId('checkbox-single').uncheck();
        await expect(
            page.getByTestId('checkbox-single')
        ).not.toBeChecked();
    })


    test('Test Case 3: Multiple Checkbox', async({page}) => {
        await page.locator('#multichk1').check();
        await expect(
            page.locator('#multichk1')
        ).toBeChecked();

        // If unchecked then only check
        const checkboxTwo = page.locator('#multichk2');
        const isChecked =  await checkboxTwo.isChecked();
        if (!isChecked){
            await checkboxTwo.check();
        }
        await expect(
            checkboxTwo
        ).toBeChecked();

        // Check if below checkboxes are unchecked
        await expect(
            page.locator('#multichk3')
        ).not.toBeChecked();

        await expect(
            page.locator('#multichk4')
        ).not.toBeChecked();
    })

    test('Test Case 4: Check if Checkbox is disabled or enabled', async({page}) => {
        // Disabled
        await expect(
            page.locator('#chk3')
        ).toBeDisabled();

        // Enabled
        await expect(
            page.locator('#chk2')
        ).toBeEnabled();
    })
})