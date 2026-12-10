import { test, expect } from '@playwright/test';    
    

test.describe('Makwe an appointment', () => {
    
    test.beforeEach('Navigate to the appointment page', async ({ page }) => {
        await page.goto('https://katalon-demo-cura.herokuapp.com/');
        await page.getByRole('link', { name: 'Make Appointment' }).click();
        await page.getByLabel('Username').click();
        await page.getByLabel('Username').fill('John Doe');
        await page.getByLabel('Password').click();
        await page.getByLabel('Password').fill('ThisIsNotAPassword');
        await page.getByRole('button', { name: 'Login' }).click();
    });

    test('make an appointment', async ({ page }) => {

    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
    await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
    await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
    await page.getByRole('radio', { name: 'Medicare' }).check();
    await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
    await page.getByRole('cell', { name: '16' }).click();
    await page.getByRole('textbox', { name: 'Comment' }).click();
    await page.getByRole('textbox', { name: 'Comment' }).fill('This is appointment');
    await page.getByRole('button', { name: 'Book Appointment' }).click();
    await expect(page.getByRole('heading', { name: 'Appointment Confirmation' })).toBeVisible();
    await expect(page.locator('#summary')).toContainText('Please be informed that your appointment has been booked as following:');
    await page.getByRole('link', { name: 'Go to Homepage' }).click();
    await expect(page.locator('h1')).toBeVisible();

    });

});
    


