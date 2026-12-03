import { test, expect } from '@playwright/test';

// content inside an iframe, which is a separate page embedded in the page. Normal locators can’t see inside it; you have to enter the frame first with frameLocator

test('F-09 iFrame: read the text inside the editor', async ({ page }) => { 
  await page.goto("https://the-internet.herokuapp.com/iframe"); 
  await expect(page.locator("//div[@id='content']//h3[.='An iFrame containing the TinyMCE WYSIWYG Editor']")).toBeVisible(); // Xpath.
  const editor = page.frameLocator('#mce_0_ifr'); // step INTO the iframe (found by its id). 
  
  // editor is a name you choose. It’s a variable (const) that stores the frame locator so you don’t have to repeat it.
  // frameLocator is the standard Playwright method for entering any iframe (an embedded page inside the page: editors, payment forms, videos, ads, chat widgets)
  // toContainText: #tinymce is the editor’s whole body, not just the sentence. Editors often add extra things inside it: a <p> around the text

  await expect(editor.locator('#tinymce')).toContainText('Your content goes here.'); // text inside the iframe
});

test('F-10 Nested frames: read the middle frame', async ({ page }) => { 
  await page.goto('https://the-internet.herokuapp.com/nested_frames'); 
  const top = page.frameLocator('frame[name="frame-top"]'); // step into the top frame
  const middle = top.frameLocator('frame[name="frame-middle"]'); // step into the middle frame inside the top.
  await expect(middle.locator('#content')).toHaveText('MIDDLE'); // read the text in the middle frame
});