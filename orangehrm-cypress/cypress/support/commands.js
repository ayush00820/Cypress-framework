// Custom command: Login via UI (good for learning)
Cypress.Commands.add('loginViaUI', (username, password) => {
  cy.visit('/web/index.php/auth/login');
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
});

// Custom command: Login as admin using fixture data
Cypress.Commands.add('loginAsAdmin', () => {
  cy.fixture('users').then((users) => {
    cy.loginViaUI(users.admin.username, users.admin.password);
  });
});

// Custom command: Preserve login session across tests (efficient)
Cypress.Commands.add('loginWithSession', (username, password) => {
  cy.session([username, password], () => {
    cy.loginViaUI(username, password);
    cy.url().should('include', '/dashboard');
  });
});
