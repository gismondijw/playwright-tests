import {test, expect} from '@playwright/test';
import { log } from 'node:console';
const { LoginPage } = require('../pages/LoginPage');

test('Verify elements in Web Elements To Do Implement user authentication Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await expect(loginPage.webApplicationTitle).toBeVisible();
    await expect(loginPage.toDoSection).toBeVisible();
    await expect(loginPage.toDoSectionwebApplicationCardImplementUser).toContainText('Implement user authentication');
    await expect(loginPage.toDoSectionwebApplicationFeature).toContainText('Feature');
    await expect(loginPage.toDoSectionwebApplicationHighPriority).toContainText('High Priority');
});

test('Verify elements in Web Elements To Do Fix navigation bug Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await expect(loginPage.webApplicationTitle).toBeVisible();
    await expect(loginPage.toDoSection).toBeVisible();
    await expect(loginPage.toDoSectionwebApplicationFixNavigationBug).toContainText('Fix navigation bug');
    await expect(loginPage.toDoSectionwebApplicationBug).toContainText('Bug');
});

test('Verify elements in Web Elements In Progress Design system updates Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await expect(loginPage.webApplicationTitle).toBeVisible();
    await expect(loginPage.inProgressSection).toBeVisible();
    await expect(loginPage.inProgresswebApplicationDesignSystemUpdates).toContainText('Design system updates');
    await expect(loginPage.inProgresswebwebApplicationDesign).toContainText('Design');
});

test('Verify elements in Mobile Application To Do Push notification system Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await loginPage.mobileApplicationMenu.click();
    await expect(loginPage.mobileApplicationTitle).toBeVisible();
    await expect(loginPage.toDoSection).toBeVisible();
    await expect(loginPage.mobileApplicationToDoPushNotificationSystem).toContainText('Push notification system');
    await expect(loginPage.mobileApplicationToDoFeature).toContainText('Feature');
});

test('Verify elements in Mobile Application In Progress Offline mode Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await loginPage.mobileApplicationMenu.click();
    await expect(loginPage.mobileApplicationTitle).toBeVisible();
    await expect(loginPage.inProgressSection).toBeVisible();
    await expect(loginPage.mobileApplicationInProgressOfflineMode).toContainText('Offline mode');
    await expect(loginPage.mobileApplicationInProgressOfflineModeFeature).toContainText('Feature');
    await expect(loginPage.mobileApplicationInProgressOfflineModeHighPriority).toContainText('High Priority');
});

test('Verify elements in Mobile Application Done App Icon Design Section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await loginPage.mobileApplicationMenu.click();
    await expect(loginPage.mobileApplicationTitle).toBeVisible();
    await expect(loginPage.doneSection).toBeVisible();
    await expect(loginPage.mobileApplicationDoneAppIconDesign).toContainText('App icon design');
    await expect(loginPage.mobileApplicationDoneAppIconDesignDesign).toContainText('Design');
});