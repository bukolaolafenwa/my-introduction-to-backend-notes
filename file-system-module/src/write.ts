import { writeFileSync } from "node:fs";

// Syntax
// import { writeFileSync } from "node:fs";

// writeFileSync("filename.txt", "Text to write");
// TASK ONE
// Write a TypeScript program that creates `message.txt` and saves `Hello, backend class!` inside it.

// 1. Create `src/write.ts`.
// 2. Import `writeFileSync` from `"node:fs"` using a named import.
// 3. Call `writeFileSync()` with `"message.txt"` as the first argument and `"Hello, backend class!"` as the second argument.
// 4. After the write, use `console.log()` to display `File saved.`
// 5. Save your code. From the `file-system-module` project root, where `package.json` is located, run:
//    npx tsx src/write.ts
   

// Expected result

// | Where to look                       | What you should see      |
// |-------------------------------------|--------------------------|
// | Terminal                            | `File saved.`            |
// | `message.txt` beside `package.json` | `This is our first write to file exercise ever!  |

// `message.txt` appears beside `package.json` because `"message.txt"` is a relative path. Node.js resolves it from the folder where you ran the command. 

// SOLUTION
writeFileSync("message.txt", "This is our first write to file exercise ever!");
console.log("File saved!");


