import BasePage from './basePage'

class CheckoutOverviewPage extends BasePage {
    constructor(){
        super()
        this.lblTitle = '[data-test="title"]'
        this.btnCancel = '[data-test="cancel"]'
        this.btnContinue = '[data-test="finish"]'     
    }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Checkout: Overview')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/checkout-step-two.html')
    }

    async clickBtnCancel(){
        await this.click(this.btnCancel)
    }

    async clickBtnContinue(){
        await this.click(this.btnContinue)
    }
}

export default new CheckoutOverviewPage()
