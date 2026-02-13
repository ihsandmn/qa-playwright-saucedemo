import type { Locator, Page } from "@playwright/test";

export class InventoryElements {
	readonly sortFilter: Locator;
	readonly openMenu: Locator;
	readonly closeMenu: Locator;
	readonly menuOptions: (option: string) => Locator;
	readonly addToCart: (option: string) => Locator;
	readonly removeFromCart: (option: string) => Locator;
	readonly shoppingCartLink: Locator;
	readonly shoppingCartBadge: Locator;

	constructor(page: Page) {
		this.sortFilter = page.locator("[data-test='product-sort-container']");
		this.openMenu = page.locator("#react-burger-menu-btn");
		this.closeMenu = page.locator("#react-burger-cross-btn");
		this.menuOptions = (option: string) =>
			page.locator(`[data-test='${option}']`);
		this.addToCart = (option: string) =>
			page.locator(`[data-test='add-to-cart-${option}']`);
		this.removeFromCart = (option: string) =>
			page.locator(`[data-test='remove-${option}']`);
		this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
		this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
	}
}
