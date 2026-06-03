const{test,expect}=require('@playwright/test')
test("autosuggest",async({page})=>
{

    await page.goto("https://www.google.com/");
await page.locator("textarea[name='q']").type("automation");
const list=await page.locator("div[id='Alh6id'] ul li span").all();
for(let element of list)
{
 const text=await element.textContext();
    
    if(text.includes("testing"))
    {
      await element.click();
      break;
    }
    
}












})