import { test, expect } from '@playwright/test';
import { LoginPage } from './page-objects/LoginPage';
import { ProductsPage } from './page-objects/ProductsPage';
import { CartPage } from './page-objects/CartPage';
import { CheckoutPage } from './page-objects/CheckoutPage';
import { CheckoutOverviewPage } from './page-objects/CheckoutOverviewPage';
import { CheckoutCompletePage } from './page-objects/CheckoutCompletePage';
import { CSVReader, UserData } from './utils/csvReader';
import { TEST_DATA } from './utils/testData';

test.describe('E2E Checkout Flow', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let checkoutOverviewPage: CheckoutOverviewPage;
  let checkoutCompletePage: CheckoutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);
  });

  // Data-driven test for valid users
  const validUsers = await CSVReader.getValidUsers();
  for (const user of validUsers) {
    test(`Complete checkout flow with ${user.username}`, async () => {
      // Step 1: Login
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      await expect(loginPage.page).toHaveURL(/.*inventory/);
      
      // Step 2: Add product to cart
      await productsPage.addFirstProductToCart();
      const cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe(1);
      
      // Step 3: Go to cart and proceed to checkout
      await productsPage.goToCart();
      await expect(cartPage.page).toHaveURL(/.*cart/);
      
      const cartItemCount = await cartPage.getCartItemCount();
      expect(cartItemCount).toBe(1);
      
      await cartPage.proceedToCheckout();
      await expect(checkoutPage.page).toHaveURL(/.*checkout-step-one/);
      
      // Step 4: Fill checkout information
      await checkoutPage.fillCheckoutInformation(
        TEST_DATA.checkout.firstName,
        TEST_DATA.checkout.lastName,
        TEST_DATA.checkout.postalCode
      );
      await checkoutPage.continueToOverview();
      await expect(checkoutOverviewPage.page).toHaveURL(/.*checkout-step-two/);
      
      // Step 5: Validate order details and complete
      const itemCount = await checkoutOverviewPage.getItemCount();
      expect(itemCount).toBe(1);
      
      const subtotal = await checkoutOverviewPage.getSubtotal();
      expect(subtotal).toContain('Item total:');
      
      const tax = await checkoutOverviewPage.getTax();
      expect(tax).toContain('Tax:');
      
      const total = await checkoutOverviewPage.getTotal();
      expect(total).toContain('Total:');
      
      await checkoutOverviewPage.finishOrder();
      await expect(checkoutCompletePage.page).toHaveURL(/.*checkout-complete/);
      
      // Step 6: Validate order completion
      await checkoutCompletePage.waitForOrderComplete();
      const isComplete = await checkoutCompletePage.isOrderComplete();
      expect(isComplete).toBe(true);
      
      const completeHeader = await checkoutCompletePage.getCompleteHeader();
      expect(completeHeader).toBe(TEST_DATA.expectedMessages.orderComplete);
      
      const isImageVisible = await checkoutCompletePage.isPonyExpressImageVisible();
      expect(isImageVisible).toBe(true);
    });
  }

  // Test for locked out user
  test('Login with locked out user should fail', async () => {
    const lockedUsers = await CSVReader.getInvalidUsers();
    const lockedUser = lockedUsers.find(user => user.userType === 'locked');
    
    if (lockedUser) {
      await loginPage.goto();
      await loginPage.login(lockedUser.username, lockedUser.password);
      
      const hasError = await loginPage.hasErrorMessage();
      expect(hasError).toBe(true);
      
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBe(TEST_DATA.expectedMessages.lockedOutUser);
    }
  });

  // Test multiple products checkout
  test('Checkout flow with multiple products', async () => {
    const validUser = validUsers[0]; // Use first valid user
    
    // Login
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(loginPage.page).toHaveURL(/.*inventory/);
    
    // Add multiple products
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    
    const cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe(2);
    
    // Complete checkout flow
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
    
    await checkoutPage.fillCheckoutInformation(
      TEST_DATA.checkout.firstName,
      TEST_DATA.checkout.lastName,
      TEST_DATA.checkout.postalCode
    );
    await checkoutPage.continueToOverview();
    
    const itemCount = await checkoutOverviewPage.getItemCount();
    expect(itemCount).toBe(2);
    
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.waitForOrderComplete();
    
    const isComplete = await checkoutCompletePage.isOrderComplete();
    expect(isComplete).toBe(true);
  });

  // Test cart functionality
  test('Cart operations - add and remove items', async () => {
    const validUser = validUsers[0];
    
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    
    // Add products
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    
    let cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe(2);
    
    // Go to cart and remove one item
    await productsPage.goToCart();
    await cartPage.removeItemByIndex(0);
    
    const remainingItems = await cartPage.getCartItemCount();
    expect(remainingItems).toBe(1);
    
    // Continue shopping
    await cartPage.continueShopping();
    await expect(productsPage.page).toHaveURL(/.*inventory/);
    
    // Verify cart count is updated
    cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe(1);
  });
});
