import BasePage from './basePage'

class LoginPage extends BasePage {
    constructor() {
        super()
        this.txtUserName = '#user-name'
        this.txtPassword = '#password'
        this.btnLogin = '#login-button'
        this.msgLockedUser = '[data-test="error"]'
    }

    async login(username, password) {
        await this.type(this.txtUserName, username)
        await this.type(this.txtPassword, password)
        await this.click(this.btnLogin)
    }

    async validateLockedUserMessage(){
        await this.expectText(this.msgLockedUser, 'Epic sadface: Sorry, this user has been locked out.')
    }
}

export default new LoginPage()
