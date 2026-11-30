import { readFileSync } from "node:fs";


const text = readFileSync("message.txt", "utf8");
console.log(text);


// Syntax
// import { readFileSync } from "node:fs";

// const content = readFileSync("filename.txt", "utf8");
// console.log(content);

// Class Task: Read the message you saved
// Write a TypeScript program that reads `message.txt` and displays its contents in the terminal.

// 1. Create `src/read.ts`.
// 2. Import `readFileSync` from `"node:fs"` using a named import.
// 3. Call `readFileSync()` with `"message.txt"` as the first argument and `"utf8"` as the second argument.
// 4. Store the returned text in a constant called `text`.
// 5. Use `console.log(text)` to display it.
// 6. Save your code and run this command from the project root:
//    npx tsx src/read.ts

// If `message.txt` is missing, run `npx tsx src/write.ts` first to create it.

// Expected result
// If the file still contains the original message, the terminal displays:
// This is our first write to file exercise ever!

