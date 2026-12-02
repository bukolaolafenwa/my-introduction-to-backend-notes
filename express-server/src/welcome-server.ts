import express from "express";

const app = express();
// GET ROUTER HANDLER
app.get("/", (request, response) => {
    response.send("Welcome to my Express server!")
});

app.listen(4400, () => {
console.log("Server is running on http://localhost:4400");

});


// ---------------------------------------------------------
// | Code               | Meaning                |
// |--------------------|------------------------|
// | `app`              | The Express application.|
// | `.get()`           | Handles HTTP GET requests. |
// | `"/"`              | The root path of the application. |
// | `request`          | Contains information about the incoming request.|
// | `response`         | Allows the server to send a reply.|
// | `response.send()`  | Sends content to the client.                     |
// -------------------------------------------------------


// Question 2 — Create a welcome server with Express

// Create a file called `src/welcome-server.ts`. Build an Express server that displays a welcome message when you open `http://localhost:4400` in your browser.

// 1. Import `express` from the `express` package.
// 2. Call `express()` and store the application in a variable named `app`.
// 3. Use `app.get()` to create a `GET` route for `/`. Inside the route handler, use `response.send()` to send the message `Welcome to my Express server!`.
// 4. Use `app.listen()` to start the server on port `4400`. When the server starts, log `Server is running on http://localhost:4400` in the terminal.
// 5. Run the file with `npx tsx src/welcome-server.ts`, then open `http://localhost:4400` in your browser.

// Expected browser output
// Welcome to my Express server!

