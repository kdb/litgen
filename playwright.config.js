import { defineConfig, devices } from '@playwright/test';

// Set BASE_URL to test against an already running site (e.g. the docker
// setup). Otherwise PHP's built-in server is started for us.
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:8000';

export default defineConfig({
    testDir: './e2e',
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: [
        ...(process.env.CI
            ? [['github']]
            // Locally, write an HTML report with the screenshots attached,
            // for checking them by hand.
            : [['list'], ['html', { open: 'never' }]]),
        ['@argos-ci/playwright/reporter', { uploadToArgos: !!process.env.CI }],
    ],
    use: {
        baseURL,
        trace: 'retain-on-failure',
    },
    projects: [
        {
            name: 'desktop',
            use: {
                ...devices['Desktop Chrome'],
                // Clipboard access only works this way in Chromium.
                permissions: ['clipboard-read', 'clipboard-write'],
            },
            testIgnore: /mobile\.spec\.js/,
        },
        {
            name: 'mobile',
            // Pixel 7 is Chromium-based, so we don't need WebKit installed.
            use: { ...devices['Pixel 7'] },
            testMatch: /mobile\.spec\.js/,
        },
    ],
    webServer: process.env.BASE_URL ? undefined : {
        command: 'php -S 127.0.0.1:8000 -t public',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
    },
});
