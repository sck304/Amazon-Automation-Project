class Productsearchpage{
    constructor(page){
        this.page=page;
        /*this.accountAndListsDropdown=page.locator('#nav-link-accountList');
        this.registrationLink=page.locator('#nav-flyout-ya-newCust a');
        this.credentialInputbox=page.locator('//*[@id="ap_email_login"]');
        this.continueButton=page.locator('//*[@id="continue"]/span/input');*/
        this.searchInputBox=page.locator('#twotabsearchtextbox');
        this.searchIcon=page.locator('#nav-search-submit-button');
        this.searchResults=page.locator('[data-component-type="s-search-result"]');
        this.addToCartButton=page.locator('//*[@id="add-to-cart-button"]');
    }

    /*async homepageSignInOptionLocator(){
        await this.accountAndListsDropdown.hover();

        const signInUrl=await this.homepageSignInButton.getAttribute('href');
        await this.page.goto(signInUrl,{
            waitUntil:'domcontentloaded'
        });
    }

    async initialCredentialEntryOnSignIn(mobileNumber,userRegistrationPassword){
        await this.signInCredentialEntry.fill(mobileNumber);
        await this.continueButton.click();
        await this.signInPassword.fill(userRegistrationPassword);
    }

    async signIn(){
        await this.signInButton.click();
    }*/

    async productSearch(productCategory){
        await this.searchInputBox.fill(productCategory);
        await this.searchIcon.click();
    }

    //for single product base flow working
    /*async selectProducts(){
        //await this.searchResults.nth(0).click();
        // await this.searchResults.nth(1).click();
        // await this.searchResults.nth(2).click();
        // await this.searchResults.nth(3).click();
        const firstProductLink=this.searchResults.nth(0).locator('a:has(h2)').first();
        const [productPage]=await Promise.all([
            this.page.context().waitForEvent('page'),
            firstProductLink.click()
        ]);

        await productPage.locator('span#productTitle').waitFor({
            state:'visible'
        });

        return productPage;
    }*/

    async selectProducts(productIndex){

        const productLink=this.searchResults.nth(productIndex).locator('a:has(h2)').first();

        await productLink.scrollIntoViewIfNeeded();

        const [productPage]=await Promise.all([
            this.page.context().waitForEvent('page'),
            productLink.click({force:true})
        ]);

        await productPage.locator('span#productTitle').waitFor({
            state:'visible'
        });

    return productPage;
       
    }
    
}
module.exports={Productsearchpage}