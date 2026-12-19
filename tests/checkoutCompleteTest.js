import { setCheckoutComplete } from '../commands/commands'
import productsPage from '../pages/productsPage'
import checkoutCompletePage from '../pages/checkoutCompletePage'

fixture('Testar feature Checkout Complete')
    .beforeEach(async () => {
        await setCheckoutComplete()        
        await checkoutCompletePage.validatePageTitle()
        await checkoutCompletePage.validatePageUrl()
    })

//Estudar o motivo desse teste apresentar erro na execução
test('Clicar no botão voltar para home deve voltar a página de produtos', async () => {
    await checkoutCompletePage.clickBtnBackToHome()
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()        
})
