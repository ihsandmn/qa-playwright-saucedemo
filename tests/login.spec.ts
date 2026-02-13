import { expect, test } from "@playwright/test";
import { testData } from "../utils/data/testData";
import { base } from "../utils/data/general";
import { allureReporter, reportTestDuration } from "../utils/lib/allureHelper";
import { LoginPage } from "../pages/login/key_login";

test.describe("Positive test - Authentication Login", () => {
	let loginPage: LoginPage;

	test.beforeAll(async () => {
		console.log("Starting positive test - authentication login test cases");
	});

	test.beforeEach(async ({ page }) => {
		loginPage = new LoginPage(page);
	});

	test("Login with first valid credentials", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-001",
			description:
				"This test case verifies the login functionality with valid credentials (standard_user)",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser1.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser1.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test("Login with third valid credentials", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-003",
			description:
				"This test case verifies the login functionality with valid credentials (problem_user)",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser3.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser3.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test("Login with fourth valid credentials", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-004",
			description:
				"This test case verifies the login functionality with valid credentials (performance_glitch_user)",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser4.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser4.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test("Login with fifth valid credentials", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-005",
			description:
				"This test case verifies the login functionality with valid credentials (error_user)",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser5.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser5.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test("Login with sixth valid credentials", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-006",
			description:
				"This test case verifies the login functionality with valid credentials (visual_user)",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser6.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser6.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test.afterEach(async ({ page: _page }, testInfo) => {
		await reportTestDuration(testInfo);
	});

	test.afterAll(async () => {
		console.log("Positive test - authentication login test cases completed.");
	});
});

test.describe("Negative test - Authentication Login", () => {
	let loginPage: LoginPage;

	test.beforeAll(async () => {
		console.log("Starting negative test - authentication login test cases");
	});

	test.beforeEach(async ({ page }) => {
		loginPage = new LoginPage(page);
	});

	test("Login with invalid username", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-007",
			description:
				"This test case verifies the login functionality with invalid username",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(
				testData.loginData.InvalidDataUsername.userName,
			);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser1.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.invalidFieldDataValidation("user-name");
		});
	});

	test("Login with invalid password", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Normal",
			testId: "TC-008",
			description:
				"This test case verifies the login functionality with invalid password",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser1.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(
				testData.loginData.invalidDataPassword.password,
			);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.invalidFieldDataValidation("password");
		});
	});

	test("Login with invalid username and password", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Normal",
			testId: "TC-009",
			description:
				"This test case verifies the login functionality with invalid username and password",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.invalidData.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.invalidData.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.invalidFieldDataValidation("both");
		});
	});

	test("Login with empty username", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Normal",
			testId: "TC-010",
			description:
				"This test case verifies the login functionality with empty username",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(
				testData.loginData.emptyUserNameData.userName,
			);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(
				testData.loginData.emptyPasswordData.password,
			);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.emptyFieldValidation("user-name");
		});
	});

	test("Login with empty password", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Normal",
			testId: "TC-011",
			description:
				"This test case verifies the login functionality with empty password",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser1.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(
				testData.loginData.emptyPasswordData.password,
			);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.emptyFieldValidation("password");
		});
	});

	test("Login with empty username and password", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Normal",
			testId: "TC-012",
			description:
				"This test case verifies the login functionality with empty username and password",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(
				testData.loginData.emptyUserNameData.userName,
			);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(
				testData.loginData.emptyPasswordData.password,
			);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.emptyFieldValidation("both");
		});
	});

	test("Login with locked out user", async () => {
		await allureReporter.setMeta({
			feature: "Login",
			epic: "Authentication",
			story: "Authentication Login",
			severity: "Critical",
			testId: "TC-013",
			description:
				"This test case verifies the login functionality with locked out user",
		});

		await test.step("Step 1: Go to login page", async () => {
			await loginPage.gotoLoginPage();
		});

		await test.step("Step 2: Fill username", async () => {
			await loginPage.fillUsername(testData.loginData.validDataUser2.userName);
		});

		await test.step("Step 3: Fill password", async () => {
			await loginPage.fillPassword(testData.loginData.validDataUser2.password);
		});

		await test.step("Step 4: Click login button", async () => {
			await loginPage.clickLoginButton();
		});

		await test.step("Step 5: Verify results", async () => {
			await loginPage.lockedOutUserValidation();
		});
	});

	test.afterEach(async ({ page: _page }, testInfo) => {
		await reportTestDuration(testInfo);
	});

	test.afterAll(async () => {
		console.log("Negative test - authentication login test cases completed.");
	});
});
