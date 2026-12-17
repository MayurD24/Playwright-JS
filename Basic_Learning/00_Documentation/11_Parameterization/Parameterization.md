# Parameterization in Playwright

## 1. What is Parameterization?

Parameterization is a testing technique in which the same test logic is executed with different sets of input data.

Instead of writing separate test cases for every input, we define the test data once and reuse the same test steps.

For example, while testing a login page, we may want to check:

- Valid username and valid password
- Invalid username and valid password
- Valid username and invalid password
- Empty username and password

The steps are mostly the same; only the input data and expected result change.

**Main benefits:**

- Reduces duplicate test code.
- Makes tests easier to maintain.
- Allows the same scenario to be checked with many input combinations.
- Makes it easier to add new test data.

## 2. Basic Parameterization Using an Array

A common way to parameterize tests in Playwright is to store test data in an array and use `forEach()` to create a test for each data item.

### Example: Multiple Login Test Cases

```js
import { test, expect } from '@playwright/test';

const loginData = [
    {
        username: 'standard_user',
        password: 'secret_sauce',
        expectedResult: 'Products'
    },
    {
        username: 'invalid_user',
        password: 'secret_sauce',
        expectedResult: 'Username and password do not match'
    },
    {
        username: 'standard_user',
        password: 'wrong_password',
        expectedResult: 'Username and password do not match'
    }
];

loginData.forEach((data) => {

    test(`Login test for ${data.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill(data.username);
        await page.locator('#password').fill(data.password);
        await page.locator('#login-button').click();

        if (data.expectedResult === 'Products') {
            await expect(page.locator('.title')).toHaveText('Products');
        } else {
            await expect(page.locator('[data-test="error"]'))
                .toContainText(data.expectedResult);
        }

    });

});
```

### How it Works

1. `loginData` stores multiple test data objects.
2. `forEach()` iterates through the array.
3. Each iteration creates a separate Playwright test.
4. `data.username`, `data.password`, and `data.expectedResult` provide the values for that test.
5. Each generated test is reported separately by Playwright.

**Important:** The tests are created when Playwright loads the test file. `forEach()` is not running one test repeatedly at runtime; it is defining multiple individual tests.

## 3. Parameterization Using an Array of Objects

For more complex scenarios, use an array of objects. Each object represents one complete test case.

```js
const testData = [
    {
        testCase: 'Valid Email',
        email: 'user@gmail.com',
        expectedMessage: 'Email accepted'
    },
    {
        testCase: 'Invalid Email',
        email: 'invalid-email',
        expectedMessage: 'Enter a valid email'
    },
    {
        testCase: 'Empty Email',
        email: '',
        expectedMessage: 'Email is required'
    }
];

testData.forEach(({ testCase, email, expectedMessage }) => {

    test(`Verify ${testCase}`, async ({ page }) => {

        await page.goto('https://example.com');

        await page.locator('#email').fill(email);
        await page.locator('#submit').click();

        await expect(page.locator('#message'))
            .toHaveText(expectedMessage);

    });

});
```

Here, **destructuring** is used:

```js
({ testCase, email, expectedMessage })
```

It is a shorter way to access object properties. It is equivalent to:

```js
(data) => {
    const testCase = data.testCase;
    const email = data.email;
    const expectedMessage = data.expectedMessage;
}
```

Use whichever style is easier to understand.

## 4. Parameterization with Multiple Input Combinations

Sometimes we need to test combinations of values, such as different browsers, usernames, roles, or search terms.

We can use nested loops to generate test cases.

```js
const usernames = ['standard_user', 'locked_out_user'];
const passwords = ['secret_sauce', 'wrong_password'];

