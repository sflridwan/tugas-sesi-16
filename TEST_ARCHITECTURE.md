# 🏗️ Test Architecture & Flow Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CYPRESS TEST SUITE                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Test Files (login.cy.js)                  │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │ TC-001: Request Body Validation              │ │   │
│  │  │ TC-002: Response Status Code                 │ │   │
│  │  │ TC-003: Token Field                          │ │   │
│  │  │ TC-004: Request Headers                      │ │   │
│  │  │ TC-005: Response Headers                     │ │   │
│  │  │ TC-006: User Data                            │ │   │
│  │  │ TC-007: Multiple API Calls                   │ │   │
│  │  │ TC-008: Deep Structure Validation            │ │   │
│  │  │ TC-009: Response Time                        │ │   │
│  │  │ TC-010: Conditional Validation               │ │   │
│  │  │ TC-011: Regex Pattern Matching               │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ⬇️                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Support Files (e2e.js, commands.js)         │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │ • beforeEach/afterEach hooks                 │ │   │
│  │  │ • Custom Commands (9 commands)               │ │   │
│  │  │ • Error Handling                             │ │   │
│  │  │ • Global Configuration                       │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ⬇️                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Cypress Engine (cy.intercept)              │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │ • Network Interception                       │ │   │
│  │  │ • Request/Response Validation                │ │   │
│  │  │ • Mock Response Management                   │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ⬇️                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │      Target Application (OrangeHRM Demo)            │   │
│  │     https://opensource-demo.orangehrmlive.com      │   │
│  │  ┌────────────────────────────────────────────────┐ │   │
│  │  │ • Login UI                                    │ │   │
│  │  │ • Login API Endpoint (/api/v2/admin/users)  │ │   │
│  │  │ • Database (User credentials)                │ │   │
│  │  └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Test Execution Flow

```
START
  │
  ├─ beforeEach() 
  │  └─ cy.visit(baseUrl + loginUrl)
  │
  ├─ TC-001
  │  ├─ cy.intercept(POST /login) - [REQUEST BODY]
  │  ├─ cy.get('input[name="username"]').type('Admin')
  │  ├─ cy.get('input[name="password"]').type('admin123')
  │  ├─ cy.get('button[type="submit"]').click()
  │  ├─ cy.wait('@loginRequest')
  │  └─ Assert: request.body contains username & password
  │
  ├─ TC-002
  │  ├─ cy.intercept(POST /login) - [RESPONSE STATUS]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginResponse')
  │  └─ Assert: response.statusCode === 200
  │
  ├─ TC-003
  │  ├─ cy.intercept(POST /login) - [TOKEN FIELD]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginResponse')
  │  └─ Assert: response.body.data.token exists
  │
  ├─ TC-004
  │  ├─ cy.intercept(POST /login) - [REQUEST HEADERS]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginRequest')
  │  └─ Assert: request.headers['content-type'] = 'application/json'
  │
  ├─ TC-005
  │  ├─ cy.intercept(POST /login) - [RESPONSE HEADERS]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginResponse')
  │  └─ Assert: response.headers['content-type'] = 'application/json'
  │
  ├─ TC-006
  │  ├─ cy.intercept(POST /login) - [USER DATA]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginResponse')
  │  └─ Assert: response.body.data.user has firstName, lastName, empNumber
  │
  ├─ TC-007
  │  ├─ cy.intercept(POST /login) as @login
  │  ├─ cy.intercept(GET /user/*) as @userProfile (optional)
  │  ├─ Submit form
  │  ├─ cy.wait('@login')
  │  └─ Assert: Multiple intercepts tracked
  │
  ├─ TC-008
  │  ├─ cy.intercept(POST /login) - [DEEP VALIDATION]
  │  ├─ Submit form
  │  ├─ cy.wait('@loginResponse')
  │  └─ Assert: Full response structure validated
  │
  ├─ TC-009
  │  ├─ cy.intercept(POST /login) - [RESPONSE TIME]
  │  ├─ Submit form
  │  ├─ cy.wait('@timedLogin')
  │  └─ Assert: response.duration < 5000ms
  │
  ├─ TC-010
  │  ├─ cy.intercept(POST /login) - [CONDITIONAL]
  │  ├─ Submit form
  │  ├─ cy.wait('@conditionalValidation')
  │  └─ Assert: If status 200, then token & data exist
  │
  ├─ TC-011
  │  ├─ cy.intercept(POST, /api\/v2\/admin\/users\/login/) - [REGEX]
  │  ├─ Submit form
  │  ├─ cy.wait('@regexLogin')
  │  └─ Assert: Pattern matching successful
  │
  └─ END
     └─ Report: 11/11 PASSED ✅
```

