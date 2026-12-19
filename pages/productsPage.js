import { Selector, ClientFunction, t } from 'testcafe'
import BasePage from './basePage'
import produto from '../fixtures/produtos.json'

// Executa o fetch dentro da página (contexto do navegador) e retorna o status.
// ClientFunction do TestCafe não aceita async/await, por isso é usada a Promise diretamente.
const submitUniqueEvent = ClientFunction(() => {
    return fetch(
        'https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN',
        {
            method: 'POST',
        }
    ).then(response => response.status)
})

// Equivalente ao $$eval: lê o textContent de todos os elementos do seletor
const getAllTextContent = ClientFunction(selector =>
    Array.from(document.querySelectorAll(selector)).map(el => el.textContent))

class ProductsPage extends BasePage {
    constructor(){
        super()
        this.lblTitle = '[data-test="title"]'
        this.imgProduct = '[data-test="inventory-item-sauce-labs-backpack-img"]'
        this.btnCart = '[data-test="shopping-cart-link"]'
        this.bdgShoppingCart = '.shopping_cart_badge'
        this.lnkBackToProducts = '[data-test="back-to-products"]'
        this.menuOrdenar = '[data-test="product-sort-container"]'
        this.btnAddToCart = '[data-test="add-to-cart"]'
        this.btnRemoveFromCart = '[data-test="remove"]'
        this.lblItemName = '.inventory_item_name'
        this.lblItemPrice = '.inventory_item_price'
    }

    async validatePageTitle(){
        await this.expectText(this.lblTitle, 'Products')
    }

    async validatePageUrl(){
        await this.expectUrl('https://www.saucedemo.com/inventory.html')
    }

    getBtnAddToCart(produto){
        return `[data-test="add-to-cart-${produto}"]`
    }

    getBtnRemoveFromCart(produto){
        return `[data-test="remove-${produto}"]`
    }

    async clickBtnAddToCart(){
        await this.click(this.getBtnAddToCart(produto[0].produto))
    }

    async clickBtnRemoveFromCart(){
        await this.click(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async clickBtnAddToCartFromProductPage(){
        await this.click(this.btnAddToCart)
    }

    async clickBtnRemoveFromCartFromProductPage(){
        await this.click(this.btnRemoveFromCart)
    }
    
    async clickBtnAddToCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnAddToCart(produtos.produto))
        }
    }

    async clickBtnRemoveFromCartAllProducts(){
        for (const produtos of produto){
            await this.click(this.getBtnRemoveFromCart(produtos.produto))
        }
    }

    async clickBtnGoToCart(){
        await this.click(this.btnCart)
    }

    async clickLinkBackToProducts(){
        await this.click(this.lnkBackToProducts)
    }

    async clickImgProduct(){
        await this.click(this.imgProduct)
    }

    // Equivalente ao page.select: seleciona a option pelo value
    async selectOption(selector, value){
        await this.waitForSelector(selector)
        await t
            .click(selector)
            .click(Selector(selector).find('option').withAttribute('value', value))
    }

    async orderByNameZtoA() {
        await this.selectOption(this.menuOrdenar, 'za')
    }
    
    async orderByPriceLowToHigh() {
        await this.selectOption(this.menuOrdenar, 'lohi')
    }
    
    async orderByPriceHighToLow() {
        await this.selectOption(this.menuOrdenar, 'hilo')        
    }

    async validateBdgShoppingCartNumber(number){
        await this.expectText(this.bdgShoppingCart, String(number))
    }

    async validateBdgShoppingCartNotVisible(){
        await this.expectNotVisible(this.bdgShoppingCart)
    }

    async validateBtnAddToCartFromProductPageVisible(){
        await this.expectVisible(this.btnAddToCart)
    }

    async validateBtnRemoveFromCartFromProductPageVisible(){
        await this.expectVisible(this.btnRemoveFromCart)
    }

    async validateBtnAddToCartVisible(){
        await this.expectVisible(this.getBtnAddToCart(produto[0].produto))
    }

    async validateBtnRemoveFromCartVisible(){
        await this.expectVisible(this.getBtnRemoveFromCart(produto[0].produto))
    }

    async validateResponseTime(){    
        const startTime = Date.now()
        const response = await submitUniqueEvent()
        const endTime = Date.now()    
        const responseDuration = endTime - startTime
        await t.expect(responseDuration).gt(400)
    }
    
    async validateWrongImage(){
        await this.waitForSelector(this.imgProduct)
        const imgSrc = await Selector(this.imgProduct).getAttribute('src')
        // o nome do arquivo tem hash de build, que muda a cada deploy do site
        await t.expect(imgSrc).contains('sl-404')
    }

    async validateLargeImage(){
        const imgElement = await this.waitForSelector(this.imgProduct)
        const boundingBox = await imgElement.boundingClientRect
        const width = Math.round(boundingBox.width)
        const height = Math.round(boundingBox.height)
        await t.expect(width).eql(262)
        await t.expect(height).eql(238) 
    }

    async validateSortedProductsAtoZ() {
        await this.waitForSelector(this.lblItemName)
        const items = await getAllTextContent(this.lblItemName);
        const sortedItems = [...items].sort();
        await t.expect(items).eql(sortedItems);
      }
    
      async validateSortedProductsZtoA() {
        await this.waitForSelector(this.lblItemName)
        const items = await getAllTextContent(this.lblItemName);
        const sortedItems = [...items].sort().reverse();
        await t.expect(items).eql(sortedItems);
      }
    
      async validateSortedProductsLowToHigh() {
        await this.waitForSelector(this.lblItemPrice)
        const items = (await getAllTextContent(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => a - b);
        await t.expect(items).eql(sortedPrices);
      }
    
      async validateSortedProductsHighToLow() {
        await this.waitForSelector(this.lblItemPrice)
        const items = (await getAllTextContent(this.lblItemPrice)).map(text => parseFloat(text.replace('$', '')));
        const sortedPrices = [...items].sort((a, b) => b - a);
        await t.expect(items).eql(sortedPrices);
      }
}

export default new ProductsPage()