for (const username of usernames) {

    for (const password of passwords) {

        test(`Login with ${username} and ${password}`, async ({ page }) => {

            await page.goto('https://www.saucedemo.com/');

            await page.locator('#user-name').fill(username);
            await page.locator('#password').fill(password);
            await page.locator('#login-button').click();

            // Add assertions for the expected result.

        });

    }

}
```

This creates **four tests**:

| Username | Password |
|---|---|
| standard_user | secret_sauce |
| standard_user | wrong_password |
| locked_out_user | secret_sauce |
| locked_out_user | wrong_password |

Be careful with nested loops: if each array has many values, the total number of tests can grow quickly.

For example, 3 usernames × 4 passwords = 12 tests.

## 5. Parameterization Using a Separate JSON File

When test data becomes large, it is useful to keep it separate from the test code.

### Step 1: Create a JSON file

Example project structure:

```text
Playwright JS
│
├── testData
│   └── loginData.json
│
└── Basic Learning
    └── 23_Parameterization
        └── Parameterization.spec.js
```

`testData/loginData.json`:

```json
[
    {
        "username": "standard_user",
        "password": "secret_sauce",
        "expectedTitle": "Products"
    },
    {
        "username": "invalid_user",
        "password": "secret_sauce",
        "expectedError": "Username and password do not match"
    }
]
```

### Step 2: Import the JSON data

In a JavaScript Playwright test file:

```js
import loginData from '../../testData/loginData.json'
    with { type: 'json' };
```

The import path is relative to the test file. Adjust the number of `../` segments to match your folder structure.

This JSON import syntax requires a Node.js version that supports import attributes. If your project uses a different module setup or Node.js version, use a compatible JSON-loading approach for that environment.

### Step 3: Generate tests from the imported data

```js
loginData.forEach((data) => {

    test(`Login test for ${data.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill(data.username);
        await page.locator('#password').fill(data.password);
        await page.locator('#login-button').click();

        if (data.expectedTitle) {
            await expect(page.locator('.title'))
                .toHaveText(data.expectedTitle);
        }

        if (data.expectedError) {
            await expect(page.locator('[data-test="error"]'))
                .toContainText(data.expectedError);
        }

    });

});
```

**Why keep test data separately?**

- Test logic remains cleaner.
- Non-code test data can be updated without editing the test steps.
- The same data file can be reused by multiple test files.
- It is easier to manage larger data sets.

## 6. Reading Test Data from a Text File

Parameterization data does not have to be written directly inside the test file. You can read data from external files and use it to generate tests.

For simple text files, Node.js provides the `fs` module. Its promise-based API works conveniently with `async` / `await`.

Example project structure:

```text
Playwright JS
│
├── testData
│   └── usernames.txt
│
└── Basic Learning
    └── 23_Parameterization
        └── Parameterization.spec.js
```

`testData/usernames.txt`:

```text
standard_user
locked_out_user
problem_user
```

Read the file before defining the tests:

```js
import fs from 'node:fs/promises';

const fileContent = await fs.readFile(
    'testData/usernames.txt',
    'utf-8'
);

const usernames = fileContent
    .split(/\r?\n/)
    .map(value => value.trim())
    .filter(value => value !== '');
```

Use the values to generate tests:

```js
usernames.forEach(username => {

    test(`Verify login for ${username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(username);
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        // Add the expected assertion for this username.

    });

});
```

**How it works:**

1. `fs.readFile()` reads the file asynchronously.
2. `'utf-8'` returns text rather than a Buffer.
3. `split(/\r?\n/)` separates the content into lines and supports Windows and Unix line endings.
4. `trim()` removes surrounding whitespace.
5. `filter()` removes empty lines.
6. `forEach()` defines one test for each remaining username.

**Important:** Playwright discovers and defines tests while loading the test file. Read the data before calling `forEach()` to define the tests. Do not try to create tests from data read inside a running test.

## 7. Reading Parameterization Data from a CSV File

CSV files are useful when each test case has multiple values, such as username, password, and expected result.

Example `testData/loginData.csv`:

```csv
username,password,expectedResult
standard_user,secret_sauce,success
invalid_user,secret_sauce,error
standard_user,wrong_password,error
```

For reliable CSV handling, install a parser:

```bash
npm install csv-parse
```

Read and parse the file:

```js
import fs from 'node:fs/promises';
import { parse } from 'csv-parse/sync';

const csvContent = await fs.readFile(
    'testData/loginData.csv',
    'utf-8'
);

