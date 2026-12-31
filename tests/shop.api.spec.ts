import { test, expect } from '@playwright/test';
import ShopPage from '../pages/shop.page';

test.use({ baseURL: 'https://practice-react.sdetunicorns.com/' });

test.describe('Shop Page', () => {
    let shopPage: ShopPage;
    
    test('Shop shows the product from API', async ({ page }) => {
        const shopPage = new ShopPage(page);
        
        const responsePromise = page.waitForResponse('**/api/test/products');
        await shopPage.navigate();
        const response = await responsePromise;
        expect(response.status()).toBe(200);

        const products = await response.json();
        expect(products.length).toBeGreaterThan(0);
        //console.log(products[0].name, products[0].price);

        for (const product of products) {
            await expect(shopPage.productName(product.name)).toBeVisible();
        }
    })
})