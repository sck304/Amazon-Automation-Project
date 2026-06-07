const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const testData=require('../../testdata/userRegistrationData.json');

test('User Registration',async({page})=>{

    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();

    //application launch validation
    await homePage.goTo();

    //locating account & lists dropdown & selecting start here option for user registartion
    await homePage.accountAndListsSelection();

    //initial credential entry i.e. either mobile number/email required for proceeding forward with user registration process
    await homePage.initialCredentialEntry(testData.mobileNumber);

    //entering user details for new account creation
    await homePage.newAccountCreation(testData.mobileNumber,testData.userFullName,testData.userRegistrationPassword,testData.mobileNumberCountryCode);
})