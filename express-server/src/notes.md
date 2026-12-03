# Backend Lesson — Third-Party Packages with Express

In the ES modules lesson, you learned how to import `getCourses()` from a file in your project. In the HTTP methods lesson, you imported `createServer()` from Node.js and wrote a handler for `GET /courses`. Today, you’ll install Express, import it into your server file, and rebuild that same route.

By the end of the lesson, you should be able to explain why Express is a third-party package, install a package with npm, and use Express to send a JSON response.



============
## 1. Recap — Where does imported code come from?

| Import | Where the code comes from | What the syntax tells us |
|--------|---------------------------|---------------|
| `import { getCourses } from "./services/course.service.js"` | A file in our project | `./` starts from the current file’s folder. The braces select the named export `getCourses`. |
| `import { createServer } from "node:http"` | A built-in Node.js module | `node:http` comes with Node.js. The braces select the named export `createServer`. |
| `import express from "express"` | A third-party npm package | `"express"` is the package name. The default import is written without braces. |

Which of these requires us to install something new in our project before we can import it?

Expected answer: Express. We wrote `getCourses()` ourselves, and Node.js provides `node:http`. Express is published separately, so we install it as a project dependency.



=============
## 2. Why is Express a third-party package?

A package is a collection of code and related files prepared for use in a project. A third-party package is published separately from the platform you’re using and comes from outside the application you’re building.

Express is a third-party package because it is developed and distributed separately from Node.js. Installing Node.js gives you the `node:http` module. To use Express, you add it to your own project with `npm install express`.

You’ll also hear Express is called a web framework. These two terms describe different aspects of Express:
-------------------------------------------------------
| Term              | What it describes                         |
|-------------------|---------------------------------|
| Package      | How Express is distributed and installed. |
| Web framework | What Express helps you do. It provides tools for organising routes, handling requests, and sending responses. |



========
### Connect this to the HTTP methods lesson

In your `node:http` server, you checked the method and path yourself.
ts
if (method === "GET" && path === "/courses") {
  sendJson(response, 200, courses);
  return;
}


With Express, you register the route using `app.get()`.
ts
app.get("/courses", (request, response) => {
  response.json(courses);
});

Express matches the method and path to a handler. Your handler decides what data to send. The client still sends `GET /courses`.



FIRST AND FOREMOST: WHAT IS API?
# Beginner Backend Lesson — APIs, HTTP, and Postman
Our Course Catalogue page needs to display the available courses. The course data lives on the server. How can the page ask the server for that data?

The page can send a request such as `GET /courses`. Today, they’ll send that request from **Postman** so they can see exactly what goes to the server and what comes back.



===============
## 1. What is an API?

API stands for Application Programming Interface. An API defines how one piece of software can use the features or data another piece of software makes available.

In a web API, a client uses HTTP requests to interact with a server. The API defines which requests the client can make, what it needs to send, and what response it can expect.


### What exactly is the API in our Course Catalogue?
The Course Catalogue API is the set of operations our server makes available for working with courses. Listing courses is one operation. Creating a course is another.

| API operation | What the client sends | Successful response |
|---|---|---|
| `GET /courses` | A request for the list of courses | `200 OK` and the course list |
| `POST /courses` | A JSON body with a title and duration | `201 Created` and the new course |
| `PUT /courses/:id` | A course ID in the URL and both editable fields in the body | `200 OK` and the replaced course |
| `PATCH /courses/:id` | A course ID in the URL and the fields to change | `200 OK` and the updated course |
| `DELETE /courses/:id` | A course ID in the URL | `204 No Content` with an empty response body |

The `:id` is a placeholder. For course `1`, the actual path is `/courses/1`.

Pointing to the code. The `courses` array holds the data. The handler is the code that runs when a matching request arrives. For `GET /courses`, the handler reads the array and sends it back as JSON.



## 2. How do HTTP, the server, and Postman fit together?

