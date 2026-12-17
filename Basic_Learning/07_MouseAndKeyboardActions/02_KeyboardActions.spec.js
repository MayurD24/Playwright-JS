import {test, expect} from "@playwright/test";

// Keyboard Actions =>
// - `page.keyboard.type(text)` -> Types text character by character
// - `page.keyboard.insertText(text)` -> Inserts text without individual key events
// - `page.keyboard.press(key)` -> Presses and releases a key
// - `page.keyboard.down(key)` -> Holds a key down
// - `page.keyboard.up(key)` -> Releases a key
// - `locator.focus()` -> To get focus on element
// - `locator.pressSequentially(text)` -> Inserts text without individual key events on locator

test.beforeEach('Navigate to the Keyboard Actions', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-interactions').click();
    await page.getByTestId('pp-side-nav-keyboard-actions').click();
    await expect(
        page.locator('#section-keyboard h2')
    ).toContainText('Keyboard Actions');
})

test.describe('Test Cases: Keyboard Actions', async() => {

    test('Test Case 1: Focus & Key Actions', async({page}) => {
        // Focus the Department selector
        const deptSelector = await page.locator('#keyboard-department-selector');
        await deptSelector.scrollIntoViewIfNeeded();
        await deptSelector.focus()

        // Go to the 3rd option
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowDown');
        // Return to the 2nd option
        await page.keyboard.press('ArrowUp');
        // Select the 2nd option
        await page.keyboard.press('Enter');

        // Validate if 2nd option is selected by validating its text
        await expect(
            page.locator('#keyboard-selected-department')
        ).toHaveText('Automation');
    })

    test('Test Case 2: Input Text using .pressSequentially()', async({page}) => {
        const input = await page.locator('#keyboard-secret-input');

        // Input individual characters - .pressSequentially()
        await input.pressSequentially('PLAYWRIGHT');
        await expect(input).toHaveValue('PLAYWRIGHT');
    })

    test('Test Case 3: Input Text using .keyboard.type()', async({page}) => {
        const input = await page.locator('#keyboard-secret-input');

        // Input individual characters - .keyboard.type()
        await input.focus();
        await page.keyboard.type('PLAYWRIGHT');
        await expect(input).toHaveValue('PLAYWRIGHT');
    })

    test('Test Case 4: Input Text using ..keyboard.insertText() & .fill()', async({page}) => {
        const input = await page.locator('#keyboard-secret-input');

        // Input text as whole - .keyboard.insertText()
        await input.focus();
        await page.keyboard.insertText('PLAYWRIGHT');
        await expect(input).toHaveValue('PLAYWRIGHT');

        // Clear field & input text as whole - .fill()
        await input.fill('PLAYWRIGHT');
        await expect(input).toHaveValue('PLAYWRIGHT');
    })

    test('Test Case 5: Copy & Paste', async({page}) => {
        const source = await page.locator('#keyboard-copy-source');
        const target = await page.locator('#keyboard-copy-destination');

        // Copy from source
        await source.focus();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Control+C');

        // Paste to target
        await target.focus();
        await page.keyboard.press('Control+V');
        await expect(target).toHaveValue('Automation Testing is Awesome');
    })
})