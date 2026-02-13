import { BasePage } from "../../fixtures/basePage";
import { waitTime } from "../../utils/lib/constants";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { InventoryElements } from "./el_inventory";
import { base } from "../../utils/data/general";

export class InventoryPage extends BasePage {
	private readonly elements: InventoryElements;
	constructor(page: Page) {
		super(page);
		this.elements = new InventoryElements(page);
	}

	/**
	 * Select filter option for sorting products
	 * @param option - Filter option key: 'aToZ', 'zToA', 'lowToHigh', 'highToLow'
	 */
	async selectFilter(option: keyof typeof base.inventoryPage.filterOptions) {
		const filterValue = base.inventoryPage.filterOptions[option];
		await this.elements.sortFilter.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.sortFilter.selectOption(filterValue);
		console.log(`Filter selected with option: ${filterValue}`);
	}

	/**
	 * Open menu sidebar
	 */
	async openMenuSidebar() {
		await this.elements.openMenu.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.openMenu.click();
		console.log("Menu sidebar opened");
	}

	/**
	 * Close menu sidebar
	 */
	async closeMenuSidebar() {
		await this.elements.closeMenu.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.closeMenu.click();
		console.log("Menu sidebar closed");
	}

	/**
	 * Select menu sidebar option
	 * @param option - Menu option key: 'allItems', 'about', 'logout', 'resetAppState'
	 */
	async selectMenuOption(option: keyof typeof base.inventoryPage.menuOptions) {
		const menuValue = base.inventoryPage.menuOptions[option];
		await this.elements.menuOptions(menuValue).waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.menuOptions(menuValue).click();
		console.log(`Menu option selected: ${menuValue})`);
	}

	/**
	 * Add product to cart
	 * @param product - Product key: 'backpack', 'bikeLight', 'boltTShirt', 'fleeceJacket', 'onesie', 'redTShirt'
	 */
	async addProductToCart(product: keyof typeof base.inventoryPage.products) {
		const productValue = base.inventoryPage.products[product];
		await this.elements.addToCart(productValue).waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.addToCart(productValue).click();
		console.log(`Product ${productValue} added to cart`);
	}

	/**
	 * Remove product from cart
	 * @param product - Product key to remove
	 */
	async removeProductFromCart(
		product: keyof typeof base.inventoryPage.products,
	) {
		const productValue = base.inventoryPage.products[product];
		await this.elements.removeFromCart(productValue).waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.removeFromCart(productValue).click();
		console.log(`Product ${productValue} removed from cart`);
	}

	/**
	 * Verify shopping cart badge is visible with expected value
	 * @param expectedValue - Expected number of items in cart
	 */
	async verifyCartBadgeValue(expectedValue: number) {
		await this.elements.shoppingCartBadge.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await expect(
			this.elements.shoppingCartBadge,
			`Shopping cart badge should show ${expectedValue} items`,
		).toHaveText(expectedValue.toString());
		console.log(`Shopping cart badge verified: ${expectedValue} items`);
	}

	/**
	 * Verify shopping cart badge is not visible (empty cart)
	 */
	async verifyCartBadgeNotVisible() {
		await expect(
			this.elements.shoppingCartBadge,
			"Shopping cart badge should not be visible when cart is empty",
		).toBeHidden();
		console.log("Shopping cart badge verified: not visible (empty cart)");
	}

	/**
	 * Get current shopping cart count
	 * @returns Current cart count, or 0 if badge not visible
	 */
	async getCartCount(): Promise<number> {
		const isVisible = await this.elements.shoppingCartBadge.isVisible();
		if (isVisible) {
			const text = await this.elements.shoppingCartBadge.textContent();
			return text ? parseInt(text, 10) : 0;
		}
		return 0;
	}

	/**
	 * Click shopping cart icon to go to cart page
	 */
	async clickShoppingCart() {
		await this.elements.shoppingCartLink.waitFor({
			state: "visible",
			timeout: waitTime.MEDIUM,
		});
		await this.elements.shoppingCartLink.click();
		console.log("Shopping cart clicked");
	}

	/**
	 * Add product to cart and verify cart count increases
	 * @param product - Product key to add
	 */
	async addProductAndVerifyCartIncreases(
		product: keyof typeof base.inventoryPage.products,
	) {
		const cartCountBefore = await this.getCartCount();
		await this.addProductToCart(product);
		const expectedCount = cartCountBefore + 1;
		await this.verifyCartBadgeValue(expectedCount);
		console.log(
			`Cart count increased from ${cartCountBefore} to ${expectedCount}`,
		);
	}
}