| Term         | Meaning in this lesson              |
|--------------|-------------------------------------|
| HTTP         | Hypertext Transfer Protocol. It defines how a client and server exchange requests and responses. HTTP gives us methods such as `GET` and status codes such as `200 OK`. |
| Server       | The running backend program that listens for requests, runs the appropriate handler, and sends a response. |
| Client       | The software that sends the request. In class, Postman is our client. A browser or a React application can also act as a client. |
| API          | The operations our server makes available to clients. In our project, these include `GET /courses` and `POST /courses`. |
| Postman.     | A tool we use to send requests to the API and inspect the responses. It lets us choose the method, enter the URL, and supply a body when the request needs one. |

A simple way to explain the relationship:
 “We build the Course Catalogue API in our backend. We use Postman to act as the client. When we click Send, Postman sends an HTTP request to our server. Our server runs the handler and sends back an HTTP response. Postman displays that response so we can check whether our API works.”



============================
## 6. Major third-party packages for the backend course

Install `express` and `@types/express` for today’s practical. They can install each package when they reach the feature that uses it.
-------------------------------------------------------
| Lesson or feature        | Package       | What we’ll use it for                                 |
|--------------------------|---------------|------|
| HTTP servers and routing | `express` | Build APIs and register request handlers. |
| Environment variables    | `dotenv` | Load values such as `MONGODB_URI` from a `.env` file into `process.env`. |
| MongoDB fundamentals     | `mongodb` | Connect to MongoDB using `MongoClient` and perform CRUD operations directly. |
| Schemas and models       | `mongoose` | Define schemas and models for MongoDB data, such as courses and users. |
| Input validation         | `validator` | Check string values, such as whether an email address has the expected format. |
| Password hashing         | `bcryptjs` | Hash passwords during registration and compare login attempts with stored hashes. |
| JWT authentication       | `jsonwebtoken` | Sign and verify JSON Web Tokens for protected routes. |
| File uploads             | `express-fileupload` | Receive files sent to an Express route, such as a profile picture. |
| Image storage            | `cloudinary` | Upload and manage images in Cloudinary. |
| Sending email            | `nodemailer` | Send messages such as welcome emails or password reset links. |
| Calling another API      | `node-fetch` | Provides `fetch()` as an npm package. For ordinary API calls in your Node.js 26 setup, you can use Node’s built-in `fetch()`. www.npmjs.com


### Installation reference for later lessons
`bash
# Environment variables
npm install dotenv

# MongoDB driver lesson
npm install mongodb

# Mongoose lesson
npm install mongoose

# Input validation
npm install validator
npm install -D @types/validator

# Password hashing and JWTs
npm install bcryptjs jsonwebtoken
npm install -D @types/jsonwebtoken

# File uploads and image storage
npm install express-fileupload cloudinary
npm install -D @types/express-fileupload

# Sending email
npm install nodemailer

- Install **`mongodb`** directly when students write code that imports `MongoClient`. For a project that works with the database through **Mongoose**, installing `mongoose` is sufficient because it uses the MongoDB driver internally. mongoosejs.com
- `bcryptjs` includes TypeScript definitions. `@types/bcrypt` is for the separate `bcrypt` package. www.npmjs.com
- `typescript`, `@types/node`, and `tsx` are also third-party packages you’ve already used. They support your development workflow. **`ts-node`** and **`nodemon`** can be used together in projects configured for that workflow.
=============================



LESSON ONE: INTRODUCTION TO EXPRESS.JS WITH TYPESCRIPT
Introduction to Express.js with TypeScript
Learning objectives

By the end of this lesson, you should be able to:
- Explain what Express.js is.
- Understand the relationship between Node.js and Express.js.
- Install and configure Express in a TypeScript project.
- Create a simple Express server.
- Understand the request and response objects in Express.
- Create basic endpoints and test them using a browser or Postman.

======
1. Introduction to Express.js
1.1 What is Express.js?

Express.js is a lightweight web application framework for Node.js that simplifies the development of web servers, backend applications and APIs.
A framework is a collection of tools and conventions that helps developers build applications more easily.

Express provides methods that help us:
- Create web servers.
- Receive HTTP requests.
- Send HTTP responses.
- Define routes and endpoints.
- Handle different HTTP request methods.
- Process incoming data.
- Implement middleware.
- Build REST APIs.


----
1.2 Relationship between Node.js and Express.js

Express runs on top of Node.js. Node.js provides the environment in which the backend application runs, while Express simplifies the process of building that application.
-------------------------------------------------------
| Node.js                           | Express.js                                             |
|-----------------------------------|----------------|
| A JavaScript runtime environment. | A web application framework. |
| Provides built-in modules such as `http`, `fs` and `path`. | Provides methods for creating servers and handling requests. |
| Can create a server using `http.createServer()`. | Can create a server using `express()` and `app.listen()`. |
| Provides lower-level HTTP functionality. | Simplifies HTTP request and response handling. |
-------------------------------------------------------


----
1.3 Creating a server with Node.js and Express
1.3 Creating a Server with the Node.js HTTP Module
ts
import { createServer } from "node:http";

const server = createServer((request, response) => {
  response.end("Hello World!");
});

server.listen(4000, () => {
  console.log("Server is running at http://localhost:4000");
});


`import { createServer }` is a named import. It brings `createServer` directly into your file, so you can call `createServer(...)` instead of `http.createServer(...)`.

Once the server is running, open http://localhost:4000 in your browser. You should see Hello World!

----

Using Express.js
ts
import express from "express";

const app = express();

app.get("/", (request, response) => {
  response.send("Hello World!");
});

app.listen(4000, () => {
  console.log("Server is running on port 4000");
});
Express provides convenient methods such as `app.get()` and `response.send()` to handle requests and send responses.


2. Installing and configuring Express
We will continue using our existing `express-server` TypeScript project.
Step 1. Open the project
Open `express-server`` in VS Code and make sure the terminal is inside the project folder.

