const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageObjects/POManager');

test('Client App Login', async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const productName = 'ZARA COAT 3';
    const email = 'thejas@gmail.com';
    const password = 'Thejas@2004';

    await loginPage.goto();
    await loginPage.validLogin(email, password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProduct(productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(productName);
    await cartPage.checkout();

    const orderReviewPage = poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect('ind', 'India');
    const orderId = await orderReviewPage.submitAndGetOrderId();
    console.log(orderId);

    await dashboardPage.navigateToOrders();
    const orderHistoryPage = poManager.getOrderHistoryPage();
    await orderHistoryPage.searchOrderAndSelect(orderId);
    expect((await orderHistoryPage.getOrderId()).includes(orderId)).toBeTruthy();
});
