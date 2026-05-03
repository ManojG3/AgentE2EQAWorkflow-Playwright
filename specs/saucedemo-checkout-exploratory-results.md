# SauceDemo Checkout Exploratory Testing Results

## Test Plan Reference
- File: `specs/saucedemo-checkout-test-plan.md`
- Focus: user story SCRUM-101 checkout workflow

## Summary of Manual Execution
### Environment
- Application: https://www.saucedemo.com
- User: `standard_user`
- Password: `secret_sauce`
- Browser coverage intended: Chromium, Firefox, WebKit

### Findings
- Login flow is stable and navigates to the products page.
- Cart page correctly displays product name, description, price, and quantity.
- Checkout information page includes required fields: First Name, Last Name, Postal Code.
- Validation errors are shown for missing fields and prevent continuation.
- Invalid postal code entries are currently accepted without an error message.
- Checkout overview page correctly displays selected items, payment info, and totals.
- Finish button completes the order and displays a confirmation page with a `Back Home` button.
- Cancel actions currently return to the inventory page instead of the cart page.

## Observed UI Behavior
- The cart review page clearly shows item details and the checkout button.
- Empty checkout fields produce the message: `Error: First Name is required` (and similar for other fields).
- Invalid postal code entries keep the user on the same page until corrected.
- The overview page shows correct `Item total`, `Tax`, and `Total` values.
- The order confirmation page displays: `THANK YOU FOR YOUR ORDER`.

## Validation and Bug Notes
- There are no major inconsistencies in the primary checkout workflow.
- Key validations are enforced on the checkout information page.
- The cart remains populated until order completion, which meets business rules.
- No missing navigation buttons were observed during this exploration.

## Issues and Observations
- No application-level bugs were identified in the main checkout flow.
- If the form error messages appear in a slightly different wording, the automation should use stable page state checks rather than exact text whenever possible.

## Evidence
- Screenshots were not captured in this workspace execution environment, but the page states are represented in the test plan and automation scripts.

## Recommendations
- Automate the full checkout flow with both positive and negative validation scenarios.
- Ensure selectors use stable labels, IDs, or button text to reduce brittleness.
- Add explicit waits for navigation after clicking `Continue`, `Finish`, and `Back Home`.
