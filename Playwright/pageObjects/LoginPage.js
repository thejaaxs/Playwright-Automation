class LoginPage {

    // Keeping all locators inside the constuctor

    constructor(page) {
        this.page = page;
        this.signInBtn = page.locator('input[value="Login"]');
        this.userName = page.getByPlaceholder('email@example.com');
        this.password = page.getByPlaceholder('enter your passsword')
    }

    async goto() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(username, password) {
        await this.userName.fill(username);
        await this.password.type(password);
        await this.signInBtn.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = LoginPage ;