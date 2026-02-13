import type { TestInfo } from "@playwright/test";
import { allure } from "allure-playwright";

/**
 * Set metadata for the test case
 * @param testInfo - The test info object
 * @param data - The data object containing the metadata
 */
export const allureReporter = {
	async setMeta(data: {
		feature?: string;
		epic?: string;
		story?: string;
		severity?: string;
		testId?: string;
		description?: string;
	}) {
		if (data.feature) {
			await allure.label("feature", data.feature);
		}
		if (data.epic) {
			await allure.epic(data.epic);
		}
		if (data.story) {
			await allure.story(data.story);
		}
		if (data.severity) {
			await allure.severity(data.severity);
		}
		if (data.testId) {
			await allure.tag(data.testId);
		}
		if (data.description) {
			await allure.description(data.description);
		}
	},
};

/**
 * Log test duration to console and attach to Allure report. Reusable in test.afterEach.
 */
export async function reportTestDuration(testInfo: TestInfo): Promise<void> {
	const durationMs = testInfo.duration;
	console.log(`✅ Test "${testInfo.title}" completed in ${durationMs} ms`);
	await allure.attachment("duration", `${durationMs} ms`, "text/plain");
}
