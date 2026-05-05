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
    if (b == 0){
        return "Division by 0 not allowed";
    }
    return a / b;
}
let digits = document.querySelector(".digits");
let numBtns = document.querySelectorAll(".number");
for(let btn of numBtns){
    btn.addEventListener("click", ()=>{
        if (digits.textContent.length <= 7){
            digits.textContent += +btn.textContent;
        }
    })
}
let operatorBtns = document.querySelectorAll(".operator");
for(let btn of operatorBtns){
    btn.addEventListener("click",()=>{
        console.log(btn.textContent);
    } )
}