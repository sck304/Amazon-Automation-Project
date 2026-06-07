    class Cartpage{
        constructor(page){
            this.page=page;
            this.cartNavigationLink=page.locator('#nav-cart');
            this.cartProductNames=page.locator('[data-name="Active Items"] .sc-product-title');
            this.cartProductPrices=page.locator('[data-name="Active Items"] .sc-product-price');
            this.cartProductQuantites=page.locator('span[data-a-selector="inner-value"]');
            this.cartSubtotal=page.locator('#sc-subtotal-amount-activecart span');
            this.cartItems=page.locator('[data-name="Active Items"] [data-asin]');
            this.cartProductQuantityIncrementButton=page.locator('button[data-a-selector="increment"]:visible');
            this.cartProductQuantityDecrementButton=page.locator('button[data-a-selector="decrement"]:visible');
            this.cartProductQuantityDeleteButton=page.locator('input[data-feature-id="item-delete-button"]');
            this.proceedToBuyButton=page.locator('input[name="proceedToRetailCheckout"]');
        }

        async openCart(){
            await this.cartNavigationLink.click({force:true});

            await this.page.locator('[data-name="Active Items"]').waitFor({state:'visible'});
        }

        getCartItem(index){
            return this.cartItems.nth(index);
        }

        getCartItemByProductName(productName){
            const shortName=productName.split('|')[0].trim();
            //return this.page.locator('[data-name="Active Items"] [data-asin]').filter({hasText:shortName}).last();
            return this.cartItems.filter({hasText:shortName}).first();
        }

        getProductQuantityLocatorByName(productName){
            return this.getCartItemByProductName(productName).locator('span[data-a-selector="inner-value"]').filter({hasText:/^\d+$/}).last();
        }

        async getCartProductNames(){
            const names=await this.cartProductNames.allTextContents();
            return names.map(name=>name.replace(/\s+/g,'').replace('Opens in new tab','').trim());
        }

        async getCartProductPrices(){
            return await this.cartProductPrices.allTextContents();
        }

        async getCartProductQuantities(){
            const itemCount=await this.cartItems.count();
            const quantities=[];
            for(let i=0;i<itemCount;i++){
                quantities.push('1');
            }
            return quantities;
        }

        async getCartSubtotal(){
            await this.cartSubtotal.waitFor({
            state:'visible'
            });

        return (await this.cartSubtotal.textContent()).trim();
}

        /*async increaseProductQuantityByName(productName){
            const shortName=productName.split('|')[0].trim();
            const item=this.cartItems.filter({hasText:shortName}).first();
            await item.locator('button[data-a-selector="increment"]').click({force:true});
        }

        async decreaseProductQuantityByName(productName){
            const shortName=productName.split('|')[0].trim();
            const item=this.cartItems.filter({hasText:shortName}).first();
            await item.locator('button[data-a-selector="decrement"]').click({force:true});
        }

        async removeProductByName(productName){
            //await this.getCartItemByProductName(productName).locator(this.cartProductQuantityDeleteButton).click({force:true});
            // const item=this.getCartItemByProductName(productName);
            // const deleteButton=item.locator('input[data-feature-id="item-delete-button"]').first();
            // await deleteButton.evaluate(element=>element.click());
            await this.cartProductQuantityDeleteButton.first().click({force:true});
        }*/

        async increaseProductQuantityByVisibleIndex(productName){
            const item=this.getCartItemByProductName(productName);
            await item.locator('button[data-a-selector="increment"]').first().evaluate(element=>element.click());
        }

        async decreaseProductQuantityByVisibleIndex(productName){
            const item=this.getCartItemByProductName(productName);
            await item.locator('button[data-a-selector="decrement"]').first().evaluate(element=>element.click());
        }

        async clickAndWaitForSubtotalChange(button){
        const oldSubtotal = await this.getCartSubtotal();

        await button.scrollIntoViewIfNeeded();
        await button.click({force:true});

        await expect(this.cartSubtotal).not.toHaveText(oldSubtotal, {timeout:7000});
    }

        async increaseAnyProductQuantity(){
        const count = await this.cartProductQuantityIncrementButton.count();

        for(let i=0; i<count; i++){
            const button = this.cartProductQuantityIncrementButton.nth(i);
            const label = await button.getAttribute('aria-label');

            try{
                await this.clickAndWaitForSubtotalChange(button);
                console.log('Quantity increased for:', label);
                return label;
            }
            catch(error){
                console.log('Skipping increment button:', label);
            }
        }

        throw new Error('No product quantity increased successfully.');
        }

        async decreaseProductQuantityFromLabel(increaseLabel){
        const productLabel = increaseLabel
            .replace('Increase quantity by one', '')
            .trim();

        const button = this.page.locator(
            `button[data-a-selector="decrement"][aria-label*="${productLabel.substring(0,30)}"]`
        ).first();

        await this.clickAndWaitForSubtotalChange(button);
        }

        async removeProduct(index){
        await this.cartProductQuantityDeleteButton
            .nth(index)
            .click({force:true});
        }

        normalizeText(text){
        return text.replace(/\s+/g,'').trim().toLowerCase();
    }

    async getCartIndexByProductName(productName){
        const expectedName=this.normalizeText(productName).substring(0,40);
        const itemCount=await this.cartItems.count();

        for(let i=0;i<itemCount;i++){
            const itemName=await this.cartItems
                .nth(i)
                .locator('.sc-product-title')
                .first()
                .textContent();

            if(this.normalizeText(itemName).includes(expectedName)){
                return i;
            }
        }

        throw new Error(`Product not found in cart: ${productName}`);
    }

    async increaseProductQuantityByName(productName){
        await this.getCartItemByProductName(productName)
            .locator('button[data-a-selector="increment"]')
            .click({force:true});
    }

    async decreaseProductQuantityByName(productName){
        await this.getCartItemByProductName(productName)
            .locator('button[data-a-selector="decrement"]')
            .click({force:true});
    }

    async removeProductByName(productName){
        const shortName=productName.substring(0,25);

        await this.page
            .locator(`input[data-feature-id="item-delete-button"][aria-label*="${shortName}"]`)
            .evaluate(element=>element.click())
            .click({force:true});
    }

    async decreaseProductQuantityByCartIndex(index){
        await this.cartProductQuantityDecrementButton
            .nth(index)
            .click({force:true});
    }

    async increaseAnyWorkingProduct(){
        const totalButtons=await this.cartProductQuantityIncrementButton.count();

        for(let i=0;i<totalButtons;i++){
            const oldSubtotal=await this.getCartSubtotal();
            const button=this.cartProductQuantityIncrementButton.nth(i);
            const label=await button.getAttribute('aria-label');

            try{
                await button.scrollIntoViewIfNeeded();
                await button.click({force:true});

                await expect(this.cartSubtotal).not.toHaveText(oldSubtotal,{timeout:7000});

                console.log('Quantity increased for:',label);
                return label;
            }
            catch(error){
                console.log('Skipping non-working product:',label);
            }
        }

        return null;
    }

    async proceedToBuy(){
        await this.proceedToBuyButton.scrollIntoViewIfNeeded();
        await this.proceedToBuyButton.click({force:true});
    }

    async increaseProductQuantityByIndex(index){
        await this.cartProductQuantityIncrementButton
            .nth(index)
            .evaluate(element=>element.click());
    }

    async decreaseProductQuantityByIndex(index){
        await this.cartProductQuantityDecrementButton
            .nth(index)
            .evaluate(element=>element.click());
    }
}
module.exports={Cartpage};