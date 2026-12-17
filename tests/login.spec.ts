import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import users from '../data/users.json';
import messages from '../data/messages.json';

let loginPage: LoginPage;

test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goTo("https://www.saucedemo.com/");
})

test('Verify successfull login',async ({page})=>{
    await loginPage.login(users.validUser.username,users.validUser.password);
    await expect(page).toHaveURL(/inventory/);
})

test('Verify invalid password',async ({page})=>{
    await loginPage.login(users.validUser.username,users.invalidUser.password);
    await expect(await loginPage.getErrorMessage()).toEqual(messages.invalid.password);
})

test('Verify empty username',async ({page})=>{
    await loginPage.login('',users.validUser.password);
    await expect(await loginPage.getErrorMessage()).toEqual(messages.empty.username);
})