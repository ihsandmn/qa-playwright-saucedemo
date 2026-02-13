import { testData } from "../../utils/data/testData";
import type { Page } from "@playwright/test";
import { LoginPage } from "./key_login";
import { base } from "../../utils/data/general";
import { expect } from "@playwright/test";

export const setupAdminLogin = async (page: Page): Promise<LoginPage> => {
	console.log("Starting user login setup...");
	const loginPage = new LoginPage(page);

	await loginPage.gotoLoginPage();
	console.log("Logging in as user...");

	await loginPage.fillUsername(testData.loginData.validDataUser1.userName);
	await loginPage.fillPassword(testData.loginData.validDataUser1.password);
	await loginPage.clickLoginButton();

	await expect(page).toHaveURL(
		(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
	);
	console.log("User logged in successfully");
	return loginPage;
};
