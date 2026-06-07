class Homepage{
    constructor(page){
        this.page=page;
        this.accountAndListsDropdown=page.locator('#nav-link-accountList');
        this.registrationLink=page.locator('#nav-flyout-ya-newCust a');
        this.credentialInputbox=page.locator('//*[@id="ap_email_login"]');
        this.continueButton=page.locator('//*[@id="continue"]/span/input');
        this.createAccountButton=page.locator('#createAccount');
        this.countryCodeSelectionDropdown=page.locator('#auth-country-picker');
        this.registrationMobileNumberInputbox=page.locator('#ap_phone_number');
        this.registrationNameInputbox=page.locator('#ap_customer_name');
        this.registrationPasswordInputbox=page.locator('#ap_password');
        this.registrationButton=page.locator('#continue');
    }

    async goTo(){
        await this.page.goto('https://www.amazon.in/');
    }

    async accountAndListsSelection(){
        await this.accountAndListsDropdown.hover();

        const registerUrl=await this.registrationLink.getAttribute('href');
        await this.page.goto(registerUrl,{
            waitUntil:'domcontentloaded'
        });
    }

    async initialCredentialEntry(mobileNumber){
        await this.credentialInputbox.pressSequentially(mobileNumber);
        await this.continueButton.click();
        await this.createAccountButton.click();
    }

    async newAccountCreation(mobileNumber,userFullName,userRegistrationPassword,mobileNumberCountryCode){
        await this.countryCodeSelectionDropdown.selectOption(mobileNumberCountryCode);
        await this.registrationMobileNumberInputbox.fill(mobileNumber);
        await this.registrationNameInputbox.fill(userFullName);
        await this.registrationPasswordInputbox.fill(userRegistrationPassword);
        await this.registrationButton.click();
    }

}
module.exports={Homepage};