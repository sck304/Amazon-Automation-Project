const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Sign Up with OTP',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();

    //application launch validation
    await homePage.goTo();

    //locating login(sigin) button
    await loginPage.homepageSignInOptionLocator();

    //entering initial credentials for login(sigin), first mobile number entry & then the password entry 
    await loginPage.initialCredentialEntryOnSignIn(testData.mobileNumber,testData.userRegistrationPassword);
    
    //once credential entry is done, click on sign in to verify valid login after account creation
    await loginPage.signInWithOtp();

    //by default amazon send's otp to user on whatsapp, entering the received otp to verify the signInWithOtp option
    await loginPage.whatsAppOtpEntry(testData.whatsAppOtp);
})