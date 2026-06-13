# 🚀 Setup Guide - Cypress OrangeHRM Login Tests

## 📦 Struktur Folder Project

```
orangehrm-cypress-tests/
├── cypress/
│   ├── e2e/
│   │   └── login.cy.js                 # ✅ Main test file dengan 11 test cases
│   ├── support/
│   │   ├── e2e.js                      # ✅ Global support file
│   │   └── commands.js                 # ✅ Custom commands
│   └── fixtures/
│       └── (optional - untuk test data)
├── cypress.config.js                   # ✅ Cypress configuration
├── package.json                        # ✅ Dependencies & scripts
├── README.md                           # ✅ Documentation
└── .gitignore                          # (optional)
```

---

## 🛠️ Setup Instructions

### Step 1: Clone / Download Project
```bash
# Jika dari git
git clone <repository-url>
cd orangehrm-cypress-tests

# Atau buat folder baru
mkdir orangehrm-cypress-tests
cd orangehrm-cypress-tests
```

### Step 2: Install Node.js & NPM
Pastikan sudah install Node.js v16+ dari https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### Step 3: Install Dependencies
```bash
npm install
```

Ini akan install:
- ✅ Cypress 13.6.2
- ✅ ESLint (optional, untuk linting)
- ✅ Cypress XPath (optional)

### Step 4: Buat Folder Structure
```bash
mkdir -p cypress/e2e
mkdir -p cypress/support
mkdir -p cypress/fixtures
mkdir -p cypress/screenshots
mkdir -p cypress/videos
```

### Step 5: Copy Files
Tempatkan file-file berikut di lokasi yang tepat:

```
📄 login.cy.js          → cypress/e2e/login.cy.js
📄 e2e.js               → cypress/support/e2e.js
📄 commands.js          → cypress/support/commands.js
📄 cypress.config.js    → cypress.config.js (root)
📄 package.json         → package.json (root)
```

### Step 6: Verify Setup
```bash
# Check if Cypress installed correctly
npx cypress -v

# Should output: cypress/<version>
```

---

## 🎯 Running Tests

### Option 1: Open Cypress UI (Recommended untuk Development)
```bash
npm run cypress:open

# atau

npx cypress open
```

Kemudian:
1. Pilih **E2E Testing**
2. Pilih browser (Chrome / Firefox / Edge)
3. Klik **login.cy.js**
4. Lihat test cases berjalan satu per satu

### Option 2: Run Headless Mode (CLI)
```bash
npm test

# atau dengan lebih detail

npx cypress run --spec cypress/e2e/login.cy.js
```

### Option 3: Run dengan Specific Browser
```bash
# Chrome
npm run test:chrome

# Firefox
npm run test:firefox

# Edge
npm run test:edge
```

### Option 4: Run dengan Video Recording
```bash
npm run test:video
```

Video akan tersimpan di folder `cypress/videos/`

### Option 5: Debug Mode
```bash
npm run test:debug
```

Mode ini membuka browser dan menunggu Anda inspect test

### Option 6: Run Specific Test
```bash
npx cypress run --spec cypress/e2e/login.cy.js --grep "TC-001"
```

---

## 📊 Expected Results

Semua test cases harus **PASS** ✅

```
=============================== test session starts =============================
Cypress:         13.6.2
Platform:        win32 (Windows 11)
Node Version:    v18.14.0
Specs:           1 found (login.cy.js)
Tests:           11
Duration:        2 minutes 5 seconds

 OrangeHRM Login Test - Intercept Scenarios

 ✓ TC-001: Should intercept login API and validate request body contains credentials
 ✓ TC-002: Should intercept login response and validate successful status code
 ✓ TC-003: Should intercept response body and validate token in response
 ✓ TC-004: Should intercept and validate request headers contain required fields
 ✓ TC-005: Should intercept response and validate response headers
 ✓ TC-006: Should intercept and validate user data returned in response
 ✓ TC-007: Should intercept multiple API calls (login and fetch user data)
 ✓ TC-008: Should intercept and deeply validate response body structure
 ✓ TC-009: Should intercept login and validate response time
 ✓ TC-010: Should intercept and validate conditional response based on status
 ✓ TC-011: Should intercept login endpoint using regex pattern matching

===============================  11 passing (2m 5s) ================================
```

---

## 🔍 Troubleshooting

