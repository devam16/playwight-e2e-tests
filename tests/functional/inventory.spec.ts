import { test, expect } from '@playwright/test';    
    

test.describe('Inventory management', () => {

    test.beforeEach('Navigate to the inventory page', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
    });

    test('List out all the product with non zero values', async ({ page }) => {
        let inventoryMap = new Map<string, string>();
        let listOfAllInventoryName = await page.locator("//div[@data-test='inventory-item-name']").all();
        for (let invText of listOfAllInventoryName){
            let invName=await invText.textContent();
            let invPrice = await invText.locator("xpath=/ancestor::div[@data-test='inventory-item']//div[@data-test='inventory-item-price']").textContent();
            // console.log("Price of the product is : " + invPrice);
            if (invName !== null && invPrice !== null) {
            inventoryMap.set(invName.trim(), invPrice.trim());
            }
        }
        
        for (let [key, value] of inventoryMap) {
                console.log("Inventory Name: " + key);
                console.log("Inventory Price: " + value);
            }

    });

});