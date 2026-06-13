# Dokumentasi Cypress Login Test Cases dengan Intercept

## 📋 Gambaran Umum
File ini berisi **11 test cases** untuk login di OpenHRM Demo dengan menggunakan Cypress Intercept. Setiap test case memiliki intercept yang berbeda untuk memvalidasi berbagai aspek dari API login.

**URL Target:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
**Credentials:**
- Username: `Admin`
- Password: `admin123`

---

## 🎯 Detail Setiap Test Case

### TC-001: Intercept Login API - Validasi Request Body
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Request body mengandung username dan password
**Apa yang divalidasi:**
- ✅ Request body memiliki property `username`
- ✅ Request body memiliki property `password`
- ✅ Username sesuai dengan yang dikirim
- ✅ Password sesuai dengan yang dikirim

**Expected Result:** PASS ✅

---

### TC-002: Intercept Login Response - Validasi Status Code 200
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Response memiliki status code 200
**Apa yang divalidasi:**
- ✅ Status code response adalah 200
- ✅ Response body memiliki property `data`

**Expected Result:** PASS ✅

---

### TC-003: Intercept Response Body - Validasi Token Structure
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Response mengandung token yang valid
**Apa yang divalidasi:**
- ✅ Response data memiliki property `token`
- ✅ Token adalah string
- ✅ Token tidak kosong

**Expected Result:** PASS ✅

---

### TC-004: Intercept dengan Request Header Validation
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Request headers mengandung Content-Type yang correct
**Apa yang divalidasi:**
- ✅ Request headers memiliki `content-type`
- ✅ Content-type adalah `application/json`

**Expected Result:** PASS ✅

---

### TC-005: Intercept dengan Response Headers Validation
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Response headers mengandung Content-Type yang correct
**Apa yang divalidasi:**
- ✅ Response headers memiliki `content-type`
- ✅ Content-type adalah `application/json`

**Expected Result:** PASS ✅

---

### TC-006: Intercept User Data in Response
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Response mengandung data user yang lengkap
**Apa yang divalidasi:**
- ✅ Response memiliki property `user`
- ✅ User object memiliki `firstName`
- ✅ User object memiliki `lastName`
- ✅ User object memiliki `empNumber`

**Expected Result:** PASS ✅

---

### TC-007: Intercept Multiple API Calls
**URL Intercept:** 
- `POST **/api/v2/admin/users/login`
- `GET **/api/v2/admin/users/*` (optional)

**Validasi:** Dapat mengintercept multiple API calls
**Apa yang divalidasi:**
- ✅ Login API berhasil di-intercept
- ✅ Status code login adalah 200
- ✅ Dapat menggunakan multiple alias untuk tracking

**Expected Result:** PASS ✅

---

### TC-008: Intercept dengan Response Body Deep Validation
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Deep validation dari struktur response
**Apa yang divalidasi:**
- ✅ Response memiliki `data` object
- ✅ `data` memiliki `token`
- ✅ `data` memiliki `user` object
- ✅ `user` memiliki `firstName` sebagai string
- ✅ Response hanya mengandung keys: token, user, refreshToken

**Expected Result:** PASS ✅

---

### TC-009: Intercept dengan Request Duration Check
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Response time kurang dari 5 detik
**Apa yang divalidasi:**
- ✅ Response duration < 5000ms
- ✅ Status code adalah 200

**Expected Result:** PASS ✅

---

### TC-010: Intercept dengan Conditional Response Validation
**URL Intercept:** `POST **/api/v2/admin/users/login`
**Validasi:** Validasi conditional berdasarkan status code
**Apa yang divalidasi:**
- ✅ Jika status 200, maka data dan token harus ada
- ✅ Token adalah string yang valid

**Expected Result:** PASS ✅

---

### TC-011: Intercept dengan Regex Pattern Matching
**URL Intercept:** `POST` dengan pattern `/api\/v2\/admin\/users\/login/`
**Validasi:** Menggunakan regex pattern untuk matching endpoint
**Apa yang divalidasi:**
- ✅ Request method adalah POST
- ✅ Status code adalah 200
- ✅ Response memiliki token

**Expected Result:** PASS ✅

---

## 🚀 Cara Menjalankan Test

### 1. Setup Cypress Project
```bash
npm init -y
npm install cypress --save-dev
```

### 2. Buat file test
- Letakkan file `login.cy.js` di folder: `cypress/e2e/`

### 3. Jalankan test menggunakan Cypress UI
```bash
npx cypress open
```

Kemudian pilih browser dan klik file `login.cy.js` untuk menjalankan test.

### 4. Jalankan test menggunakan command line (headless mode)
```bash
npx cypress run --spec cypress/e2e/login.cy.js
```

