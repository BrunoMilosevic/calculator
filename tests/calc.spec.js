const { test, expect } = require("@playwright/test");
const URL = "https://brunomilosevic.github.io/calculator/";

test("TC-001 - Verify Addition Operation", async ({ page }) => {
  await page.goto(URL);
  const numTwo = page.locator(".two");
  const additionOperation = page.locator(".plus");
  const equalsBtn = page.locator(".equals");
  await numTwo.click();
  await additionOperation.click();
  await numTwo.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("4");
});
test("TC-002 - Verify Subtraction Operation", async ({ page }) => {
  await page.goto(URL);
  const one = page.locator(".one");
  const zero = page.locator(".zero");
  const subtractionOperator = page.locator(".minus");
  const five = page.locator(".five");
  const equalsBtn = page.locator(".equals");
  await one.click();
  await zero.click();
  await subtractionOperator.click();
  await five.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("5");
});
test("TC-003 - Verify Multiplication Operation", async ({ page }) => {
  await page.goto(URL);
  const five = page.locator(".five");
  const multiplicationOperator = page.locator(".multiply");
  const equalsBtn = page.locator(".equals");
  await five.click();
  await multiplicationOperator.click();
  await five.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("25");
});
test("TC-004 - Verify Division Operation", async ({ page }) => {
  await page.goto(URL);
  const two = page.locator(".two");
  const zero = page.locator(".zero");
  const divisionOperator = page.locator(".divide");
  const four = page.locator(".four");
  const equalsBtn = page.locator(".equals");
  await two.click();
  await zero.click();
  await divisionOperator.click();
  await four.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("5");
});
