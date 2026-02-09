const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Allowed operators
const validOperators = ["+", "-", "*", "/"];

function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 === 0) {
        return "Error: Division by zero is not allowed.";
      }
      return num1 / num2;
      
    default:
      return "Error: Invalid operator.";
  }
}

function askQuestion(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function startCalculator() {
  console.log("📱 CLI Calculator 📱");

  while (true) {
    const num1Input = await askQuestion("Enter first number: ");
    const num1 = Number(num1Input);

    if (isNaN(num1)) {
      console.log("Error: Please enter a valid number.");
      continue;
    }

    const operator = await askQuestion("Enter operator (+, -, *, /): ");

    
    if (!validOperators.includes(operator.trim())) {
      console.log("Error: Invalid operator. Only +, -, *, / are allowed.");
      continue;
    }

    const num2Input = await askQuestion("Enter second number: ");
    const num2 = Number(num2Input);

    if (isNaN(num2)) {
      console.log("Error: Please enter a valid number.");
      continue;
    }

    const result = calculate(num1, num2, operator.trim());
    console.log(`Result: ${result}`);

    const again = await askQuestion("Do you want to calculate again? (yes/no): ");
    if (again.toLowerCase() !== "yes") {
      console.log("Goodbye 👋");
      rl.close();
      break;
    }
  }
}

startCalculator();