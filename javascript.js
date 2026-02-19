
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
    return num1/num2;
}

// Operate function
function operate(operator, num1, num2) {
    let result = 0;
    if (operator.equals("+")) {
        result = add(num1, num2);
    }
    else if (operator.equals("-")) {
        result = subtract(num1, num2);
    }
    else if (operator.equals("*")) {
        result = multiply(num1, num2);
    }
    else if (operator.equals("/")) {
        result = divide(num1, num2);
    }
    return result;
}

