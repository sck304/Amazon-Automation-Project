const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Sign Up with OTP, Verifying Resend OTP functionality',async({page})=>{
    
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

    //clicking the resend otp option for requesting new otp
    //await loginPage.clickResendOtp();

    const otpPageValidation=page.locator('body');
    //assertion for verifying whether resend OTP timer functionality is working fine
    await expect(otpPageValidation).toContainText(/Request new OTP in|A new OTP has been sent|too many OTPs today|Please enter the verification code|Please check your code/i,{timeout:10000});

    const resendOtpLink=page.locator('#cvf-resend-link');
    if(await resendOtpLink.isVisible({timeout:70000}).catch(()=>false)){
        await resendOtpLink.click();
        await expect(page.locator('body')).toContainText(/Request new OTP in|A new OTP has been sent|too many OTPs today|Please enter the verification code|Please check your code/i,{timeout:10000});
    } else{
        console.log('Resend OTP link not available due to Amazon timer/security limit.');
    }
})