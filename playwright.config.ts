import { defineConfig, devices } from "playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });
// Environment URLs
const ENV = process.env.ENV || "production";
const envUrls = {
	production: "https://www.saucedemo.com/",
};
const baseURL = envUrls[ENV as keyof typeof envUrls];
console.log(`Running tests in ${ENV} environment at ${baseURL}`);
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
	testDir: "./tests",
	timeout: 120000, // Meningkatkan timeout global dari 60s ke 120s
	expect: {
		timeout: 10000, // Meningkatkan expect timeout dari 5s ke 10s
	},
	/* Run tests in files in parallel */
	fullyParallel: true,
	/* Configure parallel mode for all test files */
	testMatch: "**/*.spec.ts",
	/* Fail the build on CI if you accidentally left test.only in the source code. */
	forbidOnly: !!process.env.CI,
	/* Retry on CI only */
	retries: process.env.CI ? 2 : 0,
	/* Parallel workers configuration */
	workers: 3, // Force single worker for all test runs
	/* Reporter to use. See https://playwright.dev/docs/test-reporters */
	reporter: [
		["html"],
		["list"],
		[
			"allure-playwright",
			{
				detail: true,
				outputFolder: "allure-results",
				suiteTitle: false,
				categories: [
					{
						name: "Retries",
						messageRegex: ".*",
						matchedStatuses: ["skipped"],
					},
					{
						name: "Failed Tests",
						messageRegex: ".*",
						matchedStatuses: ["failed"],
					},
					{
						name: "Broken Tests",
						messageRegex: ".*",
						matchedStatuses: ["broken"],
					},
				],
				environmentInfo: {
					Framework: "Playwright",
					Platform: process.platform,
					"Framework Version": require("@playwright/test/package.json").version,
					"Node Version": process.version,
					Environment: process.env.ENV || "development",
				},
			},
		],
	],
	/* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
	use: {
		/* Base URL to use in actions like `await page.goto('/')`. */
		baseURL,
		/* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
		trace: "on-first-retry",
		// Screenshot pada setiap test
		screenshot: "only-on-failure",
		// Video pada setiap test
		video: "retain-on-failure",
		navigationTimeout: 90000, // Menambah timeout untuk navigasi dari 60s ke 90s
		actionTimeout: 60000, // Menambah timeout untuk actions dari 30s ke 60s
	},
	/* Configure projects for major browsers */
	projects: [
		{
			name: "Saucedemo In Chrome",
			use: {
				...devices["Desktop Chrome"],
				viewport: { width: 1280, height: 720 },
				headless: process.env.CI ? true : false,
				screenshot: "on",
				trace: "retain-on-failure",
				launchOptions: {
					slowMo: 1000, // Memperlambat eksekusi untuk debugging
				},
			},
		},
		{
			name: "Saucedemo In Firefox",
			use: {
				...devices["Desktop Firefox"],
				viewport: { width: 1280, height: 720 },
				headless: true,
				screenshot: "on",
				trace: "retain-on-failure",
				launchOptions: {
					slowMo: 1000,
				},
			},
		},
		{
			name: "Saucedemo In Safari",
			use: {
				...devices["Desktop Safari"],
				viewport: { width: 1280, height: 720 },
				headless: true,
				screenshot: "on",
				trace: "retain-on-failure",
				launchOptions: {
					slowMo: 1000,
				},
			},
		},
	],
});
