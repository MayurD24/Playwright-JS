import {test, expect} from "@playwright/test";
import loginData from "../../Framework/test-data/loginData.json" with {type: "json"};


test.describe('Test Data from saved files', () => {

    // Read Data from .json from stored in 'Framework/test-data/loginData.json
    loginData.forEach((login) => {

        test(`Login with ${login.username} from .json file`, async({page}) => {
            await page.goto('https://www.saucedemo.com/');
            // Use data from array
            await page.locator('#user-name').fill(login.username);
            await page.locator('#password').fill(login.password);
            await page.locator('#login-button').click();

            if(login.expected){
                await expect(
                    page.locator('span.title')
                ).toHaveText('Products');
            }
            if(login.expected_error){
                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText('Username and password do not match any user in this service');
            }
        })
    })
})