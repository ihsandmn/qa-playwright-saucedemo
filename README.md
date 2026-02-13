# 🎭 Playwright × SauceDemo — E2E Automation

End-to-end test automation for [SauceDemo](https://www.saucedemo.com/) using [Playwright](https://playwright.dev/). Built with **TypeScript** and a clean **Page Object Model (POM)** for maintainable, scalable tests.

**👤 Author:** Muhammad Ihsan Daimun

---

## 🛠 Tech Stack

| Tech | What it does |
|------|----------------|
| **Playwright** | Cross-browser E2E (Chrome, Firefox, Safari) |
| **TypeScript** | Type-safe test code |
| **Allure** | Rich test reports (allure-playwright + allure-commandline) |

---

## 📁 Project Structure

```
├── fixtures/                 # Base classes & test fixtures
│   ├── basePage.ts           # Retry & navigation helpers
│   └── baseTest.ts           # Extended test + loginPage fixture
├── pages/
│   ├── login/
│   │   ├── el_login.ts       # Login page locators
│   │   ├── key_login.ts      # Login actions (LoginPage)
│   │   └── suite_login.ts   # Login flow helpers
│   └── inventory/
│       ├── el_inventory.ts   # Inventory page locators
│       ├── key_inventory.ts  # Inventory actions (InventoryPage)
│       └── suite_inventory.ts # Login → inventory setup
├── tests/
│   ├── login.spec.ts         # Auth tests (positive & negative)
│   └── inventory.spec.ts    # Filter, cart, menu tests
├── utils/
│   ├── data/
│   │   ├── general.ts        # URLs, filters, products, retry config
│   │   ├── messages.ts       # Error/alert messages (login)
│   │   └── testData.ts       # Login credentials (valid/invalid)
│   └── lib/
│       ├── allureHelper.ts   # Allure metadata & duration
│       └── constants.ts     # Wait times (SHORT, MEDIUM, LONG)
├── playwright.config.ts
├── package.json
├── allure-results/           # (generated) Allure raw results
├── allure-report/            # (generated) Allure HTML report
├── playwright-report/        # (generated) Playwright HTML report
└── test-results/             # (generated) Screenshots & artifacts
```

---

## ✅ Test Coverage

### 🔐 Login (`tests/login.spec.ts`)

- **Positive — Authentication**
  - Login with 6 valid users: `standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`
  - Assert redirect to `/inventory.html`
- **Negative — Authentication**
  - Invalid username/password, invalid username only, invalid password only
  - Empty username, empty password, both empty
  - Locked-out user
  - Error messages validated against `utils/data/messages.ts`

### 🛒 Inventory (`tests/inventory.spec.ts`)

Each suite logs in as `standard_user` via `setupInventoryPage`.

- **Product filtering** — A–Z, Z–A, Low–High, High–Low
- **Shopping cart** — Add one / multiple / all products, remove from cart, open cart page
- **Menu sidebar** — Open/close sidebar; All Items, About, Logout, Reset App State

---

## 🚀 Getting Started

1. **Clone & enter**
   ```bash
   git clone <repo-url>
   cd qa-playwright-saucedemo
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Install browsers**
   ```bash
   npx playwright install
   ```

---

## ▶️ Running Tests

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:ui` | Playwright UI Mode |
| `npm run test:headed` | Run with visible browser |
| `npm run test:login` | Login specs only |
| `npm run test:inventory` | Inventory specs only |

**Target by name or project:**
```bash
npx playwright test tests/login.spec.ts
npx playwright test -g "Positive test"
npx playwright test --project "Saucedemo In Chrome"
```

**Environment:** Base URL is set via `ENV` (default `development` → `https://www.saucedemo.com`). Override in env or `playwright.config.ts`.

---

## 📊 Reports

### Playwright HTML
After a run:
```bash
npx playwright show-report
```

### Allure

1. **Generate report** from `allure-results`:
   ```bash
   npm run allure:generate
   ```
2. **Open report**:
   ```bash
   npm run allure:open
   ```
3. **Serve from results** (no generate step):
   ```bash
   npm run allure:serve
   ```

Tests can attach Allure metadata (feature, epic, story, severity, testId, description) via `allureReporter.setMeta()` in `utils/lib/allureHelper.ts`.

---

## 🧩 Design Pattern (POM)

| Prefix | Role |
|--------|------|
| **el_*.ts** | Page locators (selectors) |
| **key_*.ts** | Page object — actions (click, fill, get) |
| **suite_*.ts** | Combined flows (e.g. login then return InventoryPage) |

- **Base:** `BasePage` in `fixtures/basePage.ts` provides retry and navigation helpers.
- **Fixture:** `baseTest.ts` extends `test` and adds a `loginPage` fixture for specs that need it.

---

## ⚙️ Config (`playwright.config.ts`)

- **Test:** `./tests`, `**/*.spec.ts`, 120s timeout, 10s expect timeout
- **Parallel:** `fullyParallel: true`, 3 workers
- **Retry:** 2 retries in CI only
- **Browsers:** Chrome (headless in CI), Firefox, Safari — viewport 1280×720, slowMo 1000ms
- **Defaults:** trace on first retry, screenshot on failure, video on failure, 90s navigation, 60s action
- **Reporters:** HTML, list, allure-playwright → `allure-results` with categories and environment info

---

## 📂 Data & Config

- **`utils/data/testData.ts`** — Login credentials (valid users, invalid, empty)
- **`utils/data/general.ts`** — URL patterns, filter options, product IDs, menu IDs, retry messages
- **`utils/data/messages.ts`** — Login error messages (blank, invalid, locked out)
- **`utils/lib/constants.ts`** — `waitTime.SHORT` / `MEDIUM` / `LONG` (5s, 10s, 30s)

---

## 📜 NPM Scripts

| Script | Command |
|--------|---------|
| `test` | `playwright test` |
| `test:ui` | `playwright test --ui` |
| `test:headed` | `playwright test --headed` |
| `test:headed:ui` | `playwright test --headed --ui` |
| `test:login` | `playwright test tests/login.spec.ts` |
| `test:inventory` | `playwright test tests/inventory.spec.ts` |
| `allure:generate` | Generate report from allure-results |
| `allure:open` | Open allure-report |
| `allure:serve` | Serve from allure-results |
| `clean:report` | Remove allure-report |
| `clean:results` | Remove allure-results |
| `clean:allure` | Remove report + results |
| `clean:all` | Remove allure + playwright-report + test-results |

---

## 🤝 Contributing

Pull requests and issues are welcome.
