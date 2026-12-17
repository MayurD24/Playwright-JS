import {test, expect} from "@playwright/test";

// Native/Select Dropdowns =>
// - For a native HTML <select>, Playwright provides the selectOption() method.
// - For Verification use .toHaveValue(), .toHaveText()

test.beforeEach(async ({page}) => {
    await page.goto('https://www.playwrightautomation.com/paractice');
    //Open Dropdowns menu
    await page.getByRole('button', {name: 'Dropdowns'}).click();
})

// .describe() => Groups the multiple tests.
test.describe('Handle Native (Select) Dropdown', async() => {

    test('Select Country by Value', async({page}) => {
        await page.locator('#country').selectOption('united-states');
        await expect(
            page.locator('#country')
        ).toHaveValue('united-states')
    })

    test('Select Animal by Text', async({page}) => {
        await page.locator('select#sorted-list').selectOption({label: 'Dog'});
        await expect(
            page.locator('select#sorted-list option[value="dog"]')
        ).toHaveText('Dog');
    })
})