
let expression = "";

const inputDisplay = document.getElementById("input");
const resultDisplay = document.getElementById("result");

function appendValue(value) {
    const operators = ["+", "-", "*", "/"];

    if (expression === "Error") {
        expression = "";
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/]/).pop();

        if (currentNumber.includes(".")) {
            return;
        }

        if (currentNumber === "") {
            expression += "0";
        }
    }

    if (operators.includes(value)) {
        if (expression === "" && value !== "-") {
            return;
        }

        if (operators.includes(expression.slice(-1))) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

function updateDisplay() {
    inputDisplay.textContent = expression;
    resultDisplay.textContent = expression || "0";
}

function clearDisplay() {
    expression = "";
    inputDisplay.textContent = "";
    resultDisplay.textContent = "0";
}

function deleteLast() {
    if (expression === "Error") {
        expression = "";
    } else {
        expression = expression.slice(0, -1);
    }

    updateDisplay();
}

function calculate() {
    if (expression === "") {
        return;
    }

    try {
        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        if (!/[0-9]$/.test(expression)) {
            throw new Error("Incomplete expression");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        inputDisplay.textContent = expression;

        resultDisplay.textContent =
            Number(result.toFixed(10));

        expression = String(Number(result.toFixed(10)));

    } catch (error) {
        resultDisplay.textContent = "Error";
        expression = "Error";
    }
}
