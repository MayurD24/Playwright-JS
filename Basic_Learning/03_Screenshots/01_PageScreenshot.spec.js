import {test, expect} from "@playwright/test";

// Page Screenshot =>
// Uses page.screenshot({path: '/path.png'}) method.
// path specifies where the image is saved.
// PNG is the default screenshot format when the file extension is .png.

test.beforeEach('Fill Form to play around for Screenshots',async ({page}) => {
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

test.describe('Page Screenshot Test Cases', async() => {

    test('Test Case 1: Viewport Screenshot', async({page}) => {
        await page.screenshot({
                path: 'Framework/screenshots/viewport.png'
            })
    })

    test('Test Case 2: Full Page Screenshot', async({page}) => {
        await page.screenshot({
            path: 'Framework/screenshots/fullpage.png',
            fullPage: true
        })
    })

    test('Test Case 3: Viewport Screenshot with masking email field', async({page}) => {
        await page.screenshot({
            path: 'Framework/screenshots/maskEmail.png',
            mask: [page.locator('input#email')]
        })
    })

    test('Test Case 4: Verify that screenshot is captured', async({page}) => {
        // Asserting Screenshot
        await expect(page).toHaveScreenshot('verifyScreenshot.png')
    })

    test('Test Case 5: Different Screenshot options', async({page}) => {
        await page.screenshot({
            path: 'Framework/screenshots/screenshotOptions.png', // Place to save screenshot
            fullPage: true,                                      // Full page screenshot
            mask: [page.locator('input#email')],      // Masks sensitive data element
            animations: 'disabled',                              // Allow or Disable animations of UI
            type: 'jpeg',                                        // Type of screenshot, default type is .png
            quality: 90,                                         // Quality of image, only when type is .jpej. 0 to 100 limit.
            omitBackground: true,                                // Makes Background of screenshot transparent
            timeout: 5000                                        // Timeout to capture the screenshot
        })
    })

})

