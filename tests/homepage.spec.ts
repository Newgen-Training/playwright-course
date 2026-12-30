import {test, expect } from '@playwright/test'
import HomePage from '../pages/home.page';

test.describe('Home', () => {
   let homePage: HomePage;

   test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
   })

   
test('Open Home Page', async ({ page }) => {
    //homePage = new HomePage(page);

    //await page.goto("https://practice.sdetunicorns.com/");
    //await homePage.navigate();

    //const headingText = page.locator('text=Think different. Make different.');

    const headingText = homePage.headingText;

    await expect(headingText).toBeVisible();

})

test('Verify home link is enabled using text and css selector', async ({ page }) => {
    //homePage = new HomePage(page);
   //await page.goto("https://practice.sdetunicorns.com/");
    //await homePage.navigate();

    //const homeText = page.locator('#zak-primary-menu >> text=Home');

    const homeText = homePage.homelink;

    await expect(homeText).toBeEnabled();
    
})

test('Verify Search icon is visible using xpath', async ({ page }) => {
   //homePage = new HomePage(page);
    //await page.goto("https://practice.sdetunicorns.com/");
    //await homePage.navigate();

    //const searchIcon = page.locator('//*[contains(@class,"desktop")]//*[@class="zak-header-search__toggle"]');

    const searchIcon = homePage.searchIcon;

    await expect(searchIcon).toBeVisible();
    
})
test('Navigate to Get started and click and verify the url', async ({ page }) => {
    //homePage = new HomePage(page);

    //await page.goto("https://practice.sdetunicorns.com/");
    //await homePage.navigate();

    //await page.locator('#get-started').click();

    await homePage.getStartedBtn.click();

    await expect(page).toHaveURL("https://practice.sdetunicorns.com/#get-started");

})

})