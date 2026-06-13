// cypress/support/commands.js

/**
 * Custom command untuk mengetik dengan delay (human-like typing)
 * Usage: cy.typeWithDelay('selector', 'text', 100)
 */
Cypress.Commands.add('typeWithDelay', (selector, text, delayMs = 50) => {
  cy.get(selector).clear().type(text, { delay: delayMs });
});

/**
 * Custom command untuk submit form login
 * Usage: cy.submitLoginForm()
 */
Cypress.Commands.add('submitLoginForm', () => {
  cy.get('button[type="submit"]').click();
});

/**
 * Custom command untuk validate intercept response
 * Usage: cy.validateInterceptResponse('@login', { hasToken: true })
 */
Cypress.Commands.add('validateInterceptResponse', (alias, validationRules) => {
  cy.wait(alias).then((interception) => {
    const response = interception.response;

    // Validate status code
    if (validationRules.statusCode) {
      expect(response.statusCode).to.equal(validationRules.statusCode);
      cy.log(`✅ Status Code: ${response.statusCode}`);
    }

    // Validate token exists
    if (validationRules.hasToken) {
      expect(response.body.data).to.have.property('token');
      expect(response.body.data.token).to.be.a('string');
      expect(response.body.data.token).to.not.be.empty;
      cy.log('✅ Token exists and is valid');
    }

    // Validate user data exists
    if (validationRules.hasUserData) {
      expect(response.body.data).to.have.property('user');
      expect(response.body.data.user).to.have.property('firstName');
      cy.log('✅ User data exists');
    }

    // Validate response time
    if (validationRules.maxResponseTime) {
      expect(interception.response.duration).to.be.lessThan(validationRules.maxResponseTime);
      cy.log(`✅ Response time: ${interception.response.duration}ms (< ${validationRules.maxResponseTime}ms)`);
    }

    // Validate content type
    if (validationRules.contentType) {
      expect(response.headers['content-type']).to.include(validationRules.contentType);
      cy.log(`✅ Content-Type: ${response.headers['content-type']}`);
    }

    return interception;
  });
});

/**
 * Custom command untuk validate request
 * Usage: cy.validateInterceptRequest('@login', { hasUsername: true })
 */
Cypress.Commands.add('validateInterceptRequest', (alias, validationRules) => {
  cy.wait(alias).then((interception) => {
    const request = interception.request;

    // Validate method
    if (validationRules.method) {
      expect(request.method).to.equal(validationRules.method);
      cy.log(`✅ Method: ${request.method}`);
    }

    // Validate username in body
    if (validationRules.hasUsername) {
      expect(request.body).to.have.property('username');
      cy.log('✅ Username in request body');
    }

    // Validate password in body
    if (validationRules.hasPassword) {
      expect(request.body).to.have.property('password');
      cy.log('✅ Password in request body');
    }

    // Validate content type header
    if (validationRules.contentTypeHeader) {
      expect(request.headers['content-type']).to.include(validationRules.contentTypeHeader);
      cy.log(`✅ Request Content-Type: ${request.headers['content-type']}`);
    }

    return interception;
  });
});

/**
 * Custom command untuk setup multiple intercepts sekaligus
 * Usage: cy.setupMultipleIntercepts([
 *   { method: 'POST', url: '**/login', alias: 'login' },
 *   { method: 'GET', url: '**/user/**', alias: 'user' }
 * ])
 */
Cypress.Commands.add('setupMultipleIntercepts', (intercepts) => {
  intercepts.forEach((intercept) => {
    cy.intercept(intercept.method, intercept.url).as(intercept.alias);
  });
  cy.log(`✅ ${intercepts.length} intercepts setup`);
});

/**
 * Custom command untuk wait multiple intercepts
 * Usage: cy.waitMultipleIntercepts(['@login', '@user'])
 */
Cypress.Commands.add('waitMultipleIntercepts', (aliases) => {
  cy.wait(aliases).then((intercepts) => {
    intercepts.forEach((intercept, index) => {
      cy.log(`✅ Intercept ${index + 1}: Status ${intercept.response.statusCode}`);
    });
    return intercepts;
  });
});

/**
 * Custom command untuk login dan intercept sekaligus
 * Usage: cy.loginWithIntercept()
 */
Cypress.Commands.add('loginWithIntercept', () => {
  // Setup intercept sebelum login
  cy.intercept('POST', '**/api/v2/admin/users/login').as('loginRequest');

  // Perform login
  cy.get('input[name="username"]').type('Admin');
  cy.get('input[name="password"]').type('admin123');
  cy.get('button[type="submit"]').click();

  // Wait dan verify intercept
  cy.wait('@loginRequest').then((interception) => {
    expect(interception.response.statusCode).to.equal(200);
    expect(interception.response.body.data).to.have.property('token');
    cy.log('✅ Login dengan intercept berhasil');
    return interception;
  });
});

/**
 * Custom command untuk print intercept details
 * Usage: cy.printInterceptDetails('@login')
 */
Cypress.Commands.add('printInterceptDetails', (alias) => {
  cy.wait(alias).then((interception) => {
    const details = {
      'Request Method': interception.request.method,
      'Request URL': interception.request.url,
      'Response Status': interception.response.statusCode,
      'Response Duration': `${interception.response.duration}ms`,
      'Request Headers': interception.request.headers,
      'Response Headers': interception.response.headers,
      'Request Body': interception.request.body,
      'Response Body': interception.response.body,
    };

    console.log('📊 Intercept Details:', details);
    cy.log(`📊 Intercept Details logged to console`);
    
    return interception;
  });
});

/**
 * Custom command untuk validate API response structure
 * Usage: cy.validateResponseStructure('@login', ['token', 'user', 'refreshToken'])
 */
Cypress.Commands.add('validateResponseStructure', (alias, expectedFields) => {
  cy.wait(alias).then((interception) => {
    const dataKeys = Object.keys(interception.response.body.data);
    
    expectedFields.forEach((field) => {
      expect(dataKeys).to.include(field);
      cy.log(`✅ Field '${field}' found in response`);
    });

    cy.log(`✅ All ${expectedFields.length} expected fields are present`);
    return interception;
  });
});

/**
 * Custom command untuk check empty response body
 * Usage: cy.checkResponseBody('@login')
 */
Cypress.Commands.add('checkResponseBody', (alias) => {
  cy.wait(alias).then((interception) => {
    const body = interception.response.body;
    
    expect(body).to.not.be.empty;
    expect(body).to.be.an('object');
    
    cy.log('✅ Response body is valid');
    cy.log(`Response keys: ${Object.keys(body).join(', ')}`);
    
    return interception;
  });
});

console.log('✅ Custom Commands Loaded');
