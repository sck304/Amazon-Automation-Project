const {test,expect}=require('@playwright/test');
const {POManager}=require('../../pages/POManager');
const {Homepage}=require('../../pages/Homepage');
const {Loginpage}=require('../../pages/Loginpage');
const {Productsearchpage}=require('../../pages/Productsearchpage');
const {Productdetailpage}=require('../../pages/Productdetailpage');
const testData=require('../../testdata/userRegistrationData.json');

test('Product Search, Add to Cart',async({page})=>{
    
    const pomManager=new POManager(page);
    const homePage=pomManager.getHomepage();
    const loginPage=pomManager.getLoginpage();
    const productsearchPage=pomManager.getProductsearchpage();
    const productdetailPage=pomManager.getProductdetailpage();

    //application launch validation
    await homePage.goTo();

    //once user is logged in, searching products through productname in search box
    await productsearchPage.productSearch(testData.productCategory);

    //select products from displayed search results
    //working functionality for single product
   /*const productPage=await productsearchPage.selectProducts();

   const productDetailPage=new Productdetailpage(productPage);

   const productName=await productDetailPage.getProductName();
   const productPrice=await productDetailPage.getProductPrice();

   await productDetailPage.addToCartFunctionality();

   const cartCount=await productDetailPage.getCartItemCount();
   expect(Number(cartCount)).toBe(1);

   console.log({
    productName:productName,
    productPrice:productPrice,
    quantity:1
   });*/

   //for adding multiple products to cart
   const expectedCartItems=[];
   const requiredProducts=Number(testData.numberOfProducts);

   let productIndex=0;
   const maxProductsToCheck=12;
   let lastProductPage;
   while(expectedCartItems.length<requiredProducts && productIndex<maxProductsToCheck){ 

   const productPage=await productsearchPage.selectProducts(productIndex);
   productIndex++;

   const productDetailPage=new Productdetailpage(productPage);

   const productName=await productDetailPage.getProductName();
   const productPrice=await productDetailPage.getProductPrice();

   if(productPrice===null){
    console.log("Skipping prroduct because price is not available");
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
})