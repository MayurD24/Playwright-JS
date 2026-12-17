import {test, expect} from "@playwright/test";
import fs from "node:fs/promises";
import {parse} from "csv-parse/sync";

// Read .csv file
const content = await fs.readFile(
    'Framework/test-data/loginData.csv',
    'utf-8'
);

const loginData = parse(content, {
    columns: true,
    trim: true,
    skipEmptyLines: true,
    skipRecordsWithEmptyValues: true,
    skipRecordsWithError: true
})

test.describe('Validate login', () => {

    loginData.forEach((login) => {

        test(`Login with ${login.username} using .csv file`, async({page}) => {

            await page.goto('https://www.saucedemo.com/');
            // Use data from array
            await page.locator('#user-name').fill(login.username);
            await page.locator('#password').fill(login.password);
            await page.locator('#login-button').click();


            if(login.expected.includes('success')){
                await expect(
                    page.locator('span.title')
                ).toHaveText('Products');
            }
            else{
                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText('Username and password do not match any user in this service');
            }

        })
    })
})