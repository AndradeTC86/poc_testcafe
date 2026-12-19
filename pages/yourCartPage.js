import BasePage from './basePage'
import produto from '../fixtures/produtos.json'

class YourCartPage extends BasePage {
    constructor(){
        super()
        this.lblTitle = '[data-test="title"]'
        this.lblItemName = '[data-test="inventory-item-name"]'
        this.btnContinueShopping = '[data-test="continue-shopping"]'
        this.btnCheckout = '[data-test="checkout"]'     
    }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Your Cart')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/cart.html')
    }

    async validateProductName() {
        await this.expectText(this.lblItemName, produto[0].name)
    }

    async validateProductNameNotVisible(){
        await this.expectNotVisible(this.lblItemName)
    }

    async clickBtnContinueShopping(){
        await this.click(this.btnContinueShopping)
    }

    async clickBtnCheckout(){
        await this.click(this.btnCheckout)
    }

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    }

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    }
    
}

export default new YourCartPage()
