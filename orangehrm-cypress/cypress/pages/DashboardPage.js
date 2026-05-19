import BasePage from './BasePage';

class DashboardPage extends BasePage {
  get header() { return cy.get('.oxd-topbar-header-breadcrumb h6'); }
  get userDropdown() { return cy.get('.oxd-userdropdown-tab'); }
  get logoutBtn() { return cy.contains('.oxd-userdropdown-link', 'Logout'); }
  get sidebarMenu() { return cy.get('.oxd-sidepanel'); }
  get dashboardWidgets() { return cy.get('.orangehrm-dashboard-widget'); }

  verifyLoaded() {
    this.header.should('be.visible').and('contain.text', 'Dashboard');
    cy.url().should('include', '/dashboard');
    return this;
  }

  openUserDropdown() {
    this.userDropdown.click();
    return this;
  }

  logout() {
    this.openUserDropdown();
    this.logoutBtn.click();
    return this;
  }
}

export default new DashboardPage();
