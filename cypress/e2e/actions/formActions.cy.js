import { ActionsPage } from '../../support/pageObjects/actionsPage';

describe('Form Actions', () => {
  const actionsPage = new ActionsPage();
  it('should fill and submit form', () => {
    actionsPage.visit();
    actionsPage.fillForm('Ronald', 'Automation');
    actionsPage.submitForm();
    actionsPage.checkFormValue('Ronald', 'Automation');
  });
});
