import {test, expect} from "@playwright/test";

// Alerts and Dialogs =>
// - JavaScript browser dialogs are messages displayed by the browser, rather than normal HTML elements.
// - Playwright handles three common dialog types:
//      Alert – Displays a message with an OK button - dialog.accept().
//      Confirm – Displays a message with OK and Cancel buttons - dialog.accept() or dialog.dismiss().
//      Prompt – Displays a message with a text input, OK and Cancel buttons - dialog.accept('text') / dialog.dismiss().
//      Playwright handles these dialogs through the dialog event - page.on('dialog', async dialog => {}).
// page.on => Can handle multiple dialogs.
// page.once => handles only one dialog.

test.beforeEach('Navigate to the Dialog action', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-interactions').click();
})

test.describe('Alerts and Dialogs Tests', async() => {

    test('Test Case 1: Handle Simple Alert', async({page}) => {
        // Register Listener
        page.on('dialog', async dialog => {
            console.log('Dialog type:', dialog.type());
            console.log('Alert message:', dialog.message());

            await dialog.accept();
        })
        // Action to trigger Alert
        await page.locator('button#btn-alert').click();
    })

    test('Test Case 2: Handle Confirmation Alert - accept()', async({page}) => {
        // Register Listener
        page.on('dialog', async dialog => {
            console.log('Dialog type:', dialog.type());
            console.log('Alert message:', dialog.message());

            await dialog.accept();
        })
        // Action to trigger Alert
        await page.locator('button#btn-confirm').click();
    })

    test('Test Case 3: Handle Confirmation Alert - dismiss()', async({page}) => {
        // Register Listener
        page.on('dialog', async dialog => {
            console.log('Dialog type:', dialog.type());
            console.log('Alert message:', dialog.message());

            await dialog.dismiss();
        })
        // Action to trigger Alert
        await page.locator('button#btn-confirm').click();
    })

    test('Test Case 4: Handle Prompt Alert - accept("input")', async({page}) => {
        // Register Listener
        page.on('dialog', async dialog => {
            console.log('Dialog type:', dialog.type());
            console.log('Alert message:', dialog.message());
            console.log('Default Prompt Value: ' + dialog.defaultValue());

            await dialog.accept('Sachin');
        })
        // Action to trigger Alert
        await page.locator('button#btn-prompt').click();
    })

    test('Test Case 5: Handle Prompt Alert - dismiss()', async({page}) => {
        // Register Listener
        page.once('dialog', async dialog => {
            console.log('Dialog type:', dialog.type());
            console.log('Alert message:', dialog.message());
            console.log('Default Prompt Value: ' + dialog.defaultValue());

            await dialog.dismiss();
        })
        // Action to trigger Alert
        await page.locator('button#btn-prompt').click();
    })
})