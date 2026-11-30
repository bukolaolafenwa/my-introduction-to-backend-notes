import { renameSync } from "node:fs";

renameSync("message-copy.txt", "message-backup.txt");


// Syntax
// import { renameSync } from "node:fs";

// renameSync("old-file-name", "new-file-name");

// ------------TASK
// Student Task — Rename a File with `renameSync()`

// Write a TypeScript program that renames `message-copy.txt` to `message-backup.txt`.

// 1. Make sure `info-copy.txt` from the previous exercise is in your project root.
// 2. Create a file named `src/rename-file.ts`.
// 3. Import `renameSync` directly from Node.js’s built-in `node:fs` module.
// 4. Call `renameSync()` with `"message-copy.txt"` as the current filename and `"message-backup.txt"` as the new filename.
// 5. After the rename finishes, print `File renamed successfully.` in the terminal.

// Run and check your work

// From your **project root**, the folder containing `package.json`, run:
// npx tsx src/rename-file.ts

// Check that `message-backup.txt` appears in place of `message-copy.txt`. Open it and confirm that it still contains the same text.

