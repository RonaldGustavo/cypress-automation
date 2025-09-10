export class HomePage {
  visit() {
    cy.visit('https://example.cypress.io');
  }
  checkTitle() {
    cy.title().should('include', 'Cypress');
  }
}
