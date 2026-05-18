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

  justCalculated = true;
}
function setOperation(operationName) {
  if (numsToOperate.length === 0) {
    numsToOperate.push(+digits.textContent);
  } else if (!shouldClearDisplay) {
    equals();
  }

  operation = operationName;
  isDotBtnClicked = false;
  shouldClearDisplay = true;
}
function buttonPress(btn) {
  if (digits.textContent === "0" || shouldClearDisplay) {
    digits.textContent = "";
    shouldClearDisplay = false;
  }
  if (digits.textContent.length <= 7) {
    digits.textContent += btn.textContent;
  }
}

let digits = document.querySelector(".digits");
const numBtns = document.querySelectorAll(".number");
const operatorBtns = document.querySelectorAll(".operator");
const addBtn = document.querySelector(".plus");
const minusBtn = document.querySelector(".minus");
const multiplyBtn = document.querySelector(".multiply");
const divisionBtn = document.querySelector(".divide");
const moduloBtn = document.querySelector(".modulo");
const dotOperatorBtn = document.querySelector(".dot");
const clearBtn = document.querySelector(".clear");
const equalsBtn = document.querySelector(".equals");
let operation = "";
let shouldClearDisplay = false;
let isDotBtnClicked = false;
let numsToOperate = [];

for (let btn of numBtns) {
  btn.addEventListener("click", () => {
    buttonPress(btn);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === btn.textContent) {
      buttonPress(btn);
      btn.style.opacity = 0.1;
    }
  });
  document.addEventListener("keyup", (event) => {
    if (event.key === btn.textContent) {
      btn.style.opacity = 1;
    }
  });
  //Two event listeners above simulate hover effect
}
for (let btn of operatorBtns) {
  document.addEventListener("keydown", (event) => {
    if (event.key === btn.textContent) {
      btn.style.opacity = 0.1;
      btn.click();
    }
  });
  document.addEventListener("keyup", (event) => {
    if (event.key === btn.textContent) {
      btn.style.opacity = 1;
    }
  });
}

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
dotOperatorBtn.addEventListener("click", () => {
  if (!isDotBtnClicked) {
    digits.textContent += ".";
    isDotBtnClicked = true;
  }
});

equalsBtn.addEventListener("click", equals);
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    equalsBtn.click();
  }
});
