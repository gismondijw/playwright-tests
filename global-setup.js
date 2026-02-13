import { chromium } from "@playwright/test";
import dotenv from "dotenv";
import { LoginPage } from "./pages/LoginPage.js";
dotenv.config({path: '.env'});

async function globalSetup() {
    console.log('EMAIL: ', process.env.LOGIN_EMAIL);
    console.log('PASSWORD: ', process.env.LOGIN_PASSWORD);

    const browser = await chromium.launch();
    const page = await browser.newPage();
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
        process.env.LOGIN_EMAIL,
        process.env.LOGIN_PASSWORD
    );

await page.waitForURL('https://animated-gingersnap-8cf7f2.netlify.app/');
  await page.context().storageState({ path: "storageState.json" });
  await browser.close();
}
export default globalSetup;
    