import { setCheckoutOverview } from '../commands/commands'
import checkoutOverviewPage from '../pages/checkoutOverviewPage'
import productsPage from '../pages/productsPage'
import checkoutCompletePage from '../pages/checkoutCompletePage'

fixture('Testar feature Checkout Overview')
    .beforeEach(async () => {
        await setCheckoutOverview()        
        await checkoutOverviewPage.validatePageTitle()
        await checkoutOverviewPage.validatePageUrl()
    })

//Estudar o motivo desse teste apresentar erro na execução
test('Botão cancelar deve voltar para a página de produtos', async () => {
    await checkoutOverviewPage.clickBtnCancel()
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()        
})

//Estudar o motivo desse teste apresentar erro na execução
test('Botão continuar deve finalizar o pedido', async () => {        
    await checkoutOverviewPage.clickBtnContinue()
    await checkoutCompletePage.validatePageTitle()
    await checkoutCompletePage.validatePageUrl()
    await checkoutCompletePage.validateHeaderMessage()
    await checkoutCompletePage.validateOrderMessage()
})
