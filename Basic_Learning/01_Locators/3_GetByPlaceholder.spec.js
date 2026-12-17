import {test, expect} from "@playwright/test";

// Best Use Cases ->
// - Search fields
// - First-name and last-name inputs
// - Email fields
// - Password fields when a placeholder is provided
// - Phone-number and address fields
// - Textareas with a useful placeholder
// - Other form controls whose placeholder is the clearest available identifier

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
})

test.only('Fill form: getByPlaceholder()', async({page}) => {
    await page.getByRole('link', {name: 'Form'}).first().click();
    // Validate form heading
    await expect(
        page.getByRole('heading', {level : 1})
    ).toHaveText('Input form validations Demo');

        // Fill form
    await page.getByPlaceholder('Enter your first name').fill('Sachin');
    await page.getByPlaceholder('Enter your middle name').fill('Ankit');
    await page.getByPlaceholder('Enter your last name').fill('Pande');
    await page.getByPlaceholder('Enter your email address').fill('sachin.pande@gmail.com');
    await page.getByPlaceholder('Enter your password (min 6 characters)', {exact: true}).fill('sachin@123');
    await page.getByPlaceholder('Enter your address').fill('Thite vasti, colony 2, Thite Nagar, Kharadi');
    await page.getByPlaceholder('Enter your city').fill('Pune');
    await page.getByPlaceholder('Enter your state').fill('Maharashtra');
    await page.getByPlaceholder('Enter your pin code').fill('411014');
    await page.getByRole('button', {name: 'Submit'}).click();

    // Validate form submission
    await expect(
        page.locator('#message')
    ).toHaveText('Form submitted successfully');
})
