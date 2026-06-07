const {Homepage}=require('./Homepage')
const {Loginpage}=require('./Loginpage')
const {Productsearchpage}=require('./Productsearchpage');
const {Productdetailpage}=require('./Productdetailpage');
const {Cartpage}=require('./Cartpage');
const {Checkoutpage}=require('./Checkoutpage');
const {Logoutpage}=require('./LogoutPage');

class POManager{
    constructor(page){
        this.page=page;
        this.homepage=new Homepage(this.page);
        this.loginpage=new Loginpage(this.page);
        this.productsearchpage=new Productsearchpage(this.page);
        this.productdetailpage=new Productdetailpage(this.page);
        this.cartpage=new Cartpage(this.page);
        this.checkoutPage=new Checkoutpage(this.page);
        this.logoutPage=new Logoutpage(this.page);
    }

    getHomepage(){
        return this.homepage;
    }

    getLoginpage(){
        return this.loginpage;
    }

    getProductsearchpage(){
        return this.productsearchpage;
    }

    getProductdetailpage(){
        return this.productdetailpage;
    }

    getCartpage(){
        return this.cartpage;
    }

    getCheckoutpage(){
        return this.checkoutPage;
    }

    getLogoutpage(){
        return this.logoutPage;
    }
}
module.exports={POManager};