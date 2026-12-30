import {test, expect } from '@playwright/test'
import ContactPage from '../pages/contact.page';

test.describe('Contact', () => {
   let contactPage: ContactPage;

test('Navigate to contact and fill the details and verify', async ({ page }) => {
    contactPage = new ContactPage(page);
    const { faker } = await import('@faker-js/faker');

    //url
    //await page.goto("https://practice.sdetunicorns.com/contact/");
    await contactPage.navigate();

    //await contactPage.submitForm("Test Name", "Test@gmail.com", "123456789", "Test message");
    
    await contactPage.submitForm(faker.person.fullName(), faker.internet.email(), faker.phone.number(), faker.lorem.paragraphs(2));
    
    await expect(contactPage.successMessage).toHaveText("Thanks for contacting us! We will be in touch with you shortly");
    
    
    //name
    // await page.locator('#evf-277-field_ys0GeZISRs-1').fill("Name");

    // await page.locator('#evf-277-field_LbH5NxasXM-2').fill("name@gmail.com");

    // await page.locator('#evf-277-field_66FR384cge-3').fill("123455678");

    // await page.locator('.contact-message textarea').fill("Test message");

     //await page.locator('#evf-277-field_yhGx3FOwr2-4').fill("Test message");

     //await expect.soft(page.locator('#evf-277-field_yhGx3FOwr2-4')).toHaveText("Failed messsage");

    //submit

   // await page.locator('#evf-submit-277').click();

    //verify - assertion

   // const successalert = page.locator('div[role="alert"]');

    //await expect(successalert).toHaveText("Thanks for contacting us! We will be in touch with you shortly");

})

})