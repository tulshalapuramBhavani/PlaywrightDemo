exports.HomePage=
class HomePage
{
    constructor(page)
    {
        this.page=page;
        //this.product="//a[text()='Samsung galaxy s6']";
        this.productlist="//div[@id='tbodyid']//div/h4/a";
        this.addtocart="//a[text()='Add to cart']";
    }

       async addproductToCart(productname)
    {

        // await this.page.locator(this.product).click();

    //await this.page.locator(this.addtocart).click();

        const products=await this.page.$$(this.productlist);
        for(const product of products)
        {
            console.log(await product.textContent());
           if(productname ===await product.textContent())
           {
            product.click();
               
               break;
           }

        }
        
    }  
    
    async ClickonAddtoCart()
    {
        await this.page.locator(this.addtocart).click();
        
       await this.page.on('dialog', async dialog=>
       {
              if(dialog.message().includes('added'))   
                {
                    await dialog.accept();
                }   
       })
    }
    




    
}

   
    
    
