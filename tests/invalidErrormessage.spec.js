
const{test,expect}=require('@playwright/test')
test("invalidloginmessage",async function({page})
{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.getByPlaceholder("Username").fill("Admin");
await page.screenshot({path:'screenshot.png',fullpage:true});
await page.getByPlaceholder("Password").fill("aewdfdgd");
await page.locator("//*[text()=' Login ']").screenshot({path:'screenshot.png'});
await page.locator("//*[text()=' Login ']").click();
const errormessage=await page.locator("//p[text()='Invalid credentials']").textContent();
 console.log("error message",errormessage);
 expect(errormessage.includes("Invalid")).toBeTruthy();
expect(errormessage==="Invalid credentials").toBeTruthy();


})