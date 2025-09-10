export class ActionsPage {
  visit() {
    cy.visit('https://example.cypress.io/commands/actions');
  }
  fillForm(first, last) {
    cy.get('.action-form').within(() => {
      cy.get('input[name="firstName"]').type(first);
      cy.get('input[name="lastName"]').type(last);
    });
  }
  submitForm() {
    cy.get('.action-form').submit();
  }
  checkFormValue(first, last) {
    cy.get('.action-form input[name="firstName"]').should('have.value', first);
    cy.get('.action-form input[name="lastName"]').should('have.value', last);
  }
}
