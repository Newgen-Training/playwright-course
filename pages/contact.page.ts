import { Locator, Page } from "@playwright/test";

class ContactPage {
    private page: Page;
    nameInput: Locator;
    emailInput: Locator;
    phoneInput: Locator;
    messageInput: Locator;
    submitButton: Locator;
    successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.locator('#evf-277-field_ys0GeZISRs-1')
        this.emailInput = page.locator('#evf-277-field_LbH5NxasXM-2')
        this.phoneInput = page.locator('#evf-277-field_66FR384cge-3')
        this.messageInput = page.locator('.contact-message textarea')
        this.submitButton = page.locator('#evf-submit-277')
        this.successMessage = page.locator('div[role="alert"]');
    }  

    async navigate() {
        await this.page.goto("https://practice.sdetunicorns.com/contact/");
    }

    async submitForm(name: string, email: string, phone: string, message: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
        await this.messageInput.fill(message);

        await this.page.waitForTimeout(5000); // Wait for 5 seconds before clicking the submit button
        await this.submitButton.click();
    }
} 

    export default ContactPage;