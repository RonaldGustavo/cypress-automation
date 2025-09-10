import { ActionsPage } from '../support/pageObjects/actionsPage';

describe('Cypress Example Project', () => {
  const actionsPage = new ActionsPage();

  it('should visit the homepage and check the title', () => {
    cy.visit('https://example.cypress.io');
    cy.title().should('include', 'Cypress');
  });

  it('should navigate to Actions page from Commands menu and check header', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Commands').trigger('mouseover');
    cy.contains('Actions').should('be.visible').click({ force: true });
    cy.url().should('include', '/commands/actions');
    cy.get('h1').should('contain', 'Actions');
  });

  it('should search for type command and verify result', () => {
    actionsPage.visit();
    cy.get('.action-email').type('test@email.com');
    cy.get('.action-email').should('have.value', 'test@email.com');
  });

  it('should fill and submit a form, then check the result', () => {
    actionsPage.visit();
    actionsPage.fillForm('Ronald', 'Automation');
    actionsPage.submitForm();
    actionsPage.checkFormValue('Ronald', 'Automation');
  });

  it('should show error when required field is empty', () => {
    actionsPage.visit();
    actionsPage.clearForm();
    actionsPage.submitForm();
    actionsPage.checkValidationMessage();
  });

  it('should interact with dynamic elements and check their state', () => {
    actionsPage.visit();
    actionsPage.clickActionBtn();
    actionsPage.checkActionBtnActive();
  });

  it('should check navigation to Querying page', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Commands').trigger('mouseover');
    cy.contains('Querying').should('be.visible').click({ force: true });
    cy.url().should('include', '/commands/querying');
    cy.get('h1').should('contain', 'Querying');
  });
});