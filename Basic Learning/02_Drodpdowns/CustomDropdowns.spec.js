import {test, expect} from "@playwright/test";

// Custom Dropdowns =>
// - A custom dropdown is not a native <select>, so do not use selectOption()
// - Custom dropdown → Click to open, then click the option
// - Searchable dropdown → Fill the search field, then select a result
// - Dependent dropdown → Select the parent and wait for the child options to update
// - Multi-select dropdown → Can select multiple options
// - For Verification use .toHaveText(), can't use .toHaveValue() for custom dropdown.

test.beforeEach(async ({page}) => {
    await page.goto('https://www.playwrightautomation.com/paractice');
    //Open Dropdowns menu
    await page.getByRole('button', {name: 'Dropdowns'}).click();
})

// .describe() => Groups the multiple tests.
test.describe('Handle Custom Dropdown', async() => {

    test('Test 1 - Custom Dropdown', async({page}) => {
        await page.locator('#bd-job-title').click();
        await page.getByText('Automation Tester').click();
        await expect(
            page.locator('div.bd-select-trigger .bd-select-text')
        ).toHaveText('Automation Tester')
    })

    test('Test 2 - Searchable & Multi-select Dropdown', async({page}) => {
        // First option
        await page.getByTestId('searchable-dropdown-input').fill('JavaScript');
        await page.locator('//li[normalize-space(.) = "JavaScript"]').click();
        await expect(
            page.locator('[data-testid="searchable-dropdown"] span[data-skill="JavaScript"]')
        ).toBeVisible();

        // Second Option
        await page.getByTestId('searchable-dropdown-input').fill('Playwright');
        await page.locator('//li[normalize-space(.) = "Playwright"]').click();
        await expect(
            page.locator('[data-testid="searchable-dropdown"] span[data-skill="Playwright"]')
        ).toBeVisible();
    })

    test('Test 3 - Auto Suggestive Dropdown', async({page}) => {
        await page.locator('#as-wrapper').click();
        await page.locator('#as-wrapper input').fill('smart');

        // Check options are visible
        await expect(
            page.locator('#as-results')
        ).toBeVisible();

        // Validate that all results have smart in it
        const options = await page.locator('#as-results').allInnerTexts();
        const allMatch = options.every(
            option => option.toLowerCase().includes('smart')
        );
        expect(allMatch).toBeTruthy();

        // Select Option & Check if its selected
        await page.locator('//li[normalize-space(.)="Smart Phone"]').click();
        const value = await page.locator('#as-wrapper input').inputValue();
        await expect(value).toBe('Smart Phone');
    })

    test('Test 4 - Dependent Dropdown: Country -> State -> City', async({page}) => {
        // First Dropdown -> Country
        await page.locator('#dep-country').selectOption({label: 'India'});
        await expect(
            page.locator('#dep-country')
        ).toHaveValue('india');

        // Second Dropdown -> State
        await page.locator('#dep-state').selectOption({label: 'Maharashtra'});
        await expect(
            page.locator('#dep-state')
        ).toHaveValue('maharashtra');

        // Third Dropdown -> City
        await page.locator('#dep-city').selectOption('mumbai');
        await expect(
            page.locator('#dep-city')
        ).toHaveValue('mumbai');
    })
})