import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.locator('input[id="username"]');
    this.passwordInput = page.locator('input[id="password"]');
    this.loginButton = page.locator('button[type="submit"]');

    this.webApplicationTitle = page.getByRole('banner').getByRole('heading', { name: 'Web Application' });
    this.mobileApplicationTitle = page.getByRole('banner').getByRole('heading', { name: 'Mobile Application' });
    this.toDoSection = page.locator('div.bg-gray-50.flex.flex-col.p-4.rounded-lg.w-80').filter({ hasText: 'To Do' });
    this.inProgressSection = page.locator('div.bg-gray-50.flex.flex-col.p-4.rounded-lg.w-80').filter({ hasText: 'In Progress' });
    this.doneSection = page.locator('div.bg-gray-50.flex.flex-col.p-4.rounded-lg.w-80').filter({ hasText: 'Done' });
    this.toDoSectionwebApplicationCardImplementUser = this.toDoSection.locator('div.bg-white.p-4').filter({ hasText: 'Implement user authentication' });
    this.toDoSectionwebApplicationFeature = this.toDoSectionwebApplicationCardImplementUser.getByText('Feature');
    this.toDoSectionwebApplicationHighPriority = this.toDoSectionwebApplicationCardImplementUser.getByText('High Priority');
    this.toDoSectionwebApplicationFixNavigationBug = this.toDoSection.locator('div.bg-white.p-4').filter({ hasText: 'Fix navigation bug' });
    this.toDoSectionwebApplicationBug = this.toDoSectionwebApplicationFixNavigationBug.getByText('Bug', { exact: true });

    this.inProgresswebApplicationDesignSystemUpdates = this.inProgressSection.locator('div.bg-white.p-4').filter({ hasText: 'Design system updates' });
    this.inProgresswebwebApplicationDesign = this.inProgresswebApplicationDesignSystemUpdates.getByText('Design', { exact: true });

    this.mobileApplicationMenu = page.getByRole('button', { name: 'Mobile Application' });
    this.mobileApplicationToDoPushNotificationSystem = page.locator('div.bg-white.p-4').filter({ hasText: 'Push notification system' });
    this.mobileApplicationToDoFeature = this.mobileApplicationToDoPushNotificationSystem.getByText('Feature', { exact: true });
    this.mobileApplicationInProgressOfflineMode = page.locator('div.bg-white.p-4').filter({ hasText: 'Offline mode' });
    this.mobileApplicationInProgressOfflineModeFeature = this.mobileApplicationInProgressOfflineMode.getByText('Feature', { exact: true });
    this.mobileApplicationInProgressOfflineModeHighPriority = this.mobileApplicationInProgressOfflineMode.getByText('High Priority', { exact: true });

    this.mobileApplicationDoneAppIconDesign = this.doneSection.locator('div.bg-white.p-4').filter({ hasText: 'App Icon Design' });
    this.mobileApplicationDoneAppIconDesignDesign = this.mobileApplicationDoneAppIconDesign.getByText('Design', { exact: true });
  }
  
  async goto() {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  }

  async login(admin, password) {
    if(!admin || !password) {
      throw new Error('Email and password must be provided');
    }
    await this.emailInput.fill(admin);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginValidUser() {
    await this.login(
      process.env.LOGIN_EMAIL,
      process.env.LOGIN_PASSWORD
    );
  }
}
