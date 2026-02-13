export const base = {
	general: {
		retryConfig: {
			maxRetries: 3,
			messages: {
				retryLoading: "Retry loading attempt {count} of {max}",
				failedRedirect: "Failed to redirect after {max} attempts",
				failedLogin: "Failed login attempt {count}. Retrying...",
			},
		},
		urlPatterns: {
			aboutPage: "https://www.saucelabs.com/",
			loginPage: "",
			inventoryPage: "/inventory.html",
			cartPage: "/cart.html",
		},
	},
	inventoryPage: {
		menuOptions: {
			allItems: "inventory-sidebar-link",
			about: "about-sidebar-link",
			logout: "logout-sidebar-link",
			resetAppState: "reset-sidebar-link",
		},
		filterOptions: {
			aToZ: "az",
			zToA: "za",
			lowToHigh: "lohi",
			highToLow: "hilo",
		},
		products: {
			backpack: "sauce-labs-backpack",
			bikeLight: "sauce-labs-bike-light",
			boltTShirt: "sauce-labs-bolt-t-shirt",
			fleeceJacket: "sauce-labs-fleece-jacket",
			onesie: "sauce-labs-onesie",
			redTShirt: "test.allthethings()-t-shirt-(red)",
		},
	},
};
