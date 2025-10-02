import { BasePage } from "../../fixtures/basePage";
import { waitTime } from "../../utils/lib/constants";
import data from "../../utils/data/data";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { LoginElements } from "./el_login";

export class LoginPage extends BasePage {
	private readonly elements: LoginElements;
	constructor(page: Page) {
		super(page);
		this.elements = new LoginElements(page);
	}

	async gotoLoginPage() {
		let retryCount = 0;
		const maxRetries = data.LoginData.retryConfig.maxRetries;
		while (retryCount < maxRetries) {
			try {
				await this.page.goto("/");
				await this.elements.userName.waitFor({
					state: "visible",
					timeout: waitTime.MEDIUM,
				});
				await this.elements.password.waitFor({
					state: "visible",
					timeout: waitTime.MEDIUM,
				});
				await this.elements.loginButton.waitFor({
					state: "visible",
					timeout: waitTime.MEDIUM,
				});
				return;
			} catch (_error) {
				retryCount++;
				console.log(
					data.LoginData.retryConfig.messages.retryLoading
						.replace("{count}", retryCount.toString())
						.replace("{max}", maxRetries.toString()),
				);
				if (retryCount === maxRetries) {
					throw new Error(
						data.LoginData.retryConfig.messages.failedRedirect.replace(
							"{max}",
							maxRetries.toString(),
						),
					);
				}
				await this.page.waitForTimeout(waitTime.MEDIUM);
			}
		}
	}

	async fillLoginForm(userName: string, password: string) {
		await this.elements.userName.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.password.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.loginButton.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.userName.fill(userName);
		await this.elements.password.fill(password);
		await this.elements.loginButton.click();
	}

	async verifyEmptyFieldValidation(fieldname: "user-name" | "password") {
		if (fieldname === "user-name") {
			await expect(this.elements.getUsernameError()).toBeVisible();
		} else if (fieldname === "password") {
			await expect(this.elements.getPasswordError()).toBeVisible();
		}
	}
	async fillAndValidateEmptyField(
		fieldname: "user-name" | "password",
		userName: string,
		password: string,
	) {
		// Mengisi form dengan nilai yang sesuai berdasarkan field yang diuji
		// Jika fieldname adalah username, maka username kosong
		// Jika fieldname adalah password, maka password kosong
		const emptyUserName = fieldname === "user-name" ? "" : userName;
		const emptyPassword = fieldname === "password" ? "" : password;
		await this.fillLoginForm(emptyUserName, emptyPassword);
		await this.verifyEmptyFieldValidation(fieldname);
	}
	async handleEmptyFieldValidation(fieldname: "user-name" | "password") {
		await this.verifyEmptyFieldValidation(fieldname);
		await expect(this.page).toHaveURL(
			new RegExp(data.LoginData.urlPatterns.loginPage),
			{ timeout: waitTime.MEDIUM },
		);
		return true;
	}
	async loginWithCredentialsAdmin(
		userName: string,
		password: string,
		isNegativeTest = false,
	) {
		await this.elements.userName.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.password.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.loginButton.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.userName.fill(userName);
		await this.elements.password.fill(password);
		await this.elements.loginButton.click();
		if (!isNegativeTest) {
			let retryCount = 0;
			const maxRetries = data.LoginData.retryConfig.maxRetries;
			while (retryCount < maxRetries) {
				try {
					await expect(this.page).toHaveURL(
						new RegExp(data.LoginData.urlPatterns.loginPage),
						{ timeout: waitTime.MEDIUM },
					);
					break;
				} catch (_error) {
					retryCount++;
					if (retryCount === maxRetries) {
						throw new Error(
							data.LoginData.retryConfig.messages.failedRedirect.replace(
								"{max}",
								maxRetries.toString(),
							),
						);
					}
					console.log(
						data.LoginData.retryConfig.messages.failedLogin.replace(
							"{count}",
							retryCount.toString(),
						),
					);
					await this.page.waitForTimeout(waitTime.MEDIUM);
				}
			}
		}
	}
	async getErrorMessage(
		errorType: "username" | "password" | "invalidCredentials",
	) {
		switch (errorType) {
			case "username":
				return this.elements.getUsernameError();
			case "password":
				return this.elements.getPasswordError();
			case "invalidCredentials":
				return this.elements.getInvalidCredentialsError();
		}
	}
}
