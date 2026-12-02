import { createServer } from "node:http";

const server = createServer((request, response) => {
    response.end("This is my second server.")
});

server.listen(3200, () => {
    console.log("Open http://localhost:3200");
    
});


// Task 2 — Create a Second HTTP Server

// Write a TypeScript program that starts a second HTTP server on port `3200`. When you open it in your browser, it should display `This is my second server.`

// 1. Create a file named `src/second-server.ts`.
// 2. Import `createServer` directly from Node.js’s built-in `node:http` module.
// 3. Call `createServer()` and store the result in a constant named `server`. Pass it a function with two parameters, `request` and `response`.
// 4. Inside that function, use `response.end()` to send `This is my second server.` to the browser.
// 5. Call `server.listen()` with `3001` as the port and `"localhost"` as the host. In the callback, print `Open http://localhost:3200` in the terminal.

// Run and check your work

