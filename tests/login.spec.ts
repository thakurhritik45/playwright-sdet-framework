import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goTo("https://www.saucedemo.com/");
})

test('verify successfull login',async ({page})=>{
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})

test('Verify invalid password',async ({page})=>{
    await loginPage.login('standard_user','invalid');
    await expect(loginPage.returnError()).toBeVisible();
    await expect(await loginPage.getErrorMessage()).toEqual("Epic sadface: Username and password do not match any user in this service");
})

test('Verify empty username',async ({page})=>{
    await loginPage.login('','secret_sauce');
    await expect(loginPage.returnError()).toBeVisible();
    await expect(loginPage.returnError()).toHaveText("Epic sadface: Username is required");
})