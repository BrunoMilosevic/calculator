# Calculator project Test Plan

## 1. Objective

The objective of this test plan is to verify that Calculator web application functions correctly, including UI, buttons functionality, calculations, calculation display and keyboard support.

## 2. Scope

### In Scope

- UI
- Buttons functionality
- Calculations
- Calculation dispay
- Keyboard support

### Out Of Scope

- Cross-browser functionality
- Performance benchmarking
- Mobile support

## 3. Features to test

- UI loads (calculator is displayed)
- Basic arithmetic operations
- Decimal handling
- Chaining calculations
- "Equals" button functionality
- "Clear" button functionality
- Display functionality
- Keyboard support
- Edge cases

## 4. Test Strategy

Manual testing of features will be performed. After manual testing is done, automation testing with Playwright will be performed

## 5. Test environment

OS: Ubuntu 24.04
Browser: Google Chrome Version 148.0.7778.167

## 6. Test Data

1. Addition Test Data

   2 + 2 = 4
   0 + 5 = 5
   999 + 1 = 1000
   123 + 456 = 579
   0.1 + 0.2 = 0.3

2. Subtraction Test Data

   10 - 5 = 5
   5 - 10 = -5
   100 - 99 = 1
   0 - 5 = -5
   5.5 - 2.2 = 3.3

3. Multiplication Test Data

   5 \* 5 = 25
   5 \* 0 = 0
   10 \* 10 = 100
   2.5 \* 2 = 5
   -5 \* 5 = -25

4. Division Test Data
   10 / 2 = 5
   5 / 2 = 2.5
   100 / 10 = 10
   1 / 3 = 0.33 (Rounded decimal)
   5 / 0 = Division by zero error alert
5. Modulo Test Data
   10 % 3 = 1
   5 % 5 = 0
   9 % 2 = 1
   100 % 10 = 0
6. Chained operations
   5 + 5 + 5 = 15
   10 - 2 - 3 = 5
   100 / 2 / 5 = 10
   5 \* 5 / 5 = 5

7. Keyboard Input Test Data

   2 + 2 Enter = 4
   5 \* 5 Enter = 25
   9 / 3 Enter = 3
   1 0 % 3 Enter = 1

8. Edge Case Test Data

   Spam "=" key - Stable calculator
   Spam operator keys - No crash
   Empty calculation - No error
   Multiple decimal presses - Only one decimal
   Very long input - Display limit enforced

## 7. Test Scenarios

1. Performing basic calculations
   - addition, subtraction, division, multiplication
2. Performing calculations with decimal numbers
3. Preventing multiple decimal points
4. Safely handling division by zero
5. Chained operations
6. Starting a new calculation
7. Clear button functionality
8. Keyboard input support
9. Operator spam protection
10. Display length limit
11. Modulo operation
12. Sequential operator changes (3 + - 5 = )

## 8. Automation plan

Automation will be implemented using Playwright

Tests will cover:

- UI loads (calculator is displayed)
- Basic arithmetic operations
- Decimal handling
- "Equals" button functionality
- "Clear" button functionality
- Display functionality
- Keyboard support

Automation tests will be located in the "\tests" directory
