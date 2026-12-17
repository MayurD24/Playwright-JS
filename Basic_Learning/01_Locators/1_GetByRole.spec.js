import {test, expect} from "@playwright/test";

// getByRole() =>
// - Buttons
// - Links
// - Headings (h1, h2, h3, etc.)
// - Textboxes
// - Checkboxes
// - Radio buttons
// - Dropdowns (comboboxes)
// - Lists
// - List items
// - Tables
// - Images
// - Other elements with accessible roles

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
});

test.only('Fill Form: getByRole()', async({page}) => {
    // Navigate to Form
    await page.getByRole('link', {name: 'Form'}).first().click();
    // Validate form heading
    await expect(
        page.getByRole('heading', {level : 1})
    ).toHaveText('Input form validations Demo');

        // Fill form
    await page.getByRole('textbox', {name: 'First Name'}).fill('Sachin');
    await page.getByRole('textbox', {name: 'Middle Name'}).fill('Ankit');
    await page.getByRole('textbox', {name: 'Last Name'}).fill('Pande');
    await page.getByRole('textbox', {name: 'Email'}).fill('sachin.pande@gmail.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('sachin@123');
    await page.getByRole('textbox', {name: 'Address'}).fill('Thite vasti, colony 2, Thite Nagar, Kharadi');
    await page.getByRole('textbox', {name: 'City'}).fill('Pune');
    await page.getByRole('textbox', {name: 'State'}).fill('Maharashtra');
    await page.getByRole('spinbutton', {name: 'Pin Code'}).fill('411014');
    await page.getByRole('button', {name: 'Submit'}).click();

    // Validate form submission
    await expect(
        page.locator('#message')
    ).toHaveText('Form submitted successfully');
})