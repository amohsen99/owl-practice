// --- 1. Variables: let, const, var ---
let age = 25; // Can change
const name = "Mohsen"; // Cannot change
var oldWay = "I am old"; // Avoid in modern code

// --- 2. Data Types: Primitives ---
let str = "Hello"; // String
let num = 42; // Number
let isActive = true; // Boolean
let empty = null; // null (intentional)
let notSet; // undefined (automatic)

console.log("--- Primitive Data Types ---");
console.log("Type of string:", typeof str);
console.log("Type of null (historical bug):", typeof empty); // Returns 'object'!
console.log("Type of undefined:", typeof notSet);

// --- 3. Immutability Explained ---
// Why can't we change value in types? (Primitives)
let greeting = "Hello";
greeting.toUpperCase(); // This returns "HELLO" but doesn't change 'greeting'
console.log("Greeting still:", greeting);
// In JS, primitives are stored by value. You don't "change" the string,
// you just assign a NEW string to the variable.

// --- 4. Concatenation vs Backticks ---
const city = "Cairo";
// Old Way
console.log("Welcome to " + city + ". Have a nice day!");
// New Way (Backticks)
console.log(`Welcome to ${city}. 
This is a multi-line 
message using backticks!`);

// --- 5. Automatic Semicolon Insertion (ASI) ---
function getObject() {
  return; // JS inserts ; here!
  {
    name: "test";
  }
}
console.log("ASI Demo (Expect undefined):", getObject());
