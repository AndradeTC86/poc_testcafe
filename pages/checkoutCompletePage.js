import BasePage from './basePage'

class CheckoutCompletePage extends BasePage {
    constructor(){
        super()
        this.lblTitle = '[data-test="title"]'
        this.btnBackHome = '[data-test="back-to-products"]'
        this.msgHeader = '.complete-header'
        this.msgOrder = '.complete-text'     
    }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Complete!')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-complete.html')
    }

    async validateHeaderMessage(){
        await this.expectText(this.msgHeader, 'Thank you for your order!')
    }

    async validateOrderMessage(){
        await this.expectText(this.msgOrder, 'Your order has been dispatched, and will arrive just as fast as the pony can get there!')
    }

    async clickBtnBackToHome(){
        await this.click(this.btnBackHome)
    }
}

export default new CheckoutCompletePage()
