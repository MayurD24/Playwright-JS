import {test, expect} from "@playwright/test";

// Store test data in an array and use forEach() to create a test for each data item.
const login = [
    {
        username : 'standard_user',
        password : 'secret_sauce',
        expected : 'Products'
    },
    {
        username : 'error_user',
        password : 'secret_agent',
        expected_error : 'Username and password do not match any user in this service'
    }
]

test.describe('Test Cases for Login', () => {

    login.forEach((credentials) => {

        test(`Login with ${credentials.username}`, async({page}) => {
            await page.goto('https://www.saucedemo.com/');
            // Use data from array
            await page.locator('#user-name').fill(credentials.username);
            await page.locator('#password').fill(credentials.password);
            await page.locator('#login-button').click();

            if(credentials.expected){
                await expect(
                    page.locator('span.title')
                ).toHaveText('Products');
            }
            if(credentials.expected_error){
                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText('Username and password do not match any user in this service');
            }

        })
    })
})