import { copyFileSync } from "node:fs";

copyFileSync("message.txt", "message-copy.txt");

// Syntax
// import { copyFileSync } from "node:fs";

// copyFileSync("source-file", "destination-file");

// The source is the file you want to copy. The destination is where you want to save the copy.

// --TASK
//  Copy a File with `copyFileSync()`

// Write a TypeScript program that copies `info.txt` to a new file named `info-copy.txt`.

// 1. Make sure `message.txt` exists in your project root. Add the sentence `I am learning Node.js.` so you have text to compare.
// 2. Create a file named `src/copy-file.ts`.
// 3. Import `copyFileSync` directly from Node.js’s built-in `node:fs` module.
// 4. Use `copyFileSync()` with `"message.txt"` as the source and `"message-copy.txt"` as the destination.
// 5. After the copy finishes, print `File copied successfully.` in the terminal.

// Run and check your work

// From your **project root**, the folder containing `package.json`, run:
// npx tsx src/copy-file.ts

// Check that both files are present. Open `info-copy.txt` and confirm that its contents match `info.txt`.
