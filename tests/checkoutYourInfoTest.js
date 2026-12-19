import { setCheckout } from '../commands/commands'
import yourCartPage from '../pages/yourCartPage'
import checkoutYourInfoPage from '../pages/checkoutYourInfoPage'
import checkoutOverviewPage from '../pages/checkoutOverviewPage'
import cliente from '../fixtures/clientes.json'

fixture('Testar feature Checkout Your Information')
    .beforeEach(async () => {
        await setCheckout()        
        await checkoutYourInfoPage.validatePageTitle()
        await checkoutYourInfoPage.validatePageUrl()
    })

//Estudar o motivo desse teste apresentar erro na execução
test('Clicar botão cancelar deve retornar ao carrinho e não salva as informações', async () => {        
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnCancel()
    await yourCartPage.validatePageTitle()
    await yourCartPage.validatePageUrl()
    await yourCartPage.clickBtnCheckout()
    await checkoutYourInfoPage.validateTxtFirstNameEmpty()
    await checkoutYourInfoPage.validateTxtLastNameEmpty()
    await checkoutYourInfoPage.validateTxtZipCodeEmpty()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Validar preencher os campos de texto e clicar em continuar', async () => {        
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutOverviewPage.validatePageTitle()
    await checkoutOverviewPage.validatePageUrl()
})

//Estudar o motivo desse teste apresentar erro na execução
test('Validar obrigatoriedade dos campos de texto', async () => {        
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateFirstNameRequiredMessage()
    await checkoutYourInfoPage.fillTxtFirstName(cliente.firstName)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateLastNameRequiredMessage()
    await checkoutYourInfoPage.fillTxtLastName(cliente.lastName)
    await checkoutYourInfoPage.clickBtnContinue()
    await checkoutYourInfoPage.validateZipCodeRequiredMessage()
})
