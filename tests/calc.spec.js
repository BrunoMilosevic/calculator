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
test("TC-005 — Verify Division by Zero Handling", async ({ page }) => {
  let isAlertDisplayed = false;
  page.on("dialog", async (dialog) => {
    isAlertDisplayed = true;
    expect(dialog.message()).toBe("Division by 0 not allowed");
    await dialog.accept();
  });
  await page.goto(URL);
  const five = page.locator(".five");
  const divisionOperator = page.locator(".divide");
  const plus = page.locator(".plus");
  const zero = page.locator(".zero");
  const equalsBtn = page.locator(".equals");
  await five.click();
  await divisionOperator.click();
  await equalsBtn.click();
  await expect(isAlertDisplayed).toBe(true);
  await five.click();
  await plus.click();
  await five.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("10");
});
test("TC-006 — Verify Decimal Input", async ({ page }) => {
  await page.goto(URL);
  const five = page.locator(".five");
  const dot = page.locator(".dot");
  const one = page.locator(".one");
  const plus = page.locator(".plus");
  const equalsBtn = page.locator(".equals");
  await five.click();
  await dot.click();
  await five.click();
  await plus.click();
  await one.click();
  await dot.click();
  await one.click();
  await equalsBtn.click();
  await expect(page.locator(".digits")).toHaveText("6.6");
});

test("TC-007 — Verify Multiple Decimal Prevention", async ({ page }) => {
  await page.goto(URL);
  const one = page.locator(".one");
  const five = page.locator(".five");
  const dot = page.locator(".dot");
  await one.click();
  await dot.click();
  await dot.click();
  await five.click();
  await expect(page.locator(".digits")).toHaveText("1.5");
});

test("TC-008 — Verify Chained Calculations", async ({ page }) => {
  await page.goto(URL);
  const five = page.locator(".five");
  const plus = page.locator(".plus");
  const equals = page.locator(".equals");
  await five.click();
  await plus.click();
  await five.click();
  await plus.click();
  await five.click();
  await equals.click();
  await expect(page.locator(".digits")).toHaveText("15");
});
test("TC-009 - Verify Another Operation After Chained Calculations", async ({
  page,
}) => {
  await page.goto(URL);
  const five = page.locator(".five");
  const seven = page.locator(".seven");
  const three = page.locator(".three");
  const one = page.locator(".one");
  const two = page.locator(".two");
  const plus = page.locator(".plus");
  const minus = page.locator(".minus");
  const multiply = page.locator(".multiply");
  const equals = page.locator(".equals");
  await five.click();
  await plus.click();
  await seven.click();
  await minus.click();
  await three.click();
  await equals.click();
  await one.click();
  await two.click();
  await multiply.click();
  await two.click();
  await equals.click();
  await expect(page.locator(".digits")).toHaveText("24");
});
test("TC-010 — Verify Clear Button Functionality", async ({ page }) => {
  await page.goto(URL);
  const eight = page.locator(".eight");
  const two = page.locator(".two");
  const multiply = page.locator(".multiply");
  const equals = page.locator(".equals");
  const clear = page.locator(".clear");
  await eight.click();
  await multiply.click();
  await two.click();
  await equals.click();
  await clear.click();
  await expect(page.locator(".digits")).toHaveText("0");
});
test("TC-011 — Verify Keyboard Input Support", async ({ page }) => {
  await page.goto(URL);
  await page.keyboard.press("2");
  await page.keyboard.press("+");
  await page.keyboard.press("2");
  await page.keyboard.press("Enter");
  await expect(page.locator(".digits")).toHaveText("4");
});
test("TC-012 — Verify Equals Spam Stability", async ({ page }) => {
  await page.goto(URL);
  const eight = page.locator(".eight");
  const two = page.locator(".two");
  const plus = page.locator(".plus");
  const equals = page.locator(".equals");
  await eight.click();
  await plus.click();
  await two.click();
  for (let i = 0; i < 3; i++) {
    await equals.click();
  }
  await expect(page.locator(".digits")).toHaveText("40");
});