### Issue: "Module not found"
```bash
# Solution: Re-install dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Cypress cannot find executable"
```bash
# Solution: Install Cypress globally
npm install -g cypress
# atau install local
npm install cypress --save-dev
```

### Issue: "cy.intercept is not a function"
```bash
# Solution: Pastikan Cypress version minimal 6.0
npm install cypress@latest
```

### Issue: "Test timeout / cy.wait() timed out"
```bash
# Increase timeout di cypress.config.js:
defaultCommandTimeout: 15000
requestTimeout: 15000
responseTimeout: 15000
```

### Issue: "API returns 401 Unauthorized"
```bash
# Verify credentials di login.cy.js:
const validUsername = 'Admin';
const validPassword = 'admin123';
```

### Issue: "Chrome tidak bisa diakses"
```bash
# Solution: Install Chrome atau gunakan Firefox
npm run test:firefox
```

---

## 📈 Advanced Configuration

### 1. Tambah Custom Timeout untuk Specific Test
```javascript
it('Test case', { timeout: 15000 }, () => {
  // test code
});
```

### 2. Skip Test Tertentu
```javascript
it.skip('TC-001: Skip this test', () => {
  // This test will be skipped
});
```

### 3. Only Run Specific Test
```javascript
it.only('TC-001: Only run this test', () => {
  // Only this test will run
});
```

### 4. Retry Failed Tests
```javascript
// Di cypress.config.js
retries: {
  runMode: 2,    // Retry 2x pada headless mode
  openMode: 0    // No retry di open mode
}
```

### 5. Setup Environment Variables
```bash
# Create .env file
CYPRESS_USERNAME=Admin
CYPRESS_PASSWORD=admin123
CYPRESS_BASE_URL=https://opensource-demo.orangehrmlive.com
```

Kemudian akses di test:
```javascript
const username = Cypress.env('CYPRESS_USERNAME');
```

---

## 🎓 Useful Cypress Commands

### Print Debug Information
```javascript
cy.wait('@login').debug();  // Print intercept info to console
```

### Take Screenshot
```javascript
cy.screenshot('login-success');  // Save screenshot
```

### Clear Cookies & LocalStorage
```javascript
cy.clearCookies();
cy.clearLocalStorage();
```

### Set Viewport Size
```javascript
cy.viewport(1280, 720);
cy.viewport('iphone-x');
```

### Wait for Element
```javascript
cy.get('.welcome-message', { timeout: 10000 }).should('be.visible');
```

---

## 📝 Reporting

### 1. Generate HTML Report
```bash
npm install --save-dev mochawesome mochawesome-merge

# Run with reporter
npx cypress run --reporter mochawesome
```

### 2. View Report
```bash
# Open mochawesome report
open mochawesome-report/mochawesome.html
```

### 3. Cypress Dashboard (Enterprise)
```bash
# Record to Cypress Dashboard
npm run test:record

# Perlu setup project dulu di https://cloud.cypress.io
```

---

## 🌍 Git Setup (Optional)

### Create .gitignore
```
node_modules/
cypress/videos/
cypress/screenshots/
cypress/downloads/
dist/
.env
.DS_Store
*.log
```

### Initial Commit
```bash
git init
git add .
git commit -m "Initial commit: Cypress OrangeHRM Login Tests"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```

---

## 🚨 Important Notes

1. **Test Data**
   - Username: `Admin`
   - Password: `admin123`
   - Base URL: `https://opensource-demo.orangehrmlive.com`

2. **Browser Compatibility**
   - ✅ Chrome (recommended)
   - ✅ Firefox
   - ✅ Edge
   - ❌ Safari (tidak support di Windows)

3. **Network Requirements**
   - Pastikan internet connection stabil
   - Jika behind VPN/Proxy, configure di cypress.config.js

4. **Security**
   - Jangan hardcode credentials di production
   - Gunakan environment variables
   - Store sensitive data di .env file

---

## 📞 Support & Resources

- **Cypress Official Docs:** https://docs.cypress.io/
- **Cypress API Documentation:** https://docs.cypress.io/api/table-of-contents
- **Cypress Community:** https://github.com/cypress-io/cypress/discussions
- **OrangeHRM Demo:** https://opensource-demo.orangehrmlive.com/

---

## ✅ Checklist

Sebelum menjalankan test, pastikan:
- [ ] Node.js v16+ terinstall
- [ ] NPM v8+ terinstall
- [ ] Folder structure sudah benar
- [ ] Semua file sudah di copy ke lokasi yang tepat
- [ ] `npm install` sudah dijalankan
- [ ] Internet connection stabil
- [ ] OrangeHRM Demo accessible (tidak blocked)

---

**Created By:** Saya Saeful Ridwan - QA Engineer
**Last Updated:** 2024
**Version:** 1.0.0
**Status:** ✅ Ready for Use

Happy Testing! 🎉
