import { BasePage } from "../../fixtures/basePage";
import { waitTime } from "../../utils/lib/constants";
import { base } from "../../utils/data/general";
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
		const maxRetries = base.general.retryConfig.maxRetries;
		while (retryCount < maxRetries) {
			try {
				console.log(
					"Going to login page: ",
					base.general.urlPatterns.loginPage,
				);
				await this.page.goto(base.general.urlPatterns.loginPage);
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
					base.general.retryConfig.messages.retryLoading
						.replace("{count}", retryCount.toString())
						.replace("{max}", maxRetries.toString()),
				);
				if (retryCount === maxRetries) {
					throw new Error(
						base.general.retryConfig.messages.failedRedirect.replace(
							"{max}",
							maxRetries.toString(),
						),
					);
				}
				await this.page.waitForTimeout(waitTime.MEDIUM);
			}
		}
	}

	async fillUsername(userName: string) {
		await this.elements.userName.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.userName.fill(userName);
		console.log("Username filled with value: ", userName);
	}

	async fillPassword(password: string) {
		await this.elements.password.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.password.fill(password);
		console.log("Password filled with value: ", password);
	}

	async clickLoginButton() {
		await this.elements.loginButton.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.loginButton.click();
	}

	async emptyFieldValidation(type: "user-name" | "password" | "both") {
		if (type === "user-name") {
			await expect(
				this.elements.getUsernameError(),
				"Username error message should be visible",
			).toBeVisible();
		} else if (type === "password") {
			await expect(
				this.elements.getPasswordError(),
				"Password error message should be visible",
			).toBeVisible();
		} else if (type === "both") {
			await expect(
				this.elements.getUsernameError(),
				"Username error message should be visible",
			).toBeVisible();
		}
	}

	async invalidFieldDataValidation(type: "user-name" | "password" | "both") {
		switch (type) {
			case "user-name":
				await expect(
					this.elements.getInvalidCredentialsError(),
					"Invalid credentials error message should be visible",
				).toBeVisible();
				break;
			case "password":
				await expect(
					this.elements.getInvalidCredentialsError(),
					"Invalid credentials error message should be visible",
				).toBeVisible();
				break;
			case "both":
				await expect(
					this.elements.getInvalidCredentialsError(),
					"Invalid credentials error message should be visible",
				).toBeVisible();
				break;
		}
	}

	async lockedOutUserValidation() {
		await expect(
			this.elements.getLockedOutUserError(),
			"Locked out user error message should be visible",
		).toBeVisible();
	}
}
