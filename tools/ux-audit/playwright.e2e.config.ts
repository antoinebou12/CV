import { defineConfig } from '@playwright/test';

// The shader and ray-tracer checks need WebGL 2: the real graphics card on Windows, a software renderer elsewhere.
const gpu = process.platform === 'win32'
  ? ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']
  : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

export default defineConfig({
  testDir: './e2e', timeout: process.env.CI ? 120_000 : 60_000, fullyParallel: true, workers: process.env.CI ? 2 : 4,
  // GitHub's machines draw without a graphics card, so scroll animations take several times longer to settle.
  expect: { timeout: process.env.CI ? 20_000 : 5_000 },
  retries: process.env.CI ? 1 : 0, forbidOnly: !!process.env.CI,
  outputDir: process.env.E2E_OUTPUT || 'e2e-results',
  reporter: [['list'], ['html', { outputFolder: process.env.E2E_REPORT || 'e2e-report', open: 'never' }]],
  use: {
    baseURL: process.env.E2E_URL || 'http://127.0.0.1:8765',
    browserName: 'chromium', channel: process.env.E2E_CHANNEL || undefined,
    // E2E_CHROME_PATH points at a preinstalled Chromium when the Playwright download is unavailable.
    launchOptions: { args: gpu, executablePath: process.env.E2E_CHROME_PATH || undefined },
    screenshot: 'only-on-failure', trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 850 } } },
    // These need a wide window, a graphics card or no page at all: once is enough.
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true }, testIgnore: /(cv-pdf|webmcp)\.spec\.ts/ },
  ],
});
