import type { Locator, Page } from "@playwright/test";
import { alertMessages } from "../../utils/data/messages";

export class LoginElements {
	readonly headerPage: Locator;
	readonly userName: Locator;
	readonly password: Locator;
	readonly loginButton: Locator;
	readonly errorMessage: Locator;
	readonly footerPage: Locator;

	constructor(page: Page) {
		this.headerPage = page.locator(".login_logo");
		this.userName = page.locator("#user-name");
		this.password = page.locator("#password");
		this.loginButton = page.locator("#login-button");
		this.errorMessage = page.locator("h3[data-test='error']");
		this.footerPage = page.locator(".login_credentials_wrap-inner");
	}

	// Each error message is filtered by the text of the error message
	getUsernameError() {
		return this.errorMessage.filter({
			hasText: alertMessages.loginPage.blankUsername,
		});
	}
	getPasswordError() {
		return this.errorMessage.filter({
			hasText: alertMessages.loginPage.blankPassword,
		});
	}
	getInvalidCredentialsError() {
		return this.errorMessage.filter({
			hasText: alertMessages.loginPage.invalidCredentials,
		});
	}
	getLockedOutUserError() {
		return this.errorMessage.filter({
			hasText: alertMessages.loginPage.lockedOutUser,
		});
	}
}
