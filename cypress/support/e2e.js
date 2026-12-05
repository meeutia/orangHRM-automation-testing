import './commands';

Cypress.on('uncaught:exception', (err, runnable) => {
  // Abaikan error runtime dari aplikasi OrangeHRM demo agar tidak menggagalkan test runner
  return false;
});
