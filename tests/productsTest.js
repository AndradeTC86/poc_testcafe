import { autoLogin } from '../commands/commands'
import productsPage from '../pages/productsPage'
import yourCartPage from '../pages/yourCartPage'

fixture('Testar feature lista de produtos')
    .beforeEach(async () => {
        await autoLogin()        
        await productsPage.validatePageTitle()
        await productsPage.validatePageUrl()
    })

//Estudar o motivo desse teste apresentar erro na execução
test('Inserir produto no carrinho e validar que foi gravado corretamente no carrinho', async () => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickBtnGoToCart()
    await yourCartPage.validateProductName()
})

//Esse teste está passando na maior parte das vezes, mas é importante entender o que faz ele retornar erro
test('Remover produto do carrinho pela página de produtos', async () => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.validateBtnRemoveFromCartVisible()
    await productsPage.clickBtnRemoveFromCart()
    await productsPage.validateBdgShoppingCartNotVisible()
    await productsPage.validateBtnAddToCartVisible()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Adicionar produto no carrinho pela página do produto e verificar que gravou corretamente no carrinho', async () => {
    await productsPage.clickImgProduct()
    await productsPage.clickBtnAddToCartFromProductPage()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickBtnGoToCart()
    await yourCartPage.validateProductName()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Remover produto do carrinho pela página do produto e voltar a página de produtos', async () => {
    await productsPage.clickBtnAddToCart()
    await productsPage.validateBdgShoppingCartNumber('1')
    await productsPage.clickImgProduct()
    await productsPage.validateBtnRemoveFromCartFromProductPageVisible()
    await productsPage.clickBtnRemoveFromCartFromProductPage()
    await productsPage.validateBdgShoppingCartNotVisible()
    await productsPage.validateBtnAddToCartFromProductPageVisible()
    await productsPage.clickLinkBackToProducts()
    await productsPage.validatePageTitle()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Validar adicionar e remover todos os produtos no carrinho', async () => {
    await productsPage.clickBtnAddToCartAllProducts()
    await productsPage.validateBdgShoppingCartNumber('6')
    await productsPage.clickBtnRemoveFromCartAllProducts()
    await productsPage.validateBdgShoppingCartNotVisible()
})

test('Validar ordenação padrão em ordem alfabética crescente', async () => {
    await productsPage.validateSortedProductsAtoZ()
})

test('Ordenar produtos em ordem alfabética decrescente', async () => {
    await productsPage.orderByNameZtoA()
    await productsPage.validateSortedProductsZtoA()
})

test('Ordenar produtos em preço do menor para o maior', async () => {
    await productsPage.orderByPriceLowToHigh()
    await productsPage.validateSortedProductsLowToHigh()
})

test('Ordenar produtos em preço do maior para o menor', async () => {
    await productsPage.orderByPriceHighToLow()
    await productsPage.validateSortedProductsHighToLow()
})
