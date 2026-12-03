import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => { 
  
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Checkboxes' }).click();

});

test('F-01 Checkboxes: Default state', async ({ page }) => {

  await expect(page.getByRole('heading', { name: 'Checkboxes' })).toBeVisible();
  await expect(page.locator('#checkboxes input').nth(0)).toBeVisible(); 
  await expect(page.locator('#checkboxes input').nth(1)).toBeVisible(); 
  await expect(page.locator('#checkboxes input').nth(0)).not.toBeChecked(); 
  await expect(page.locator('#checkboxes input').nth(1)).toBeChecked();

});

test('F-02 Checkboxes: check and uncheck', async ({ page }) => {

  await page.getByRole('checkbox').nth(0).check(); 
  await page.getByRole('checkbox').nth(1).uncheck(); 
  await expect(page.getByRole('checkbox').nth(0)).toBeChecked(); 
  await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked(); 

});