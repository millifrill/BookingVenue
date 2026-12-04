function logIn() {
  cy.visit('/admin/login');
  cy.env<{ adminPassword: string }>(['adminPassword']).then(
    ({ adminPassword }) => {
      cy.get('#adminPassword').type(adminPassword);
    },
  );
  cy.getByRole('button', { name: 'Logga in' }).click();
  cy.location('pathname').should('eq', '/admin');
}

describe('Admin', () => {
  it('logs in with correct password and takes user to admin page', () => {
    logIn();
  });
  it('logs out and blocks access to admin page', () => {
    logIn();
    cy.getByRole('button', { name: 'Logga ut' }).click();
    cy.location('pathname').should('eq', '/admin/login');
    cy.window()
      .its('localStorage')
      .invoke('getItem', 'token')
      .should('be.null');
    cy.visit('/admin');
    cy.location('pathname').should('eq', '/admin/login');
  });
});
