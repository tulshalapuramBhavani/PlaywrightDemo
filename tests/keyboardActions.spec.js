const{test,expect}=require('@playwright/test')
test('actions',async function({page})
{
    await page.goto('https://www.google.com/')
    await page.locator("textarea[name='q']").fill("selenium Automation");
await page.keyboard.down('Shift');
await page.keyboard.press('ArrowLeft');
for(let i=0;i<6;i++)
{
    await page.keyboard.press('ArrowLeft');
    
}
await page.keyboard.press('Backspace');
await page.keyboard.up('Shift');


    //await page.keyboard.press('Control+A');

    //await page.keyboard.press('Backspace');
    



})







