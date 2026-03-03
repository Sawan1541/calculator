
// Four main operation functions (+, -, *, /)
function add(num1, num2) {
    return num1+num2;
}
function subtract(num1, num2) {
    return num1-num2;
}
function multiply(num1, num2) {
    return num1*num2;
}
function divide(num1, num2) {
    if (Number(num2) === 0) {
        return "Can't do that";
    }
    return num1/num2;
}

// Operate function
function operate(operator, num1, num2) {
    let result = 0;
    if (operator === "+") {
        result = add(num1, num2);
    }
    else if (operator === "-") {
        result = subtract(num1, num2);
    }
    else if (operator === "*") {
        result = multiply(num1, num2);
    }
    else if (operator === "/") {
        result = divide(num1, num2);
    }
    return result;
}


let firstNum = "";
let secondNum = "";
let operator = "";
let operationComplete = false;

const display = document.getElementById("calc-display");
const digitButtons = document.querySelectorAll(".digit");

const addBtn = document.getElementById("add");
const subBtn = document.getElementById("subtract");
const mltBtn = document.getElementById("multiply");
const dvdBtn = document.getElementById("divide");
const eqBtn = document.getElementById("equals");
const clrBtn = document.getElementById("clear");


// Update display variables if buttons are clicked
digitButtons.forEach(button => {
    button.addEventListener("click", () => {
        const digit = button.textContent;
        if (operationComplete) {
            firstNum = "";
            secondNum = "";
            operator = "";
            operationComplete = false;
        }
        if (operator === "") {
            firstNum += digit;
            display.textContent = firstNum;
        }
        else {
            secondNum += digit;
            display.textContent = secondNum;
        }
    })
})


// Function to set operator variable to the right operator
function setOperator(op) {
    if (firstNum !== "") {
        if (secondNum !== "") {
            firstNum = operate(operator, Number(firstNum), Number(secondNum));
            display.textContent = firstNum;
            secondNum = "";
        }
        operator = op;
        operationComplete = false;
    }
}

addBtn.addEventListener("click", () => {
    setOperator("+");
})
subBtn.addEventListener("click", () => {
    setOperator("-");
})
mltBtn.addEventListener("click", () => {
    setOperator("*");
})
dvdBtn.addEventListener("click", () => {
    setOperator("/");
})


// Make the equals button actually do the operation
eqBtn.addEventListener("click", () => {
    if (firstNum !== "" && secondNum !== "" && operator !== "") {
        firstNum = operate(operator, Number(firstNum), Number(secondNum));
        display.textContent = firstNum;
        secondNum = "";
        operator = "";
        operationComplete = true;
    }
})

// Clear button
clrBtn.addEventListener("click", () => {
    firstNum = "";
    secondNum = "";
    operator = "";
    operationComplete = false;
    display.textContent = "0";
})