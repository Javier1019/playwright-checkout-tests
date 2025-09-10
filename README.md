# Playwright Checkout Tests

A comprehensive end-to-end testing suite for automated checkout flow testing using Playwright. This project tests the complete user journey from login to order completion on the SauceDemo test site.

## Overview

This test suite automates the following user flow:
1. **Login** - Authenticate with different user types
2. **Product Selection** - Add products to shopping cart
3. **Checkout Process** - Fill checkout information and proceed
4. **Order Validation** - Verify order completion and details

## Features

- **Data-Driven Testing**: Uses CSV files to test multiple user accounts
- **Page Object Model**: Clean, maintainable test architecture
- **Multi-Browser Support**: Tests run on Chrome, Firefox, Safari, and mobile browsers
- **Comprehensive Coverage**: Tests both happy path and edge cases
- **Detailed Reporting**: HTML reports with screenshots and videos on failure

## Project Structure

```
playwright-checkout-tests/
├── tests/
│   ├── page-objects/          # Page Object Model classes
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   ├── CheckoutOverviewPage.ts
│   │   └── CheckoutCompletePage.ts
│   ├── utils/                 # Utility functions and test data
│   │   ├── csvReader.ts
│   │   └── testData.ts
│   └── checkout-flow.spec.ts  # Main test file
├── test-data/
│   └── users.csv             # Test user data
├── playwright.config.ts       # Playwright configuration
└── package.json              # Project dependencies
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwright-checkout-tests
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install
```

## Test Data

The project uses CSV-based test data located in `test-data/users.csv`. The file contains different user types:

- **standard_user**: Normal user with full functionality
- **locked_out_user**: User account that is locked out
- **problem_user**: User with problematic behavior
- **performance_glitch_user**: User experiencing performance issues
- **error_user**: User that triggers errors
- **visual_user**: User with visual testing scenarios

### CSV Format

```csv
username,password,userType,expectedResult
standard_user,secret_sauce,standard,success
locked_out_user,secret_sauce,locked,locked
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (with browser UI)
```bash
npm run test:headed
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Tests for Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Tests on Mobile Devices
```bash
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"
```

## Test Scenarios

### 1. Complete Checkout Flow
Tests the full user journey for valid users:
- Login with valid credentials
- Add product to cart
- Navigate to cart
- Proceed to checkout
- Fill checkout information
- Review order details
- Complete order
- Validate order completion

### 2. Locked Out User Test
Verifies proper error handling for locked user accounts:
- Attempt login with locked account
- Verify error message display
- Ensure user cannot proceed

### 3. Multiple Products Checkout
Tests checkout flow with multiple items:
- Add multiple products to cart
- Verify cart count
- Complete checkout with multiple items
- Validate order contains all items

### 4. Cart Operations
Tests cart functionality:
- Add items to cart
- Remove items from cart
- Navigate between cart and products
- Verify cart state persistence

## Page Object Model

The project uses the Page Object Model pattern for maintainable and reusable test code:

### LoginPage
- Handles user authentication
- Manages login form interactions
- Validates login success/failure

### ProductsPage
- Manages product listing
- Handles add to cart operations
- Provides cart navigation

### CartPage
- Manages shopping cart
- Handles item removal
- Provides checkout navigation

### CheckoutPage
- Manages checkout information form
- Handles form validation
- Provides navigation to order review

### CheckoutOverviewPage
- Displays order summary
- Shows pricing details
- Handles order completion

### CheckoutCompletePage
- Displays order confirmation
- Validates successful completion
- Provides navigation back to products

## Configuration

The `playwright.config.ts` file contains:

- **Base URL**: Set to https://www.saucedemo.com
- **Browser Projects**: Chrome, Firefox, Safari, and mobile browsers
- **Test Settings**: Retry logic, timeouts, and parallel execution
- **Reporting**: HTML reports with screenshots and videos
- **Trace Collection**: For debugging failed tests

## Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

The report includes:
- Test execution results
- Screenshots on failure
- Video recordings
- Performance metrics
- Trace files for debugging

## Debugging

### View Test Results
```bash
npx playwright show-report
```

### Debug Failed Tests
```bash
npx playwright test --debug
```

### Run Specific Test
```bash
npx playwright test tests/checkout-flow.spec.ts
```

## Continuous Integration

The project is configured for CI environments:
- Automatic retry on failure
- Single worker for stability
- Trace collection for debugging
- Screenshot and video capture

## Best Practices

1. **Page Object Model**: All page interactions are encapsulated in page object classes
2. **Data-Driven Testing**: Test data is externalized in CSV files
3. **Reusable Components**: Common functionality is abstracted into utility functions
4. **Comprehensive Assertions**: Tests verify both positive and negative scenarios
5. **Clean Test Structure**: Tests are organized logically with clear naming

## Troubleshooting

### Common Issues

1. **Browser Installation**: Run `npm run install` to install Playwright browsers
2. **Network Issues**: Ensure stable internet connection for SauceDemo site
3. **Test Failures**: Check browser console for JavaScript errors
4. **Timeout Issues**: Increase timeout values in configuration if needed

### Debug Mode
Use debug mode to step through tests:
```bash
npx playwright test --debug tests/checkout-flow.spec.ts
```

## Contributing

1. Follow the existing code structure
2. Add tests for new functionality
3. Update documentation for changes
4. Ensure all tests pass before submitting

## License

This project is licensed under the MIT License.
