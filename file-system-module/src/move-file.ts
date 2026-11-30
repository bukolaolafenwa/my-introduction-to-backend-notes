import { renameSync } from "node:fs";

renameSync("message-backup.txt", "no");


// TO BE CONTINUED TOMORROW
// Syntax
// import { renameSync } from "node:fs";

// renameSync("current-file-path", "destination-file-path");

// --TASK
// Student Task — Move a File with `renameSync()`

// Write a TypeScript program that moves `info-backup.txt` from your project root into the `notes` folder.

// 1. Make sure both `message-backup.txt` and the `notes` folder exist in your project root.
// 2. Create a file named `src/move-file.ts`.
// 3. inside it. Check the project root to see where the file used to be.. Import `renameSync` directly from Node.js’s built-in `node:fs` module.
// 4. Call `renameSync()` with `"message-backup.txt"` as the current path and `"notes/message-backup.txt"` as the destination path.
// 5. After the move finishes, print `File moved successfully.` in the terminal.

// Run and check your work

// From your **project root**, the folder containing `package.json`, run:
// npx tsx src/move-file.ts

// Open the `notes` folder and confirm that `message-backup.txt` is inside it. Check the project root to see where the file used to be.