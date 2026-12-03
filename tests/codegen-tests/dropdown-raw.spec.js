import { test, expect } from '@playwright/test';



test('F-03 Dropdown: select by value', async ({ page }) => { 
  
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Dropdown', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Dropdown List' })).toBeVisible();
  await expect(page.locator('#dropdown')).toBeEmpty();



});

test('F-04 Dropdown: select by value', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.locator('#dropdown').selectOption('1');
  await expect(page.locator('#dropdown')).toHaveValue('1');
  

});

test('F-05 Dropdown: select by visible text', async ({ page }) => { 
  
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.locator('#dropdown').selectOption('2');
  await expect(page.locator('#dropdown')).toContainText('Please select an option Option 1 Option 2');
  await expect(page.locator('#dropdown')).toHaveValue('2');

});