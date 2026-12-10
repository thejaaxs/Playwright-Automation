const { defineConfig } = require('playwright/test');

const config = {
    testDir: './tests',
    reporter: 'html',
    projects: [
        {
            name: 'Safari Execution',
            use: {
                browserName: 'webkit',
                headless: false,
                screenshot: 'on',
                trace: 'on',
                expect: {
                    timeout: 40 * 1000
                }
            }
        },
        {
            name: 'Chrome',
            use: {
                browserName: 'chromium',
                headless: false,
                screenshot: 'on',
                trace: "on"
            }
        }
    ],
}
module.exports = config;