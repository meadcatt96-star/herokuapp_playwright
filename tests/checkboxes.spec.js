import { test, expect } from '@playwright/test';

test.beforeEach("/", async ({ page }) => { // page - represents the browser page object that allows you to interact with the web page.
    
    
    await page.goto("https://the-internet.herokuapp.com/checkboxes"); 
 

})

test('F-01 Checkboxes: default state', async ({ page }) => { 
  
  await expect(page.locator('.example')).toBeVisible();
  await expect(page.locator('#checkboxes input').nth(0)).toBeVisible(); 
  await expect(page.locator('#checkboxes input').nth(1)).toBeVisible(); 
  await expect(page.locator('#checkboxes input').nth(0)).not.toBeChecked(); // checkbox 1 is unchecked by default
  await expect(page.locator('#checkboxes input').nth(1)).toBeChecked(); // checkbox 2 is checked by default
  
  // .nth(0) = the first match, .nth(1) = the second. Use it when elements have no id of their own.
  // page.locator('form#checkboxes')       // CSS: every checkbox on the page (here also 2)
  // page.getByRole('checkbox')                   // Playwright: by role
  // page.locator('//form[@id="checkboxes"]/input') // XPath: inputs directly inside the form

});

test('F-02 Checkboxes: check and uncheck', async ({ page }) => { 
  
  await page.getByRole('checkbox').nth(0).check(); // tick checkbox 1
  await page.getByRole('checkbox').nth(1).uncheck(); // untick checkbox 2
  await expect(page.getByRole('checkbox').nth(0)).toBeChecked(); // checkbox 1 is now checked
  await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked(); // checkbox 2 is now unchecked
});

