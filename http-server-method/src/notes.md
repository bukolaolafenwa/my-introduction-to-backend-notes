Write and read a JSON file
JSON stands for JavaScript Object Notation.
It is a text format for storing and sharing structured data. 
--------------------------------------------------------
| Step | Method             | What it does            |
|------|--------------------|-------------------------|
| 1    | `JSON.stringify()` | Converts a JavaScript object into JSON text.          |
| 2    | `writeFileSync()`  | Saves the JSON text to a file. |
| 3    | `readFileSync()`   | Reads the file as text when you pass `"utf8"`. |
| 4    | `JSON.parse()`     | Converts the JSON text back into a JavaScript object.|
--------------------------------------------------------


HTTP MODULE (http), PORTS, AND YOUR FIRST SERVER

When you open a web address, your browser sends a request. A server receives that request and sends back a response. We’ll write a server that sends back one sentence.

First, let's read this address as a class:
http://localhost:3000

Part	              Meaning
http://	      The browser uses HTTP to communicate with the server.
localhost	  The browser connects to a server on this same computer.
3000	      The port number tells the computer which listening program should receive the request.

You choose a port by giving server.listen() a number. Every student can use 3000 on their own computer. On the same computer, stop the first server before starting another one on that same address and port.


INSTALL THIS:
npm pkg set "scripts.dev=tsx watch src/server.ts" "scripts.build=tsc" "scripts.start=node dist/server.js"

| Command         | What it does                                         | When to use it |
|-----------------|------------------------------------------------------|----------------|
| `npm run dev`  | Runs `src/server.ts` with `tsx` and restarts the server when you save changes. | While writing and testing your server. |
| `npm run build`| Runs `tsc` to check your TypeScript and compile it. With your setup, `src/server.ts` becomes `dist/server.js`. | When you want to create or refresh the JavaScript build. |
| `npm start`    | Runs the compiled `dist/server.js` with Node.js. | After a successful build, when you want to test the compiled server. |


WHAT IS A PORT?
A port is a number the computer uses to direct a network request to the right program. When you start a Node.js server, you choose a port for it to listen on. Listening means the server is running and waiting for requests.
LET'S LOOK AT THIS ADDRESS:
http://localhost:3000

Part	    What it tells the browser
http://	    Use HTTP to send the request.
localhost	Send the request to this same computer.
3000	    Send the request to the program listening on port 3000.


Port Numbers — What Students Should Know
A port number helps your computer direct a request to the right server. In `http://localhost:3000`, `localhost` means this computer, and `3000` tells the browser which port to connect to.
ts
server.listen(3001, () => {
  console.log("Open http://localhost:3000");
});

======
Range and limits
Port numbers are whole numbers from 0 to 65,535.
--------------------------------------------------------
| Range           | What students should know                                                       |
|-----------------|-----------------------------------|
| `0`             | In `server.listen(0)`, Node.js asks the operating system to choose an available port. |
| `1–1023`.       | Commonly used by system services. For example, `80` is the default for HTTP and `443` is the default for HTTPS. Some systems require extra permissions to listen on these ports. |
| `1024–49151`    | Includes common development ports such as `3000`, `3001`, `4000`, and `8080`. Use any suitable port that’s available. |
| `49152–65535`   | The dynamic or private range. Operating systems often use ports in this range temporarily for network connections. |


What matters for your two-server exercise
- Two servers can run at the same time on different ports. Your first server can listen on `3000` while your second listens on `3200`.
- If both try to use the same address and port, the second server usually fails with `EADDRINUSE`. Stop the first server with Ctrl+C or give the second server a different port.


TASKS: 

// Create a server and explain its response
// TASK 1:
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


========
// Task 2 — Create a Second HTTP Server

// Write a TypeScript program that starts a second HTTP server on port `3200`. When you open it in your browser, it should display `This is my second server.`

// 1. Create a file named `src/second-server.ts`.
// 2. Import `createServer` directly from Node.js’s built-in `node:http` module.
// 3. Call `createServer()` and store the result in a constant named `server`. Pass it a function with two parameters, `request` and `response`.
// 4. Inside that function, use `response.end()` to send `This is my second server.` to the browser.
// 5. Call `server.listen()` with `3001` as the port and `"localhost"` as the host. In the callback, print `Open http://localhost:3200` in the terminal.
// Run and check your work



========HTTP METHODS AND REQUEST HANDLERS======
We need to understand HTTP methods before writing handlers.

1. What is an HTTP request?
When a browser or Postman asks a server for something, it sends an HTTP request. The server replies with an HTTP response.

Let's start with this example:
REQUEST
GET /courses

