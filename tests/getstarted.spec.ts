import {test, expect } from '@playwright/test'

test('Navigate to Get started and click and verify the url', async ({ page }) => {
    await page.goto("https://practice.sdetunicorns.com/");

    await page.locator('#get-started').click();

    await expect(page).toHaveURL("/#get-started");

    await expect(page).toHaveTitle("Practice E-Commerce Site – SDET Unicorns");

})