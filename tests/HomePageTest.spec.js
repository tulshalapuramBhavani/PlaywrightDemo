const {test, expect } = require('@playwright/test');
test('Home Page',async ({page})=>{

await page.goto("https://www.amazon.in/");
   const pagetitle=await page.title();
   console.log('page title is :',pagetitle);
  // await expext(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
  const pageurl= await page.url();
  console.log('page url is:',pageurl);
//await expect(page).toHaveURL('https://www.amazon.in/');
await page.close();



}


)
