=============BUILT-IN MODULES==============
------------------------------------------------------------------
| Module  | What it helps you do                                 |
|---------|------------------------------------------------------|
| `fs`    | Work with files and folders                          |
| `path`  | Build file and folder paths                          |
| `os`.   | Get information about the computer running your code |
| `http`  | Create a web server that responds to requests        |
------------------------------------------------------------------



1. Node.js File System Module (fs)
fs stands for file system. It is a built-in Node.js module that lets your program work with files. 


A. writeFileSync()
Write your first file with writeFileSync()
Syntax
import { writeFileSync } from "node:fs";

writeFileSync("filename.txt", "Text to write");

You’ll import writeFileSync to save text to a file and readFileSync to read it back.


- The first argument is the file name or path.
- The second argument is the text you want to save.
writeFileSync() creates the file if it is missing. If the file already exists, it replaces its contents. Sync means Node.js waits for the write to finish before moving to the next line.


Class task— Save a message to a text file

Write a TypeScript program that creates `message.txt` and saves `Hello, backend class!` inside it.

1. Create `src/write.ts`.
2. Import `writeFileSync` from `"node:fs"` using a named import.
3. Call `writeFileSync()` with `"message.txt"` as the first argument and `"Hello, backend class!"` as the second argument.
4. After the write, use `console.log()` to display `File saved.`
5. Save your code. From the `backend-mentoring` project root, where `package.json` is located, run:
   npx tsx src/write.ts
   

Expected result

| Where to look                       | What you should see      |
|-------------------------------------|--------------------------|
| Terminal                            | `File saved.`            |
| `message.txt` beside `package.json` | `Hello, backend class!`  |

`message.txt` appears beside `package.json` because `"message.txt"` is a **relative path**. Node.js resolves it from the folder where you ran the command.

-----SOLUTION: 
writeFileSync("message.txt", "This is our first write to file exercise ever!");
console.log("File saved!");


==========
// B. readFileSync()
Read your first file with `readFileSync()`

// Syntax
// import { readFileSync } from "node:fs";

// const content = readFileSync("filename.txt", "utf8");
// console.log(content);

// - The first argument is the name or path of the existing file.
// - The second argument, `"utf8"`, tells Node.js to return the contents as a string.
// - `content` stores the text returned by `readFileSync()` so you can print it or use it later.


Class Task: Read the message you saved
Write a TypeScript program that reads `message.txt` and displays its contents in the terminal.

1. Create `src/read.ts`.
2. Import `readFileSync` from `"node:fs"` using a named import.
3. Call `readFileSync()` with `"message.txt"` as the first argument and `"utf8"` as the second argument.
4. Store the returned text in a constant called `text`.
5. Use `console.log(text)` to display it.
6. Save your code and run this command from the project root:
   npx tsx src/read.ts

If `message.txt` is missing, run `npx tsx src/write.ts` first to create it.

Expected result
If the file still contains the original message, the terminal displays:
 This is our first write to file exercise ever!

------SOLUTION
import { readFileSync } from "node:fs";


const text = readFileSync("message.txt", "utf8");
console.log(text);


=============
C. appendFileSync()
Add to a file with appendFileSync()
`appendFileSync()` adds content to the end of a file and keeps what’s already there. If the file doesn’t exist, it creates it.

Syntax
import { appendFileSync } from "node:fs";

appendFileSync("file-path", "text to add", "utf8");


// Practice Task — Add a New Line to `message.txt`

// Write a TypeScript script that adds a sentence to the end of `message.txt` while keeping the original text.
// 1. Create the script

// 1. Create a file named `src/append.ts`.
// 2. Import `appendFileSync` directly from Node.js’s built-in `node:fs` module.
// 3. Call `appendFileSync()` with `"message.txt"` as the filename and `"\nThis is a special addition."` as the text to add. The `\n` inserts a line break before the new sentence.
// 4. After the append finishes, use `console.log()` to display `New line added.`

// ---
// 2. Run and check your work

// Run the commands from your project root, the folder containing `package.json`. If you haven’t created `info.txt` yet, run `npx tsx src/write.ts` first.
// npx tsx src/append.ts

-------SOLUTION
import { appendFileSync } from "node:fs";

appendFileSync("message.txt", "\nAnd we excited to begin the introduction to backend course.", "utf8");
console.log("New line added.");




==========
D. mkdirSync()
Create a folder with mkdirSync()
SYNTAX:
import { mkdirSync } from "node:fs";

mkdirSync("folder-name", { recursive: true });
console.log("Folder is ready.");

- `"folder-name"` is the name or path of the folder you want to create. Try `"notes"`.
- `{ recursive: true }` lets you run the code again if the folder already exists. It also creates missing parent folders if you use a path like `"notes/week-1"`.

Save the code as **`src/folder.ts`** and run it from your `backend-mentoring` terminal:
npx tsx src/folder.ts

If you used `"notes"`, look for the **`notes`** folder next to `package.json`.
---------TASK
Practice Task: Create a Folder with `mkdirSync()`

Write a TypeScript script that creates a folder named `notes` in your project directory.

1. Create a file named `src/create-folder.ts`.
2. Import `mkdirSync` from Node.js’s `node:fs` module.
3. Use `mkdirSync()` to create the `notes` folder. Pass `{ recursive: true }` so the script can run again if the folder already exists.
4. Display `The notes folder is ready.` in the terminal.
5. Run `npx tsx src/create-folder.ts` from your project directory. Confirm that the folder appears, then run the command again to check that it still succeeds.



=============
E. readdirSync()
List folder contents with readdirSync()
readdirSync() reads a folder and returns an array of the names of the files and subfolders inside it.
Syntax
import { readdirSync } from "node:fs";

