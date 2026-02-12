// Task 1: Calculator
let task1 = document.createElement("div");
let num1 = 10;
let operate = "+";
let num2 = 5;
let result;
if (operate=== "+") {
  result = num1 + num2;
} else if (operate === "-") {
  result = num1 - num2;
} else if (operate === "*") {
  result = num1 * num2;
} else if (operate === "/") {
  result = num1 / num2;
} else {
  result = "Error";
}
task1.innerHTML = `
  <h3>Task 1: Calculator</h3>
  <p> num1: ${num1}</p>
  <p> operator: ${operate}</p>
  <p> num2: ${num2}</p>
  <p>Result: ${result}</p>
`;
document.body.appendChild(task1);
// Task 2: Even or Odd
let task2 = document.createElement("div");
let number = 6;
let evenOdd = number % 2 == 0 ? "Even" : "Odd";

task2.innerHTML = `
  <h3>Task 2: Even or Odd</h3>
  <p>Number: ${number}</p>
  <p>Result: ${evenOdd}</p>
`;
document.body.appendChild(task2);
// Task 3: Grade System
let task3 = document.createElement("div");
let grade = 75;
let Result;

if (grade >= 90) {
  Result = "A";
} else if (grade >= 80) {
  Result = "B";
} else if (grade >= 70) {
  Result = "C";
} else {
  Result = "Fail";
}
task3.innerHTML = `
  <h3>Task 3: Grade System</h3>
  <p>Grade: ${grade}</p>
  <p>Result: ${Result}</p>
`;
document.body.appendChild(task3);
// Task 4: Multiplication Table
let task4 = document.createElement("div");
let number1 = 5;
let content = "";
for (let i = 1; i <= 10; i++) {
  content += `<p>${number1} x ${i} = ${number1 * i}</p>`;
}
task4.innerHTML = `
  <h3>Task 4: Multiplication Table</h3>
  ${content}
`;
document.body.appendChild(task4);
// Task 5: Sum of Numbers
let task5 = document.createElement("div");
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
task5.innerHTML = `
  <h3>Task 5: Sum of Numbers</h3>
  <p>Sum from 1 to 10: ${sum}</p>
`;
document.body.appendChild(task5);
// Task 6: Largest Number
let task6 = document.createElement("div");

let x = 4;
let y = 14;
let z= 40;

let large = Math.max(x, y, z);

task6.innerHTML = `
  <h3>Task 6: Largest Number</h3>
  <p>Numbers: ${x}, ${y}, ${z}</p>
  <p>Largest: ${large}</p>
`;
document.body.appendChild(task6);
