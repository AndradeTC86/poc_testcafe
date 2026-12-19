import { Selector, ClientFunction, t } from 'testcafe'
import config from '../utils/config'

// Tempo máximo de espera por elementos, textos e URLs (ms)
const DEFAULT_TIMEOUT = 10000

const getLocationHref = ClientFunction(() => window.location.href)

export default class BasePage {
    async navigate(path = '/') {
        await t.navigateTo(`${config.baseURL}${path}`)
    }

    async getCurrentUrl(){
        return await getLocationHref()
    }

    async waitForSelector(selector) {
        await t.expect(Selector(selector).visible).ok(`Elemento ${selector} não ficou visível`, { timeout: DEFAULT_TIMEOUT })
        return Selector(selector)
    }

    async click(selector) {
        await this.waitForSelector(selector)
        await t.click(selector)
    }

    async type(selector, text) {
        await this.waitForSelector(selector)
        await t.typeText(selector, text)
    }

    async getText(selector) {
        await this.waitForSelector(selector)
        return await Selector(selector).textContent
    }

    async getValue(selector) {
        await this.waitForSelector(selector)
        return await Selector(selector).value
    }

    // Aguarda o texto do elemento ficar igual ao esperado (útil quando o mesmo
    // seletor existe em várias páginas, como o título) e então faz a asserção.
    async expectText(selector, expected) {
        await t.expect(Selector(selector).textContent).eql(expected, { timeout: DEFAULT_TIMEOUT })
    }

    async expectUrl(expected) {
        await t.expect(getLocationHref()).eql(expected, { timeout: DEFAULT_TIMEOUT })
    }

    async expectVisible(selector) {
        await t.expect(Selector(selector).visible).ok({ timeout: DEFAULT_TIMEOUT })
    }

    async expectNotVisible(selector) {
        await t.expect(Selector(selector).visible).notOk({ timeout: DEFAULT_TIMEOUT })
    }
}
