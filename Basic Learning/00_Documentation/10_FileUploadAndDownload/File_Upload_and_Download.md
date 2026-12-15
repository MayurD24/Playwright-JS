# 20. File Upload & Download in Playwright

## 1. Overview

Playwright supports uploading and downloading files through locator and Page APIs.

- **File upload:** Select a file through an HTML file input.
- **File download:** Wait for a download event, trigger the download, and optionally save the file.

## 2. File Upload

### 2.1 Using `setInputFiles()`

Use `setInputFiles()` on an `<input type="file">` element.

```js
await page.locator('input[type="file"]').setInputFiles('uploads/sample.pdf');
```

You can also use an ID or another locator:

```js
await page.locator('#file-upload').setInputFiles('uploads/sample.pdf');
```

### 2.2 Upload Multiple Files

Pass an array of file paths:

```js
await page.locator('#file-upload').setInputFiles([
    'uploads/file1.pdf',
    'uploads/file2.png'
]);
```

### 2.3 Clear Selected Files

Pass an empty array to clear the file input:

```js
await page.locator('#file-upload').setInputFiles([]);
```

### 2.4 Complete Upload Example

```js
test('Upload File', async ({ page }) => {
    await page.goto('https://example.com/upload');

    await page.locator('#file-upload').setInputFiles('uploads/sample.pdf');

    await expect(page.locator('#file-upload')).toHaveValue(/sample\.pdf/);
});
```

**Note:** The example path is relative to the test's working directory. Use a correct path for your project.

## 3. Upload When the File Chooser Is Triggered by a Button

Some websites hide the file input and open the file chooser after a button click. Use `page.waitForEvent('filechooser')`.

```js
test('Upload Using File Chooser', async ({ page }) => {
    await page.goto('https://example.com/upload');

    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Choose file' }).click();

    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles('uploads/sample.pdf');
});
```

Start waiting for the `filechooser` event before clicking the button.

## 4. File Download

Use `page.waitForEvent('download')` to wait for a download started by an action.

### Syntax

```js
const downloadPromise = page.waitForEvent('download');
await page.locator('download-selector').click();
const download = await downloadPromise;
```

### Complete Example

```js
test('Download File', async ({ page }) => {
    await page.goto('https://example.com/download');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download file' }).click();

    const download = await downloadPromise;

    console.log('Downloaded file:', download.suggestedFilename());
});
```

## 5. Save a Downloaded File to a Specific Location

Use `download.saveAs()` to save the downloaded file to a chosen path.

```js
test('Download and Save File', async ({ page }) => {
    await page.goto('https://example.com/download');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download file' }).click();

    const download = await downloadPromise;

    await download.saveAs('downloads/sample.pdf');
});
```

Make sure the destination folder exists before saving.

## 6. Useful Download Methods

| Method | Purpose |
|---|---|
| `download.suggestedFilename()` | Gets the suggested file name |
| `download.path()` | Gets the temporary file path after the download completes |
| `download.saveAs(path)` | Saves the download to a specified path |
| `download.failure()` | Returns the download failure reason, or `null` if successful |
| `download.cancel()` | Cancels the download |

## 7. Important Points

- `setInputFiles()` is the simplest way to upload files.
- `setInputFiles()` works with an actual file input, even if it is hidden.
- Use `page.waitForEvent('filechooser')` when you need to handle a file chooser opened by an action.
- Use `page.waitForEvent('download')` before clicking the download link or button.
- `download.suggestedFilename()` returns the suggested name; it does not save the file.
- Use `download.saveAs()` when you want to save the file to a known location.
- Configure the browser context with `acceptDownloads: true` if needed. Playwright Test's standard browser contexts accept downloads by default.

## 8. Quick Reference

| Requirement | Playwright API |
|---|---|
| Upload one file | `locator.setInputFiles('path')` |
| Upload multiple files | `locator.setInputFiles(['path1', 'path2'])` |
| Clear file input | `locator.setInputFiles([])` |
| Wait for file chooser | `page.waitForEvent('filechooser')` |
| Set files through chooser | `fileChooser.setFiles('path')` |
| Wait for download | `page.waitForEvent('download')` |
| Get suggested filename | `download.suggestedFilename()` |
| Save downloaded file | `download.saveAs('path')` |

## 9. Recommendation

Use `setInputFiles()` for straightforward uploads. Use the `filechooser` event when the website opens the file chooser through a button. For downloads, always wait for the `download` event before triggering the download action.

Official documentation:
- File upload: https://playwright.dev/docs/input#upload-files
- File downloads: https://playwright.dev/docs/downloads
