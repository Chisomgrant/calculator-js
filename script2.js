const display = $("#display");
const clearButton = $("#clear");
const backspaceButton = $("#backspace");
const equalsButton = $("#equals");
const numberButtons = $("#zero, #one, #two, #three, #four, #five, #six, #seven, #eight, #nine");
const operatorButtons = $("#add, #subtract, #multiply, #divide");
const decimalButton = $("#decimal");

let currentNumber = "";
let previousNumber = "";
let currentOperator = null;

numberButtons.on("click", function () {
    const number = $(this).text();
    currentNumber += number;
    display.val(currentNumber);
});

operatorButtons.on("click", function () {
    if (currentNumber === "") return;
    if (previousNumber !== "") {
        calculate();
    }
    currentOperator = $(this).text();
    previousNumber = currentNumber;
    currentNumber = "";
});

equalsButton.on("click", function () {
    if (currentNumber === "" || previousNumber === "") return;
    calculate();
    previousNumber = "";
    currentOperator = null;
});

clearButton.on("click", function () {
    currentNumber = "";
    previousNumber = "";
    currentOperator = null;
    display.val("");
});

backspaceButton.on("click", function () {
    currentNumber = currentNumber.slice(0, -1);
    display.val(currentNumber);
});

decimalButton.on("click", function () {
    if (!currentNumber.includes(".")) {
        currentNumber += ".";
        display.val(currentNumber);
    }
});

function calculate() {
    const num1 = parseFloat(previousNumber);
    const num2 = parseFloat(currentNumber);
    let result;

    switch (currentOperator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        default:
            return;
    }

    display.val(result);
    currentNumber = result.toString();
}