import loginPage from '../pages/loginPage'
import productsPage from '../pages/productsPage'
import yourCartPage from '../pages/yourCartPage'
import checkoutYourInfoPage from '../pages/checkoutYourInfoPage'
import checkoutOverviewPage from '../pages/checkoutOverviewPage'
import login from '../fixtures/login.json'
import cliente from '../fixtures/clientes.json'

export async function autoLogin(){
    await loginPage.navigate('/')
    await loginPage.login(login.standard, login.password)
}

export async function setCart(){
    await autoLogin()
    await productsPage.clickBtnAddToCart()
    await productsPage.clickBtnGoToCart()    
}

export async function setCheckout(){
    await setCart()
    await yourCartPage.clickBtnCheckout()
}

export async function setCheckoutOverview(){
    await setCheckout()
    await checkoutYourInfoPage.fillTextFields(cliente.firstName, cliente.lastName, cliente.zipCode)
    await checkoutYourInfoPage.clickBtnContinue()    
}

export async function setCheckoutComplete(){
    await setCheckoutOverview()
    await checkoutOverviewPage.clickBtnContinue()    
}
