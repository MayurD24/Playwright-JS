import {test, expect} from "@playwright/test";

// Mouse Action =>
// - `page.mouse` uses coordinates, not selectors.
// - Coordinates are relative to the viewport, not the full document.
// - Coordinate-based actions can be unreliable if the page layout changes.
// - Prefer locator actions when an element can be identified.
// - Use `mouse.down()` and `mouse.up()` for actions requiring separate press and release steps.

test.beforeEach('Navigate to the Mouse Actions', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-interactions').click();
    await page.getByTestId('pp-side-nav-mouse-actions').click();
    await expect(
        page.locator('#section-mouse h2')
    ).toContainText('Mouse Actions');
})

test.describe('Mouse Actions Test Cases', async() => {

    test('Test Case 1: Hover to button and check the menu options', async({page}) => {
        await page.hover('#btn-hover');
        const dropdownOptions = await page.locator('#hover-dropdown a').all();

        // Verify options are visible or not
        for(const option of dropdownOptions){
            await expect(option).toBeVisible();
        }
    })

    test('Test Case 2: Right Click then click Edit submenu', async({page}) => {
        await page.locator('#btn-context-target').click({button: 'right'});

        // Validate Edit submenu is visible after right click
        const editSubmenuBtn = await page.getByTestId('context-menu-edit');
        await expect(editSubmenuBtn).toBeVisible();

        // Click Edit submenu button
        await editSubmenuBtn.click();
    })

    test('Test Case 3: Double click', async({page}) => {
        await page.getByTestId('btn-dblclick-copy').dblclick();

        // Validate Double click copies text to the next input box
        await expect(
            page.getByTestId('dblclick-target')
        ).toHaveValue('Hello Automation!');
    })

    test('Test Case 4: Drag and Drop - .dragTo()', async({page}) => {
        // Using .dragTo()
        // Drag Rome to Italy
        await page.locator('#drag-rome')
            .dragTo(
                page.locator('#drop-italy')
            );

        // Validate Rome is dragged to Italy
        await expect(
            page.locator('#drop-italy')
        ).toHaveText('ITALY ✓ Rome')
    })

    test('Test Case 5: Drag and Drop - .down() -> .move() -> .up()', async({page}) => {
        const source = page.locator('#drag-paris');
        const target = page.locator('#drop-france');

        await source.scrollIntoViewIfNeeded();
        await target.scrollIntoViewIfNeeded();

        // Bounding box to move
        const sourceBox = await source.boundingBox();
        const targetBox = await target.boundingBox();

        // Move to the Source Element Box
        await page.mouse.move(
            sourceBox.x + sourceBox.width / 2,
            sourceBox.y + sourceBox.height / 2
        )

        // Hold Source element Clicked
        await page.mouse.down();

        // Move to the Target Element Box
        await page.mouse.move(
            targetBox.x + targetBox.width / 2,
            targetBox.y + targetBox.height / 2,
            { steps: 5 }
        )

        // Release the Source Element on the Target Element
        await page.mouse.up();

        // Validate is Drag & Drop operation is successful
        await expect(target).toHaveText('FRANCE ✓ Paris')
    })


    test('Test Case 6: Other Actions - co-ordinate click & scroll, unreliable', async({page}) => {
        // scroll
        await page.mouse.wheel(0, 500)  // Vertical down scroll
        await page.mouse.wheel(0, -300) // Vertical down scroll
        await page.mouse.wheel(200, 0)  // Horizontal right scroll
        await page.mouse.wheel(-200, 0) // Horizontal left scroll

        // click at particular co-ordinate in viewport
        const element = page.getByTestId('btn-dblclick-copy');
        await element.scrollIntoViewIfNeeded();

        const elementBox = await element.boundingBox();
        await page.mouse.dblclick(
                elementBox.x + elementBox.width / 2,
                elementBox.y + elementBox.height / 2
        );

        // Validate double click operation
        await expect(
            page.getByTestId('dblclick-target')
        ).toHaveValue('Hello Automation!');
    })
})