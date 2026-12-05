import loginPage from '../support/pages/loginPage';
import recruitmentPage from '../support/pages/recruitmentPage';

describe('OrangeHRM - Modul Recruitment Candidates (8 Test Cases)', () => {
  beforeEach(() => {
    cy.fixture('loginData').then((auth) => {
      cy.session('orangehrm-admin-session', () => {
        loginPage.visit();
        loginPage.performLogin(auth.validCredentials.username, auth.validCredentials.password);
        cy.url().should('include', '/dashboard/index');
      });
    });
    recruitmentPage.initIntercept();
    cy.visit('/web/index.php/recruitment/viewCandidates');
    cy.wait('@getCandidates');
  });

  it('TC_REC_001 - Positive: Menampilkan tabel daftar seluruh kandidat', () => {
    cy.url().should('include', '/recruitment/viewCandidates');
    recruitmentPage.getTableRows().should('exist');
  });

  it('TC_REC_002 - Positive: Menambah kandidat baru dengan data lengkap', () => {
    recruitmentPage.getAddButton().click({ force: true });
    cy.fixture('recruitmentData').then((data) => {
      const uniqueCandidate = {
        ...data.newCandidate,
        email: `tester_${Date.now()}@example.com`
      };
      recruitmentPage.fillCandidateForm(uniqueCandidate);
      recruitmentPage.submitCandidate();
      cy.wait('@postCandidate').its('response.statusCode').should('be.oneOf', [200, 201, 302]);
      cy.url({ timeout: 15000 }).should('include', '/recruitment/addCandidate');
    });
  });

  it('TC_REC_003 - Negative: Validasi field wajib (Mandatory Fields) saat Add Candidate', () => {
    recruitmentPage.getAddButton().click({ force: true });
    recruitmentPage.submitCandidate();
    recruitmentPage.getRequiredValidationMessages().should('have.length.at.least', 3).each(($el) => {
      expect($el.text().trim()).to.equal('Required');
    });
  });

  it('TC_REC_004 - Negative: Format email tidak valid saat input kandidat', () => {
    recruitmentPage.getAddButton().click({ force: true });
    cy.fixture('recruitmentData').then((data) => {
      recruitmentPage.fillCandidateForm(data.invalidEmailCandidate);
      recruitmentPage.submitCandidate();
      recruitmentPage.getRequiredValidationMessages().should('contain.text', data.expectedValidation.emailFormat);
    });
  });

  it('TC_REC_005 - Negative: Validasi ekstensi upload file resume/CV tidak valid', () => {
    recruitmentPage.getAddButton().click({ force: true });
    recruitmentPage.getResumeFileInput().selectFile({
      contents: Cypress.Buffer.from('dummy executable'),
      fileName: 'script.exe',
      mimeType: 'application/x-msdownload'
    }, { force: true });
    recruitmentPage.getRequiredValidationMessages().should('contain.text', 'File type not allowed').and('be.visible');
  });

  it('TC_REC_006 - Positive: Filter kandidat berdasarkan Job Vacancy', () => {
    recruitmentPage.selectVacancy(1);
    recruitmentPage.getSearchButton().click({ force: true });
    cy.wait('@getCandidates').its('response.statusCode').should('eq', 200);
  });

  it('TC_REC_007 - Positive: Verifikasi kolom status pada tabel kandidat', () => {
    recruitmentPage.getTableRows().first().within(() => {
      cy.get('.oxd-table-cell').should('have.length.greaterThan', 4);
    });
  });

  it('TC_REC_008 - Positive: Reset filter pencarian kandidat', () => {
    recruitmentPage.selectVacancy(1);
    recruitmentPage.getResetButton().click({ force: true });
    cy.wait('@getCandidates');
    recruitmentPage.getVacancyDropdown().should('contain.text', '-- Select --');
  });
});
