class BasePage {
  visit(path = '/') {
    cy.visit(path);
    return this;
  }

  getTitle() {
    return cy.title();
  }

  waitForLoad() {
    cy.get('body').should('be.visible');
    return this;
  }

  getUrl() {
    return cy.url();
  }
}

export default BasePage;
