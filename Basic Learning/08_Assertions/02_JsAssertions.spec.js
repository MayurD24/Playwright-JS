import {test, expect} from "@playwright/test";

// JavaScript Assertions =>
// - Executes instantly -> No default timeout, await is not required.

// - `toBe()` -> Strict equality
// - `toEqual()` -> Deep equality for objects and arrays
// - `toContain()` -> Check array item or string substring
// - `toHaveLength()` -> Verify array or string length
// - `toBeTruthy()` / `toBeFalsy()` -> Verify truthy or falsy value
// - `toBeNull()` / `toBeUndefined()` -> Verify null or undefined
// - `toBeGreaterThan()` / `toBeGreaterThanOrEqual()`->  Numeric comparison
// - `toBeLessThan()` / `toBeLessThanOrEqual()`->  Numeric comparison
// - `toMatch()` -> Match a string against a regular expression
// - `toThrow()` -> Verify a function throws

// Js Array Function
const assertions = () => {

    // toBe() -> Strict equality
    expect(12).toBe(12);   // Pass
    expect(10).toBe(20);   // Fail

    // toEqual() -> Deep equality for objects and arrays
    expect([1, 2, 3]).toEqual([1, 2, 3]); // Pass
    expect([1, 2, 3]).toEqual([1, 2]);   // Fail

    // toContain() -> Check array item or string substring
    expect(['Apple', 'Mango']).toContain('Mango'); // Pass
    expect(['Apple', 'Mango']).toContain('Banana'); // Fail

    // Negative Assertions
    expect(['Apple', 'Mango']).not.toContain('Banana'); // Pass
    expect(['Apple', 'Mango']).not.toContain('Apple'); // Fail

    //  oHaveLength() -> Verify array or string length
    expect('Playwright').toHaveLength(10); // Pass
    expect('Playwright').toHaveLength(5);  // Fail

    // toBeTruthy() / toBeFalsy() -> Verify truthy or falsy value
    expect(1).toBeTruthy();       // Pass
    expect(0).toBeTruthy();       // Fail

    expect(0).toBeFalsy();        // Pass
    expect(1).toBeFalsy();        // Fail

    // toBeNull() / toBeUndefined() -> Verify null or undefined
    expect(null).toBeNull();          // Pass
    expect('Hello').toBeNull();       // Fail

    expect(undefined).toBeUndefined(); // Pass
    expect(null).toBeUndefined();      // Fail

    // toBeGreaterThan() / toBeGreaterThanOrEqual()
    expect(10).toBeGreaterThan(5);        // Pass
    expect(5).toBeGreaterThan(10);        // Fail

    expect(10).toBeGreaterThanOrEqual(10); // Pass
    expect(5).toBeGreaterThanOrEqual(10);  // Fail

    // toBeLessThan() / toBeLessThanOrEqual()
    expect(5).toBeLessThan(10);       // Pass
    expect(10).toBeLessThan(5);       // Fail

    expect(10).toBeLessThanOrEqual(10); // Pass
    expect(15).toBeLessThanOrEqual(10); // Fail

    // toMatch() -> Match a string against a regular expression
    expect('Playwright Automation').toMatch(/Automation/); // Pass
    expect('Playwright Automation').toMatch(/Selenium/);   // Fail

    // toThrow() -> Verify a function throws an error
    expect(() => {
        throw new Error('Something went wrong');
    }).toThrow(); // Pass

    expect(() => {
        console.log('No error');
    }).toThrow(); // Fail
}