import {test, expect} from "@playwright/test";

// Hooks And Grouping =>
// - `test.describe()` groups tests; it does not make them dependent on one another.
// - Groups can be nested.
// - Hooks inside a group apply to tests in that group and its nested groups.

// - `test.describe()` -> Create a test group
// - Nested `test.describe()` -> Create subgroups
// - `test.beforeEach()` -> Run before each test in scope
// - `test.afterEach()` -> Run after each test in scope
// - `test.beforeAll()` -> Run once before tests in scope
// - `test.afterAll()` -> Run once after tests in scope
// - `--grep` -> Run tests whose combined title matches a pattern

// Single Group
test.describe('Login Module Test Cases', () => {

    test('Test Case 1: Valid Login', async ({ page }) => {
        // Test steps
    });

    test('Test Case 1: Invalid Login', async ({ page }) => {
        // Test steps
    });
});
// Login Module Test Cases
//  ├── Test Case 1: Valid Login
//  └── Test Case 1: Invalid Login

// Nested Group
test.describe('User Module Test Cases', () => {

    test.describe('Login Module Test Cases', () => {
        test('Test Case 1: Valid Login', async ({ page }) => {
            // Test steps
        });

        test('Test Case 2: Invalid Login', async ({ page }) => {
            // Test steps
        });
    });

    test.describe('Registration Module Test Cases', () => {
        test('Test Case 1: New User Registration', async ({ page }) => {
            // Test steps
        });
    });
});
// User Module Test Cases
//  ├── Login Module Test Cases
//  │    ├── Test Case 1: Valid Login
//  │    └── Test Case 2: Invalid Login
//  └── Registration Module Test Cases
//       └── Test Case 1: New User Registration


// Hooks inside a Test Group
test.describe('Order Tests', () => {

    // Execution Sequence =>
    // 1. beforeAll()  -> Runs once before all tests
    //
    // 2. beforeEach() -> Runs before Test Case 1
    // 3. Test Case 1: Complete Order
    // 4. afterEach()  -> Runs after Test Case 1
    //
    // 5. beforeEach() -> Runs before Test Case 2
    // 6. Test Case 2: Cancel Order
    // 7. afterEach()  -> Runs after Test Case 2
    //
    // 8. afterAll()   -> Runs once after all tests

    test.beforeAll(async ({ page }) => {
        // Initialize env, set precondition data, etc
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('https://example.com/order');
    });

    test.afterEach(async ({ page }) => {
        // Code for Logout
    });

    test.afterAll(async ({ page }) => {
        // Kill env, Reporting, clear data, etc
    });

    test('Test Case 1: Complete Order', async ({ page }) => {
        // Test Steps
    });

    test('Test Case 2: Cancel Order', async ({ page }) => {
        // Test Steps
    });
});