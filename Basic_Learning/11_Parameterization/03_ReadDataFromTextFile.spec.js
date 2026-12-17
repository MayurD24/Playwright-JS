import {test, expect} from "@playwright/test";
import fs from 'node:fs/promises';

// Read .txt file
const users = await fs.readFile(
    'Framework/test-data/username.txt',
    'utf-8'
);

const userNames = users
    .split(/\r?\n/)
    .map(value => value.trim())
    .filter(value => value !=='');

test.describe('login from saved files', () => {

    userNames.forEach((userName) => {

        test(`Login with ${userName} from .txt file`, async({page}) => {

            await page.goto('https://www.saucedemo.com/');
            // Use data from array
            await page.locator('#user-name').fill(userName);
            await page.locator('#password').fill('secret_sauce');
            await page.locator('#login-button').click();

            await expect(
                page.locator('span.title')
            ).toHaveText('Products');

        })
    })
})