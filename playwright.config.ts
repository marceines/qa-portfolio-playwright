import { defineConfig, devices } from '@playwright/test'
import { defineBddConfig } from 'playwright-bdd'

// Each project compiles its own feature folder into Playwright specs, sharing the same steps.
const steps = 'steps/**/*.ts'

export default defineConfig({
  // No retries: a test that only passes on a second try is a flaky test, and it should be fixed, not hidden.
  retries: 0,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'ui',
      testDir: defineBddConfig({ features: 'features/ui/**/*.feature', steps, outputDir: '.features-gen/ui' }),
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com',
        // Sauce Demo marks its elements with data-test, so getByTestId reads that attribute.
        testIdAttribute: 'data-test'
      }
    },
    {
      name: 'api',
      testDir: defineBddConfig({ features: 'features/api/**/*.feature', steps, outputDir: '.features-gen/api' }),
      use: {
        baseURL: 'https://restful-booker.herokuapp.com',
        // Restful Booker answers 418 to a booking request that does not ask for JSON.
        extraHTTPHeaders: { Accept: 'application/json' }
      }
    }
  ]
})
