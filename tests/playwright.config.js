import process from 'node:process'
import {defineConfig, devices } from '@playwright/test'

export default defineConfig({
    testDir: './e2e',
    timeout: 30 * 1000,
    expect: {
        timeout: 5000,
    },
    frobidOnly: !!process.env.CI,
    retries: process.envCI ? 1 : undefined,
    reporter: 'html',
    use: {
        actionTimeout: 0,
        baseURL: process.env.CI ? 'http://localhost:5173' : 'http://localhost:5173',
        trace: 'on-first-retry',
        headless: !!process.env.CI,
    },
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
            }
        }
    ]
})