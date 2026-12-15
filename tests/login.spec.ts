import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test('verify successfull login',async ({page})=>{
    const loginPage=new LoginPage(page);
    await loginPage.goTo("https://www.saucedemo.com/");
    await loginPage.login('standard_user','secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})