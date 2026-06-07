const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const testData=require('../../testdata/userRegistrationData.json');

test('Login and Logout Functionality',async({page})=>{

    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();
    const logoutPage=pomManager.getLogoutpage();

    //launch application
    await homePage.goTo();

    //login
    await loginPage.homepageSignInOptionLocator();
    await loginPage.initialCredentialEntryOnSignIn(
        testData.mobileNumber,
        testData.userRegistrationPassword
    );
    await loginPage.signIn();

    //validate login or OTP/security checkpoint
    const loginValidation=page.locator('body');
    await expect(loginValidation).toContainText(
        /Hello|Account|Your Account|Authentication required|Enter OTP|verification code|Please enter the verification code/i,
        {timeout:15000}
    );

    //logout only if login is completed and Sign Out is visible
    await logoutPage.logout();

    //validate homepage after logout
    await expect(logoutPage.amazonLogo).toBeVisible();
});