The project should already contain:
express-server/
├── node_modules/
├── src/
├── package.json
├── package-lock.json
└── tsconfig.json

-----
Step 2. Install Express

Run:
npm install express

Express is a third-party package. It will appear under `dependencies` in `package.json`.

-----
Step 3. Install Express type definitions

Because we are using TypeScript, run:
npm install -D @types/express

-------------------------------------------------------
| Package          | Purpose                                           |
|------------------|------------------------------|
| `express`        | Provides the Express framework.                   |
| `@types/express` | Provides TypeScript type definitions for Express. |

-----
## Step 4. Confirm the installation

Run:
npm list --depth=0

Check that both `express` and `@types/express` appear among the installed packages.
You can also open `package.json` and check their respective sections.
Our existing TypeScript configuration can be used for the Express lessons.


=========CREATE EXPRESS SERVER===========
Creating your first Express server
Example 1. Start a simple Express server

QUESTION:
Class Task — Create and Start Your First Express Server

Your task: Write a TypeScript file that creates an Express application, starts it on port `4000`, and prints a message when the server is ready.

1. In your existing TypeScript project, create a file named `express-server.ts` inside the `src` folder.
2. At the top of the file, use a **default import** to import `express` from the `"express"` package.
3. Call `express()` to create an Express application. Store the result in a constant named `app`.
4. Call `app.listen()` to start the server. Pass `4000` as the first argument and an arrow function as the second argument. This function runs when the server starts listening.
5. Inside the arrow function, use `console.log()` to print this exact message:
   Server is running on port 4000

6. From your project root, the folder containing `package.json`, run:
   npx tsx src/express-server.ts

7. Check that the message appears in your terminal. If your earlier `node:http` server is still using port `4000`, stop it with **Ctrl+C** in its terminal before running the Express server.

Your task is complete when the startup message appears and the server stays running.** You’ll add a route that responds to browser requests in the next exercise.


==================s
Sending a response from an Express server
What is a route?
A route defines how a server responds to a request sent to a particular path using a particular HTTP method.

For example:
app.get("/", (request, response) => {
  response.send("Welcome!");
});

This route handles `GET` requests sent to `/`.



--------
Example 2. Create a server that displays a message
QUESTION:

### Question 2 — Create a welcome server with Express

Create a file called `src/welcome-server.ts`. Build an Express server that displays a welcome message when you open `http://localhost:4000` in your browser.

1. Import `express` from the `express` package.
2. Call `express()` and store the application in a variable named `app`.
3. Use `app.get()` to create a `GET` route for `/`. Inside the route handler, use `response.send()` to send the message `Welcome to my Express server!`.
4. Use `app.listen()` to start the server on port `4000`. When the server starts, log `Server is running on http://localhost:4000` in the terminal.
5. Run the file with `npx tsx src/welcome-server.ts`, then open `http://localhost:4000` in your browser.

