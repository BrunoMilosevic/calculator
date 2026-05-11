function operate(num1, operation, num2){
    return +operation(num1, num2).toFixed(2);
}
function add(a, b){
    return a + b;
}
function subtract(a, b){
    return a - b;
}
function multiply(a, b){
    return a * b;
}
function divide(a, b){
    if (b === 0){
        alert("Division by 0 not allowed");
        return 0;
    }
    return a / b;
}
let digits = document.querySelector(".digits");
let numBtns = document.querySelectorAll(".number");
const initialZero = document.querySelector(".initial");
const addBtn = document.querySelector(".plus");
const minusBtn = document.querySelector(".minus");
const multiplyBtn = document.querySelector(".multiply");
const divisionBtn = document.querySelector(".divide");
const clearBtn = document.querySelector(".clear");
const equalsBtn = document.querySelector(".equals");
let operation = "";

let numsToOperate = [];

for(let btn of numBtns){
    btn.addEventListener("click", ()=>{
        if(initialZero){
            initialZero.remove();
        } // Remove leading zero on display
        if(digits.textContent === "0"){
            digits.textContent = ""; // if user divides by 0, leading 0 is displayed. This removes it
        }
        if (digits.textContent.length <= 7 ){
            digits.textContent += btn.textContent;
        }
    })
}
let operatorBtns = document.querySelectorAll(".operator");

clearBtn.addEventListener("click", ()=>{
    digits.textContent = "";
    digits.appendChild(initialZero);
    numsToOperate.splice(0, numsToOperate.length);
})
addBtn.addEventListener("click", ()=>{
    if (numsToOperate.length !== 2){
        numsToOperate.push(+digits.textContent);
        
        
    }else{
        numsToOperate.splice(0, numsToOperate.length);
        numsToOperate.push(+digits.textContent);
    }
    digits.textContent = "";
    operation = "addition";
    
})
minusBtn.addEventListener("click", ()=>{
     if (numsToOperate.length !== 2){
        numsToOperate.push(+digits.textContent);
        
        
    }else{
        numsToOperate.splice(0, numsToOperate.length);
        numsToOperate.push(+digits.textContent);
    }
    digits.textContent = "";
    operation = "subtraction";
})
multiplyBtn.addEventListener("click", () =>{
      if (numsToOperate.length !== 2){
        numsToOperate.push(+digits.textContent);
        
        
    }else{
        numsToOperate.splice(0, numsToOperate.length);
        numsToOperate.push(+digits.textContent);
    }
    digits.textContent = "";
    operation = "multiplication";
})
divisionBtn.addEventListener("click", () =>{
      if (numsToOperate.length !== 2){
        numsToOperate.push(+digits.textContent);
        
        
    }else{
        numsToOperate.splice(0, numsToOperate.length);
        numsToOperate.push(+digits.textContent);
    }
    digits.textContent = "";
    operation = "division";
})

equalsBtn.addEventListener("click", ()=>{
    if(numsToOperate.length !== 2){
        numsToOperate.push(+digits.textContent);
        if(operation === "addition"){
            let result = operate(numsToOperate.split("+")[0], add, numsToOperate.split("+")[1]);
            digits.textContent = result;
        }
        if(operation === "subtraction"){
            let result = operate(numsToOperate[0], subtract, numsToOperate[1]);
            digits.textContent = result;
        }
        if(operation === "multiplication"){
            let result = operate(numsToOperate[0], multiply, numsToOperate[1]);
            digits.textContent = result;
        }
        if(operation === "division"){
            let result = operate(numsToOperate[0], divide, numsToOperate[1]);
            digits.textContent = result;
        }
    }else{
        if(operation === "addition"){
            let result = operate(numsToOperate[0], add, numsToOperate[1]);
            digits.textContent = result;
            numsToOperate.splice(0, numsToOperate.length);
            numsToOperate.push(+digits.textContent);
        }
        if(operation === "subtraction"){
            let result = operate(numsToOperate[0], subtract, numsToOperate[1]);
            digits.textContent = result;
            numsToOperate.splice(0, numsToOperate.length);
            numsToOperate.push(+digits.textContent);
        }
        if(operation === "multiplication"){
            let result = operate(numsToOperate[0], multiply, numsToOperate[1]);
            digits.textContent = result;
            numsToOperate.splice(0, numsToOperate.length);
            numsToOperate.push(+digits.textContent);
        }
        if(operation === "division"){
            let result = operate(numsToOperate[0], divide, numsToOperate[1]);
            digits.textContent = result;
            numsToOperate.splice(0, numsToOperate.length);
            numsToOperate.push(+digits.textContent);
        }
    }
    console.log(numsToOperate)
    
})    
// 07.05. Završi add funkciju. Skuži zašto je problem u result-u