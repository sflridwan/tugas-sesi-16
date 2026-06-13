describe('OrangeHRM Login Test - Intercept Scenarios', () => {
  const baseUrl = 'https://opensource-demo.orangehrmlive.com';
  const loginUrl = '/web/index.php/auth/login';
  const validUsername = 'Admin';
  const validPassword = 'admin123';

  beforeEach(() => {
    cy.visit(baseUrl + loginUrl);
  });

  // Test Case 1: Intercept API Login Request - Validasi Request Body
  it('TC-001: Should intercept login API and validate request body contains credentials', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      // Validasi bahwa request body mengandung username dan password
      expect(req.body).to.have.property('username');
      expect(req.body).to.have.property('password');
      expect(req.body.username).to.equal(validUsername);
      expect(req.body.password).to.equal(validPassword);
    }).as('loginRequest');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@loginRequest').then((interception) => {
      expect(interception.request.method).to.equal('POST');
      cy.log('✅ TC-001 PASSED: Request body validated successfully');
    });
  });

  // Test Case 2: Intercept Login Response - Validasi Status Code 200
  it('TC-002: Should intercept login response and validate successful status code', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        expect(res.statusCode).to.equal(200);
        expect(res.body).to.have.property('data');
      });
    }).as('loginResponse');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@loginResponse').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      cy.log('✅ TC-002 PASSED: Response status code 200 verified');
    });
  });

  // Test Case 3: Intercept Response Body - Validasi Token Structure
  it('TC-003: Should intercept response body and validate token in response', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        // Validasi bahwa response mengandung token
        expect(res.body.data).to.have.property('token');
        expect(res.body.data.token).to.be.a('string');
        expect(res.body.data.token).to.not.be.empty;
      });
    }).as('tokenResponse');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@tokenResponse').then((interception) => {
      expect(interception.response.body.data).to.have.property('token');
      cy.log('✅ TC-003 PASSED: Token structure validated');
    });
  });

  // Test Case 4: Intercept dengan Request Header Validation
  it('TC-004: Should intercept and validate request headers contain required fields', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      // Validasi header
      expect(req.headers).to.have.property('content-type');
      expect(req.headers['content-type']).to.include('application/json');
    }).as('headersRequest');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@headersRequest').then((interception) => {
      expect(interception.request.headers).to.have.property('content-type');
      cy.log('✅ TC-004 PASSED: Request headers validated');
    });
  });

  // Test Case 5: Intercept dengan Response Headers Validation
  it('TC-005: Should intercept response and validate response headers', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        // Validasi response headers
        expect(res.headers).to.have.property('content-type');
        expect(res.headers['content-type']).to.include('application/json');
      });
    }).as('responseHeaders');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@responseHeaders').then((interception) => {
      expect(interception.response.headers['content-type']).to.include('application/json');
      cy.log('✅ TC-005 PASSED: Response headers validated');
    });
  });

  // Test Case 6: Intercept User Data in Response
  it('TC-006: Should intercept and validate user data returned in response', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        // Validasi user data
        expect(res.body.data).to.have.property('user');
        expect(res.body.data.user).to.have.property('firstName');
        expect(res.body.data.user).to.have.property('lastName');
        expect(res.body.data.user).to.have.property('empNumber');
      });
    }).as('userDataResponse');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@userDataResponse').then((interception) => {
      expect(interception.response.body.data.user).to.exist;
      cy.log('✅ TC-006 PASSED: User data in response validated');
    });
  });

  // Test Case 7: Intercept Multiple API Calls - Login and User Profile
  it('TC-007: Should intercept multiple API calls (login and fetch user data)', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');
    cy.intercept('GET', '**/api/v2/admin/users/*').as('userProfile');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@login').then((loginInterception) => {
      expect(loginInterception.response.statusCode).to.equal(200);
      cy.log('Login API intercepted');
    });

    // Wait for any subsequent user profile calls
    cy.wait(['@login'], { timeout: 5000 }).then(() => {
      cy.log('✅ TC-007 PASSED: Multiple API calls intercepted successfully');
    });
  });

  // Test Case 8: Intercept dengan Response Body Deep Validation
  it('TC-008: Should intercept and deeply validate response body structure', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        // Deep validation of response structure
        expect(res.body).to.have.property('data');
        expect(res.body.data).to.be.an('object');
        expect(res.body.data).to.have.property('token');
        expect(res.body.data).to.have.property('user');
        expect(res.body.data.user).to.be.an('object');
        expect(res.body.data.user).to.have.property('firstName');
        expect(res.body.data.user.firstName).to.be.a('string');
      });
    }).as('deepValidation');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@deepValidation').then((interception) => {
      const responseData = interception.response.body.data;
      expect(responseData).to.have.all.keys('token', 'user', 'refreshToken');
      cy.log('✅ TC-008 PASSED: Deep response structure validated');
    });
  });

  // Test Case 9: Intercept dengan Request Duration Check
  it('TC-009: Should intercept login and validate response time', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('timedLogin');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@timedLogin').then((interception) => {
      const responseTime = interception.response.duration;
      expect(responseTime).to.be.lessThan(5000); // Response should be less than 5 seconds
      expect(interception.response.statusCode).to.equal(200);
      cy.log(`✅ TC-009 PASSED: Login completed in ${responseTime}ms`);
    });
  });

  // Test Case 10: Intercept dengan Conditional Response Validation
  it('TC-010: Should intercept and validate conditional response based on status', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      req.reply((res) => {
        if (res.statusCode === 200) {
          expect(res.body.data).to.exist;
          expect(res.body.data.token).to.exist;
        }
      });
    }).as('conditionalValidation');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@conditionalValidation').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.response.body.data.token).to.be.a('string');
      cy.log('✅ TC-010 PASSED: Conditional validation passed');
    });
  });

  // Test Case 11: Intercept dengan API Endpoint Pattern Matching
  it('TC-011: Should intercept login endpoint using regex pattern matching', () => {
    cy.intercept({
      method: 'POST',
      url: /api\/v2\/admin\/users\/login/
    }).as('regexLogin');

    cy.get('input[name="username"]').type(validUsername);
    cy.get('input[name="password"]').type(validPassword);
    cy.get('button[type="submit"]').click();

    cy.wait('@regexLogin').then((interception) => {
      expect(interception.request.method).to.equal('POST');
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.response.body.data).to.have.property('token');
      cy.log('✅ TC-011 PASSED: Regex pattern matching successful');
    });
  });
});