Expected browser output
Welcome to my Express server!

SOLUTION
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



==============
5. Understanding request and response in Express

Express provides two objects when handling an HTTP request.

| Object      | Purpose                               |
|-------------|---------------------------------------|
| `request`   | Contains information about what the client sent.|
| `response`  | Allows the server to send information back to the client.|


Developers commonly shorten their names to `req` and `res`.
ts
app.get("/", (req, res) => {
  res.send("Hello World!");
});

Both naming styles are valid.



=============
# 6. Creating multiple routes
An Express application can have multiple routes. Each route can respond with different information.

## Example 3. Create a simple school server

QUESTION:
### Question — Build a simple school server with Express

Create a file called `src/school-server.ts`. Build an Express server that displays a different message for each school page.

1. Import `express` from the `express` package.
2. Call `express()` and store the application in a variable named `app`.
3. Use `app.get()` to create the four `GET` routes below. In each route handler, use `res.send()` to send the matching message.

   | Route      | Expected browser output            |
   | -----------| -----------------------------------|
   | `/`        | Welcome to our school.             |
   | `/about`   | We provide quality education.      |
   | `/courses` | We offer HTML, CSS and JavaScript. |
   | `/contact` | Contact us at school@example.com.  |

4. Use `app.listen()` to start the server on port `4000`. When the server starts, log `Server is running on http://localhost:4400` in the terminal.
5. If your previous server is still running on port `4000`, stop it with `Ctrl + C`. Then run:
   npx tsx src/school-server.ts

6. Open `http://localhost:4400` in your browser. Then visit `/about`, `/courses`, and `/contact` on the same server and check that each page displays the expected message.

---------SOLUTION
import express from "express";

const app = express();

// GET ROUTE HANDLERS
app.get("/", (req, res) => {
    res.send("Welcome to our school.");
});

app.get("/about", (req, res) => {
    res.send("We provide quality education.");
});

app.get("/courses", (req, res) => {
    res.send("We offer HTML, CSS and JavaScript.");
});

app.get("/contact", (req, res) => {
    res.send("Contact us at school@example.com.");
});


app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
});

-----------

# 7. Sending JSON responses

Express allows us to send structured data using `res.json()`.

JSON stands for JavaScript Object Notation. It is commonly used to exchange data between frontend and backend applications.

### Class TASK— Return an array of courses with Express

Create a file called `src/courses-server.ts`. Build an Express server that returns a list of courses as JSON when you visit `/courses`.

1. Import `express` from the `express` package.
2. Call `express()` and store the application in a variable named `app`.
3. Below `const app = express()`, create an array called `courses`. Add three objects with the following `id` and `title` values.
   ------------------------- 
   | `id` | `title`        |
   | -----| ---------------|
   | `1`  | `"HTML"`       |
   | `2`  | `"CSS"`        |
   | `3`  | `"JavaScript"` |
   ------------------------- 
4. Use `app.get()` to define a `GET` route for `/courses`. Inside the route handler, use `res.json()` to send the entire `courses` array.
5. Use `app.listen()` to start the server on port `4000`. When the server starts, log `Server is running on port 4000` in the terminal.
6. If your previous server is still running on port `4000`, stop it with `Ctrl + C`. Then run the new server.
   npx tsx src/courses-server.ts

7. Visit http://localhost:4000/courses in your browser and check that the response contains all three courses.

Expected JSON response
[
  { "id": 1, "title": "HTML" },
  { "id": 2, "title": "CSS" },
  { "id": 3, "title": "JavaScript" }
]


=======================================
Sending HTTP status codes in Express

We can specify the status of a response using `res.status()`.
res.status(200).send("Request successful.");

We can also use status codes with JSON responses.
res.status(200).json({
  message: "Request successful."
});

