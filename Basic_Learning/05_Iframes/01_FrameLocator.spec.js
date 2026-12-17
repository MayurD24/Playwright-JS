import {test, expect} from "@playwright/test";

// page.frameLocator() =>
// - Elements inside an iframe cannot normally be located directly with `page.locator()`.
// - Use `page.frameLocator()` to locate elements inside an iframe.
// - The selector passed to `frameLocator()` identifies the iframe element.
// - `frameLocator()` resolves the frame when a locator action is performed, which is useful for dynamic frames.
// - `page.frames()` - Gives all iframes - includes the main frame and child frames
// - For nested iframes, chain `frameLocator()` calls.

test.beforeEach('Navigate to Iframe', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-frames').click();
})

test.describe('Iframe Tests: .frameLocator()', async() => {

    test('Test Case 1: Interact with Iframe', async({page}) => {
        const flightFrame = page.frameLocator('iframe#frame-flight-status');
        const flightStatus =  flightFrame.locator('//p[normalize-space(.)="✈ Flight Status"]');
        await expect(flightStatus).toBeVisible();
    })

    test('Test Case 2: Count all Iframe', async({page}) => {
        const frames = page.frames();
        console.log('Total frames on Page: ' + frames.length);

        for(const frame of frames){
            console.log('Frame name: ' + frame.name());
            console.log('Frame url: ' + frame.url());
        }
    })

    test('Test Case 3: Nested Iframes and Switch to Parent frame', async({page}) => {
        // Parent Iframe
        const feedbackFrame = page.frameLocator('iframe#frame-feedback');
        await feedbackFrame.getByLabel('Full Name').fill('Ganesh Pandey');
        await feedbackFrame.getByLabel('Email').fill('ganesh.pandey@gmail.com');

        // Child Iframe
        const travelPreferenceFrame = feedbackFrame.frameLocator('iframe#frame-travel-prefs');
        await travelPreferenceFrame.locator('input#travel-business').check();
        await expect(
            travelPreferenceFrame.locator('input#travel-business')
        ).toBeChecked();

        // Switch to Parent Frame
        const mainFrame =  page.mainFrame();
        await expect(
            mainFrame.locator('//span[normalize-space(.)="Practice Playground" and @class="pw-tag-system"]')
        ).toBeVisible();
    })
})