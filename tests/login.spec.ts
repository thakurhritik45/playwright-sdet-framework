import {test, expect} from '../fixtures/baseTest';
import {LoginPage} from '../pages/LoginPage';
import users from '../data/users.json';
import messages from '../data/messages.json';

test.beforeEach(async ({loginPage, page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goTo("https://www.saucedemo.com/");
})

test('Verify successfull login',async ({loginPage, page})=>{
    await loginPage.login(users.validUser.username,users.validUser.password);
    await expect(page).toHaveURL(/inventory/);
})

test('Verify invalid password',async ({loginPage, page})=>{
    await loginPage.login(users.validUser.username,users.invalidUser.password);
    await expect(await loginPage.getErrorMessage()).toEqual(messages.invalid.password);
})

test('Verify empty username',async ({loginPage, page})=>{
    await loginPage.login('',users.validUser.password);
    await expect(await loginPage.getErrorMessage()).toEqual(messages.empty.username);
})

test('Verify empty password',async ({loginPage, page})=>{
    await loginPage.login(users.validUser.username,'');
    await expect(await loginPage.getErrorMessage()).toEqual(messages.empty.password);
})