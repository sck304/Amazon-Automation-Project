class Logoutpage{

    constructor(page){
        this.page=page;

        this.accountLists=page.locator('#nav-link-accountList');
        this.signOutButton=page.locator('#nav-item-signout');
        this.amazonLogo=page.locator('#nav-logo-sprites');
    }

    async logout(){

    //go back to homepage because after login Amazon may stay on OTP/auth page
    await this.page.goto('https://www.amazon.in/',{
        waitUntil:'domcontentloaded'
    });

    await this.accountLists.waitFor({
        state:'visible'
    });

    await this.accountLists.hover();

    const signOutVisible=await this.signOutButton
        .isVisible()
        .catch(()=>false);

    if(signOutVisible){
        await this.signOutButton.click({force:true});
        console.log('User logged out successfully.');
    }
    else{
        console.log('Sign Out option not visible. Login may not be completed due to OTP/security verification.');
    }
}

}

module.exports={Logoutpage};