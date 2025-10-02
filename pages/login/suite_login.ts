import data from "../../utils/data/data";
import type { Page } from "@playwright/test";
import { LoginPage } from "./key_login";

export const setupAdminLogin = async (page: Page): Promise<LoginPage> => {
	console.log("Starting Admin Login setup...");
	const loginPage = new LoginPage(page);

	await loginPage.gotoLoginPage();
	console.log("Logging in as admin...");

	await loginPage.loginWithCredentialsAdmin(
		data.LoginData.validDataUser1.userName,
		data.LoginData.validDataUser1.password,
	);
	return loginPage;
};

export const setupLoginTests = async (page: Page): Promise<LoginPage> => {
	console.log("Starting Login Tests setup...");
	const loginPage = new LoginPage(page);

	await loginPage.gotoLoginPage();
	return loginPage;
};
