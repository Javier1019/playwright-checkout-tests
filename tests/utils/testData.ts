export const TEST_DATA = {
  checkout: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  },
  products: {
    firstProductName: 'Sauce Labs Backpack',
    secondProductName: 'Sauce Labs Bike Light'
  },
  expectedMessages: {
    orderComplete: 'Thank you for your order!',
    lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.'
  }
};

export const SELECTORS = {
  login: {
    username: '#user-name',
    password: '#password',
    loginButton: '#login-button',
    errorMessage: '[data-test="error"]'
  },
  products: {
    addToCartButton: 'button[data-test*="add-to-cart"]',
    cartIcon: '.shopping_cart_link',
    cartBadge: '.shopping_cart_badge'
  },
  checkout: {
    firstName: '[data-test="firstName"]',
    lastName: '[data-test="lastName"]',
    postalCode: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    finishButton: '[data-test="finish"]'
  }
};
