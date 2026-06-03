exports.cartpage=
class cartpage{

    constructor(page)
    {
        this.page=page;
        this.cartlist="//tbody[@id='tbodyid']/tr/td[2]";
    }

    async productaddedtocart(cart)
    {
        const productsincart=await this.page.$$(this.cartlist);
        for(const cartin of productsincart)
        {
            console.log(await cartin.textContent());
           if(cart ===await cartin.textContent())
           {
               return true;
               break;
           }

        }
    }   
}