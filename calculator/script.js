
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldReset = false;

// Update calculator screen
function updateDisplay() {
    currentDisplay.textContent = currentValue;

    previousDisplay.textContent =
        previousValue !== null && operator
            ? `${previousValue} ${operator}`
            : "";
}

// Add numbers
function addNumber(number) {
    if (currentValue === "Error") currentValue = "0";

    if (shouldReset) {
        currentValue = number;
        shouldReset = false;
    } else {
        if (currentValue === "0") {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }

    updateDisplay();
}

// Add decimal
function addDecimal() {
    if (shouldReset || currentValue === "Error") {
        currentValue = "0";
        shouldReset = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousValue = Number(currentValue);
    operator = selectedOperator;
    shouldReset = true;

    updateDisplay();
}

// Calculate result
function calculate() {
    if (operator === null || previousValue === null) return;

    const first = previousValue;
    const second = Number(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
            result = first * second;
            break;

        case "/":
            if (second === 0) {
                currentValue = "Error";
                previousValue = null;
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;
    }

    currentValue = String(
        Number.isFinite(result)
            ? Number.parseFloat(result.toPrecision(12))
            : "Error"
    );

    previousValue = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    shouldReset = false;

    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (shouldReset || currentValue === "Error") {
        currentValue = "0";
        shouldReset = false;
    } else {
        currentValue = currentValue.slice(0, -1) || "0";
    }

    updateDisplay();
}

// Percentage
function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(Number(currentValue) / 100);
    updateDisplay();
}

// Positive / Negative
function changeSign() {
    if (currentValue === "Error" || currentValue === "0") return;

    currentValue = String(-Number(currentValue));
    updateDisplay();
}

// Button click events
document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        addNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "decimal":
            addDecimal();
            break;

        case "calculate":
            calculate();
            break;

        case "percent":
            percentage();
            break;

        case "sign":
            changeSign();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        addNumber(key);
    } else if (key === ".") {
        addDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        percentage();
    }
});

// Initial screen
updateDisplay();
