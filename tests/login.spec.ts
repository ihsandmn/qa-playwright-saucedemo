import { waitTime } from "../utils/lib/constants";
import data from "../utils/data/data";
import { setupLoginTests } from "../pages/login/suite_login";
import { expect, test } from "@playwright/test";
import type { LoginPage } from "../pages/login/key_login";

test.describe("Login Tests", () => {
	let loginPage: LoginPage;

	test.beforeAll(async () => {
		console.log("Starting Login Test Suite");
	});
	test.beforeEach(async ({ page }) => {
		loginPage = await setupLoginTests(page);
	});

	const adminTestCases = [
		{
			scenario: "Valid login redirects to home page",
			credentials: data.LoginData.validDataUser1,
			expected: {
				isFailed: false,
				urlPattern: new RegExp(
					data.LoginData.urlPatterns.homePage.replace("/", ""),
				),
			},
		},
		{
			scenario: "Invalid username shows error message",
			credentials: data.LoginData.invalidData,
			expected: {
				isFailed: true,
				urlPattern: new RegExp(data.LoginData.urlPatterns.loginPage),
				message: "invalidCredentials",
			},
		},
		{
			scenario: "Empty username shows validation message",
			credentials: data.LoginData.emptyUserNameData,
			expected: {
				isFailed: true,
				urlPattern: new RegExp(
					data.LoginData.urlPatterns.loginPage.replace("/", ""),
				),
				isEmptyField: true,
				fieldName: "user-name",
			},
		},
		{
			scenario: "Empty password shows validation message",
			credentials: data.LoginData.emptyPasswordData,
			expected: {
				isFailed: true,
				urlPattern: new RegExp(
					data.LoginData.urlPatterns.loginPage.replace("/", ""),
				),
				isEmptyField: true,
				fieldName: "password",
			},
		},
		{
			scenario: "Correct username with wrong password shows error",
			credentials: data.LoginData.invalidDataPassword,
			expected: {
				isFailed: true,
				urlPattern: new RegExp(data.LoginData.urlPatterns.loginPage),
				message: "invalidCredentials",
			},
		},
		{
			scenario: "Invalid username and password shows error",
			credentials: data.LoginData.InvalidDataUsername,
			expected: {
				isFailed: true,
				urlPattern: new RegExp(data.LoginData.urlPatterns.loginPage),
				message: "invalidCredentials",
			},
		},
	];

	test.describe("Admin Login Tests", () => {
		for (const testCase of adminTestCases) {
			test(testCase.scenario, async ({ page }) => {
				const { userName, password } = testCase.credentials;
				await test.step(`${data.LoginData.testLabels.fillCredentials}: ${userName || data.LoginData.emptyValuePlaceholder} / ${password ? data.LoginData.passwordMask : data.LoginData.emptyValuePlaceholder}`, async () => {
					// Handle empty field validations using helper function
					if (testCase.expected.isEmptyField) {
						await loginPage.fillAndValidateEmptyField(
							testCase.expected.fieldName as "user-name" | "password",
							userName,
							password,
						);
						return;
					}
					await loginPage.loginWithCredentialsAdmin(
						userName,
						password,
						!testCase.expected.isFailed,
					);
				});
				await test.step(data.LoginData.testLabels.verifyResults, async () => {
					// Handle validation for empty fields with helper function
					if (testCase.expected.isEmptyField) {
						await loginPage.handleEmptyFieldValidation(
							testCase.expected.fieldName as "user-name" | "password",
						);
						return;
					}
					// Handle validation for error messages
					if (testCase.expected.message) {
						const errorLocator = await loginPage.getErrorMessage(
							testCase.expected.message as
								| "username"
								| "password"
								| "invalidCredentials",
						);
						await expect(errorLocator).toBeVisible();
					}
					await expect(page).toHaveURL(testCase.expected.urlPattern, {
						timeout: waitTime.MEDIUM,
					});
				});
			});
		}
	});
	test.afterAll(async () => {
		console.log("Login Test Suite completed.");
	});
});
