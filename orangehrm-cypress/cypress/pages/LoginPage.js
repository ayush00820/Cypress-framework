import BasePage from './BasePage';

class LoginPage extends BasePage {
  get usernameInput() { return cy.get('input[name="username"]'); }
  get passwordInput() { return cy.get('input[name="password"]'); }
  get loginBtn() { return cy.get('button[type="submit"]'); }
  get errorMsg() { return cy.get('.oxd-alert-content-text'); }
  get fieldErrors() { return cy.get('.oxd-input-field-error-message'); }
  get forgotPasswordLink() { return cy.get('.orangehrm-login-forgot-header'); }

  visit() {
    super.visit('/web/index.php/auth/login');
    return this;
  }

  enterUsername(username) {
    this.usernameInput.clear().type(username);
    return this;
  }

  enterPassword(password) {
    this.passwordInput.clear().type(password);
    return this;
  }

  submit() {
    this.loginBtn.click();
    return this;
  }

  loginAs(username, password) {
    this.visit().enterUsername(username).enterPassword(password).submit();
    return this;
  }

  verifyErrorMessage(message) {
    this.errorMsg.should('be.visible').and('contain.text', message);
    return this;
  }
}

export default new LoginPage();
