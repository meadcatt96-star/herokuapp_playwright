import { test, expect } from '@playwright/test'; 

test.beforeEach(async ({ page }) => { 
  await page.goto('https://the-internet.herokuapp.com/dropdown'); 
});

test('F-03 Dropdown default', async ({ page }) => { 
  await expect(page.getByRole('heading', { name: 'Dropdown List' })).toBeVisible(); 
  await expect(page.locator('#dropdown')).toHaveValue(''); // empty.
});

test('F-04 Dropdown: select by value', async ({ page }) => { // choose using value="1"
  await page.locator('#dropdown').selectOption('1'); 
  await expect(page.locator('#dropdown')).toHaveValue('1'); 
  await expect(page.locator('#dropdown option:checked')).toHaveText('Option 1'); 
});

test('F-05 Dropdown: select by visible text', async ({ page }) => { 
  await page.locator('#dropdown').selectOption({ label: 'Option 2' }); 
  await expect(page.locator('#dropdown')).toHaveValue('2'); 
  await expect(page.locator('#dropdown option:checked')).toHaveText('Option 2'); 
});