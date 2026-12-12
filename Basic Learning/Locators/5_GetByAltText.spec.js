import {test, expect} from "@playwright/test";

// Best Use Cases =>
// - Company and application logos
// - Product images
// - Profile pictures
// - Informative images with meaningful alternative text
// - Image-based controls that expose suitable alternative text
// - Verifying that an important image is present and has the expected description

test.beforeEach(async ({page}) => {
    await page.goto('https://testing.qaautomationlabs.com/');
})

test.only('Validate Website Logo Image: getByAltText()', async({page}) => {
    // Validate the website image
    await expect(
        page.getByAltText('QA Automation Labs', {exact: true})
    ).toHaveAttribute('src', 'dist/img/logo.png');
})