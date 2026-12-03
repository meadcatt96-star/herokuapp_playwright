import { test, expect } from '@playwright/test';

test.beforeEach('/', async ({ page }) => { 
  
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  
});

test('F-06 JS Alert: accept', async ({ page }) => { 
  
  await expect(page.locator("//div[@id='content']//h3[.='JavaScript Alerts']")).toBeVisible(); // Xpath.  
  page.once('dialog', async (dialog) => { // BEFORE clicking. “the next time a pop-up appears, do this”. It’s the same idea as the new-tab pattern: start listening first, then click.
    expect(dialog.message()).toBe('I am a JS Alert'); // ...check its text
    await dialog.accept(); // ...and click OK
  });
  await page.getByRole('button', { name: 'Click for JS Alert' }).click(); 
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert'); 
});

test('F-07 JS Confirm: cancel', async ({ page }) => { 
  
  page.once('dialog', async (dialog) => { 
    await dialog.dismiss(); // ...click Cancel
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click(); 
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel'); 
});

test('F-08 JS Prompt: type text and accept', async ({ page }) => { 
  
  page.once('dialog', async (dialog) => { 
    await dialog.accept('Dexter'); 
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click(); 
  await expect(page.locator('#result')).toHaveText('You entered: Dexter'); 
});