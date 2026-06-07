class Productdetailpage{
    constructor(page){
        this.page=page;
        this.productName=page.locator('span#productTitle');
        this.productPrice=page.locator('#corePriceDisplay_desktop_feature_div .a-price .a-offscreen').nth(1);
        this.addToCartButton=page.locator('input#add-to-cart-button, button#add-to-cart-button, input[name="submit.add-to-cart"], button[name="submit.add-to-cart"]').last();
        this.cartItemCount=page.locator('#nav-cart-count');
    }

    async getProductName(){
        if(await this.productName.isVisible().catch(()=>false)){ 
        return (await this.productName.textContent()).trim();
        }
        console.log('Product title not available.Skipping this product.');
        return null;
    }

    async getProductPrice(){
        const priceTexts=await this.page.locator('.a-price .a-offscreen').allTextContents();
        for(const price of priceTexts){
            if(price && price.trim().includes('₹')){
                return price.trim();
            }
        }
        console.log('Product price not available for this product.');
        return null;
    }

    async getCartItemCount(){
        return (await this.cartItemCount.textContent()).trim();
    }

    async addToCartFunctionality(){
        if(await this.addToCartButton.isVisible().catch(()=>false)){ 
        await this.addToCartButton.click({force:true});
        return true;
        }
        console.log('Add to Cart button not available for this product.');
        return false;
    }
}
module.exports={Productdetailpage};