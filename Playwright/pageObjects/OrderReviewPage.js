class OrderReviewPage {
    constructor(page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Select Country']");
        this.dropDown = page.locator(".ta-results");
        this.submit = page.locator('.action__submit');
        this.orderConfirmationText = page.locator('.hero-primary');
        this.orderId = page.locator('.em-spacer-1').filter({ hasText: /\b[a-f0-9]{24}\b/i });
    }

    async searchCountryAndSelect(countryCode, countryName) {
        await this.country.pressSequentially(countryCode, { delay: 150 });
        await this.dropDown.waitFor();
        const options = this.dropDown.locator('button');
        const optionsCount = await options.count();
        for (let i = 0; i < optionsCount; i++) {
            const optionText = (await options.nth(i).textContent()).trim();
            if (optionText === countryName) {
                await options.nth(i).click();
                break;
            }
        }
    }

    async submitAndGetOrderId() {
        await this.submit.click();
        await this.orderConfirmationText.waitFor();
        const confirmationText = await this.orderId.textContent();
        const match = confirmationText.match(/[a-f0-9]{24}/i);
        if (!match) {
            throw new Error(`Could not find an order ID in confirmation text: ${confirmationText}`);
        }
        return match[0];
    }
}

module.exports = { OrderReviewPage };