import { appendFileSync } from "node:fs";

appendFileSync("message.txt", "\nAnd we excited to begin the introduction to backend course.", "utf8");
console.log("New line added.");


// Syntax
// import { appendFileSync } from "node:fs";

// appendFileSync("file-path", "text to add", "utf8");

// Practice Task — Add a New Line to `info.txt`

// Write a TypeScript script that adds a sentence to the end of `message.txt` while keeping the original text.
// 1. Create the script

// 1. Create a file named `src/append.ts`.
// 2. Import `appendFileSync` directly from Node.js’s built-in `node:fs` module.
// 3. Call `appendFileSync()` with `"message.txt"` as the filename and `"\nThis is a special addition."` as the text to add. The `\n` inserts a line break before the new sentence.
// 4. After the append finishes, use `console.log()` to display `New line added.`

// ---
// 2. Run and check your work

// Run the commands from your project root, the folder containing `package.json`. If you haven’t created `message.txt` yet, run `npx tsx src/write.ts` first.
// npx tsx src/append.ts