const loginData = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true
});
```

Generate tests using the parsed records:

```js
loginData.forEach(data => {

    test(`Login test for ${data.username} - ${data.expectedResult}`,
        async ({ page }) => {

            await page.goto('https://www.saucedemo.com/');
            await page.locator('#user-name').fill(data.username);
            await page.locator('#password').fill(data.password);
            await page.locator('#login-button').click();

            if (data.expectedResult === 'success') {
                await expect(page.locator('.title'))
                    .toHaveText('Products');
            } else {
                await expect(page.locator('[data-test="error"]'))
                    .toBeVisible();
            }

        });

});
```

A CSV parser is preferable to manually using `split(',')` because CSV fields can contain commas, quotation marks, or line breaks inside quoted values.

## 8. Writing Test Data to a File

Node.js provides `fs.writeFile()` to write generated data or test results to a file.

Example: write test data to a JSON file.

```js
import fs from 'node:fs/promises';

const testData = [
    {
        username: 'standard_user',
        password: 'secret_sauce'
    },
    {
        username: 'invalid_user',
        password: 'secret_sauce'
    }
];

await fs.mkdir('testData', { recursive: true });

await fs.writeFile(
    'testData/generatedLoginData.json',
    JSON.stringify(testData, null, 4),
    'utf-8'
);
```

**Explanation:**

- `fs.mkdir(..., { recursive: true })` creates the directory if it does not exist.
- `fs.writeFile()` creates the file if it does not exist.
- If the file already exists, `writeFile()` replaces its contents by default.
- `JSON.stringify()` converts a JavaScript value into JSON text.
- `null, 4` formats the JSON with four spaces of indentation.

## 16. Reading and Writing a File in a Test

Example: write a test result after verifying a page.

```js
import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';

test('Write login result to file', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('.title')).toHaveText('Products');

    const result = {
        testName: 'Valid Login',
        status: 'Passed'
    };

    await fs.mkdir('testResults', { recursive: true });
    await fs.writeFile(
        'testResults/loginResult.json',
        JSON.stringify(result, null, 4),
        'utf-8'
    );

});
```

Read the file later:

```js
const resultContent = await fs.readFile(
    'testResults/loginResult.json',
    'utf-8'
);

const resultData = JSON.parse(resultContent);
console.log(resultData.status);
```

For real test reporting, Playwright reporters are usually a better choice than manually writing individual result files. This example demonstrates Node.js file operations inside a Playwright test.

## 9. Common File System Methods

Use the promise-based API:

```js
import fs from 'node:fs/promises';
```

| Method | Purpose |
|---|---|
| `fs.readFile(path, 'utf-8')` | Read a text file |
| `fs.writeFile(path, data, 'utf-8')` | Create or overwrite a file |
| `fs.appendFile(path, data, 'utf-8')` | Add content to the end of a file |
| `fs.mkdir(path, { recursive: true })` | Create a directory, including missing parent directories |
| `fs.access(path)` | Check whether a file or directory can be accessed |
| `fs.stat(path)` | Get file or directory information |
| `fs.unlink(path)` | Delete a file |

### Important: Always `await` asynchronous file operations

Correct:

```js
const content = await fs.readFile('testData/usernames.txt', 'utf-8');
console.log(content);
```

Incorrect:

```js
const content = fs.readFile('testData/usernames.txt', 'utf-8');
console.log(content);
```

Without `await`, `content` is a Promise, not the file text. This can lead to output such as `Promise { <pending> }` or incorrect assertions.

## 10. Choosing a Data Source

| Data source | Best suited for |
|---|---|
| Array in the test file | Small, simple data sets |
| Array of objects | Multiple inputs and expected results |
| JSON file | Structured test data with nested values |
| CSV file | Tabular test data with rows and columns |
| Text file | Simple lists of values, one per line |

**Recommendation:** Start with an array of objects while learning parameterization. Use JSON or CSV files when test data becomes larger, needs to be maintained separately, or is shared across multiple test files.


## 11. Parameterization with `test.describe()`

You can combine parameterization with test grouping to keep generated tests organized.

```js
const searchTerms = ['Playwright', 'Selenium', 'Cypress'];

