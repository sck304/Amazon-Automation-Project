const {test, expect}=require('@playwright/test');

class Checkoutpage{

constructor(page){
    this.page=page;

    this.addressPageIdentifier=page.locator(
        'text=/Select a delivery address|Deliver to this address|Add a new address|Choose a delivery address/i'
    );

    this.useThisAddressButton=page.locator(
        'input[data-testid="Address_selectShipToThisAddress"], input[name="shipToThisAddress"], input[aria-labelledby*="address"]'
    ).first();

    this.continueButton=page.locator(
        'input[type="submit"][value="Continue"], input[aria-labelledby*="continue"], span:has-text("Continue")'
    ).first();

    this.paymentPageIdentifier=page.locator(
        'text=/Payment method|Select a payment method|UPI|Credit or debit card|Net Banking|Cash on Delivery/i'
    );

    this.upiOption=page.locator('text=/UPI|Add a new UPI ID/i');
    this.cardOption=page.locator('text=/Credit.*card|Debit.*card|Credit or debit card/i');
    this.netBankingOption=page.locator('text=/Net Banking|Netbanking/i');
    this.codOption=page.locator('text=/Cash on Delivery|Pay on Delivery/i');

    this.orderSummary=page.locator(
        'text=/Order Summary|Items|Delivery|Total|Order Total/i'
    );
}

async verifyAddressPageOrCheckoutPageLoaded(){
    await expect(
        this.addressPageIdentifier.or(this.paymentPageIdentifier).first()
    ).toBeVisible({timeout:15000});
}

async selectAddressIfAddressPageAppears(){
    const isAddressPageVisible=await this.addressPageIdentifier
        .first()
        .isVisible()
        .catch(()=>false);

    if(isAddressPageVisible){
        const addressButtonVisible=await this.useThisAddressButton
            .isVisible()
            .catch(()=>false);

        if(addressButtonVisible){
            await this.useThisAddressButton.click({force:true});
        }
    }
}

async continueToPaymentIfNeeded(){
    const continueVisible=await this.continueButton
        .isVisible()
        .catch(()=>false);

    if(continueVisible){
        await this.continueButton.click({force:true});
    }

    await expect(this.paymentPageIdentifier.first())
        .toBeVisible();
}

async verifyPaymentPage(){
    await expect(this.paymentPageIdentifier.first())
        .toBeVisible();

    await expect(this.upiOption.first())
        .toBeVisible();

    await expect(this.cardOption.first())
        .toBeVisible();

    await expect(this.netBankingOption.first())
        .toBeVisible();

    const codVisible=await this.codOption.first()
        .isVisible()
        .catch(()=>false);

    console.log('COD/Pay on Delivery visible:',codVisible);

    await expect(this.orderSummary.first())
        .toBeVisible();

    console.log('Payment page validated successfully. Stopping execution before placing order.');
}

}

module.exports={Checkoutpage};