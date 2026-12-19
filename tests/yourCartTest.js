import { setCart } from '../commands/commands'
import productsPage from '../pages/productsPage'
import yourCartPage from '../pages/yourCartPage'
import checkoutYourInfoPage from '../pages/checkoutYourInfoPage'

fixture('Testar feature Your Cart')
    .beforeEach(async () => {
        await setCart()        
        await yourCartPage.validatePageTitle()
        await yourCartPage.validatePageUrl()
    })

//Estudar o motivo desse teste apresentar erro na execução
test('Validar botão continuar comprando', async () => {
    await yourCartPage.clickBtnContinueShopping()
    await productsPage.validatePageTitle()
    
})

//Estudar o motivo desse teste apresentar erro na execução
test('Validar botão remover produto', async () => {
    await yourCartPage.clickBtnRemoveFromCart()
    await yourCartPage.validateProductNameNotVisible()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Validar botão checkout', async () => {
    await yourCartPage.clickBtnCheckout()
    await checkoutYourInfoPage.validatePageTitle()
})
