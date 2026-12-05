class RecruitmentPage {
  // Locators - Navigation & Buttons
  getRecruitmentNavMenu() {
    return cy.contains('.oxd-main-menu-item', 'Recruitment');
  }

  getAddButton() {
    return cy.contains('button', 'Add');
  }

  getSaveButton() {
    return cy.get('button[type="submit"]');
  }

  getSearchButton() {
    return cy.get('button[type="submit"]');
  }

  getResetButton() {
    return cy.get('button.oxd-button--ghost');
  }

  // Locators - Add Candidate Form
  getFirstNameInput() {
    return cy.get('input[name="firstName"]');
  }

  getMiddleNameInput() {
    return cy.get('input[name="middleName"]');
  }

  getLastNameInput() {
    return cy.get('input[name="lastName"]');
  }

  getEmailInput() {
    return cy.get('.oxd-form').find('input[placeholder="Type here"]').eq(0);
  }

  getContactNumberInput() {
    return cy.get('.oxd-form').find('input[placeholder="Type here"]').eq(1);
  }

  getResumeFileInput() {
    return cy.get('input[type="file"]');
  }

  getRequiredValidationMessages() {
    return cy.get('.oxd-input-group__message');
  }

  // Locators - Candidate List & Filter
  getTableRows() {
    return cy.get('.oxd-table-body .oxd-table-card');
  }

  getVacancyDropdown() {
    return cy.get('.oxd-select-wrapper').eq(1);
  }

  getDropdownOptions() {
    return cy.get('.oxd-select-option');
  }

  // Intercept Setup
  initIntercept() {
    cy.intercept('GET', '**/web/index.php/api/v2/recruitment/candidates*').as('getCandidates');
    cy.intercept('POST', '**/web/index.php/api/v2/recruitment/candidates').as('postCandidate');
  }

  // Helpers
  typeField(locator, value) {
    if (value) {
      locator.should('be.visible').clear({ force: true }).type(value, { force: true });
    }
  }

  // Actions
  visit() {
    this.getRecruitmentNavMenu().should('be.visible').click({ force: true });
  }

  fillCandidateForm(candidate) {
    this.typeField(this.getFirstNameInput(), candidate.firstName);
    this.typeField(this.getMiddleNameInput(), candidate.middleName);
    this.typeField(this.getLastNameInput(), candidate.lastName);
    this.typeField(this.getEmailInput(), candidate.email);
    this.typeField(this.getContactNumberInput(), candidate.contactNumber);
  }

  submitCandidate() {
    this.getSaveButton().should('be.visible').click({ force: true });
  }

  selectVacancy(optionIndex = 1) {
    this.getVacancyDropdown().find('.oxd-select-text').should('be.visible').click({ force: true });
    this.getDropdownOptions().should('be.visible').then(($options) => {
      const targetIndex = $options.length > optionIndex ? optionIndex : 0;
      cy.wrap($options.eq(targetIndex)).click({ force: true });
    });
  }
}

export default new RecruitmentPage();