test.describe('Search Tests', () => {

    searchTerms.forEach((term) => {

        test(`Search for ${term}`, async ({ page }) => {

            await page.goto('https://example.com');

            await page.locator('#search').fill(term);
            await page.locator('#search-button').click();

            // Verify search results.

        });

    });

});
```

All generated tests appear under the **Search Tests** group.

You can also apply group-level hooks, such as `beforeEach()`, to the generated tests.

## 12. Parameterization vs Reusing a Test with Different Data

Parameterization usually creates a separate test for each data set.

For example:

```js
const browsers = ['chromium', 'firefox', 'webkit'];

browsers.forEach((browserName) => {
    test(`Test on ${browserName}`, async ({ page }) => {
        // Test steps
    });
});
```

This example only creates three tests with different names. It does **not** switch the Playwright browser to the value in `browserName`. The `page` fixture uses the browser selected by the Playwright project/configuration.

To actually run tests across browsers, configure Playwright projects in `playwright.config.js`:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }
    ]
});
```

Playwright runs the applicable tests once in each configured project. This is browser/project configuration, rather than manually selecting a browser through a data array.

## 13. Running Parameterized Tests

Since each data item creates a separate test, you can use normal Playwright test commands.

Run all tests:

```bash
npx playwright test
```

Run tests from a particular file:

```bash
npx playwright test "Basic Learning/23_Parameterization/Parameterization.spec.js"
```

Run tests whose titles contain a particular value:

```bash
npx playwright test -g "standard_user"
```

Run in headed mode:

```bash
npx playwright test "Basic Learning/23_Parameterization/Parameterization.spec.js" --headed
```

## 14. Important Points and Best Practices

1. **Use descriptive test data:** Prefer meaningful property names such as `username`, `password`, and `expectedMessage`.
2. **Give each generated test a useful title:** Include the relevant input or scenario in the test name.
3. **Keep test cases independent:** One data-driven test should not depend on another test's result or execution order.
4. **Keep expected results with the input data:** This makes it clear what each test case is verifying.
5. **Use separate JSON files for larger data sets:** Avoid making test files difficult to read with large arrays.
6. **Avoid unnecessary combinations:** Nested loops can generate many tests and increase execution time.
7. **Do not use `test()` inside a running test:** Define parameterized tests at the test-file level, not inside another test's callback.
8. **Remember that tests are generated during test-file loading:** The loop defines tests; Playwright executes them later according to its runner configuration.
9. **Use projects for browser/device coverage:** Do not confuse a data value containing a browser name with actually selecting that browser.

## 15. Quick Reference

| Approach | Use Case |
|---|---|
| Array + `forEach()` | Run the same test with several data sets |
| Array of objects | Keep multiple inputs and expected results together |
| Nested loops | Generate tests for combinations of input values |
| Separate JSON file | Maintain larger or reusable test data |
| `test.describe()` + loop | Group related parameterized tests |
| Playwright projects | Run tests across browsers, devices, or configurations |

## 16. Common Mistakes

### Mistake 1: Using `test.each()` as if it were Jest

Playwright Test does not provide Jest's built-in `test.each()` API.

Instead, use an array and a loop:

```js
const values = ['A', 'B', 'C'];

values.forEach((value) => {
    test(`Test ${value}`, async ({ page }) => {
        // Test steps
    });
});
```

### Mistake 2: Defining tests inside another test

Incorrect:

```js
test('Main Test', async ({ page }) => {

    test('Nested Test', async ({ page }) => {
        // Incorrect location for defining another test
    });

});
```

Correct: define each generated test at the top level of the file or inside a `test.describe()` callback.

### Mistake 3: Expecting a loop variable to select a browser

A variable such as `browserName = 'firefox'` does not change the browser used by the `page` fixture. Configure browser projects in `playwright.config.js` for that purpose.

## 17. Official Documentation

- [Playwright - Parameterize tests](https://playwright.dev/docs/test-parameterize)
- [Playwright - Test Projects](https://playwright.dev/docs/test-projects)
- [Playwright - Test API](https://playwright.dev/docs/api/class-test)
