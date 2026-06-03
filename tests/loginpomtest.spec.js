import {test,expect} from '@playwright/test';
import { LoginPage } from './Pages/loginpage';
import {HomePage} from './Pages/homepage';
import { cartpage } from './Pages/cartpage';

test('test', async ({page}) =>
{

    const login=new LoginPage(page);
    await login.gotologinpage();
      
    await login.login("pavanol","test@123");
    await page.waitForTimeout(3000);

    const homepage=new HomePage(page);
    homepage.addproductToCart("Samsung galaxy s6");
    homepage.ClickonAddtoCart();
    await page.waitForTimeout(3000);

const cartproductpage=new cartpage(page);

await page.waitForTimeout(3000);
await cartproductpage.productaddedtocart("Samsung galaxy s6");


})