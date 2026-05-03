# SauceDemo Checkout Test Plan

## Application Overview

SauceDemo is a sample e-commerce application provided by Sauce Labs for testing purposes. It simulates a basic online store with product inventory, shopping cart functionality, and a multi-step checkout process. The application includes user authentication, product browsing, cart management, and order completion workflows. This test plan covers the complete checkout flow as specified in user story SCRUM-101, including happy path scenarios, negative validations, edge cases, and navigation tests.

## Test Scenarios

### 1. Checkout Flow Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Happy Path: Complete Checkout with Multiple Items

**File:** `tests/checkout/happy-path-complete-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com
    - expect: User is on the SauceDemo login page
  2. Verify login page elements are present
    - expect: Login form is displayed with username and password fields
  3. Enter username 'standard_user' and password 'secret_sauce', then click Login
    - expect: User is redirected to the products page
  4. Verify products page loads with item list
    - expect: Products page displays inventory with 6 items
  5. Add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to cart
    - expect: Cart badge shows '2'
  6. Click cart icon to navigate to cart page
    - expect: Cart page displays the added items with quantities, names, descriptions, and prices
  7. Verify cart contents and pricing
    - expect: Total price is calculated correctly ($39.98)
  8. Click Checkout button
    - expect: User is redirected to checkout information page
  9. Verify checkout information page elements
    - expect: Checkout information form displays First Name, Last Name, and Zip/Postal Code fields
  10. Enter 'John' in First Name, 'Doe' in Last Name, '12345' in Zip/Postal Code, then click Continue
    - expect: User is redirected to checkout overview page
  11. Verify checkout overview displays cart items
    - expect: Order summary shows items, quantities, and prices
  12. Verify payment and shipping information is displayed
    - expect: Payment information shows 'SauceCard #31337'
  13. Verify shipping details
    - expect: Shipping information shows 'Free Pony Express Delivery!'
  14. Verify price calculations (subtotal, tax, total)
    - expect: Item total: $39.98, Tax: $3.20, Total: $43.18
  15. Click Finish button
    - expect: User is redirected to order confirmation page
  16. Verify order completion page
    - expect: Success message 'Thank you for your order!' is displayed
  17. Verify order details and confirmation text
    - expect: Confirmation message about order dispatch is shown
  18. Verify cart is empty after order completion
    - expect: Cart is cleared (no cart badge visible)
  19. Click Back Home button
    - expect: User is redirected back to products page

#### 1.2. Negative: Validation for Empty Required Fields

**File:** `tests/checkout/validation-empty-fields.spec.ts`

**Steps:**
  1. Login with standard_user credentials
    - expect: User is logged in and on products page
  2. Add one item to cart
    - expect: Cart badge shows '1'
  3. Navigate to cart
    - expect: User is on cart page
  4. Click Checkout button
    - expect: User is on checkout information page
  5. Leave all fields empty and click Continue
    - expect: Error message 'Error: First Name is required' is displayed
  6. Verify visual error indicators on form fields
    - expect: Error icons appear next to empty fields
  7. Verify page does not advance
    - expect: User remains on checkout information page
  8. Enter valid data in First Name field
    - expect: Error message disappears when field is filled
  9. Clear Last Name field and click Continue
    - expect: Error message 'Error: Last Name is required' appears
  10. Fill First Name and Last Name, clear Zip/Postal Code, and click Continue
    - expect: Error message 'Error: Postal Code is required' appears

#### 1.3. Navigation: Cancel Checkout at Information Step

**File:** `tests/checkout/navigation-cancel-checkout.spec.ts`

**Steps:**
  1. Add items to cart and navigate to checkout information
    - expect: User has items in cart and is on checkout information page
  2. Click Cancel button on checkout information page
    - expect: User is redirected back to cart page
  3. Verify items remain in cart
    - expect: Cart contents are preserved

#### 1.4. Navigation: Cancel Checkout at Overview Step

**File:** `tests/checkout/navigation-cancel-overview.spec.ts`

**Steps:**
  1. Fill checkout information form and proceed to overview
    - expect: User has entered valid checkout information
  2. Click Cancel button on checkout overview page
    - expect: User is redirected back to cart page
  3. Verify items remain in cart
    - expect: Cart contents are preserved

#### 1.5. Edge Case: Attempt Checkout with Empty Cart

**File:** `tests/checkout/edge-empty-cart-checkout.spec.ts`

**Steps:**
  1. Login with standard_user credentials
    - expect: User is logged in
  2. Ensure no items are in cart
    - expect: Cart is empty (no cart badge)
  3. Navigate to cart page
    - expect: Cart page shows no items
  4. Verify checkout cannot be initiated with empty cart
    - expect: Checkout button is disabled or not present
  5. Attempt to click Checkout button if available (expect error or no action)
    - expect: Appropriate message or behavior prevents empty cart checkout

#### 1.6. Boundary: Checkout with Single Item

**File:** `tests/checkout/boundary-single-item-checkout.spec.ts`

**Steps:**
  1. Login with standard_user credentials
    - expect: User is logged in
  2. Add one item to cart
    - expect: Cart badge shows '1'
  3. Navigate to cart and verify item details
    - expect: Cart page displays single item correctly
  4. Complete full checkout flow with single item
    - expect: Checkout process completes successfully
  5. Verify order completion for single item
    - expect: Order confirmation page displays correctly

#### 1.7. Boundary: Checkout with All Available Items

**File:** `tests/checkout/boundary-multiple-items-checkout.spec.ts`

**Steps:**
  1. Login with standard_user credentials
    - expect: User is logged in
  2. Add all 6 available products to cart
    - expect: Cart badge shows '6'
  3. Navigate to cart and verify all items are listed
    - expect: Cart page displays all items with correct quantities
  4. Verify pricing for multiple items
    - expect: Total price calculation is accurate
  5. Proceed through checkout and verify overview page
    - expect: Checkout overview shows all items
  6. Finish checkout and verify completion
    - expect: Order completes successfully

#### 1.8. Edge Case: Remove Item from Cart

**File:** `tests/checkout/edge-remove-item-cart.spec.ts`

**Steps:**
  1. Add several items to cart
    - expect: User has multiple items in cart
  2. Navigate to cart
    - expect: Cart page shows items
  3. Click Remove button next to one item
    - expect: Item is removed from cart
  4. Verify cart badge count decreases
    - expect: Cart badge updates to reflect removed item
  5. Verify other items remain
    - expect: Remaining items stay in cart
  6. Verify updated pricing
    - expect: Total price recalculates correctly

#### 1.9. Navigation: Continue Shopping from Cart

**File:** `tests/checkout/navigation-continue-shopping.spec.ts`

**Steps:**
  1. Add items to cart and navigate to cart page
    - expect: User has items in cart
  2. Click Continue Shopping button
    - expect: User is redirected back to products page
  3. Verify items remain in cart when returning
    - expect: Cart contents are preserved

#### 1.10. UI Element Validation: Form Field Attributes

**File:** `tests/checkout/ui-element-validation.spec.ts`

**Steps:**
  1. Navigate to checkout information form
    - expect: User is on checkout information page
  2. Verify First Name textbox properties
    - expect: First Name field has correct placeholder and attributes
  3. Verify Last Name textbox properties
    - expect: Last Name field has correct placeholder and attributes
  4. Verify Zip/Postal Code textbox properties
    - expect: Zip/Postal Code field has correct placeholder and attributes
  5. Verify form field required attributes
    - expect: All fields are required (HTML5 validation)
  6. Verify Cancel and Continue button properties
    - expect: Buttons have correct labels and states
