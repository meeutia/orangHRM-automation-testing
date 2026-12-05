class LoginPage {
  // Locators
  getUsernameInput() {
    return cy.get('input[name="username"]');
  }

  getPasswordInput() {
    return cy.get('input[name="password"]');
  }

  getLoginButton() {
    return cy.get('button[type="submit"]');
  }

  getAlertErrorMessage() {
    return cy.get('.oxd-alert-content-text');
  }

  getRequiredFieldErrors() {
    return cy.get('.oxd-input-group__message');
  }

  // Intercept Setup
  initIntercept() {
    cy.intercept('POST', '**/web/index.php/auth/validate').as('loginValidate');
  }

  // Actions
  visit() {
    cy.visit('/web/index.php/auth/login');
  }

fillUsername(username) {
    if (username) {
      this.getUsernameInput()
        .should('be.visible')
        .clear({ force: true })
        .type(username, { force: true });
    } else {
      this.getUsernameInput()
        .should('be.visible')
        .clear({ force: true });
    }
  }

  fillPassword(password) {
    if (password) {
      this.getPasswordInput()
        .should('be.visible')
        .clear({ force: true })
        .type(password, { force: true });
    } else {
      this.getPasswordInput()
        .should('be.visible')
        .clear({ force: true });
    }
  }

  submit() {
    this.getLoginButton().click();
  }

  submitWithEnter() {
    this.getPasswordInput().type('{enter}');
  }

  performLogin(username, password) {
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
  }
}

export default new LoginPage();