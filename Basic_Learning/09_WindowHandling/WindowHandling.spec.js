import {test, expect} from "@playwright/test";

// Window Handling =>
// - `page.waitForEvent('popup')`: waits for a popup opened by the current page.
// - `context.waitForEvent('page')`: waits for a new page in the browser context.
// - Always set up the event wait **before** the click or action that opens the page.
// - A new tab or popup is represented by a `Page` object.
// - Use `context.pages()` to get the currently open pages.
// - Use `page.close()` to close a page when required.

test.beforeEach('Navigate to the Browser Context, tabs and Windows', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.locator('#section-browser-tabwindow').click();
    await expect(
        page.locator('#section-browser-tabwindow h2')
    ).toContainText('New Tab vs New Window');
})

test.describe('Test Cases for New Tab and New Window', async() => {

    test('Test Case 1: Validate a new Tab', async({page, context}) => {
        // Register a Listener for New tab
        const newTabPromise = context.waitForEvent('page');
        // Action that opens New Tab
        await page.locator('#btn-open-pw-tab').click();
        // Save promise of New Tab as New Page
        const newTab = await newTabPromise;
        await expect(newTab).toHaveURL(/playwright.dev/);

        // Bring original page to front
        await page.bringToFront();
        await expect(
            page.locator('div#browser-event-log p')
        ).toHaveText('Opened Playwright Documentation Tab');

        // Close the tab
        await newTab.close();
    })

    test('Test Case 2: Validate Multiple new Tabs', async({page, context}) => {
        // Save existing tabs length
        const existingPages = context.pages().length;

        // Action that opens 3 New Tabs
        await page.locator('#browser-multi-tabs-btn').click();

        // Wait until all new 3 tabs are opened
        await expect.poll(() =>
            context.pages().length
        ).toBe(existingPages + 3);

        const newTabs = context.pages().slice(existingPages);

        // Validate URL
        await expect(newTabs[0]).toHaveURL(/selenium.dev/);
        await expect(newTabs[1]).toHaveURL(/webdriver.io/);
        await expect(newTabs[2]).toHaveURL(/cypress.io/);

        // Bring original page to front
        await page.bringToFront();
        await expect(
            page.locator('#browser-multi-tabs-status')
        ).toHaveText('3');

        // Close all new tabs
        for(const tab of newTabs){
            await tab.close();
        }
    })

    test('Test Case 3: Validate a new External Window', async({page, context}) => {
        // Register a Listener for New Window
        const newWindowPromise = page.waitForEvent('popup');
        // Action that opens New Window
        await page.locator('#btn-open-mw-window').click();
        // Save promise of New Window as New Page
        const newWindow = await newWindowPromise;
        await expect(newWindow).toHaveURL(/mobilewright.dev/);

        // Bring original page to front
        await page.bringToFront();
        await expect(
            page.locator('div#browser-event-log p')
        ).toHaveText('Opened Mobilewright Window');

        // Close the Window
        await newWindow.close();
    })

    test('Test Case 4: validate Multiple External Windows', async({page, context}) => {
        // Current windows length
        const existingWindows = context.pages().length;

        // Action
        await page.locator('#browser-multi-windows-btn').click();

        // Wait for windows
        await expect.poll(() =>
                context.pages().length
        ).toBe(existingWindows + 3);

        // store new windows
        const newWindows = await context.pages().slice(existingWindows);

        // Validate url as windows are not opening in a fixed sequence
        const actualUrls = newWindows.map(window => window.url());

        expect(actualUrls).toEqual(
            expect.arrayContaining([
                    expect.stringContaining('visualstudio'),
                    expect.stringContaining('jetbrains'),
                    expect.stringContaining('jetbrains'),
                ])
        );

        // Bring original page to front
        await page.bringToFront();
        await expect(
            page.locator('#browser-multi-windows-status')
        ).toHaveText('3');

        // close new windows
        for(const window of newWindows){
            await window.close();
        }
    })
})