import {test, expect} from "@playwright/test";
import fs from 'node:fs/promises'; // Required to read csv files

// File Download =>
// - Use `page.waitForEvent('download')` before clicking the download link or button.
// - `download.suggestedFilename()` returns the suggested name; it does not save the file.
// - Use `download.saveAs()` when you want to save the file to a known location.
// - To read specific files, specific libraries are required.

test.beforeEach('Navigate to the File Downloads', async({page}) => {
    await page.goto('https://www.playwrightautomation.com/practice');
    await page.getByTestId('pp-nav-module-file-handling').click();
    await page.getByTestId('pp-side-nav-upload-downloads').click();
    await expect(
        page.locator('#section-upload-downloads h3').first()
    ).toHaveText('Downloads');
})

test.describe('Test Cases for file Download', async() => {

    test('Test Case 1: Download a File', async({page}) => {
        // Register an event
        const downloadPromise = page.waitForEvent('download');
        // Action to download
        await page.locator('#btn-download-csv').click();

        const fileDownload = await downloadPromise;

        // Check file download is not failed
        expect(await fileDownload.failure()).toBeNull();

        // Save file
        console.log('File Downloaded: ' + fileDownload.suggestedFilename());
        // Get File's Temporary storage path
        console.log('Temporary path of file: ' + await fileDownload.path());

        const path = 'Framework/downloads/Test_Download.csv';
        await fileDownload.saveAs(path);

        // Read File or check content
        const content = await fs.readFile(path, 'utf-8');
        expect(content).toContain('Playwright Automation');
        expect(content).toContain('Selenium Automation');
        expect(content).toContain('API Automation');

        // Delete Downloaded file from Temporary storage
        await fileDownload.delete();

        // Delete the Downloaded file from Saved Path
        await fs.unlink(path);
    })
})