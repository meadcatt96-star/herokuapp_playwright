import { test, expect } from '@playwright/test';

test("Verify login feature", async ({ page }) => { // page - represents the browser page object that allows you to interact with the web page.
    
    
    await page.goto("https://the-internet.herokuapp.com/login"); // goto - navigates to the specified URL.
    //await page.locator('input#username').click(); // locator - finds the input element. CSS selector is used to locate the element. Click on that locator.
    // await page.locator('/html//input[@id='username']').click(); - alternative way to locate the element using XPath.
    
    await page.locator('id=username').click(); - // to locate the element by property id.
    await page.locator("//input[@id='username']").fill("tomsmith");
    await page.locator('#password').click();
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.getByRole('button', { type: 'submit' }).click(); // The role here is "button" (inspect the element first to make sure: type=submit - attr. and value) check up playwright locators cheatsheet.
    await expect(page.getByText('Welcome to the Secure Area. When you are done click logout below.')).toBeVisible();
    await expect(page.locator("//a[@class='button secondary radius']//i[contains(text(), 'Logout')]")).toBeVisible(); // we located the element by Xpath in the console $x("") 

    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();

    


})