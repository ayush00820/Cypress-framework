import LoginPage from '../../pages/LoginPage';
import DashboardPage from '../../pages/DashboardPage';
import users from '../../fixtures/users.json';

describe('Login', () => {
  it('should log in successfully with valid Admin credentials and land on the dashboard', () => {
    LoginPage.loginAs(users.admin.username, users.admin.password);
    DashboardPage.verifyLoaded();
  });

  it('should show an error message when credentials are invalid', () => {
    LoginPage.loginAs(users.invalidUser.username, users.invalidUser.password);
    LoginPage.verifyErrorMessage('Invalid credentials');
  });

  it('should show a required-field error when username is empty', () => {
    LoginPage.visit().submit();
    LoginPage.fieldErrors.first().should('be.visible').and('contain.text', 'Required');
  });
});
