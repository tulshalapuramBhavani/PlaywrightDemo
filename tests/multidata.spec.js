const { test, expect } = require('@playwright/test');
const testdata = JSON.parse(JSON.stringify(require("./testdata.json")));

test.describe("data driven test", function() {

    for (const data of testdata) {
        
        // 1. CHANGED: Double quotes replaced with backticks
        test.describe(`login with users ${data.id}`, function() {
           
            // 2. CHANGED: Double quotes replaced with backticks
            test(`login data`, async ({ page }) => {

              await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
              await page.getByPlaceholder("Username").fill(testdata.username);
              await page.getByPlaceholder("Password").fill(testdata.password);
              await page.pause();

            });

        })

    }

})
