import { Locator, Page } from '@playwright/test';

class HomePage {
    // page: any;
    // getStartedBtn: any;
    // headingText: any;
    // homelink: any;
    // searchIcon: any;


    page: Page;
    getStartedBtn: Locator;
    headingText: Locator;
    homelink: Locator;
    searchIcon: Locator;

    constructor(page: Page) {
    this.page = page;
    this.getStartedBtn = page.locator('#get-started')
    this.headingText = page.locator('text=Think different. Make different.')
    this.homelink = page.locator('#zak-primary-menu >> text=Home');
    this.searchIcon = page.locator('//*[contains(@class,"desktop")]//*[@class="zak-header-search__toggle"]');
    }

    async navigate() {
         await this.page.goto("https://practice.sdetunicorns.com/");
    }

}

export default HomePage;