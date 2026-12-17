import {test, expect} from "@playwright/test";

// page.frame() =>
// returns a Frame object.
// Identify a frame by its name or URL - page.frame({name: ''}) or page.frame({url: ''})

test.beforeEach('Navigate to Iframe', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-frames').click();
})

test.describe('Iframe Tests: .frame()', async() => {

    test('Test Case 1: Frame Object - using name', async ({page}) => {
        const flightFrame = page.frame({
            name: 'flight-status'
        });
        const flightStatus = flightFrame.locator('//p[normalize-space(.)="✈ Flight Status"]');
        await expect(flightStatus).toBeVisible();
    })
})