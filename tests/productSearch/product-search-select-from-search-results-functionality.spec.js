const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const {Productsearchpage}=require('../../pages/Productsearchpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Product Search & Selection from Search Results Performed by Logged In User',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();
    const productsearchPage=pomManager.getProductsearchpage();

    //application launch validation
    await homePage.goTo();

    //locating login(sigin) button
    //await loginPage.homepageSignInOptionLocator();

    //entering initial credentials for login(sigin), first mobile number entry & then the password entry 
    //await loginPage.initialCredentialEntryOnSignIn(testData.mobileNumber,testData.userRegistrationPassword);

    //once credential entry is done, click on sign in to verify valid login after account creation
    //await loginPage.signIn();

    //validating successful login, username to be displayed after successful login
    //const loginValidation=page.locator('body');
    //await expect(loginValidation).toContainText(/Hello|Account|Your Account|Authentication required|Enter OTP|verification code|Please enter the verification code/i,{timeout:15000});

    //navigate back to homepage for product search
    //await homePage.goTo();

    //once user is logged in, searching products through productname in search box
    await productsearchPage.productSearch(testData.productCategory);

    //select products from displayed search results
    await productsearchPage.selectProducts();

    const productPages=await productsearchPage.selectProducts(testData.numberOfProducts);
    for(const productPage of productPages){
        await expect(productPage.locator('#productTitle')).toBeVisible();
    }
})