### Common HTTP status codes
-------------------------------------------------------
| Status code               | Meaning                 |
|---------------------------|-------------------------|
| 200 OK                    | The request was successful.                   |
| 201 Created               | A new resource was successfully created.      |
| 204 No Content            | The request succeeded with no response body.  |
| 400 Bad Request           | The request contains invalid or missing information. |
| 401 Unauthorized          | Authentication is required or invalid.        |
| 403 Forbidden             | The client does not have permission.          |
| 404 Not Found             | The requested resource was not found.         |
| 405 Method Not Allowed    | The HTTP method is unsupported for that resource. |
| 409 Conflict              | The request conflicts with the current resource state. |
| 500 Internal Server Error | An unexpected server error occurred.          |
--------------------------------------------------------



=================
### Example 6. Send a successful response

QUESTION:
### Question 6 — Send a `200 OK` response with Express

Create a file called `src/success-server.ts`. Build an Express server that returns a welcome message as JSON with an HTTP status code of `200`.

1. Import `express` from the `express` package.
2. Call `express()` and store the application in a variable named `app`.
3. Use `app.get()` to create a `GET` route for `/`.
4. Inside the route handler, use `res.status(200)` to set the status code. Chain `.json()` to send an object with a `message` property set to `"Welcome to our API!"`.
5. Use `app.listen()` to start the server on port `4000`. When it starts, log `Server is running on http://localhost:4000/` in the terminal.
6. If another server is running on port `4000`, stop it with `Ctrl + C`. Then run:
   npx tsx src/success-server.ts

7. In Postman, select GET, enter `http://localhost:4000/`, and click Send. Confirm that the response status is 200 OK and that the body matches the JSON below.

Expected response body
{
  "message": "Welcome to our API!"
}

SOLUTION:
import express from "express";

const app = express();


app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to our API!"
    });
});

app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
});



=======================================
Configuring Express to receive JSON data

When we begin working with `POST`, `PUT` and `PATCH` requests, clients will send data in the request body.
Express provides built-in middleware that processes JSON request bodies.
----
app.use(express.json());
-----
Add it after creating the Express application and before defining routes that need the body.


========================
# Express.js — Request Body and JSON Middleware

## Learning objectives

By the end of this lesson, students should be able to:

- Explain what a request body is.
- Understand how clients send data to a server.
- Understand the purpose of JSON middleware.
- Access incoming data using `req.body`.
- Use Postman to send JSON data.
- Perform basic validation on incoming data.
- Use request bodies in controller functions.

# 1. What is a request body?

A request body is the data sent by a client to a server as part of an HTTP request.

For example, when a user completes a registration form, the frontend may send the following information to the backend:
{
  "name": "Ada",
  "email": "ada@example.com",
  "course": "Backend Development"
}


This information is contained in the request body.

## When do we use a request body?

| HTTP method | Purpose | Typically uses a request body? |
|-------|---------------------|------------------|
| `GET` | Retrieve data.      | No |
| `POST` | Create new data.   | Yes |
| `PUT` | Replace existing data. | Yes |
| `PATCH` | Partially update existing data. | Yes |
| `DELETE` | Remove existing data. | Usually no |

Common examples of information sent through a request body include:

- Registration details.
- Login details.
- Product information.
- Property details.
- Course registration information.
- Profile updates.


# 2. Understanding JSON
PRIOR KNOWLEDGE OF JSON SUFFICES
JSON stands for JavaScript Object Notation.
When a frontend application or Postman sends JSON data to an Express server, the server needs to process that JSON before accessing its individual properties.


# 3. What is middleware?

Middleware is a function that runs during the processing of an HTTP request.
Middleware can perform tasks such as:

- Processing incoming data.
- Logging requests.
- Validating information.
- Checking authentication.
- Handling errors.

In this lesson, we are focusing on JSON middleware.

# 4. What is JSON middleware?

Express provides built-in middleware called `express.json()`.

It processes incoming JSON request bodies and makes the resulting data available through `req.body`.
app.use(express.json());


### Understanding the syntax
--------------------------------------------------------
| Code              | Meaning                          |
|-------------------|----------------------------------|
| `app`             | Our Express application.         |
| `.use()`          | Registers middleware with the application. |
| `express.json()`  | Processes incoming JSON request bodies.|
| `req.body`        | Contains the processed request body.|

Place the JSON middleware after creating the Express application and before defining routes that need to access the body.

import express from "express";

const app = express();

app.use(express.json());

// Define routes here.

app.listen(4000);


