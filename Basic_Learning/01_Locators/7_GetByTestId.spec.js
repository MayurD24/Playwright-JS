import {test, expect} from "@playwright/test";

// Best Use Cases =>
// - Elements without a useful accessible name
// - Complex widgets that are difficult to identify semantically
// - Stable hooks for important application components
// - Repeated cards or rows where each item has a unique test ID
// - Elements whose visible wording changes frequently but whose test identity should remain stable

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
})

test.only('Fill form: getByTestId()', async({page}) => {
    await page.getByRole('link', {name: 'Form'}).first().click();
    // Validate form heading
    await expect(
        page.getByText('Input form validations Demo', {exact : true})
    ).toBeVisible();

    // Fill form
    await page.getByTestId('form-firstname').fill('Sachin');
    await page.getByTestId('form-middlename').fill('Ankit');
    await page.getByTestId('form-lastname').fill('Pande');
    await page.getByTestId('form-email').fill('sachin.pande@gmail.com');
    await page.getByTestId('form-password').fill('sachin@123');
    await page.getByTestId('form-address').fill('Thite vasti, colony 2, Thite Nagar, Kharadi');
    await page.getByTestId('form-city').fill('Pune');
    await page.getByTestId('form-states').fill('Maharashtra');
    await page.getByTestId('form-pincode').fill('411014');
    await page.getByTestId('form-submit-btn').click();

    // Validate form submission
    await expect(
        page.getByTestId('form-message')
    ).toHaveText('Form submitted successfully');
})