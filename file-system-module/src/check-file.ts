import { existsSync } from "node:fs";

// OPTION 1: IF STATEMENT
// if (existsSync("message.txt")) {
//     console.log(`message.txt exists.`);
    
// } else {
//     console.log(`message.txt was not found.`);
    
// }; 

// OPTION 2 
const checked = existsSync("info.txt");
console.log(checked);




// Syntax
// import { existsSync } from "node:fs";

// const exists = existsSync("file-path");
// console.log(exists);

// --TASK
// Check whether a file exists
// Check Whether `message.txt` Exists

// Write a TypeScript program that checks whether `message.txt` exists in your project root.

// 1. Create a file named `src/check-file.ts`.
// 2. Import `existsSync` directly from Node.js’s built-in `node:fs` module.
// 3. Use `existsSync("message.txt")` as the condition in an `if...else` statement.
// 4. If the file exists, print `message.txt exists.`
// 5. Otherwise, print `message.txt was not found.`

// Run and check your work

// From your **project root**, the folder containing `package.json`, run:
// npx tsx src/check-file.ts
