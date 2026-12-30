import { test, expect } from '@playwright/test';

test.describe('example' , () => {

test('Positive login scenario', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory\.html$/);

});

test('Failed login scenario', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login--button').click();

    await expect(page).toHaveURL(/inventory\.html$/);

});

test.skip('Negative login scenario', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('wrong_user');

    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

})

})