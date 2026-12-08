ROUTING AND CONTROLLERS
Yes. Routing and controllers are closely related concepts in Express.js. Introduce routing first, then show students how to move the request-handling logic into separate controller files.

This will prepare them for building well-organised and scalable backend applications.

Express.js — Routing and Controllers
 1. What is routing?
Routing is the process of determining how a server responds to a client's request based on the HTTP method and URL path.

For example:
app.get("/students", (req, res) => {
  res.send("Here are all the students.");
});

| Component          | Meaning                          |
|--------------------|----------------------------------|
| `app`              | The Express application.         |
| `get()`.           | The HTTP request method.         |
| `/students`        | The route path.                  |
| `(req, res) => {}` | The route handler function.      |
| `res.send()`       | Sends a response to the client.  |

A route handler is a function that executes when a matching request arrives.



========================
2. What is a controller?

A controller is a function responsible for handling an incoming request, performing or coordinating the required operation, and sending a response to the client.

Consider this example:
ts
app.get("/students", (req, res) => {
  res.send("Here are all the students.");
});


The function inside `app.get()` handles the request. We can move that function into a separate controller file as our application grows.


3. Difference between routes and controllers
-------------------------------------------------
| Routes                 | Controllers  |
|------------------------|-------------------|
| Define the HTTP method and URL path. | Contain the functions that handle requests.    |
| Determine where a request should go. | Determine how the request should be processed. |
| Connect requests to controller functions. | Send responses to clients.                |
| Example: `GET /students`             | Example: `getStudents()`                       |
-------------------------------------------------


4. How routes and controllers work together
A route tells Express which function to call when a request matches an HTTP method and a URL path. A controller is the function that handles that request. It can read the request body, validate the data, and send a response.




--------------------------
Understanding controllers in a single file

Before introducing separate folders, let us practice creating a controller function in the same file as the server.

----------------------
## Student exercise. Create a controller for `GET /students`

Create an Express server that uses a named controller called `getStudents` to respond to a `GET` request at `/students`.

### Part 1. Write the server code

1. Inside your project’s `src` folder, create `controller-example.ts`.
2. At the top of the file, import `express` and the `Request` and `Response` types from `"express"`. 
3. Call `express()` and store the result in a constant named `app`.
4. Below `app`, declare a constant named `getStudents` and assign an arrow function to it.
   - Give the function two parameters. Name the first parameter `req` and give it the `Request` type. Name the second parameter `res` and give it the `Response` type.
   - Inside the function, use `res.send()` to send the exact message `Here are all the students.`
5. Below the controller, register the route using `app.get()`. Pass `"/students"` as the first argument and `getStudents` as the second argument.
6. At the bottom of the file, use `app.listen()` to start the server on port `4000`. Inside its callback, log `Server is running on port 4000`.

### Part 2. Run and test the server

1. Open a terminal in the project folder containing `package.json`. If a previous server is still using port `4000`, stop it with **Ctrl+C** in its terminal.
2. Run the file and keep the server running.
   npx tsx src/controller-example.ts
  

3. In Postman, open a new HTTP request and select **GET**.
4. Enter `http://localhost:4900/students`. Leave the request body empty and click Send.

| Where to look           | Expected result                  |
| ------------------------|----------------------------------|
| Terminal                | `Server is running on port 4000` |
| Postman response status | `200 OK`                         |
| Postman response body   | `Here are all the students.`     |

SOLUTION:
import express, { Request, Response} from "express";


const app = express();

// controller
const getStudents = (req: Request, res: Response) => {
    res.send("Here are all the students.")
};

// route
app.get("/students", getStudents);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});

-----------------
## Explanation

A controller is a function that handles a request for a route. In this example, `getStudents` is the controller that sends `Here are all the students.` when someone makes a `GET` request to `/students`.


==================
## Practice Task 1 — Create a course controller using `Request` and `Response`

// Build an Express server that uses a controller named `getCourses` to send the text `HTML, CSS and JavaScript` in response to `GET /courses`.

// ### Part 1 — Write the server code

// 1. Inside your project’s `src` folder, create a file named `course-controller-example.ts`.
// 2. At the top of the file, import `express` and the `Request` and `Response` types from the `"express"` package in one statement.
//    import express, { type Request, type Response } from "express";

// 3. Call `express()` and store the result in a constant named `app`.
// 4. Below that line, declare a constant named `getCourses` and assign an arrow function to it.
//    - Give the function two parameters in this order, `req: Request` and `res: Response`.
//    - Inside the function, use `res.send()` to send the exact text `HTML, CSS and JavaScript`.
// 5. Below the controller, register the route using `app.get()`. Pass `"/courses"` as the first argument and `getCourses` as the second argument. Pass `getCourses` without parentheses so Express can call it when a matching request arrives.
// 6. At the bottom of the file, use `app.listen()` to start the server on port `4000`. Inside its callback, use `console.log()` to display `Server is running on port 4000`.

// ### Part 2 — Run and test the server

// 1. Open your terminal in the project folder that contains `package.json`. If a previous server is still running on port `4000`, press **Ctrl+C** in its terminal to stop it.
// 2. Run the following command and leave the server running.
//    npx tsx src/course-controller-example.ts

