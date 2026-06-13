// cypress/support/e2e.js

// ===== Import Commands =====
import './commands';

// ===== Global Configuration =====

// Disable uncaught exception handling untuk debugging
Cypress.on('uncaught:exception', (err, runnable) => {
  // Abaikan error tertentu jika diperlukan
  // return false; // Jika ingin mengabaikan semua uncaught exceptions
  
  // Atau log error untuk debugging
  console.error('Uncaught Exception:', err);
  return true; // Biarkan test gagal jika ada uncaught exception
});

// ===== Custom Commands =====

/**
 * Custom command untuk login
 * Usage: cy.loginWithValidCredentials()
 */
Cypress.Commands.add('loginWithValidCredentials', () => {
  const username = 'Admin';
  const password = 'admin123';

  cy.get('input[name="username"]').clear().type(username, { delay: 50 });
  cy.get('input[name="password"]').clear().type(password, { delay: 50 });
  cy.get('button[type="submit"]').click();
});

/**
 * Custom command untuk intercept login dengan logging
 * Usage: cy.interceptLoginWithLogging()
 */
Cypress.Commands.add('interceptLoginWithLogging', () => {
  cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
    console.log('🔍 Login Request Intercepted:', {
      method: req.method,
      url: req.url,
      body: req.body,
    });
  }).as('login');
});

/**
 * Custom command untuk wait dan verify intercept
 * Usage: cy.waitAndVerifyIntercept('@loginRequest')
 */
Cypress.Commands.add('waitAndVerifyIntercept', (alias) => {
  cy.wait(alias).then((interception) => {
    cy.log('✅ Intercept Verified:', {
      statusCode: interception.response.statusCode,
      headers: interception.response.headers,
    });
    return interception;
  });
});

// ===== Before Each Hook =====

beforeEach(() => {
  // Log test mulai
  cy.log('🚀 Test dimulai...');
});

// ===== After Each Hook =====

afterEach(() => {
  // Log test selesai
  cy.log('✅ Test selesai');
});

// ===== Global Error Handling =====

// Handle network errors
Cypress.on('fail:exception', (error) => {
  console.error('Test failed with error:', error);
});

// ===== Custom Configuration =====

// Set default wait time untuk debugging
const INTERCEPT_TIMEOUT = 10000;

// Export utilities
export const intercepConfig = {
  timeout: INTERCEPT_TIMEOUT,
  baseUrl: 'https://opensource-demo.orangehrmlive.com',
  loginEndpoint: '/api/v2/admin/users/login',
};

console.log('✅ Cypress Support File Loaded');
