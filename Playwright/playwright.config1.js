const { defineConfig, devices } = require('playwright/test');

const config = {
    testDir: './tests',
    reporter: 'html',
    projects: [
        {
            name: 'Safari',
            use: {
                browserName: 'webkit',
                headless: false,
                screenshot: 'on',
                trace: 'on',
                ...devices['iPhone 17 Pro Max'],
                expect: {
                    timeout: 40 * 1000
                },

            }
        },
        {
            name: 'Chrome',
            use: {
                browserName: 'chromium',
                headless: false,
                screenshot: 'on',
                trace: "on",
                // viewport to set the width and height of the browser !
                viewport: { width: 720, height: 720 },
                // SSL ( if the browser is not https then )
                ignoreHttpsErrors: true,
                permissions: ['geolocation'],
            }
        }
    ],
}
module.exports = config;