const contents = readdirSync("folder-path");
console.log(contents);

------------TASK
Student Task — List the Contents of a Folder

Write a TypeScript program that displays the names of the files and subfolders in your project root.

1. Create a file named `src/list-items.ts`.
2. Import `readdirSync` directly from Node.js’s built-in `node:fs` module.
3. Call `readdirSync(".")` and store the returned array in a constant named `items`. The dot (`.`) refers to the folder you run the command from.
4. Use `console.log(items)` to display the array in the terminal.

 Run and check your work

From your **project root, the folder containing `package.json`, run:
npx tsx src/list-items.ts

Your output may look like this, depending on what’s in your project folder:
[ 'info.txt', 'notes', 'package.json', 'src' ]

Follow-up — Read the `notes` folder
Change `readdirSync(".")` to `readdirSync("notes")`. Make sure the `notes` folder exists in your project root and is empty. **What will the program print?** Make a prediction, then run the same command again to check your answer.
-------------

In `readdirSync(".")`, the dot `.` means **the current working directory**. That’s the folder your terminal is in when you run the command.

You ran `npx tsx src/list-items.ts` from `backend-mentoring`, so:
-----------------------------------------------------------------------
| Code                   | Folder it reads                                |
|------------------------|------------------------------------------------|
| `readdirSync(".")`     | `backend-mentoring`                            |
| `readdirSync("notes")` | The `notes` folder inside `backend-mentoring`  |
-----------------------------------------------------------------------
You can type `pwd` in your terminal to see the full path that `.` refers to.
---------SOLUTION
import { readdirSync } from "node:fs";

// const items = readdirSync(".");

const items = readdirSync("notes");

console.log(items);




==========
F. existsSync()
Check whether a file exists with existsSync()
existsSync() checks whether a path exists. It returns true if a file or folder exists at that path and false if it doesn’t.

Syntax
import { existsSync } from "node:fs";

const exists = existsSync("file-path");
console.log(exists);

--TASK
Check whether a file exists
Check Whether `message.txt` Exists

Write a TypeScript program that checks whether `message.txt` exists in your project root.

1. Create a file named `src/check-file.ts`.
2. Import `existsSync` directly from Node.js’s built-in `node:fs` module.
3. Use `existsSync("message.txt")` as the condition in an `if...else` statement.
4. If the file exists, print `message.txt exists.`
5. Otherwise, print `message.txt was not found.`

Run and check your work

From your **project root**, the folder containing `package.json`, run:
npx tsx src/check-file.ts

--------SOLUTION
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





=============
G. copyFileSync()
Copy a file with copyFileSync()
copyFileSync() copies the contents of one file to another. The original file stays in place.

Syntax
import { copyFileSync } from "node:fs";

copyFileSync("source-file", "destination-file");

The source is the file you want to copy. The destination is where you want to save the copy.

--TASK
 Copy a File with `copyFileSync()`

Write a TypeScript program that copies `message.txt` to a new file named `message-copy.txt`.

1. Make sure `message.txt` exists in your project root. Add the sentence `I am learning Node.js.` so you have text to compare.
2. Create a file named `src/copy-file.ts`.
3. Import `copyFileSync` directly from Node.js’s built-in `node:fs` module.
4. Use `copyFileSync()` with `"message.txt"` as the source and `"message-copy.txt"` as the destination.
5. After the copy finishes, print `File copied successfully.` in the terminal.

Run and check your work

From your **project root**, the folder containing `package.json`, run:
npx tsx src/copy-file.ts

Check that both files are present. Open `message-copy.txt` and confirm that its contents match `message.txt`.

--------SOLUTION
import { copyFileSync } from "node:fs";

copyFileSync("message.txt", "message-copy.txt");




===========
H. Rename a file with renameSync()
renameSync() changes a file’s name. The file’s contents stay the same.

Syntax
import { renameSync } from "node:fs";

renameSync("old-file-name", "new-file-name");

------------TASK
Student Task — Rename a File with `renameSync()`

Write a TypeScript program that renames `message-copy.txt` to `message-backup.txt`.

1. Make sure `info-copy.txt` from the previous exercise is in your project root.
2. Create a file named `src/rename-file.ts`.
3. Import `renameSync` directly from Node.js’s built-in `node:fs` module.
4. Call `renameSync()` with `"message-copy.txt"` as the current filename and `"message-backup.txt"` as the new filename.
5. After the rename finishes, print `File renamed successfully.` in the terminal.

Run and check your work

From your **project root**, the folder containing `package.json`, run:
npx tsx src/rename-file.ts

Check that `message-backup.txt` appears in place of `message-copy.txt`. Open it and confirm that it still contains the same text.

--------SOLUTION
import { renameSync } from "node:fs";

renameSync("message-copy.txt", "message-backup.txt");




=============
I. Move a file with renameSync()
renameSync() can move a file when the destination path points to a different folder.
Syntax
import { renameSync } from "node:fs";

renameSync("current-file-path", "destination-file-path");


--TASK
Student Task — Move a File with `renameSync()`

Write a TypeScript program that moves `info-backup.txt` from your project root into the `notes` folder.

1. Make sure both `message-backup.txt` and the `notes` folder exist in your project root.
2. Create a file named `src/move-file.ts`.
3. inside it. Check the project root to see where the file used to be.. Import `renameSync` directly from Node.js’s built-in `node:fs` module.
4. Call `renameSync()` with `"message-backup.txt"` as the current path and `"notes/message-backup.txt"` as the destination path.
5. After the move finishes, print `File moved successfully.` in the terminal.

Run and check your work

From your **project root**, the folder containing `package.json`, run:
npx tsx src/move-file.ts

Open the `notes` folder and confirm that `message-backup.txt` is inside it. Check the project root to see where the file used to be.