import { test, expect } from '@playwright/test';

test.beforeEach('/', async ({ page }) => { 
  
   await page.goto('https://the-internet.herokuapp.com/upload');
  
});

// For upload testing I’d prepare test files for valid and invalid types, size boundaries and unusual file names.

test('F-11 File Upload: upload a text file', async ({ page }) => { // positive test
  
  await expect(page.locator("//div[@id='content']//h3[.='File Uploader']")).toBeVisible(); // Xpath
  await page.locator('#file-upload').setInputFiles('tests/test-data/sample.txt'); // choose the file (no system dialog needed)
  await page.locator('#file-submit').click(); 
  await expect(page.locator('h3')).toHaveText('File Uploaded!'); 
  await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');

  // setInputFiles fills the file field directly, so the Mac’s file-picker window never opens. That’s how upload is automated.
  // test-data/sample.txt is relative to the project folder, so it works locally and in CI.

});

test('F-12 File Upload: upload without a file shows a validation message (known bug)', async ({ page }) => { // negative test
  test.fail(); 
  

  const responsePromise = page.waitForResponse('**/upload'); // start listening for the upload.
  
  //  means “any address ending with /upload”.

  await page.locator('#file-submit').click(); 
  const response = await responsePromise; // catch the server's answer
  expect(response.status()).not.toBe(500); // the server should NOT answer with a server error
  await expect(page.locator('h3')).not.toHaveText('Internal Server Error');


});