---

## Intercept Validation Matrix

```
┌─────┬──────────────────────┬──────────────┬────────────────┐
│ TC  │ Intercept Focus      │ Validates    │ Unique Check   │
├─────┼──────────────────────┼──────────────┼────────────────┤
│001  │ Request Body         │ ✅ username  │ Creds in body  │
│     │                      │ ✅ password  │                │
├─────┼──────────────────────┼──────────────┼────────────────┤
│002  │ Response Status      │ ✅ 200       │ HTTP status    │
├─────┼──────────────────────┼──────────────┼────────────────┤
│003  │ Token Field          │ ✅ token     │ Token present  │
├─────┼──────────────────────┼──────────────┼────────────────┤
│004  │ Request Headers      │ ✅ content-  │ Request header │
│     │                      │    type      │ validation     │
├─────┼──────────────────────┼──────────────┼────────────────┤
│005  │ Response Headers     │ ✅ content-  │ Response header│
│     │                      │    type      │ validation     │
├─────┼──────────────────────┼──────────────┼────────────────┤
│006  │ User Data            │ ✅ firstName │ Full user obj  │
│     │                      │ ✅ lastName  │ validation     │
│     │                      │ ✅ empNumber │                │
├─────┼──────────────────────┼──────────────┼────────────────┤
│007  │ Multiple Calls       │ ✅ login API │ Multiple alias │
│     │                      │ ✅ user API  │ tracking       │
├─────┼──────────────────────┼──────────────┼────────────────┤
│008  │ Deep Structure       │ ✅ data      │ All fields     │
│     │                      │ ✅ user      │ validation     │
│     │                      │ ✅ token     │                │
├─────┼──────────────────────┼──────────────┼────────────────┤
│009  │ Response Time        │ ✅ duration  │ <5000ms check  │
├─────┼──────────────────────┼──────────────┼────────────────┤
│010  │ Conditional          │ ✅ if-then   │ Conditional    │
│     │                      │    logic     │ logic          │
├─────┼──────────────────────┼──────────────┼────────────────┤
│011  │ Regex Pattern        │ ✅ pattern   │ Pattern match  │
│     │                      │    matching  │ endpoint       │
└─────┴──────────────────────┴──────────────┴────────────────┘
```

---

## Request/Response Flow Per Test Case

### TC-001: Request Body Validation
```
User Input (Admin / admin123)
        ⬇️
   cy.intercept() validates:
   - req.body.username === 'Admin'
   - req.body.password === 'admin123'
        ⬇️
    ✅ PASS
```

### TC-002: Response Status Code
```
Server Response
        ⬇️
   cy.intercept() validates:
   - res.statusCode === 200
   - res.body has 'data' property
        ⬇️
    ✅ PASS
```

### TC-003: Token Field
```
Server Response
        ⬇️
   cy.intercept() validates:
   - res.body.data.token exists
   - token is string type
   - token is not empty
        ⬇️
    ✅ PASS
```

### TC-004: Request Headers
```
HTTP Request Headers
        ⬇️
   cy.intercept() validates:
   - req.headers['content-type']
   - includes 'application/json'
        ⬇️
    ✅ PASS
```

### TC-005: Response Headers
```
HTTP Response Headers
        ⬇️
   cy.intercept() validates:
   - res.headers['content-type']
   - includes 'application/json'
        ⬇️
    ✅ PASS
```

