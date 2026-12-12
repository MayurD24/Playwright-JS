import {test, expect} from "@playwright/test";

// Best Use Cases =>
// - Page headings and subheadings
// - Paragraphs and informational content
// - Success and error messages
// - Confirmation messages
// - Menu items and visible labels
// - Text in cards, panels, or lists
// - Verifying that expected content appears

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
})

test.only('Fill form: getByText()', async({page}) => {
    await page.getByRole('link', {name: 'Form'}).first().click();
    // Validate form heading
    await expect(
        page.getByText('Input form validations Demo', {exact : true})
    ).toBeVisible();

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
        page.getByText('Form submitted successfully')
    ).toBeVisible();
})