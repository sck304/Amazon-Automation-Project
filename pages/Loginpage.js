class Loginpage{
    constructor(page){
        this.page=page;
        this.accountAndListsDropdown=page.locator('#nav-link-accountList');
        this.homepageSignInButton=page.locator('#nav-flyout-ya-signin a[data-nav-role="signin"]');
        this.signInPassword=page.locator('#ap_password');
        this.signInCredentialEntry=page.locator('#ap_email_login');
        this.continueButton=page.locator('//*[@id="continue"]/span/input');
        this.signInButton=page.locator('#signInSubmit');
        this.signInWithOtpButton=page.locator('#continue');
        this.otpInputBox=page.locator('//*[@id="cvf-input-code"]');
        this.otpVerificationButton=page.locator('//*[@id="cvf-submit-otp-button"]/span/input');
        this.resendOtpLink=page.locator('#cvf-resend-link');
        this.sendOtpBySmsButton=page.locator('#secondary_channel_button input');
        //back navigaton to default signin option using password
        this.signInWithPasswordButton=page.locator('//*[@id="continue"]');
    }

    async homepageSignInOptionLocator(){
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
    }

    async signInWithOtp(){
        await this.signInWithOtpButton.click();
    }

    
    //by default otp sent to user on WhatsApp
    async whatsAppOtpEntry(whatsAppOtp){
        await this.otpInputBox.fill(whatsAppOtp);
        await this.otpVerificationButton.click();
    }

    //clicking the resend otp option for requesting new otp
    async clickResendOtp(){
        await this.resendOtpLink.click();
    }

    async sendOtpViaSms(){
        await this.sendOtpBySmsButton.click();
    }

    //when requested otp sent to user through SMS
    async smsOtpEntry(smsOtp){
        await this.otpInputBox.fill(smsOtp);
        await this.otpVerificationButton.click();
    }

    async enterOnlyMobileNumber(wrongMobileNumber){
        await this.signInCredentialEntry.fill(wrongMobileNumber);
        await this.continueButton.click();
    }

}
module.exports={Loginpage}