function operate(a, operator, b) {
  switch (operator) {
    case "+":
      return +(a + b).toFixed(2);
    case "-":
      return +(a - b).toFixed(2);
    case "*":
      return +(a * b).toFixed(2);
    case "/":
      if (b === 0) {
        alert("Division by 0 not allowed");
        return 0;
      }
      return +(a / b).toFixed(2);
    case "%":
      return +(a % b);
  }
}

function equals() {
  if (operation === "") return;

  let secondNumber = +digits.textContent;

  let result = operate(numsToOperate[0], operation, secondNumber);

  digits.textContent = result;

  numsToOperate = [result];

  shouldClearDisplay = true;
}
function setOperation(operationName) {
  if (numsToOperate.length === 0) {
    numsToOperate.push(+digits.textContent);
  } else if (!shouldClearDisplay) {
    equals();
  }

  operation = operationName;

  shouldClearDisplay = true;
}

let digits = document.querySelector(".digits");
let numBtns = document.querySelectorAll(".number");
const addBtn = document.querySelector(".plus");
const minusBtn = document.querySelector(".minus");
const multiplyBtn = document.querySelector(".multiply");
const divisionBtn = document.querySelector(".divide");
const moduloBtn = document.querySelector(".modulo");
const clearBtn = document.querySelector(".clear");
const equalsBtn = document.querySelector(".equals");
const operationsPara = document.querySelector(".operations");
let operation = "";
let shouldClearDisplay = false;

let numsToOperate = [];

for (let btn of numBtns) {
  btn.addEventListener("click", () => {
    if (digits.textContent === "0" || shouldClearDisplay) {
      digits.textContent = "";
      shouldClearDisplay = false;
    }

    if (digits.textContent.length <= 7) {
      digits.textContent += btn.textContent;
    }
  });
}

let operatorBtns = document.querySelectorAll(".operator");

clearBtn.addEventListener("click", () => {
  digits.textContent = "0";

  numsToOperate = [];

  operation = "";

  shouldClearDisplay = false;
});
addBtn.addEventListener("click", () => {
  setOperation("+");
});

minusBtn.addEventListener("click", () => {
  setOperation("-");
});

multiplyBtn.addEventListener("click", () => {
  setOperation("*");
});

divisionBtn.addEventListener("click", () => {
  setOperation("/");
});
moduloBtn.addEventListener("click", () => {
  setOperation("%");
});

equalsBtn.addEventListener("click", equals);
