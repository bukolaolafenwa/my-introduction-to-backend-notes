import { createServer } from "node:http";

const server = createServer((request, response) => {
    response.end("Hello from my first server!");
});

server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
    
});


// Create a server and explain its response
// TASK:
// Student Task — Create an HTTP Server and Define Its Response
// Write a TypeScript program that creates an HTTP server and defines the message it will send when it receives a request.
// 1. Create a file named `src/server.ts`.
// 2. Import `createServer` from Node.js’s built-in `node:http` module.
// 3. Call `createServer()` and store the result in a constant named `server`.
// 4. Pass a function with two parameters, `request` and `response`, to `createServer()`. Node.js supplies both parameters when a request arrives.
// 5. Inside the function, call `response.end()` to send the message `Hello from my first server`.
// Quick check. Which line sends the message and finishes the response?


// - createServer() creates the HTTP server.
// - request contains information about what the browser asked for. This example sends the same message for every request.
// - response.end() sends Hello from my first server! to the browser and finishes the response.
// This step creates the server. In Step 2, add server.listen() to start accepting requests on a port.


// Step 2. Start the server on port 3000
// // Next step. Add `server.listen()` before testing the server in your browser.
// Student Activity — Start the HTTP Server

// You have already created a Node.js HTTP server and stored it in a variable named `server`. How would you start the server on port **3000** and display a confirmation message once it is ready to receive requests?

// 1. Call the `listen()` method on `server`.
// 2. Pass `3000` as the first argument to set the port.
// 3. Pass an arrow function as the second argument. This callback should run once the server starts listening.
// 4. Inside the callback, use `console.log()` to display the exact message below.

// Expected terminal output
// Server is running at http://localhost:3000

