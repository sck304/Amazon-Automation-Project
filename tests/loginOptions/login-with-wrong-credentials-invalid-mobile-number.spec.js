const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Login with Wrong Credentials-Invalid Mobile Number',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();

    //application launch validation
    await homePage.goTo();

    //locating login(sigin) button
    await loginPage.homepageSignInOptionLocator();

    //entering initial credentials for login(sigin), first mobile number entry & then the password entry 
    await loginPage.enterOnlyMobileNumber(testData.wrongMobileNumber);

    const wrongCredentialErrorMessage=page.locator('//*[@id="invalid-phone-alert"]/div');
    await expect(wrongCredentialErrorMessage).toContainText('Invalid mobile number');
})