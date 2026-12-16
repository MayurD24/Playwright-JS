import {test, expect} from "@playwright/test";

// Important Points =>
// - `setInputFiles()` is the simplest way to upload files.
// - `setInputFiles()` works with an actual file input, even if it is hidden.
// - Use `page.waitForEvent('filechooser')` and then .setFiles(), when you need to handle a file chooser opened by an action.

test.beforeEach('Navigate to the Browser Context, tabs and Windows', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-file-handling').click();
    await expect(
        page.locator('#section-upload h3').first()
    ).toHaveText('Standard File Inputs');
})

test.describe('Test Cases for Upload file with type=input', async() => {

    test('Test Case 1: Upload Single file', async({page}) => {
        await page.locator('#upload-single').setInputFiles('Framework/uploads/Test_Upload.pdf');
        await expect(
            page.locator('#upload-single-status')
        ).toHaveText('✓ File Uploaded Successfully');
    })

    test('Test Case 2: Upload Multiple files', async({page}) => {
        await page.locator('#upload-multiple').setInputFiles([
            'Framework/uploads/Test_Upload.pdf',
            'Framework/uploads/Test_Upload1.pdf'
        ]);
        await expect(
            page.locator('#upload-multiple-status')
        ).toHaveText('✓ 2 Files Uploaded Successfully');
    })
})

test.describe('Test Cases for Upload file with type=button', async() => {

    test('Test Case 1: Upload Single file', async({page}) => {
        // Register the event
        const uploadPromise = page.waitForEvent('filechooser');
        // Action element
        await page.locator('#btn-upload-resume').click();

        const upload = await uploadPromise;
        await upload.setFiles('Framework/uploads/Test_Upload.pdf');

        await expect(
            page.locator('#upload-hidden-status')
        ).toHaveText('✓ Resume Uploaded Successfully');
    })

    test('Test Case 2: Upload Multiple files', async({page}) => {
        // Register the event
        const uploadPromise = page.waitForEvent('filechooser');
        // Action element
        await page.locator('#btn-browse-files').click();

        const upload = await uploadPromise;
        await upload.setFiles([
            'Framework/uploads/Test_Upload.pdf',
            'Framework/uploads/Test_Upload1.pdf'
        ]);

        await expect(
            page.locator('#filechooser-status')
        ).toHaveText('✓ 2 Files Selected Successfully');
    })
})
