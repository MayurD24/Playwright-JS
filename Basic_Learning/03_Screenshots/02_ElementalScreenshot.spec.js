import {test, expect} from "@playwright/test";

// Element Screenshot =>
// Captures only a particular element.
// Use this for a button, form, table, card, image, or any other specific element.
// Uses locator.screenshot({path: '/path.png'}) method.
// Can't use {fullPage: true} here.
// path specifies where the image is saved.
// PNG is the default screenshot format when the file extension is .png.

test.beforeEach('Fill Form to play for Screenshots',async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');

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
})

test.describe('Element Screenshot Test Cases', async() => {

    test('Test Case 1: Element Screenshot', async({page}) => {
        const email = await page.getByPlaceholder('Enter your email address');
        await email.screenshot({
            path: 'Framework/screenshots/emailElement.png'
        })
    })

    test('Test Case 2: Element Screenshot with options', async({page}) => {
        const submitButton = await page.getByRole('button', {name: 'Submit'});
        await submitButton.screenshot({
            path: 'Framework/screenshots/elementScreenshotOptions.png',  // Place to save screenshot
            animations: 'disabled', // Allow or Disable animations of UI
            type: 'jpeg',           // Type of screenshot, default type is .png
            quality: 100,           // Quality of image, only when type is .jpej. 0 to 100 limit.
            omitBackground: false,  // Makes Background of screenshot transparent
            timeout: 3000           // Timeout to capture the screenshot
        })
    })

    test('Test Case 3: Verify Element Screenshot', async({page}) => {
        const email = await page.getByPlaceholder('Enter your email address');
        await expect(email).toHaveScreenshot('elementScreenshot.png');
    })
})