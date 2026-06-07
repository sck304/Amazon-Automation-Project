const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const {Productsearchpage}=require('../../pages/Productsearchpage');
const {Productdetailpage}=require('../../pages/Productdetailpage');
const {Cartpage}=require('../../pages/Cartpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Product Search, Add to Cart & Cart Validation',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();
    const productsearchPage=pomManager.getProductsearchpage();
    const productdetailPage=pomManager.getProductdetailpage();

    //application launch validation
    await homePage.goTo();

    //once user is logged in, searching products through productname in search box
    await productsearchPage.productSearch(testData.productCategory);

   //for adding multiple products to cart
   const expectedCartItems=[];
   const requiredProducts=Number(testData.numberOfProducts);

   let productIndex=0;
   const maxProductsToCheck=12;
   let lastProductPage;
   while(expectedCartItems.length<requiredProducts && productIndex<maxProductsToCheck){ 

   let productPage;

   try{ 
    productPage=await productsearchPage.selectProducts(productIndex);
   }
   catch(error){ 
   console.log(`Skipping product index ${productIndex} because product link was not clickable.`);
   productIndex++;
   continue;
   }

   productIndex++;

   if(!productPage){
    console.log(`Skipping because product page was not opened.`);
    continue;
   }

   const productDetailPage=new Productdetailpage(productPage);

   const productName=await productDetailPage.getProductName();

   if(productName===null){
    console.log('Skipping product because product title is not available');
    await productPage.close();
    continue;
   }

   const productPrice=await productDetailPage.getProductPrice();

   if(productPrice===null){
    console.log("Skipping product because price is not available");
    await productPage.close();
    continue;
   }

   const isProductAddded=await productDetailPage.addToCartFunctionality();

   if(isProductAddded){ 
   expectedCartItems.push({
    productName:productName,
    productPrice:productPrice,
    quantity:1
   });

   lastProductPage=productPage;

   console.log(`${productName} added successfully.`);
}
}

   expect(expectedCartItems.length).toBe(requiredProducts);
   const lastProductDetailPage=new Productdetailpage(lastProductPage);
   const cartCount=await lastProductDetailPage.getCartItemCount();
   expect(Number(cartCount)).toBe(expectedCartItems.length);
   console.log(expectedCartItems);

   //opening cart to view added products 
   const cartnavigationPage=new Cartpage(lastProductPage);
   await cartnavigationPage.openCart();

   const normalizeText=(text)=>text.replace(/\s+/g,'').replace('Opens in new tab','').trim();

   const expectedProductNames=expectedCartItems.map(item=>normalizeText(item.productName));

   const normalizePrice=(priceText)=>Number(priceText.replace(/₹/g,'').replace(/,/g,'').trim().split('.')[0]);

   const expectedProductPrices=expectedCartItems.map(item=>normalizePrice(item.productPrice));

   const expectedProductQuantities=expectedCartItems.map(item=>String(item.quantity));

   //getting the product names from cart
   const productNamesReceivedFromCart=await cartnavigationPage.getCartProductNames();
   const normalizedCartProductNames=productNamesReceivedFromCart.map(name=>normalizeText(name));
   for(const expectedName of expectedProductNames){ 
        expect(normalizedCartProductNames.some(cartName=>cartName.includes(expectedName))).toBeTruthy();
   }

   //getting the product prices from cart
    const productPricesReceivedFromCart=await cartnavigationPage.getCartProductPrices();
    const actualProductPrices=productPricesReceivedFromCart.map(price=>{const match=price.match(/₹[\d,]+(\.\d{2})?/);
        return normalizePrice(match[0]);
    });
    expect(actualProductPrices).toEqual(expect.arrayContaining(expectedProductPrices));

    //getting the product quantities from cart
    const productQuantitiesReceivedFromCart=await cartnavigationPage.getCartProductQuantities();
    console.log('Cart Quantities:',productQuantitiesReceivedFromCart);
    expect(productQuantitiesReceivedFromCart).toEqual(expect.arrayContaining(expectedProductQuantities));

    //getting the subbtotal amount from cart
    const productSubtotalReceivedFromCart=await cartnavigationPage.getCartSubtotal();

    //calculating expected subtotal
    const expectedSubtotal=expectedCartItems.reduce((total,item)=>{
        const price=Number(item.productPrice.replace('₹','').replace(/,/g,'').trim());
        return total+(price*item.quantity);
    },0);

    //convert displayed subtotal to number
    const actualSubtotal=Number(productSubtotalReceivedFromCart.replace('₹','').replace(/,/g,'').trim());

    //validate subtotal
    expect(actualSubtotal).toBe(expectedSubtotal);

    console.log('Expected Cart Items:',expectedCartItems);
    console.log('Expected Subtotal:',expectedSubtotal);
    console.log('Actual Subtotal:',actualSubtotal);
})