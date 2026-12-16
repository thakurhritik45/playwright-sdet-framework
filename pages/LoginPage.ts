import {Page, Locator} from '@playwright/test';

export class LoginPage {
    private readonly page:Page;
    private readonly username:Locator;
    private readonly password:Locator;
    private readonly loginButton:Locator;
    private readonly errorMessage:Locator;

    constructor(page: Page) {
        this.page=page;
        this.username=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.loginButton=page.getByRole('button',{name: 'Login'});
        this.errorMessage=page.locator('[data-test="error"]');
    }

    async goTo(url:string) {
       await this.page.goto(url);
    }

    async login(username:string,password:string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage() {
        return this.errorMessage.textContent();
    }

    returnError() : Locator{
        return this.errorMessage;
    }
}