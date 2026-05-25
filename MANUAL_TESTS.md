# Manual Test Cases

## Precondition

Calculator app is opened: https://brunomilosevic.github.io/calculator/

## TC-001 — Verify Addition Operation

### Steps

1. Press `2`
2. Press `+`
3. Press `2`
4. Press `=`

### Expected Result

Display shows `4`.

### Actual Result

Display shows `4`.

### Test status

PASS

# TC-002 — Verify Subtraction Operation

### Steps

1. Press `10`
2. Press `-`
3. Press `5`
4. Press `=`

### Expected Result

Display shows `5`.

### Actual Result

Display shows `5`.

### Test status

PASS

# TC-003 — Verify Multiplication Operation

### Steps

1. Press `5`
2. Press `*`
3. Press `5`
4. Press `=`

### Expected Result

Display shows `25`.

### Actual Result

Display shows `25`.

### Test Status

PASS

# TC-004 — Verify Division Operation

### Steps

1. Press `20`
2. Press `/`
3. Press `4`
4. Press `=`

### Expected Result

Display shows `5`.

### Actual Result

Display shows `5`.

### Test status

Pass

# TC-005 — Verify Division by Zero Handling

### Steps

1. Press `5`
2. Press `/`
3. Press `0`
4. Press `=`
5. Try another valid operation after

### Expected Result

Division by zero alert is displayed.
Calculator remains stable.

### Actual Result

Divisin by zero alert is displayed and calculator crashes

### Test status

FAIL

# TC-006 — Verify Decimal Input

### Steps

1. Press `5`
2. Press `.`
3. Press `5`
4. Press `+`
5. Press `1`
6. Press `.`
7. Press `1`
8. Press `=`

### Expected Result

Display shows `6.6`.

### Actual Result

Display shows `6.6`.

### Test status

PASS

# TC-007 — Verify Multiple Decimal Prevention

### Steps

1. Press `1`
2. Press `.`
3. Press `.`
4. Press `5`

### Expected Result

Only one decimal point is displayed and the number stays `1.5`.

### Actual Result

Only one decimal point is displayed and the number stays `1.5`.

### Test status

PASS

# TC-008 — Verify Chained Calculations

### Steps

1. Press `5`
2. Press `+`
3. Press `5`
4. Press `+`
5. Press `5`
6. Press `=`

### Expected Result

Display shows `15`.

### Actual Result

Display shows `15`.

### Test Status

PASS

# TC-009 - Verify Another Operation After Chained Calculations

### Steps

1. Press `5`
2. Press `+`
3. Press `7`
4. Press `-`
5. Press `3`
6. Press `=`
7. Enter `12`
8. Press `*`
9. Press `2`
10. Press `=`

### Expected Result

Display shows `24`
Previous result is not used if user wants to use new digits for new operation

### Actual Result

Display shows `-6`

### Test Status

FAIL

# TC-010 — Verify Clear Button Functionality

### Steps

1. Press `8`
2. Press `*`
3. Press `2`
4. Press `Clear`

### Expected Result

Display resets to `0`.
Stored calculation data is cleared.

### Actual Result

Display resets to `0`.
Stored calculation data is cleared.

### Test Status

PASS

# TC-011 — Verify Keyboard Input Support

### Steps

1. Press keyboard key `2`
2. Press keyboard key `+`
3. Press keyboard key `2`
4. Press `Enter`

### Expected Result

Display shows `4`.

### Actual Result

Display shows `4`.

### Test Status

PASS

# TC-012 — Verify Equals Spam Stability

### Steps

1. Press `8`
2. Press `*`
3. Press `2`
4. Press `=` 3 times

### Expected Result

Calculator remains stable.
No `NaN` or `undefined` appears.
Calculator uses the last operation with the result for the new operation

### Actual Result

Calculator remains stable.
No `NaN` or `undefined` appears.
Calculator uses the last operation with the result for the new operation

### Test Status

Pass
