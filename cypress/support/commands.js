
Cypress.Commands.add("cartMenu", () => {
  cy.get("#account-link").click()
});

Cypress.Commands.add("login", (email, password) => {
  cy.get('[data-testid="txtEmail"], #email').clear().type(email);
  cy.get('[data-testid="txtPassword"]').clear().type(password);
  cy.get('[data-testid="btnEntrar"]').click();
});

Cypress.Commands.add("validateError", (message) => {
  cy.get("#error-container")
    .should("be.visible")
    .and("contain", message);
});

Cypress.Commands.add("validateRequiredField", (selector) => {
  cy.get(selector)
    .then(($input) => $input[0].checkValidity())
    .should("be.false");
});
