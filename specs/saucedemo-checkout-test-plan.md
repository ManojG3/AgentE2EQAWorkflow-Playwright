# SauceDemo Checkout Test Plan

## User Story
- **Story ID:** SCRUM-101
- **Title:** E-commerce Checkout Process
- **Application URL:** https://www.saucedemo.com
- **Test Credentials:**
  - Username: `standard_user`
  - Password: `secret_sauce`

## Test Scope
Cover the complete checkout workflow for Sauce Demo from cart review through order confirmation, including required field validation, error handling, order overview validation, navigation flows, and order completion.

## Acceptance Criteria Covered
- AC1: Cart Review
- AC2: Checkout Information Entry
- AC3: Order Overview
- AC4: Order Completion
- AC5: Error Handling

## Test Data
- Product selections: `Sauce Labs Backpack`, `Sauce Labs Bike Light`
- Valid checkout info:
  - First Name: `Jane`
  - Last Name: `Doe`
  - Postal Code: `90210`
- Invalid checkout info:
  - First Name: `` (empty)
  - Last Name: `` (empty)
  - Postal Code: `!@#`

---

## Test Scenarios

### Scenario 1: Cart Review and Checkout Navigation
**Objective:** Verify the cart page displays selected items, totals, and checkout navigation.

Steps:
1. Navigate to https://www.saucedemo.com
2. Log in with `standard_user` / `secret_sauce`
3. Add `Sauce Labs Backpack` and `Sauce Labs Bike Light` to the cart
4. Click the cart icon

Expected Results:
- The cart page shows both items with name, description, price, and quantity
- Subtotal and total price are displayed
- Buttons for `Continue Shopping` and `Checkout` are visible
- Clicking `Checkout` moves to the checkout information page

---

### Scenario 2: Checkout Information Validation
**Objective:** Validate required fields on checkout information page and error handling.

Steps:
1. From the cart page, click `Checkout`
2. Leave all fields empty and click `Continue`
3. Verify required field errors appear
4. Enter only `First Name` and click `Continue`
5. Verify the required field error for the missing field
6. Enter `First Name`, `Last Name`, and invalid `Postal Code` (`!@#`), then click `Continue`

Expected Results:
- Empty submission displays an error message identifying the required field(s)
- Partial submission shows error for remaining empty fields
- Invalid postal code input continues to show a validation error and prevents progression
- The form only allows progression when all fields are valid

---

### Scenario 3: Order Overview Validation
**Objective:** Verify order overview content after entering valid checkout information.

Steps:
1. From the checkout information page, enter:
   - First Name: `Jane`
   - Last Name: `Doe`
   - Postal Code: `90210`
2. Click `Continue`

Expected Results:
- Page navigates to checkout overview
- All selected items appear with name, description, quantity, and price
- Payment information summary is visible
- Shipping information summary is visible
- Subtotal, tax, and total amount are displayed correctly
- Buttons `Cancel` and `Finish` are available

---

### Scenario 4: Order Completion and Return Home
**Objective:** Verify the order completion message and return-to-products flow.

Steps:
1. From the checkout overview page, click `Finish`

Expected Results:
- Page navigates to order confirmation
- Success message appears confirming the order
- `Back Home` button is present
- Clicking `Back Home` returns to the products page
- Cart is empty after order completion

---

### Scenario 5: Checkout Cancellation Flow
**Objective:** Confirm user can cancel checkout and return to cart at any step.

Steps:
1. On the checkout information page, click `Cancel`
2. Confirm return to the cart page
3. From cart, click `Checkout` again
4. On the checkout overview page click `Cancel`

Expected Results:
- Cancel on checkout information returns to cart page
- Cancel on checkout overview returns to cart page
- Products remain in cart until order is finished

---

## Execution Notes
- Use browser projects for Chromium, Firefox, and WebKit
- Capture screenshots for validation errors, overview summary, and order confirmation
- Log any UI inconsistencies, missing messages, or navigation issues

## Output Files
- Manual exploratory results: `specs/saucedemo-checkout-exploratory-results.md`
- Automation scripts: `tests/saucedemo-checkout/checkout.spec.ts`
- Test report: `test-results/SCRUM-101-checkout-test-report.md`