- `GET` is the method. It tells the server what action the client is requesting.
- `/courses` is the path. It tells the server which resource the request is about.
- A resource is something the API gives clients access to. A resource can be one item or a collection of items. 
Here, `/courses` represents the course collection, and `/courses/1` refers to an individual course. 
IN OTHER WORDS, in our API, /courses identifies the whole collection, and /courses/1 identifies one course within that collection.”

Some requests also carry a body. For example, when a client asks to create a course, the body can contain the course title and duration.

----

The response
The server replies with a status code and, in this example, a body.
Status: 200 OK
Body:
[
  { "id": 1, "title": "HTML Basics", "duration": "2 weeks" },
  { "id": 2, "title": "CSS Basics", "duration": "3 weeks" }
]

200 OK tells Postman the request succeeded. The JSON array is the response body because the server sends it back.



=
2. Introducing the five methods 

| Method    | What the client wants to do | Course catalogue example                                 |
|-----------|-------------------------|--------------|
| `GET`.    | Read data                 | Show me the list of courses. |
| `POST`    | Submit data, often to create something | Add a new course to the catalogue. |
| `PUT`     | Replace the data at a specific resource | Replace the title and duration of course `1`. |
| `PATCH`   | Change part of a resource | Change only the duration of course `1`. |
| `DELETE`  | Remove a resource         | Remove course `1` from the catalogue. |

========
Postman Setup — Create an Account, Install the App, and Send Your First Request

Postman is an app for sending requests to an API and inspecting the responses. You’ll use it to send `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` requests to your Node.js server. Once you save a request, you can reuse it when you rebuild the server with Express.

--------
1. Create a free Postman account

1. Open the [Postman web app] https://go.postman.co/.
2. Choose Sign Up and follow the prompts to create an account.
3. If Postman asks you to verify your email, open the verification message and follow the instructions.
4. Finish signing in. You can use the same account in the desktop app. https://learning.postman.com/docs/getting-started/installation/account/sign-up-for-postman/

--------
2. Download and install the desktop app
Go to the official Postman download page: https://www.postman.com/downloads/ and select Postman desktop app. 

For students on Windows: Choose the Windows download, open the `.exe` file, and follow the installation prompts. Then open Postman and sign in.
==========


=============HTTP STATUS CODES==============
HTTP Status Codes — What They Mean and When to Use Them

An HTTP status code is a three-digit number the server sends in its response. It tells the client what happened to the request. In Postman, read the status code for the outcome, then read the response body for the data or error details.

## 1. The five status code families

| Family | Meaning           | Example          |
|--------|-------------------|------------------|
| `1xx` | An informational response while the request is still in progress | `100 Continue` |
| `2xx` | The request succeeded | `200 OK` |
| `3xx` | The client may need to follow a redirect or reuse a cached response | `301 Moved Permanently`, `304 Not Modified` |
| `4xx` | The request, credentials, permissions, or target resource prevented the operation | `400 Bad Request`, `404 Not Found` |
| `5xx` | The server or a service it depends on couldn’t complete the request | `500 Internal Server Error` |


----------
| Situation                                     | Status code       |
|-----------------------------------------------|-------------------|
| Successfully retrieve documents.              | 200 OK            |
| Successfully update a document.               | 200 OK            |
| Successfully create a document.               | 201 Created       |
| Successfully delete without returning a body. | 204 No Content    |
| Invalid ObjectId format.                      | 400 Bad Request   |
| Missing required fields or invalid data.      | 400 Bad Request   |
| Document does not exist.                      | 404 Not Found     |
| Duplicate value conflicts with a unique index.| 409 Conflict.     |
| Unexpected database operation failure. | 500 Internal Server Error |
----------

TASK TO EXPERIMENT HTTP METHODS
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
// --------------------------------------------------------
// | Where to look                    | Expected output                    |
// |----------------------------------|----------------|
// | Server terminal | `Method: GET` and `URL: /courses` on separate lines |
// | Browser or Postman response body | `The server received GET /courses` |
// --------------------------------------------------------
// Then use Postman to send a `POST` request to the same URL with an empty body. What changes in the terminal output and in the response body?



==========REQUEST HANDLERS==========
Writing a handler for each HTTP method:

Routes and Handlers
A route is a method and path the application handles, such as `GET /courses`. A request handler is the code that runs when the server receives a request for that route.

Our `node:http` server receives requests in one callback. Inside it, we’ll write conditions to decide which code should run. A request for `GET /courses` will return the list. A request for `POST /courses` will read the submitted data and add a course.

6. Build the first handler — `GET /courses`
// Class Activity — Write Your First HTTP Handler

// In `http-methods.ts`, your server displayed the method and URL of every request. In this activity, you’ll create a new server that checks **both the HTTP method and the path** before deciding what to send back.

