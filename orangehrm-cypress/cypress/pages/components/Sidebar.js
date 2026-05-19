class Sidebar {
  get container() { return cy.get('.oxd-sidepanel'); }
  get searchInput() { return cy.get('.oxd-main-menu-search input'); }
  get menuItems() { return cy.get('.oxd-main-menu-item'); }

  get adminLink() { return cy.contains('.oxd-main-menu-item', 'Admin'); }
  get pimLink() { return cy.contains('.oxd-main-menu-item', 'PIM'); }
  get leaveLink() { return cy.contains('.oxd-main-menu-item', 'Leave'); }
  get timeLink() { return cy.contains('.oxd-main-menu-item', 'Time'); }
  get recruitmentLink() { return cy.contains('.oxd-main-menu-item', 'Recruitment'); }
  get myInfoLink() { return cy.contains('.oxd-main-menu-item', 'My Info'); }
  get performanceLink() { return cy.contains('.oxd-main-menu-item', 'Performance'); }
  get dashboardLink() { return cy.contains('.oxd-main-menu-item', 'Dashboard'); }
  get directoryLink() { return cy.contains('.oxd-main-menu-item', 'Directory'); }
  get maintenanceLink() { return cy.contains('.oxd-main-menu-item', 'Maintenance'); }
  get buzzLink() { return cy.contains('.oxd-main-menu-item', 'Buzz'); }

  navigateTo(section) {
    const links = {
      admin: this.adminLink,
      pim: this.pimLink,
      leave: this.leaveLink,
      time: this.timeLink,
      recruitment: this.recruitmentLink,
      myInfo: this.myInfoLink,
      performance: this.performanceLink,
      dashboard: this.dashboardLink,
      directory: this.directoryLink,
      maintenance: this.maintenanceLink,
      buzz: this.buzzLink
    };
    links[section].click();
    return this;
  }
}

export default new Sidebar();
