describe('Home Page', () => {
  it('should load homepage and check title', () => {
    cy.visit('https://example.cypress.io');
    cy.title().should('include', 'Cypress');
  });
});
