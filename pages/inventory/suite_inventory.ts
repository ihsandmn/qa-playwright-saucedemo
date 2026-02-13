import { testData } from "../../utils/data/testData";
import type { Page } from "@playwright/test";
import { LoginPage } from "../login/key_login";
import { InventoryPage } from "./key_inventory";
import { base } from "../../utils/data/general";
import { expect } from "@playwright/test";

export const setupInventoryPage = async (
	page: Page,
): Promise<InventoryPage> => {
	console.log("Starting inventory page setup with authentication...");
	const loginPage = new LoginPage(page);

	await loginPage.gotoLoginPage();
	console.log("Logging in as standard user...");

	await loginPage.fillUsername(testData.loginData.validDataUser1.userName);
	await loginPage.fillPassword(testData.loginData.validDataUser1.password);
	await loginPage.clickLoginButton();

	await expect(page).toHaveURL(
		(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
	);
	console.log("User logged in successfully - Inventory page loaded");

	return new InventoryPage(page);
};
