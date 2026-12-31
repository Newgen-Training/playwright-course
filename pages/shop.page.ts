import { Page } from '@playwright/test';

class ShopPage {
    noResultsTxt(noResultsTxt: any) {
        throw new Error('Method not implemented.');
    }
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto('/shop-grid-standard');
    }   

    productName(name: string) {
        return this.page.getByRole('heading', { name, exact: true });
    }

}

export default ShopPage;





