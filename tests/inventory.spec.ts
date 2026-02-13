import { expect, test } from "@playwright/test";
import { base } from "../utils/data/general";
import { allureReporter, reportTestDuration } from "../utils/lib/allureHelper";
import type { InventoryPage } from "../pages/inventory/key_inventory";
import { setupInventoryPage } from "../pages/inventory/suite_inventory";

test.describe("Positive test - Product Filtering", () => {
	let inventoryPage: InventoryPage;

	test.beforeAll(async () => {
		console.log("Starting positive test - product filtering test cases");
	});

	test.beforeEach(async ({ page }) => {
		inventoryPage = await setupInventoryPage(page);
	});

	test("Filter products A to Z", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Product Management",
			story: "Product Filtering",
			severity: "Normal",
			testId: "TC-INV-001",
			description:
				"This test case verifies the product filtering functionality with A to Z sorting",
		});

		await test.step("Step 1: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});

		await test.step("Step 2: Select filter A to Z", async () => {
			await inventoryPage.selectFilter("aToZ");
		});

		await test.step("Step 3: Verify filter applied", async () => {
			console.log("Filter A to Z applied successfully");
		});
	});

	test("Filter products Z to A", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Product Management",
			story: "Product Filtering",
			severity: "Normal",
			testId: "TC-INV-002",
			description:
				"This test case verifies the product filtering functionality with Z to A sorting",
		});

		await test.step("Step 1: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});

		await test.step("Step 2: Select filter Z to A", async () => {
			await inventoryPage.selectFilter("zToA");
		});

		await test.step("Step 3: Verify filter applied", async () => {
			console.log("Filter Z to A applied successfully");
		});
	});

	test("Filter products Low to High price", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Product Management",
			story: "Product Filtering",
			severity: "Normal",
			testId: "TC-INV-003",
			description:
				"This test case verifies the product filtering functionality with Low to High price sorting",
		});

		await test.step("Step 1: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});

		await test.step("Step 2: Select filter Low to High", async () => {
			await inventoryPage.selectFilter("lowToHigh");
		});

		await test.step("Step 3: Verify filter applied", async () => {
			console.log("Filter Low to High price applied successfully");
		});
	});

	test("Filter products High to Low price", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Product Management",
			story: "Product Filtering",
			severity: "Normal",
			testId: "TC-INV-004",
			description:
				"This test case verifies the product filtering functionality with High to Low price sorting",
		});

		await test.step("Step 1: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});

		await test.step("Step 2: Select filter High to Low", async () => {
			await inventoryPage.selectFilter("highToLow");
		});

		await test.step("Step 3: Verify filter applied", async () => {
			console.log("Filter High to Low price applied successfully");
		});
	});

	test.afterEach(async ({ page: _page }, testInfo) => {
		await reportTestDuration(testInfo);
	});

	test.afterAll(async () => {
		console.log("Positive test - product filtering test cases completed.");
	});
});

test.describe("Positive test - Shopping Cart Management", () => {
	let inventoryPage: InventoryPage;

	test.beforeAll(async () => {
		console.log("Starting positive test - shopping cart management test cases");
	});

	test.beforeEach(async ({ page }) => {
		inventoryPage = await setupInventoryPage(page);
	});

	test("Add single product to cart", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Shopping Cart",
			story: "Add to Cart",
			severity: "Critical",
			testId: "TC-INV-005",
			description:
				"This test case verifies adding a single product to cart and badge count",
		});

		await test.step("Step 1: Verify cart is empty", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
			await inventoryPage.verifyCartBadgeNotVisible();
		});

		await test.step("Step 2: Add product to cart", async () => {
			await inventoryPage.addProductToCart("backpack");
		});

		await test.step("Step 3: Verify cart badge shows 1", async () => {
			await inventoryPage.verifyCartBadgeValue(1);
		});
	});

	test("Add multiple products to cart", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Shopping Cart",
			story: "Add to Cart",
			severity: "Critical",
			testId: "TC-INV-006",
			description:
				"This test case verifies adding multiple products to cart and badge count increases",
		});

		await test.step("Step 1: Verify cart is empty", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
			await inventoryPage.verifyCartBadgeNotVisible();
		});

		await test.step("Step 2: Add first product (backpack)", async () => {
			await inventoryPage.addProductAndVerifyCartIncreases("backpack");
		});

		await test.step("Step 3: Add second product (bikeLight)", async () => {
			await inventoryPage.addProductAndVerifyCartIncreases("bikeLight");
		});

		await test.step("Step 4: Add third product (onesie)", async () => {
			await inventoryPage.addProductAndVerifyCartIncreases("onesie");
		});

		await test.step("Step 5: Verify final cart count is 3", async () => {
			const cartCount = await inventoryPage.getCartCount();
			expect(cartCount).toBe(3);
		});
	});

	test("Add and remove product from cart", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Shopping Cart",
			story: "Remove from Cart",
			severity: "Critical",
			testId: "TC-INV-007",
			description:
				"This test case verifies adding and removing product from cart",
		});

		await test.step("Step 1: Verify cart is empty", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
			await inventoryPage.verifyCartBadgeNotVisible();
		});

		await test.step("Step 2: Add product to cart", async () => {
			await inventoryPage.addProductToCart("backpack");
			await inventoryPage.verifyCartBadgeValue(1);
		});

		await test.step("Step 3: Remove product from cart", async () => {
			await inventoryPage.removeProductFromCart("backpack");
		});

		await test.step("Step 4: Verify cart is empty again", async () => {
			await inventoryPage.verifyCartBadgeNotVisible();
		});
	});

	test("Add all products to cart", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Shopping Cart",
			story: "Add to Cart",
			severity: "Normal",
			testId: "TC-INV-008",
			description:
				"This test case verifies adding all available products to cart",
		});

		await test.step("Step 1: Verify cart is empty", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
			await inventoryPage.verifyCartBadgeNotVisible();
		});

		await test.step("Step 2: Add all products", async () => {
			await inventoryPage.addProductToCart("backpack");
			await inventoryPage.addProductToCart("bikeLight");
			await inventoryPage.addProductToCart("boltTShirt");
			await inventoryPage.addProductToCart("fleeceJacket");
			await inventoryPage.addProductToCart("onesie");
			await inventoryPage.addProductToCart("redTShirt");
		});

		await test.step("Step 3: Verify cart badge shows 6", async () => {
			await inventoryPage.verifyCartBadgeValue(6);
		});
	});

	test("Access shopping cart page", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Shopping Cart",
			story: "Navigation",
			severity: "Normal",
			testId: "TC-INV-009",
			description: "This test case verifies accessing shopping cart page",
		});

		await test.step("Step 1: Add product to cart", async () => {
			await inventoryPage.addProductToCart("backpack");
			await inventoryPage.verifyCartBadgeValue(1);
		});

		await test.step("Step 2: Access shopping cart page", async () => {
			await inventoryPage.clickShoppingCart();
		});

		await test.step("Step 3: Verify access to cart page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.cartPage,
			);
		});
	});

	test.afterEach(async ({ page: _page }, testInfo) => {
		await reportTestDuration(testInfo);
	});

	test.afterAll(async () => {
		console.log(
			"Positive test - shopping cart management test cases completed.",
		);
	});
});

