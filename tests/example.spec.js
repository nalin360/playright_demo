import { test, expect } from '@playwright/test';

test('Title change on button click', async ({ page }) => {
  // Go to localhost:3000
  await page.goto('http://localhost:3000/');
  
  // Check initial title
  await expect(page.getByRole('heading', { name: 'Native Server Test' })).toBeVisible();

  // Check initial message
  await expect(page.locator('#msg')).toHaveText('Waiting for interaction...');

  // Interact with the button
  await page.click('#btn');

  // Asserting the text change
  await expect(page.locator('#msg')).toHaveText('Hello World');
});