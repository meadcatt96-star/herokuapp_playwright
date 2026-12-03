// .spec.js - Auto-generated test file
// npx playwright codegen - to run the codegen and generate the code for the test.
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => { // test.only - to run only this test.
  
  await page.goto('https://the-internet.herokuapp.com/login'); // Test the link and its html page and collect the code for the test.
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: ' Login' }).click();
  await page.locator('html').click();
  await expect(page.locator('h4')).toContainText('Welcome to the Secure Area. When you are done click logout below.');
  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  
});