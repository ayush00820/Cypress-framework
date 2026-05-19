import BasePage from './BasePage';

class PIMPage extends BasePage {
  get pageTitle() { return cy.get('.oxd-topbar-header-breadcrumb > h6'); }
  get searchEmployeeName() { return cy.get('input[placeholder="Type for hints..."]').first(); }
  get searchBtn() { return cy.get('button[type="submit"]'); }
  get resetBtn() { return cy.contains('button', 'Reset'); }
  get addEmployeeBtn() { return cy.contains('button', 'Add'); }
  get employeeTable() { return cy.get('.oxd-table'); }
  get tableRows() { return cy.get('.oxd-table-card'); }
  get recordsFound() { return cy.get('.orangehrm-horizontal-padding .oxd-text--span'); }

  visit() {
    super.visit('/web/index.php/pim/viewEmployeeList');
    return this;
  }

  searchEmployee(name) {
    this.searchEmployeeName.clear().type(name);
    this.searchBtn.click();
    return this;
  }

  selectEmployeeByName(name) {
    cy.contains('.oxd-table-card', name).click();
    return this;
  }

  verifyEmployeeCount(count) {
    this.tableRows.should('have.length', count);
    return this;
  }
}

export default new PIMPage();
