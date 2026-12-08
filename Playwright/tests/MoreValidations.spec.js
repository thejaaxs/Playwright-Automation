const { test, expect } = require('@playwright/test');

test('Pop-Up Validations', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // await page.goto('https://google.com');
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

    // To handle the pop-ups !
    page.on('dialog', dialog => dialog.accept()); // Accepts the dialog
    // page.on('dialog',dialog=>dialog.dismiss());
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();

    // Handling the frames 
    // Handling Locators that are visible in the UI DOM 
    const framesPage = page.frameLocator('#courses-iframe');
    await framesPage.locator('li a[href*="lifetime-access"]:visible').click();

    const textNumber = await framesPage.locator('.text h2').textContent();
    console.log(textNumber.split(" ")[1]);

}); 