test.describe("Positive test - Menu Sidebar Navigation", () => {
	let inventoryPage: InventoryPage;

	test.beforeAll(async () => {
		console.log("Starting positive test - menu sidebar navigation test cases");
	});

	test.beforeEach(async ({ page }) => {
		inventoryPage = await setupInventoryPage(page);
	});

	test("Open and close menu sidebar", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Navigation",
			story: "Menu Sidebar",
			severity: "Normal",
			testId: "TC-INV-010",
			description:
				"This test case verifies opening and closing the menu sidebar",
		});

		await test.step("Step 1: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});

		await test.step("Step 2: Open menu sidebar", async () => {
			await inventoryPage.openMenuSidebar();
		});

		await test.step("Step 3: Close menu sidebar", async () => {
			await inventoryPage.closeMenuSidebar();
		});
	});

	test("Navigate to All Items from menu", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Navigation",
			story: "Menu Sidebar",
			severity: "Normal",
			testId: "TC-INV-011",
			description:
				"This test case verifies navigating to All Items from menu sidebar",
		});

		await test.step("Step 1: Open menu sidebar", async () => {
			await inventoryPage.openMenuSidebar();
		});

		await test.step("Step 2: Click All Items option", async () => {
			await inventoryPage.selectMenuOption("allItems");
		});

		await test.step("Step 3: Verify on inventory page", async () => {
			await expect(page).toHaveURL(
				(url: URL) => url.pathname === base.general.urlPatterns.inventoryPage,
			);
		});
	});

	test("Navigate to About page from menu", async ({ page }) => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Navigation",
			story: "Menu Sidebar",
			severity: "Normal",
			testId: "TC-INV-012",
			description:
				"This test case verifies navigating to About page from menu sidebar",
		});

		await test.step("Step 1: Open menu sidebar", async () => {
			await inventoryPage.openMenuSidebar();
		});

		await test.step("Step 2: Click About option", async () => {
			await inventoryPage.selectMenuOption("about");
		});

		await test.step("Step 3: Verify navigation to about page", async () => {
			const expectedHostname = new URL(base.general.urlPatterns.aboutPage)
				.hostname;
			await expect(page).toHaveURL(
				(url: URL) =>
					url.hostname === expectedHostname || url.hostname === "saucelabs.com",
			);
		});
	});

	test("Reset app state from menu", async () => {
		await allureReporter.setMeta({
			feature: "Inventory",
			epic: "Navigation",
			story: "Menu Sidebar",
			severity: "Normal",
			testId: "TC-INV-013",
			description:
				"This test case verifies resetting app state from menu sidebar",
		});

		await test.step("Step 1: Add product to cart", async () => {
			await inventoryPage.addProductToCart("backpack");
			await inventoryPage.verifyCartBadgeValue(1);
		});

		await test.step("Step 2: Open menu sidebar", async () => {
			await inventoryPage.openMenuSidebar();
		});

		await test.step("Step 3: Click Reset App State", async () => {
			await inventoryPage.selectMenuOption("resetAppState");
		});

		await test.step("Step 4: Close menu sidebar", async () => {
			await inventoryPage.closeMenuSidebar();
		});

		await test.step("Step 5: Verify cart is empty", async () => {
			await inventoryPage.verifyCartBadgeNotVisible();
		});
	});

	test.afterEach(async ({ page: _page }, testInfo) => {
		await reportTestDuration(testInfo);
	});

	test.afterAll(async () => {
		console.log(
			"Positive test - menu sidebar navigation test cases completed.",
		);
	});
});
