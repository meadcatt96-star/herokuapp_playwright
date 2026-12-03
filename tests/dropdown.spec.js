import { test, expect } from '@playwright/test';

test.beforeEach('/', async ({ page }) => { 
  
   await page.goto('https://the-internet.herokuapp.com/dropdown');
  
});

test('F-03 Dropdown: select by value', async ({ page }) => { 
  await expect(page.locator("//div[@id='content']//h3[.='Dropdown List']")).toBeVisible(); // Xpath.
  await expect(page.locator('#dropdown')).toHaveValue(''); // empty value = "Please select an option"
});

test('F-04 Dropdown: select by value', async ({ page }) => { 
  
  await page.locator('#dropdown').selectOption('1'); // choose the option with value="1"
  await expect(page.locator('#dropdown')).toHaveValue('1'); // check the value
  await expect(page.locator('#dropdown option:checked')).toHaveText('Option 1'); // no :selected in CSS
});

test('F-05 Dropdown: select by visible text', async ({ page }) => { 
  
  await page.locator('#dropdown').selectOption({ label: 'Option 2' }); // choose by the text shown in the list
  await expect(page.locator('#dropdown')).toHaveValue('2'); // its value is 2
});