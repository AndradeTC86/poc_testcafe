import loginPage from '../pages/loginPage'
import productsPage from '../pages/productsPage'
import login from '../fixtures/login.json'

// Cada teste do TestCafe já roda em uma sessão de navegador isolada e limpa
// (equivalente ao setup/teardown do BaseTest do Puppeteer)
fixture('Testar feature login')
    .beforeEach(async () => {
        await loginPage.navigate('/')
    })

test('Realizar login com usuário standard', async () => {
    await loginPage.login(login.standard, login.password)        
    await productsPage.validatePageTitle()
    await productsPage.validatePageUrl()
})

test('Realizar login com usuário bloqueado', async () => {
    await loginPage.login(login.locked, login.password)
    await loginPage.validateLockedUserMessage()
})    

test('Realizar login com usuário com problema', async () => {        
    await loginPage.login(login.problem, login.password)
    await productsPage.validateWrongImage()
})

// No Puppeteer este teste tem timeout de 10000ms; o TestCafe não permite timeout de
// execução por teste, então vale o testExecutionTimeout global (60000ms)
test('Realizar login com usuário com erros de performance', async () => {
    await loginPage.login(login.performance, login.password)
    await productsPage.validateResponseTime()    
})

test('Realizar login com usuário com erro de layout', async () => {        
    await loginPage.login(login.visual, login.password)
    await productsPage.validateLargeImage()
})