## How JSON middleware works
    Client sends JSON data
                |
    express.json() processes the JSON
                |
    Data becomes available in req.body
                |
    Route handler processes the data
                |
        Server sends a response


No additional package installation is required for `express.json()`. It comes with Express.



================
CLASS TASK: 
## Question. Receive and display student data with `POST /students`

Create an Express server that accepts student data sent from Postman. The server should display the data in your terminal and send a confirmation message back to Postman.

### Part 1. Write the server code

1. Inside your project’s `src` folder, create a file named `request-body.ts`.
2. At the top of the file, import `express` from the `"express"` package.
3. Call `express()` and store the result in a constant named `app`.
4. Below that line, add `app.use(express.json())`. Place it above your route so Express can read the incoming JSON and make it available as `req.body`.
5. Use `app.post()` to create a route for `/students`. Give `app.post()` two arguments:
   - The route path, `"/students"`.
   - An arrow function with two parameters, `req` and `res`.
6. Inside the arrow function, write two statements:
   - Use `console.log(req.body)` to display the data sent by Postman in your terminal.
   - Use `res.send()` to send the exact message `Student data received.` back to Postman.
7. After the route, use `app.listen()` to start the server on port `4000`. Inside its callback, use `console.log()` to display `Server is running on port 4000`.

### Part 2. Start the server

1. Open your terminal in the project folder that contains `package.json`.
2. Run this command:
   npx tsx src/request-body.ts


3. Check that the terminal displays `Server is running on port 4000`. Keep the server running while you test it.

### Part 3. Send student data from Postman

1. Open a new HTTP request in Postman.
2. Change the request method from **GET** to **POST**.
3. Enter `http://localhost:4000/students` in the URL field.
4. Click **Body**, choose **raw**, and select **JSON** from the format dropdown.
5. Paste this data into the request body:
json
   {
     "name": "Ada",
     "course": "Backend Development"
   }

6. Click Send.

### Part 4. Check your result

| Where to look | What you should see |
| --- | --- |
| Terminal where the server is running | A student object containing `name: 'Ada'` and `course: 'Backend Development'` |
| Postman response status | `200 OK` |
| Postman response body | `Student data received.` |
=============
import express from "express";


const app = express();

app.use(express.json());

// ADD HANDLERS HERE
app.post("/students", (req, res) => {
    console.log(req.body);
    res.send("Student data received.");
});


app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
}); 



===========================
3 DECEMBER 2026
Accessing individual properties in the request body
We can access individual properties inside `req.body` using dot notation.

## Example. Retrieve a student's name and course

QUESTION:
## Student Task — Read Student Details from a POST Request

Create an Express server that receives a student’s name and course from Postman and returns a sentence using those values.

### Part 1 — Create the Express server
1. In your existing Express project, create a file called `src/student-details.ts`.
2. Import `express` and call `express()` to create an app called `app`.
3. Add `app.use(express.json())` **above your route** so Express can read the JSON request body.
4. Create a **`POST /students`** route using `app.post()`. Give the route handler two parameters, `req` and `res`.
5. Inside the route handler, read `req.body.name` into a variable called `name` and `req.body.course` into a variable called `course`.
6. Use `res.send()` and a template literal to return a plain-text sentence in the format `<name> is studying <course>.` Include the full stop.
7. Start the server on **port `4000`**. When it starts, display `Server is running on port 4000` in the terminal.

==============

### Part 2 — Run and test your server
1. Open the terminal in your project folder and run:
   npx tsx src/student-details.ts

2. In Postman, create a new request and select **POST**.
3. Enter `http://localhost:4000/students` as the request URL.
4. Open the **Body** tab, select **raw**, and choose **JSON** from the dropdown.
5. Enter this request body and click Send:
   {
     "name": "David",
     "course": "JavaScript"
   }
   

6. Confirm that Postman shows **`200 OK`** and the response body displays:
   David is studying JavaScript.

7. Change the name to `Ada` and the course to `TypeScript` **in Postman**, then send the request again. The same route should return `Ada is studying TypeScript.` without any changes to your server code.

SOLUTION:
import express from "express";


const app = express();


app.use(express.json());


