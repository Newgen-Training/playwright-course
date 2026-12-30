import {test, expect } from '@playwright/test'
import CartPage from '../pages/cart.page';

import * as path from 'path';

test.describe('Upload file', () => {
    test('Upload file and verify successfully', async ({ page }) => {
        const cartPage = new CartPage(page);

        await page.goto("https://practice.sdetunicorns.com/cart/");

   const filePath = path.join(__dirname, '../data/logo.png');

    await page.setInputFiles('input#upfile_1', filePath);

    //page.waitForTimeout(10000);

    // await page.locator('#upload_1').click();

    await cartPage.uploadComponent().uploadFile(filePath);

    //await expect(page.locator('#wfu_messageblock_header_1_label_1')).toContainText('uploaded successfully', { timeout: 5000 });
   
    await expect(cartPage.uploadComponent().successTxt).toContainText('uploaded successfully');
})

}) 