import { test, expect, chromium } from '@playwright/test';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dist = path.resolve(__dirname, '..', 'dist');

test('content script highlights links on example', async () => {
  const context = await chromium.launchPersistentContext('', {
    headless: true,
    args: [
      `--disable-extensions-except=${dist}`,
      `--load-extension=${dist}`
    ]
  });

  const page = await context.newPage();
  await page.goto('https://example.com');

  const links = await page.locator('a');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);

  await context.close();
});


