import { mkdirSync } from "node:fs";

mkdirSync("notes", { recursive: true });
console.log("The notes folder is ready.");



// SYNTAX:
// import { mkdirSync } from "node:fs";

// mkdirSync("folder-name", { recursive: true });
// console.log("Folder is ready.");

// ---------TASK
// Practice Task: Create a Folder with `mkdirSync()`

// Write a TypeScript script that creates a folder named `notes` in your project directory.

// 1. Create a file named `src/create-folder.ts`.
// 2. Import `mkdirSync` from Node.js’s `node:fs` module.
// 3. Use `mkdirSync()` to create the `notes` folder. Pass `{ recursive: true }` so the script can run again if the folder already exists.
// 4. Display `The notes folder is ready.` in the terminal.
// 5. Run `npx tsx src/create-folder.ts` from your project directory. Confirm that the folder appears, then run the command again to check that it still succeeds.