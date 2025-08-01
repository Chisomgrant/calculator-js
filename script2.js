const display = document.getElementById("display");
const clearButton = document.getElementById("clear");
const backspaceButton = document.getElementById("backspace");
const equalsButton = document.getElementById("equals");
const numberButtons = document.querySelectorAll(
	"#zero, #one, #two, #three, #four, #five, #six, #seven, #eight, #nine"
);
const operatorButtons = document.querySelectorAll("#add, #subtract, #multiply, #divide");
const decimalButton = document.getElementById("decimal");

let currentNumber = "";
let previousNumber = "";
let currentOperator = null;

numberButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		const number = btn.textContent;
		currentNumber += number;
		display.value = currentNumber;
	});
});

operatorButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		if (currentNumber === "") return;
		if (previousNumber !== "") {
			calculate();
		}
		currentOperator = btn.textContent;
		previousNumber = currentNumber;
		currentNumber = "";
	});
});

equalsButton.addEventListener("click", () => {
	if (currentNumber === "" || previousNumber === "") return;
	calculate();
	previousNumber = "";
	currentOperator = null;
});

clearButton.addEventListener("click", () => {
	currentNumber = "";
	previousNumber = "";
	currentOperator = null;
	display.value = "";
});

backspaceButton.addEventListener("click", () => {
	currentNumber = currentNumber.slice(0, -1);
	display.value = currentNumber;
});

decimalButton.addEventListener("click", () => {
	if (!currentNumber.includes(".")) {
		currentNumber += ".";
		display.value = currentNumber;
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


	display.value = result;
	currentNumber = result.toString();
}
