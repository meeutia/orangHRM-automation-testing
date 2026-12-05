class DirectoryPage {
  // Locators
  getDirectoryNavMenu() {
    return cy.get('a[href*="/directory/viewDirectory"]');
  }

  getEmployeeNameInput() {
    return cy.get('input[placeholder="Type for hints..."]');
  }

  getAutoCompleteDropdown() {
    return cy.get('.oxd-autocomplete-dropdown');
  }

  getJobTitleDropdown() {
    return cy.get('.oxd-select-wrapper').eq(0);
  }

  getLocationDropdown() {
    return cy.get('.oxd-select-wrapper').eq(1);
  }

  getDropdownOptions() {
    return cy.get('.oxd-select-option');
  }

  getSearchButton() {
    return cy.get('button[type="submit"]');
  }

  getResetButton() {
    return cy.get('button.oxd-button--ghost');
  }

  getEmployeeCards() {
    return cy.get('.oxd-sheet--rounded.orangehrm-directory-card');
  }

  getLoadingSpinner() {
    return cy.get('.oxd-loading-spinner-container');
  }

  getDetailModal() {
    return cy.get('.orangehrm-corporate-directory-sidebar');
  }

  getInputErrorMessage() {
    return cy.get('.oxd-input-group__message');
  }

  // Intercept Setup
  initIntercept() {
    cy.intercept('GET', '**/web/index.php/api/v2/directory/employees*').as('getDirectoryEmployees');
  }

  // Actions
  visit() {
    this.getDirectoryNavMenu().click();
  }

  selectJobTitle(titleName) {
    this.getJobTitleDropdown().click();
    this.getDropdownOptions().contains(titleName).click();
  }

  selectLocation(locationName) {
    this.getLocationDropdown().click();
    this.getDropdownOptions().contains(locationName).click();
  }

  search() {
    this.getSearchButton().click();
  }

  reset() {
    this.getResetButton().click();
  }
}

export default new DirectoryPage();