describe('OrangeHRM Login Tests - Using Custom Commands', () => {
  const baseUrl = 'https://opensource-demo.orangehrmlive.com';
  const loginUrl = '/web/index.php/auth/login';

  beforeEach(() => {
    cy.visit(baseUrl + loginUrl);
  });

  // Contoh penggunaan custom commands

  // TC-A1: Login dengan custom command
  it('TC-A1: Login menggunakan custom command loginWithIntercept', () => {
    cy.loginWithIntercept();
  });

  // TC-A2: Validate request dengan custom command
  it('TC-A2: Validate login request menggunakan custom command', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.validateInterceptRequest('@login', {
      method: 'POST',
      hasUsername: true,
      hasPassword: true,
      contentTypeHeader: 'application/json',
    });
  });

  // TC-A3: Validate response dengan custom command
  it('TC-A3: Validate login response menggunakan custom command', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.validateInterceptResponse('@login', {
      statusCode: 200,
      hasToken: true,
      hasUserData: true,
      contentType: 'application/json',
    });
  });

  // TC-A4: Check response body dengan custom command
  it('TC-A4: Check response body structure', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.checkResponseBody('@login');
  });

  // TC-A5: Validate response structure dengan custom command
  it('TC-A5: Validate response structure fields', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.validateResponseStructure('@login', ['token', 'user', 'refreshToken']);
  });

  // TC-A6: Setup multiple intercepts
  it('TC-A6: Setup dan wait multiple intercepts', () => {
    cy.setupMultipleIntercepts([
      { method: 'POST', url: '**/api/v2/admin/users/login', alias: 'login' },
      { method: 'GET', url: '**/api/v2/admin/users/**', alias: 'userProfile' },
    ]);

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.wait('@login').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
  });

  // TC-A7: Print intercept details
  it('TC-A7: Print intercept details untuk debugging', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.printInterceptDetails('@login');
  });

  // TC-A8: Type dengan delay (human-like)
  it('TC-A8: Type dengan delay untuk human-like behavior', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.typeWithDelay('input[name="username"]', 'Admin', 50);
    cy.typeWithDelay('input[name="password"]', 'admin123', 100);
    cy.submitLoginForm();

    cy.wait('@login').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
    });
  });

  // TC-A9: Complete login flow dengan semua validasi
  it('TC-A9: Complete login flow dengan semua validation', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login').as('login');

    cy.typeWithDelay('input[name="username"]', 'Admin');
    cy.typeWithDelay('input[name="password"]', 'admin123');
    cy.submitLoginForm();

    cy.wait('@login').then((interception) => {
      // Validate request
      expect(interception.request.method).to.equal('POST');
      expect(interception.request.body.username).to.equal('Admin');
      expect(interception.request.body.password).to.equal('admin123');

      // Validate response
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.response.body.data).to.have.property('token');
      expect(interception.response.body.data).to.have.property('user');
      expect(interception.response.duration).to.be.lessThan(5000);

      cy.log('✅ Complete flow validated successfully');
    });
  });

  // TC-A10: Comprehensive validation dengan semua aspek
  it('TC-A10: Comprehensive validation dengan semua aspek API', () => {
    cy.intercept('POST', '**/api/v2/admin/users/login', (req) => {
      // Request validation
      expect(req.method).to.equal('POST');
      expect(req.body).to.have.property('username');
      expect(req.body).to.have.property('password');
      expect(req.headers).to.have.property('content-type');

      // Continue to response
      req.reply((res) => {
        // Response validation
        expect(res.statusCode).to.equal(200);
        expect(res.body).to.have.property('data');
        expect(res.body.data).to.have.property('token');
        expect(res.body.data).to.have.property('user');
        expect(res.headers['content-type']).to.include('application/json');
      });
    }).as('comprehensive');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.wait('@comprehensive').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      cy.log('✅ TC-A10 PASSED: Comprehensive validation success');
    });
  });
});
