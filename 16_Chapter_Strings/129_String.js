let url = "https://app.vwo.com";
let status = 'pass';
let message = `Test completed in ${320}ms`;
console.log(message);

// Single quotes
let a = 'hello'; // Using single quotes for strings

// Double quotes
let b = "world"; // Using double quotes for strings

// Template literals (backticks) — allows expressions & multiline
let name1 = "Alice"; // Using template literals to include variables and expressions
let msg = `Hello, ${name1}! 2 + 2 = ${2 + 2}`; // Output: Hello, Alice! 2 + 2 = 4
console.log(msg); // Output: Hello, Alice! 2 + 2 = 4


// Multiline
let report = `
  Test: Login
  Status: Pass
  Duration: 320ms
`;
console.log(report);

console.log(String(200));
String(true); //  "true"
String(null); // "null"
String([1, 2]); // "[1,2]"
