import {test, expect} from "@playwright/test";

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
});

// getByLabel() =>
// - Email fields
// - Password fields
// - Checkboxes
// - Radio buttons
// - Textareas
// - Other labelled form controls

test.only('Fill Form: getByLabel()', async({page}) => {
    // Navigate to Form
    await page.getByRole('link', {name: 'Form'}).first().click();
    // Validate form heading
    await expect(
        page.getByRole('heading', {level : 1})
    ).toHaveText('Input form validations Demo');

        // Fill form
    await page.getByLabel('First Name').fill('Sachin');
    await page.getByLabel('Middle Name').fill('Ankit');
    await page.getByLabel('Last Name').fill('Pande');
    await page.getByLabel('Email').fill('sachin.pande@gmail.com');
    await page.getByLabel('Password').fill('sachin@123');
    await page.getByLabel('Address').fill('Thite vasti, colony 2, Thite Nagar, Kharadi');
    await page.getByLabel('City').fill('Pune');
    await page.getByLabel('State').fill('Maharashtra');
    await page.getByLabel('Pin Code').fill('411014');
    await page.getByRole('button', {name: 'Submit'}).click();

    // Validate form submission
    await expect(
        page.locator('#message')
    ).toHaveText('Form submitted successfully');
})