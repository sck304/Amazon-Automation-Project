const { test, expect } = require('@playwright/test');
const { POManager } = require('../../pages/POManager');
const { Productdetailpage } = require('../../pages/Productdetailpage');
const { Cartpage } = require('../../pages/Cartpage');
const testData = require('../../testdata/userRegistrationData.json');

test('Product Search, Add to Cart & Cart Validation', async ({ page }) => {

    const pomManager = new POManager(page);
    const homePage = pomManager.getHomepage();
    const productsearchPage = pomManager.getProductsearchpage();

    await homePage.goTo();
    await productsearchPage.productSearch(testData.productCategory);

    const expectedCartItems = [];
    const requiredProducts = Number(testData.numberOfProducts);

    let productIndex = 0;
    const maxProductsToCheck = 12;
    let lastProductPage;

    while (expectedCartItems.length < requiredProducts && productIndex < maxProductsToCheck) {

        let productPage;

        try {
            productPage = await productsearchPage.selectProducts(productIndex);
        } catch (error) {
            console.log(`Skipping product index ${productIndex}`);
            productIndex++;
            continue;
        }

        productIndex++;

        if (!productPage) continue;

        const productDetailPage = new Productdetailpage(productPage);

        const productName = await productDetailPage.getProductName();
        if (productName === null) {
            await productPage.close();
            continue;
        }

        const productPrice = await productDetailPage.getProductPrice();
        if (productPrice === null) {
            await productPage.close();
            continue;
        }

        const isProductAdded = await productDetailPage.addToCartFunctionality();

        if (isProductAdded) {
            expectedCartItems.push({
                productName,
                productPrice,
                quantity: 1
            });

            lastProductPage = productPage;
            console.log(`${productName} added successfully.`);
        }
    }

    expect(expectedCartItems.length).toBe(requiredProducts);
    console.log(expectedCartItems);

    await lastProductPage.bringToFront();

    const cartnavigationPage = new Cartpage(lastProductPage);
    await cartnavigationPage.openCart();

    const normalizeText = (text) =>
        text.replace(/\s+/g, '').replace('Opens in new tab', '').trim();

    const normalizePrice = (priceText) =>
        Number(priceText.replace(/₹/g, '').replace(/,/g, '').trim().split('.')[0]);

    const expectedProductNames = expectedCartItems.map(item => normalizeText(item.productName));
    const expectedProductPrices = expectedCartItems.map(item => normalizePrice(item.productPrice));
    const expectedProductQuantities = expectedCartItems.map(item => String(item.quantity));

    const productNamesReceivedFromCart = await cartnavigationPage.getCartProductNames();
    const normalizedCartProductNames = productNamesReceivedFromCart.map(name => normalizeText(name));

    for (const expectedName of expectedProductNames) {
        expect(
            normalizedCartProductNames.some(cartName => cartName.includes(expectedName))
        ).toBeTruthy();
    }

    const productPricesReceivedFromCart = await cartnavigationPage.getCartProductPrices();

    const actualProductPrices = productPricesReceivedFromCart.map(price => {
        const match = price.match(/₹[\d,]+(\.\d{2})?/);
        return normalizePrice(match[0]);
    });

    expect(actualProductPrices).toEqual(expect.arrayContaining(expectedProductPrices));

    const productQuantitiesReceivedFromCart = await cartnavigationPage.getCartProductQuantities();
    console.log('Cart Quantities:', productQuantitiesReceivedFromCart);

    expect(productQuantitiesReceivedFromCart).toEqual(
        expect.arrayContaining(expectedProductQuantities)
    );

    const productSubtotalReceivedFromCart = await cartnavigationPage.getCartSubtotal();

    const expectedSubtotal = expectedCartItems.reduce((total, item) => {
        const price = normalizePrice(item.productPrice);
        return total + (price * item.quantity);
    }, 0);

    const actualSubtotal = normalizePrice(productSubtotalReceivedFromCart);

    expect(actualSubtotal).toBe(expectedSubtotal);

    console.log('Expected Cart Items:', expectedCartItems);
    console.log('Expected Subtotal:', expectedSubtotal);
    console.log('Actual Subtotal:', actualSubtotal);

    // increase quantity for first product

let oldSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal before first quantity increase:",oldSubtotal);

await cartnavigationPage.increaseProductQuantityByIndex(3);

await expect(cartnavigationPage.cartSubtotal)
.not.toHaveText(oldSubtotal,{timeout:10000});

expectedCartItems[0].quantity++;

let newSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal after first quantity increase:",newSubtotal);


// increase quantity for second product

oldSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal before second quantity increase:",oldSubtotal);

await cartnavigationPage.increaseProductQuantityByIndex(2);

await expect(cartnavigationPage.cartSubtotal)
.not.toHaveText(oldSubtotal,{timeout:10000});

expectedCartItems[1].quantity++;

newSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal after second quantity increase:",newSubtotal);

// decrease quantity

oldSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal before quantity decrease:",oldSubtotal);

await cartnavigationPage.decreaseProductQuantityByIndex(3);

await expect(cartnavigationPage.cartSubtotal)
.not.toHaveText(oldSubtotal,{timeout:10000});

expectedCartItems[0].quantity--;

newSubtotal=await cartnavigationPage.getCartSubtotal();
console.log("Subtotal after quantity decrease:",newSubtotal);

// Remove 1 product
const removeIndex=expectedCartItems.length-1;
const removedProductName=expectedCartItems[removeIndex].productName;

oldSubtotal=await cartnavigationPage.getCartSubtotal();
console.log('Subtotal before product removal:',oldSubtotal);

await cartnavigationPage.removeProductByName(removedProductName);

await expect(cartnavigationPage.cartSubtotal)
.not.toHaveText(oldSubtotal);

expectedCartItems.splice(removeIndex,1);

newSubtotal=await cartnavigationPage.getCartSubtotal();
console.log('Subtotal after product removal:',newSubtotal);


// Final subtotal validation
const updatedExpectedSubtotal=expectedCartItems.reduce((total,item)=>{
    const price=normalizePrice(item.productPrice);
    return total+(price*item.quantity);
},0);

const updatedSubtotalReceivedFromCart=await cartnavigationPage.getCartSubtotal();
const updatedActualSubtotal=normalizePrice(updatedSubtotalReceivedFromCart);

expect(updatedActualSubtotal).toBe(updatedExpectedSubtotal);

console.log('Updated Expected Cart Items:',expectedCartItems);
console.log('Updated Expected Subtotal:',updatedExpectedSubtotal);
console.log('Updated Actual Subtotal:',updatedActualSubtotal);


// Proceed to Buy
await cartnavigationPage.proceedToBuy();

const checkoutPage=pomManager.getCheckoutpage();

await checkoutPage.verifyAddressPageOrCheckoutPageLoaded();

await checkoutPage.selectAddressIfAddressPageAppears();

await checkoutPage.continueToPaymentIfNeeded();

await checkoutPage.verifyPaymentPage();

// stop execution here - do not place order
console.log('Checkout validation completed. Test stopped before placing order.');

})