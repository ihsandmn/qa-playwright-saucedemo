# Automation Testing dengan Playwright - SauceDemo

Proyek ini adalah framework otomatisasi pengujian menggunakan Playwright untuk website [SauceDemo](https://www.saucedemo.com/). Framework ini diimplementasikan dengan TypeScript dan menggunakan pola Page Object Model (POM) untuk memudahkan pemeliharaan dan pengembangan test.

## Teknologi yang Digunakan

- **Playwright**: Framework otomatisasi pengujian modern untuk web
- **TypeScript**: Bahasa pemrograman yang digunakan
- **Allure Report**: Untuk pelaporan hasil pengujian yang komprehensif
- **Faker.js**: Untuk menghasilkan data pengujian dinamis

## Struktur Proyek

```
├── fixtures/             # Konfigurasi dasar untuk test
├── pages/               # Page Object Models
│   ├── login/           # Halaman login dan komponennya
│   └── logout/          # Halaman logout dan komponennya
├── tests/               # File test
├── utils/               # Utilitas dan helper
│   ├── assets/          # Aset untuk pengujian
│   ├── data/            # Data pengujian
│   └── lib/             # Library pendukung
├── allure-results/      # Hasil pengujian Allure (dihasilkan saat runtime)
├── allure-report/       # Laporan Allure (dihasilkan setelah pengujian)
├── playwright-report/   # Laporan Playwright HTML
└── test-results/        # Screenshot dan artefak pengujian
```

## Instalasi

1. Clone repositori ini
2. Install dependensi:
   ```bash
   npm install
   ```
3. Install browser Playwright:
   ```bash
   npx playwright install
   ```

## Menjalankan Test

Untuk menjalankan semua test:
```bash
npx playwright test
```

Untuk menjalankan test tertentu:
```bash
npx playwright test tests/login.spec.ts
```

Untuk menjalankan test dengan UI Mode:
```bash
npx playwright test --ui
```

## Laporan Allure

Proyek ini menggunakan Allure Report untuk visualisasi hasil pengujian.

1. Menghasilkan laporan:
   ```bash
   npm run allure:generate
   ```

2. Membuka laporan di browser:
   ```bash
   npm run allure:open
   ```

3. Menghasilkan dan membuka laporan secara otomatis:
   ```bash
   npm run allure:open:auto
   ```

## Pola Desain

Proyek ini menggunakan pola Page Object Model (POM) dengan struktur berikut:
- **el_*.ts**: Element locators untuk halaman
- **key_*.ts**: Metode kunci dan interaksi dengan halaman
- **suite_*.ts**: Kumpulan metode untuk skenario pengujian

## Konfigurasi

Konfigurasi Playwright tersedia di `playwright.config.ts`, termasuk:
- Timeout dan pengaturan retry
- Konfigurasi browser (Chrome, Firefox, Safari)
- Reporter (HTML, Allure)
- Pengaturan screenshot dan video

## Kontribusi

Silakan berkontribusi dengan membuat pull request atau melaporkan issue.