// 3. Open `http://localhost:4000/courses` in your browser. This sends a `GET` request to your server.
// 4. Check that the browser displays `HTML, CSS and JavaScript` and the terminal displays `Server is running on port 4000`.

SOLUTION:
import express, { Request, Response } from "express";


const app = express();


const getCourse = (req: Request, res: Response) => {
    res.send("HTML, CSS and JavaScript")
};

app.use("/courses", getCourse);

app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});



---------------------------
CREATING MULTIPLE CONTROLLERS

# 6. Level 2 — Creating multiple controllers

An Express application can have several controller functions responsible for different operations.

## Example 2. School controllers

QUESTION:
 School Controllers Using `Request` and `Response`

Create an Express server with three `GET` routes. Define each controller as a named arrow function and explicitly type its `req` and `res` parameters using Express’s `Request` and `Response` types.

### Part 1 — Set up the Express app

1. Inside your project’s `src` folder, create `school-controllers.ts`.
2. Import `express` and include `Request` and `Response` as type imports:
   import express, { Request, type Response } from "express";

3. Call `express()` and store the result in a constant named `app`.

### Part 2 — Create and connect the controllers

1. Below `app`, declare three constants named `getHome`, `getAbout`, and `getCourses`. Assign a separate arrow function to each constant.
2. Give each arrow function two parameters in this order: `req: Request` and `res: Response`. `Request` types the incoming request, and `Response` types the object you use to send the response.
3. Inside each controller, use `res.send()` to send the exact message in the table.
   --------------------------------------------------------------------
   | Route path | Controller   | Exact response                       |
   | -----------| --- ---------| -------------------------------------|
   | `/`        | `getHome`    | `Welcome to our school.`             |
   | `/about`   | `getAbout`   | `We provide quality education.`      |
   | `/courses` | `getCourses` | `We offer HTML, CSS and JavaScript.` |
   --------------------------------------------------------------------
4. Below the controllers, write three `app.get()` calls. Pass the route path as the first argument and the matching controller as the second argument. Pass the controller name **without parentheses** so Express can call it when a request arrives.

### Part 3 — Start and test the server

1. At the bottom of the file, use `app.listen()` to start the server on port `4000`. Inside its callback, log `Server is running on port 4000`.
2. Open your terminal in the project folder containing `package.json`. If a previous server is using port `4000`, stop it with `Ctrl+C` in its terminal.
3. Run the following command and keep the server running:
   npx tsx src/school-controllers.ts

4. Visit each URL in your browser and confirm that it displays the exact message from the table.

   - `http://localhost:4000/`
   - `http://localhost:4000/about`
   - `http://localhost:4000/courses`

SOLUTION:
import express, { Request, Response } from "express";


const app = express();

const getHome = (req: Request, res: Response) => {
    res.send("Welcome to our school.")
};


const getAbout = (req: Request, res: Response) => {
    res.send("We provide quality education.")
};

const getCourse = (req: Request, res: Response) => {
    res.send("We offer HTML, CSS and JavaScript.")
};


app.get("/", getHome);
app.get("/about", getAbout);
app.get("/courses", getCourse);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});



===================
Separating routes and controllers into different files

As an application grows, developers can organise routes and controllers into separate folders.

This is called **separation of concerns**. Each file has a specific responsibility.

============
I AM USING THIS EXAMPLE:
## Level 3 — Separate School Routes and Controllers into Different Files
## Project Structure
express-server/
├── src/
│   ├── controllers/
│   │   └── school.controller.ts
│   ├── routes/
│   │   └── school.routes.ts
│   └── server.ts
├── package.json
└── tsconfig.json

Refactor your school server so the controller functions, route definitions, and app setup each live in their own file. The three URLs should still return the same messages.

### Student exercise

Create this file structure inside `src`:
------------------------------------------------------------------------------------------------
| File          | Responsibility             |
|----------------------|--------------------------|
| `src/controllers/school.controller.ts` | Define and export the three controller functions |
| `src/routes/school.routes.ts`          | Match each `GET` path to its controller |
| `src/server.ts`            | Create the Express app, mount the router, and start the server |
-------------------------------------------------


1. Create the controllers. In `school.controller.ts`, import `Request` and `Response` as types from Express. Define and export `getHome`, `getAbout`, and `getCourses` as arrow functions. Give each function two parameters, `req: Request` and `res: Response`, and use `res.send()` to send the corresponding message.
`  --------------------------------------------------------------------
   | Route path | Controller   | Exact response                       |
   |------------|--------------|--------------------------------------|
   | `/`        | `getHome`    | `Welcome to our school.`             |
   | `/about`   | `getAbout`   | `We provide quality education.`      |
   | `/courses` | `getCourses` | `We offer HTML, CSS and JavaScript.` |
   --------------------------------------------------------------------


2. Create the routes. In `school.routes.ts`, import `Router` from Express and the three controllers from `../controllers/school.controller.js`. Call `Router()` and store the result in `router`. Register each path with `router.get()`, passing the path first and the controller name second. Export `router` as the default export.


3. Connect the router. In `server.ts`, import `express` and the router from `./routes/school.routes.js`. Create `app` and mount the router at `/` using `app.use("/", schoolRouter)`. Start the server on port `4000` and log `Server is running on port 4000`.




