import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './Basic Learning',

    timeout: 30000,

    use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },

    reporter: 'html',

});