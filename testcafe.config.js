const { marker } = require('./utils/chromeCleanup')

// Modo headed por padrão; headless quando a variável de ambiente HEADLESS=true
const headless = process.env.HEADLESS === 'true'

const chromeArgs = [
    '--start-maximized',
    '--disable-features=PasswordLeakDetection,PasswordManagerOnboarding',
    '--password-store=basic',
    marker,
].join(' ')

module.exports = {
    src: "./tests/*.js",
    browsers: [`${headless ? 'chrome:headless' : 'chrome'} ${chromeArgs}`],
    reporter: "spec",
    screenshots: {
        path: "reports/screenshots",
        takeOnFails: true
    },
    concurrency: 1,
    pageLoadTimeout: 30000,
    // Tempo máximo de cada teste (equivalente ao testTimeout do jest)
    testExecutionTimeout: 60000,
    // Tempo máximo de espera por elementos e asserções (ms)
    selectorTimeout: 10000,
    assertionTimeout: 10000,
    // O Puppeteer não falha o teste por erros de JavaScript da página; o TestCafe falha por padrão
    skipJsErrors: true
}
