import loginPage from '../support/pages/loginPage';

describe('OrangeHRM - Modul Autentikasi Login (8 Test Cases)', () => {
  beforeEach(() => {
    loginPage.initIntercept();
    loginPage.visit();
  });

  it('TC_LOG_001 - Positive: Login menggunakan kredensial valid', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.performLogin(data.validCredentials.username, data.validCredentials.password);
      cy.wait('@loginValidate').its('response.statusCode').should('be.oneOf', [200, 302]);
      cy.url().should('include', '/web/index.php/dashboard/index');
      cy.get('.oxd-topbar-header-breadcrumb-module').should('have.text', 'Dashboard');
    });
  });

  it('TC_LOG_002 - Negative: Login dengan password salah', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.performLogin(data.invalidPassword.username, data.invalidPassword.password);
      cy.wait('@loginValidate');
      loginPage.getAlertErrorMessage().should('be.visible').and('have.text', data.expectedMessages.invalidCredentials);
    });
  });

  it('TC_LOG_003 - Negative: Login dengan username salah', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.performLogin(data.invalidUsername.username, data.invalidUsername.password);
      cy.wait('@loginValidate');
      loginPage.getAlertErrorMessage().should('be.visible').and('have.text', data.expectedMessages.invalidCredentials);
    });
  });

  it('TC_LOG_004 - Negative: Login dengan username dan password kosong', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.submit();
      loginPage.getRequiredFieldErrors().should('have.length', 2).each(($el) => {
        expect($el.text().trim()).to.equal(data.expectedMessages.fieldRequired);
      });
    });
  });

  it('TC_LOG_005 - Negative: Login dengan username terisi, password kosong', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.fillUsername(data.validCredentials.username);
      loginPage.submit();
      loginPage.getRequiredFieldErrors().should('have.length', 1).and('have.text', data.expectedMessages.fieldRequired);
    });
  });

  it('TC_LOG_006 - Negative: Login dengan username kosong, password terisi', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.fillPassword(data.validCredentials.password);
      loginPage.submit();
      loginPage.getRequiredFieldErrors().should('have.length', 1).and('have.text', data.expectedMessages.fieldRequired);
    });
  });

  it('TC_LOG_007 - Boundary: Verifikasi masking input password', () => {
    loginPage.getPasswordInput().should('have.attr', 'type', 'password');
  });

  it('TC_LOG_008 - Positive: Submit login form menggunakan tombol keyboard {Enter}', () => {
    cy.fixture('loginData').then((data) => {
      loginPage.fillUsername(data.validCredentials.username);
      loginPage.fillPassword(data.validCredentials.password);
      loginPage.submitWithEnter();
      cy.wait('@loginValidate');
      cy.url().should('include', '/web/index.php/dashboard/index');
    });
  });
});