// Part 1 — Create the file and course data

// 1. Create a file called `http-methods.ts` inside your `src` folder.
// 2. Import `createServer` from `node:http`. Also import `ServerResponse`. You’ll use it to describe the `response` parameter in your helper function.
// 3. Define a type called `Course` with three properties.

//    | Property   | Type     |
//    |------------|----------|
//    | `id`.      | `number` |
//    | `title`    | `string` |
//    | `duration` | `string` |

// 4. Create a constant called `courses` and give it the type `Course[]`. Add these two course objects. Each row represents one object.

//    | `id` | `title`         | `duration`  |
//    |------|-----------------|-------------|
//    | `1`  | `"HTML Basics"` | `"2 weeks"` |
//    | `2`  | `"CSS Basics"`  | `"3 weeks"` |


//  Part 2 — Write the `sendJson()` helper

// 5. Below the course array, define a function called `sendJson()` with these parameters in this order.

//    | Parameter    | Type             | What it receives                            |
//    |--------------|------------------|----------|
//    | `response`   | `ServerResponse` | The response object for the current request |
//    | `statusCode` | `number`         | The HTTP status code to send |
//    | `data`       | `unknown`        | The value to convert to JSON, such as the course array or an error object |

// 6. Inside `sendJson()`, do these three things in order.

//    - Assign `statusCode` to `response.statusCode`.
//    - Call `response.setHeader()` with `"Content-Type"` as the first argument and `"application/json"` as the second.
//    - Convert `data` to JSON text with `JSON.stringify(data)`. Pass that text to `response.end()` to send it to the client.

// Part 3 — Create the server and handle `GET /courses`

// 7. Call `createServer()` and store the result in a constant called `server`. Give `createServer()` a callback with two parameters named `request` and `response`.
// 8. Inside that callback, store `request.method` in a constant called `method`.
// 9. Create a constant called `path`. Use `request.url?.split("?")[0] ?? ""` to keep the part of the URL before `?`. For example, `/courses?source=postman` gives you the path `/courses`. The `?? ""` supplies an empty string if `request.url` is undefined.

// CREATE THE GET HANDLER
// 10. Write an `if` statement that checks both `method === "GET"` and `path === "/courses"`. Join the checks with `&&`.
// 11. Inside the `if` block, call `sendJson()` with `response`, `200`, and `courses`, in that order. On the next line, write `return` to exit the callback after sending the response.
// 12. Still inside the callback, but **below and outside** the `if` block, call `sendJson()` with `response`, `404`, and `{ message: "Route not found." }`. This is the fallback for requests that fail the `if` check.



// Part 4 — Start the server and test in Postman
// 13. Below `createServer()`, call `server.listen()` on port `4100`. Inside its callback, log `Server running at http://localhost:4100`.
// 14. If your previous demo server is still running, go to its terminal and press **Ctrl+C**. From your project folder, start the new server.
//     npx tsx src/http-methods.ts

// 15. In Postman, select **GET** from the method dropdown, enter the first URL, and click **Send**. Check the **status** and **response body**. Repeat for the other URLs.

//|Method|URL|Expected status|Expected response body|
//     |-------|---|---|---|
//     | `GET` | `http://localhost:4100/courses` | `200 OK` | A JSON array containing HTML Basics and CSS Basics |
//     | `GET` | `http://localhost:4100/courses?source=postman` | `200 OK` | The same JSON array |
//     | `GET` | `http://localhost:4100/unknown` | `404 Not Found` | `{"message":"Route not found."}` |

// Classroom question — Predict what happens with `POST /courses`

// In Postman, enter `http://localhost:4100/courses` and change the method dropdown from GET to POST. Leave the request body empty. Before clicking Send, write down your answers.

// 1. What value will `method` contain? What value will `path` contain?
// 2. Will `method === "GET"` be `true` or `false`? Will `path === "/courses"` be `true` or `false`?
// 3. What will the full condition evaluate to when the two checks are joined with `&&`?
// 4. Which `sendJson()` call will run? What HTTP status code and JSON body do you expect?

// Click Send and compare the result in Postman with your prediction.

For example, when you send `GET /courses` (The task will be done next), `200 OK` tells you the request succeeded. The JSON array in the response body contains the courses. If the catalogue is empty, `200 OK` with `[]` is still a successful response.
NOTE: 
A method can return different status codes depending on the outcome. `DELETE /courses/1` can return `204` when the course is removed or `404` when the course doesn’t exist, as in your class API.


OTHER QUESTIONS FOR POST, PUT, PATCH AND DELETE ARE IN THE OTHER HTTP METHODS FILE.