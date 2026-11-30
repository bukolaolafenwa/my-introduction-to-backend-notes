import { readdirSync } from "node:fs";

// const items = readdirSync(".");

const items = readdirSync("notes");

console.log(items);



// Syntax
// import { readdirSync } from "node:fs";

// const contents = readdirSync("folder-path");
// console.log(contents);

// ------------TASK
// Student Task — List the Contents of a Folder

// Write a TypeScript program that displays the names of the files and subfolders in your project root.

// 1. Create a file named `src/list-items.ts`.
// 2. Import `readdirSync` directly from Node.js’s built-in `node:fs` module.
// 3. Call `readdirSync(".")` and store the returned array in a constant named `items`. The dot (`.`) refers to the folder you run the command from.
// 4. Use `console.log(items)` to display the array in the terminal.

//  Run and check your work

// From your **project root, the folder containing `package.json`, run:
// npx tsx src/list-items.ts

// Your output may look like this, depending on what’s in your project folder:
// [ 'message.txt',
//   'node_modules',
//   'notes',
//   'notes.md',
//   'package-lock.json',
//   'package.json',
//   'src',
//   'tsconfig.json' ]

// Follow-up — Read the `notes` folder
// Change `readdirSync(".")` to `readdirSync("notes")`. Make sure the `notes` folder exists in your project root and is empty. **What will the program print?** Make a prediction, then run the same command again to check your answer.
// -------------

// In `readdirSync(".")`, the dot `.` means the current working directory. That’s the folder your terminal is in when you run the command.

// You ran `npx tsx src/list-items.ts` from `file-system-module`, so:
// -----------------------------------------------------------------------
// | Code                   | Folder it reads                                |
// |------------------------|------------------------------------------------|
// | `readdirSync(".")`     | `file-system-module`                            |
// | `readdirSync("notes")` | The `notes` folder inside `file-system-module`  |
// -----------------------------------------------------------------------
// You can type `pwd` in your terminal to see the full path that `.` refers to.

// Run the same command again with notes. If the `notes` folder exists and is empty, the program prints `[]` because there are no entries to list.

