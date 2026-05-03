const { chromium } = require('./node_modules/@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.saucedemo.com');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', 'Jane');
  await page.fill('[data-test="lastName"]', 'Doe');
  await page.fill('[data-test="postalCode"]', '!@#');
  await page.click('[data-test="continue"]');
  const url = page.url();
  console.log('URL after invalid postal code:', url);
  const errorCount = await page.locator('[data-test="error"]').count();
  console.log('Error count:', errorCount);
  if (errorCount) {
    console.log('Error text:', await page.textContent('[data-test="error"]'));
  }
  await browser.close();
})();