### 5. Jalankan test dengan spesifik browser
```bash
npx cypress run --spec cypress/e2e/login.cy.js --browser chrome
```

### 6. Generate Cypress Dashboard Report
```bash
npx cypress run --spec cypress/e2e/login.cy.js --record
```

---

## 📊 Expected Test Results

Semua 11 test cases harus **PASS** dengan kondisi:
- ✅ TC-001: PASS
- ✅ TC-002: PASS
- ✅ TC-003: PASS
- ✅ TC-004: PASS
- ✅ TC-005: PASS
- ✅ TC-006: PASS
- ✅ TC-007: PASS
- ✅ TC-008: PASS
- ✅ TC-009: PASS
- ✅ TC-010: PASS
- ✅ TC-011: PASS

**Total: 11 / 11 PASSED** ✅

---

## 🔍 Perbedaan Setiap Intercept

| TC | Fokus Intercept | URL Pattern | Validasi Utama |
|---|---|---|---|
| TC-001 | Request Body | POST login | Username & Password |
| TC-002 | Response Status | POST login | Status Code 200 |
| TC-003 | Token Structure | POST login | Token Field |
| TC-004 | Request Headers | POST login | Content-Type Header |
| TC-005 | Response Headers | POST login | Response Content-Type |
| TC-006 | User Data | POST login | User Object Fields |
| TC-007 | Multiple Calls | POST login + GET user | Multiple Intercepts |
| TC-008 | Deep Validation | POST login | Full Response Structure |
| TC-009 | Response Time | POST login | Duration < 5000ms |
| TC-010 | Conditional Logic | POST login | If-Then Validation |
| TC-011 | Regex Pattern | Pattern Matching | Regex URL Matching |

---

## 💡 Tips & Best Practices

### 1. Verify Interceptor Dijalankan
Selalu gunakan `cy.wait()` setelah melakukan action yang trigger intercept:
```javascript
cy.wait('@loginRequest').then((interception) => {
  // Verify intercept berhasil
});
```

### 2. Gunakan Alias untuk Multiple Intercepts
```javascript
cy.intercept('POST', '**/api/v2/admin/users/login').as('login');
cy.intercept('GET', '**/api/v2/admin/users/**').as('userProfile');
```

### 3. Debug Intercept
Jika test gagal, cek Network tab di Cypress untuk melihat actual request/response:
```javascript
cy.wait('@loginRequest').debug();
```

### 4. Timeout Settings
Jika intercept timeout, tambahkan timeout parameter:
```javascript
cy.wait('@loginRequest', { timeout: 10000 });
```

---

## ⚠️ Troubleshooting

### Test gagal dengan error "cy.wait() timed out"
**Solusi:**
- Pastikan URL intercept pattern benar
- Cek apakah endpoint benar-benar ada
- Tambahkan delay jika needed: `cy.wait(2000)` sebelum submit

### Intercept tidak menangkap request
**Solusi:**
- Pastikan intercept didefinisikan **sebelum** action dilakukan
- Cek case sensitivity URL pattern
- Gunakan wildcard `**` untuk path yang dynamic

### Response validation gagal
**Solusi:**
- Log response untuk debugging: `cy.log(JSON.stringify(response.body))`
- Cek struktur actual response di Network tab
- Adjust validation sesuai dengan actual response structure

---

## 📝 Contoh Output Sukses

```
✓ TC-001: Should intercept login API and validate request body contains credentials (3s)
✓ TC-002: Should intercept login response and validate successful status code (2s)
✓ TC-003: Should intercept response body and validate token in response (2s)
✓ TC-004: Should intercept and validate request headers contain required fields (2s)
✓ TC-005: Should intercept response and validate response headers (2s)
✓ TC-006: Should intercept and validate user data returned in response (2s)
✓ TC-007: Should intercept multiple API calls (login and fetch user data) (3s)
✓ TC-008: Should intercept and deeply validate response body structure (2s)
✓ TC-009: Should intercept login and validate response time (2s)
✓ TC-010: Should intercept and validate conditional response based on status (2s)
✓ TC-011: Should intercept login endpoint using regex pattern matching (2s)

11 passing (2m 5s)
```

---

## 🎓 Learning Resources

- Cypress Intercept Documentation: https://docs.cypress.io/api/commands/intercept
- API Testing Best Practices: https://docs.cypress.io/guides/end-to-end-testing/working-with-backend-apis
- OpenHRM Demo: https://opensource-demo.orangehrmlive.com/

---

**Created By:** QA Engineer - Saya Saeful Ridwan
**Last Updated:** 2024
**Status:** Ready for Production ✅
