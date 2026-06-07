const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Login with Wrong Credentials-Invalid Password',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();

    //application launch validation
    await homePage.goTo();

    //locating login(sigin) button
    await loginPage.homepageSignInOptionLocator();

    //entering initial credentials for login(sigin), first mobile number entry & then the password entry 
    await loginPage.initialCredentialEntryOnSignIn(testData.mobileNumber,testData.userRegistrationWrongPassword);

    //once credential entry is done, click on sign in to verify valid login after account creation
    await loginPage.signIn();

    const wrongCredentialErrorMessage=page.locator('//*[@id="auth-error-message-box"]/div');
    await expect(wrongCredentialErrorMessage).toContainText('There was a problem');
    await expect(wrongCredentialErrorMessage).toContainText('Your password is incorrect');
})