import { createServer } from "node:http";

const server = createServer((request, response) => {
    const method = request.method;
    const url = request.url;
    console.log(method);
    console.log(url);
    response.end(`The server received ${method} ${url}`);
    
});

server.listen(4000, () => {
    console.log("Server running at http://localhost:4000");
    
});




// QUESTION 1; 
// Class Activity — Build a Server That Displays the HTTP Method and URL

// Create a TypeScript file called `http-methods-demo.ts`. Build a simple Node.js server that tells you which HTTP method and URL it received.

// 1. Import `createServer` from the built-in `node:http` module.
// 2. Create a server with a callback that receives `request` and `response`.
// 3. Read the HTTP method from `request.method` and the requested URL from `request.url`. Store them in variables called `method` and `url`.
// 4. Log the method and URL on separate lines in the server terminal.
// 5. Use `response.end()` and a template literal to send a message containing the method and URL to the client.
// 6. Start the server on port `4000` and print `Server running at http://localhost:4000` when it starts.

// Test your server. Send a `GET` request to `http://localhost:4000/courses` in your browser or Postman.
// ----------------------------------------------------
// | Where to look               | Expected output|
// |----------------------------------|-----------|
// | Server terminal | `Method: GET` and `URL: /courses` on separate lines |
// | Browser or Postman response body | `The server received GET /courses` |
// ----------------------------------------------------
// Then use Postman to send a `POST` request to the same URL with an empty body. What changes in the terminal output and in the response body?