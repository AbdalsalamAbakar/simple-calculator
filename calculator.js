// Simple Calculator function
function startCalculator() {
    let continueCalc = true;

    while (continueCalc) {
        // Step 1: Get first number
        let num1 = parseFloat(prompt("Enter the first number:"));
        if (isNaN(num1)) {
            alert("Invalid number! Try again.");
            continue;
        }

        // Step 2: Get operator
        let operator = prompt("Enter an operator (+, -, *, /):");
        if (!["+", "-", "*", "/"].includes(operator)) {
            alert("Invalid operator! Try again.");
            continue;
        }

        // Step 3: Get second number
        let num2 = parseFloat(prompt("Enter the second number:"));
        if (isNaN(num2)) {
            alert("Invalid number! Try again.");
            continue;
        }

        // Step 4: Perform calculation
        let result;
        if (operator === "+") {
            result = num1 + num2;
        } else if (operator === "-") {
            result = num1 - num2;
        } else if (operator === "*") {
            result = num1 * num2;
        } else if (operator === "/") {
            if (num2 === 0) {
                result = "Error: Cannot divide by zero!";
            } else {
                result = num1 / num2;
            }
        }

        // Step 5: Show result with operator between numbers
        let output = `${num1} ${operator} ${num2} = ${result}`;
        console.log(output);
        alert(`Result: ${output}`);

        // Step 6: Ask to continue
        continueCalc = confirm("Do you want to calculate again?");
    }

    console.log("Calculator closed. Thanks for using it!");
}

// Add event listener to button
document.getElementById("startBtn").addEventListener("click", startCalculator);