### TC-006: User Data
```
Server Response
        ⬇️
   cy.intercept() validates:
   - res.body.data.user exists
   - user.firstName exists
   - user.lastName exists
   - user.empNumber exists
        ⬇️
    ✅ PASS
```

### TC-007: Multiple API Calls
```
Login API Request
        ⬇️
   cy.intercept() tracks:
   - POST /api/v2/admin/users/login as @login
   - GET /api/v2/admin/users/** as @userProfile
        ⬇️
   cy.wait([@login, @userProfile])
        ⬇️
    ✅ PASS
```

### TC-008: Deep Structure Validation
```
Response Body
        ⬇️
   Validates entire structure:
   - res.body.data exists
   - res.body.data.token (string)
   - res.body.data.user (object)
   - user.firstName (string)
   - Only keys: token, user, refreshToken
        ⬇️
    ✅ PASS
```

### TC-009: Response Time
```
Request sent at T0
        ⬇️
Response received at T1
        ⬇️
   cy.intercept() validates:
   - duration (T1-T0) < 5000ms
   - statusCode === 200
        ⬇️
    ✅ PASS
```

### TC-010: Conditional Validation
```
Server Response
        ⬇️
   IF statusCode === 200 THEN:
   - res.body.data must exist
   - res.body.data.token must exist
        ⬇️
   cy.wait() validates condition
        ⬇️
    ✅ PASS
```

### TC-011: Regex Pattern Matching
```
cy.intercept({
  method: 'POST',
  url: /api\/v2\/admin\/users\/login/
})
        ⬇️
   Matches POST requests to
   any endpoint with pattern
   /api/v2/admin/users/login/
        ⬇️
   Validates response
        ⬇️
    ✅ PASS
```

---

## Custom Commands Dependency Graph

```
                    Custom Commands
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
   cy.typeWithDelay()   cy.validateInterceptResponse()
        │                 │
   Delays input          Validates:
   for human-like        • Status code
   behavior              • Token presence
                         • User data
                         • Response time
                         • Content-Type
        │
   cy.submitLoginForm()
        │
   Clicks submit button
        │
   cy.loginWithIntercept()
        │
   Complete flow:
   • Setup intercept
   • Input credentials
   • Submit form
   • Validate response
```

---

## Test Execution Timeline

```
Test Start
   │
   ├─ Load Test Suite (login.cy.js)
   │  └─ Time: ~100ms
   │
   ├─ BeforeEach Hook
   │  └─ Visit URL: ~2-3 seconds
   │
   ├─ TC-001 ~ TC-011
   │  ├─ Each test: ~2-3 seconds
   │  ├─ Intercept setup: ~10ms
   │  ├─ Form input: ~500ms
   │  ├─ API call: ~1-2 seconds
   │  └─ Validation: ~200ms
   │
   └─ Final Report
      └─ Total Time: ~2-3 minutes

Expected Output:
✓ TC-001 ... (3s)
✓ TC-002 ... (2s)
✓ TC-003 ... (2s)
✓ TC-004 ... (2s)
✓ TC-005 ... (2s)
✓ TC-006 ... (2s)
✓ TC-007 ... (3s)
✓ TC-008 ... (2s)
✓ TC-009 ... (2s)
✓ TC-010 ... (2s)
✓ TC-011 ... (2s)

11 passing (2m 5s)
```

---

## Browser Console Output Expected

```javascript
✅ Cypress Support File Loaded
✅ Custom Commands Loaded
🚀 Test dimulai...

// For each test:
🔍 Login Request Intercepted: {
  method: 'POST',
  url: 'https://opensource-demo.orangehrmlive.com/api/v2/admin/users/login',
  body: { username: 'Admin', password: 'admin123' }
}

✅ Intercept Verified: {
  statusCode: 200,
  headers: { ... }
}

✅ Test selesai
```

---

**Diagram Version:** 1.0
**Last Updated:** 2024
**Format:** Markdown ASCII Art
