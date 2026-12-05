import loginPage from '../support/pages/loginPage';
import directoryPage from '../support/pages/directoryPage';

describe('OrangeHRM - Modul Directory (8 Test Cases)', () => {
  beforeEach(() => {
    loginPage.visit();
    cy.fixture('loginData').then((auth) => {
      loginPage.performLogin(auth.validCredentials.username, auth.validCredentials.password);
    });
    directoryPage.initIntercept();
    directoryPage.visit();
    cy.wait('@getDirectoryEmployees').its('response.statusCode').should('eq', 200);
  });

  it('TC_DIR_001 - Positive: Menampilkan seluruh daftar direktori pegawai', () => {
    directoryPage.getEmployeeCards().should('have.length.greaterThan', 0);
  });

  it('TC_DIR_002 - Positive: Filter pegawai berdasarkan Job Title', () => {
    cy.fixture('directoryData').then((data) => {
      directoryPage.selectJobTitle(data.searchFilters.jobTitle);
      directoryPage.search();
      cy.wait('@getDirectoryEmployees');
      directoryPage.getEmployeeCards().first().should('contain.text', data.searchFilters.jobTitle);
    });
  });

  it('TC_DIR_003 - Positive: Filter pegawai berdasarkan Location', () => {
    cy.fixture('directoryData').then((data) => {
      directoryPage.selectLocation(data.searchFilters.location);
      directoryPage.search();
      cy.wait('@getDirectoryEmployees');
      directoryPage.getEmployeeCards().should('exist');
    });
  });

  it('TC_DIR_004 - Positive: Reset kriteria filter pencarian', () => {
    cy.fixture('directoryData').then((data) => {
      directoryPage.selectJobTitle(data.searchFilters.jobTitle);
      directoryPage.reset();
      directoryPage.getJobTitleDropdown().should('contain.text', '-- Select --');
    });
  });

  it('TC_DIR_005 - Positive: Pencarian dengan auto-complete Employee Name', () => {
    cy.fixture('directoryData').then((data) => {
      directoryPage.getEmployeeNameInput().type(data.searchFilters.employeeNameSubstr);
      directoryPage.getAutoCompleteDropdown().should('be.visible').find('.oxd-autocomplete-option').first().click();
      directoryPage.search();
      cy.wait('@getDirectoryEmployees');
      directoryPage.getEmployeeCards().should('have.length.at.least', 1);
    });
  });

  it('TC_DIR_006 - Negative: Pencarian nama pegawai tidak terdaftar', () => {
    cy.fixture('directoryData').then((data) => {
      directoryPage.getEmployeeNameInput().type(data.searchFilters.invalidEmployeeName);
      cy.wait('@getDirectoryEmployees');
      directoryPage.getAutoCompleteDropdown().should('be.visible').and('contain.text', data.expectedFeedback.noRecords);
      directoryPage.search();
      directoryPage.getInputErrorMessage().should('be.visible').and('contain.text', 'Invalid');
    });
  });

  it('TC_DIR_007 - Positive: Membuka kartu detail profil pegawai', () => {
    directoryPage.getEmployeeCards().first().click();
    directoryPage.getDetailModal().should('be.visible');
  });

  it('TC_DIR_008 - Positive: Validasi indikator loading saat filtering', () => {
    directoryPage.search();
    directoryPage.getLoadingSpinner().should('exist');
    cy.wait('@getDirectoryEmployees');
    directoryPage.getLoadingSpinner().should('not.exist');
  });
});