// post route handler
app.post("/students", (req, res) => {
    // OPTION ONE: DOT NOTATION
    // const name = req.body.name;
    // const course = req.body.course;

    // OPTION TWO: USING OBJECT DESTRUCTURING
    const { name, course } = req.body;
    res.send(`${name} is studying ${course}`)
});

app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});



===============
 Returning request body data as JSON

## Example 3. Receive and return a student object
QUESTION:
## Student Task — Receive Student Data and Return It as JSON

Create an Express server that receives a student’s `name` and `course` from Postman and sends both values back in a JSON response.

### Part 1 — Create the Express server
1. In your existing Express project, create a file called `src/student-json.ts`.
2. Import `express` and call `express()` to create an app called `app`.
3. Add `app.use(express.json())` above your routes so Express can read the incoming JSON request body.
4. Create a `POST /students` route using `app.post()`. Give the route handler two parameters, `req` and `res`.
5. Inside the route handler, use **object destructuring** to retrieve `name` and `course` from `req.body`.
6. Use `res.status(200).json()` to return an object with three properties:
   - `message` with the value `"Student data received"`
   - `name` with the value retrieved from the request body
   - `course` with the value retrieved from the request body
7. Start the server on port `4000` and display `Server is running on port 4000` in the terminal.



### Part 2 — Test your route in Postman
1. If your previous server is still running on port `4000`, stop it with `Ctrl+C` in its terminal. Then run:
   npx tsx src/student-json.ts

2. In Postman, send a **POST** request to `http://localhost:4000/students`.
3. Select **Body → raw → JSON** and enter:
   {
     "name": "Ada",
     "course": "Node.js"
   }

4. Click Send. Confirm that the status is **`200 OK`** and the response body contains:
   {
     "message": "Student data received",
     "name": "Ada",
     "course": "Node.js"
   }

5. Change only the `course` value in Postman to `"Express"` and send the request again. Confirm that the response shows `"course": "Express"`.

Check your understanding:** Which line reads the incoming JSON, and which line sends the JSON response?
SOLUTION:
import express from "express";

const app = express();


app.use(express.json());


// post route handler
app.post("/students", (req, res) => {
    const { name, course } = req.body;
    res.status(200).json({
        message: "Student data received",
        name,
        course
    })
});

app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});



==================
Validating request body data
Validation is the process of checking whether incoming data meets the application's requirements before processing it.

For example, if a student registration requires a name and an email address, the server should check that both values have been supplied.


## Student Task — Check for Missing Registration Details

Create an Express route that receives a `name` and an `email` from Postman. If either field is missing, return an error. If both fields are provided, return the registration details as JSON.

### Part 1 — Build the route

1. In your Express project, create `src/registration-validation.ts`.
2. Import `express`, create an app called `app`, and add `app.use(express.json())` before your routes.
3. Create a `POST /register` route with `req` and `res` as the handler parameters.
4. Inside the handler, use object destructuring to retrieve `name` and `email` from `req.body ?? {}`. The empty object is a fallback when the request body is missing.
5. Use `if (!name || !email)` to check whether either value is missing or empty. Inside the `if` block, send `400 Bad Request` with the message `"Name and email are required."` in a JSON object. Add `return;` immediately after sending the error response.
6. After the `if` block, send **`200 OK`** with a JSON object containing the message `"Registration details received."` and the `name` and `email` from the request.
7. Start the server on port `4000` and log `Server is running on port 4000`.



### Part 2 — Test the route in Postman
If another server is running on port `4000`, stop it with `Ctrl+C`. Then run:
npx tsx src/registration-validation.ts


In Postman, select **POST**, enter `http://localhost:4000/register`, and choose **Body → raw → JSON**.

Test 1 — Send both fields
{
  "name": "Ada",
  "email": "ada@example.com"
}


Confirm that you receive **`200 OK`** and this response:
{
  "message": "Registration details received.",
  "name": "Ada",
  "email": "ada@example.com"
}


Test 2 — Omit the email
{
  "name": "Ada"
}


Confirm that you receive **`400 Bad Request`** and this response:
{
  "message": "Name and email are required."
}


Check your understanding
1. Why does the validation use `||` between `!name` and `!email`?
2. If you remove `return;`, which response will the handler try to send after the `400 Bad Request` response?