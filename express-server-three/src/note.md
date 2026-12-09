REST API: 
REST API Development and Best Practices

Class demonstration: Find a Student by ID  
Tools: Express, TypeScript and Postman  
Data storage: An in-memory array. Changes reset when the server restarts.

By the end of the lesson, students should be able to identify a resource, design endpoints around it, explain where request data comes from and choose the correct HTTP status code.

## 1. What is a REST API?

An API gives a client a way to request data or perform an operation on a server. REST stands for Representational State Transfer. It is an architectural style for designing APIs around resources.

====================
STUDENT API SOLUTION
====================
import express from "express";


const app = express();

app.use(express.json());

interface Student {
    id: number;
    name: string;
    course: string;
}

const students: Student[] = [
    { id: 1, name: "Ada", course: "HTML" },
    { id: 2, name: "David", course: "CSS" },
    { id: 3, name: "Grace", course: "JavaScript" }
];

// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET A SINGLE STUDENT BY ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (student === undefined) {
        res.status(404).json({
            "message": "Student not found"
        });
        return;
    }

    res.status(200).json(student);
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});


// Student Task: Retrieve an Individual Student by ID

// Create an Express API that lets you retrieve a student’s record by putting their ID in the URL. For example, a request to `GET /students/2` should return David’s record from the `students` array.

// ### Part 1 — Set up the server and student data

// 1. In your Express project, create `src/student-api.ts`.
// 2. Import `express` from `"express"`. Call `express()` and store the result in a constant named `app`.
// 3. Below the `app` declaration, create an array named `students`. Give each student an `id`, a `name`, and a `course`. Store the IDs as numbers.

//    | `id` | `name` | `course` |
//    | --- | --- | --- |
//    | `1` | Ada | HTML |
//    | `2` | David | CSS |
//    | `3` | Grace | JavaScript |

// ### Part 2 — Create the routes

// 1. Create a `GET /students` route. Use `res.status(200).json()` to return the entire `students` array.
// 2. Create a `GET /students/:id` route with `req` and `res` as the handler parameters. The `:id` part lets the caller supply an ID in the URL.
// 3. Inside the second route handler, read the ID from `req.params.id`. Use `Number()` to convert it to a number so you can compare it with the numeric IDs in the array. Store the converted value in a constant named `id`.
// 4. Use `.find()` to search the `students` array for the first student whose `id` equals the requested `id`. Store the result in a constant named `student`.
// 5. If `student` is `undefined`, use `res.status(404).json()` to send `{ "message": "Student not found" }`. Add `return;` immediately after sending the response to end the handler.
// 6. After the `if` block, use `res.status(200).json(student)` to return the student you found.
// 7. Below both routes, start the server on port `4000` using `app.listen()`. Log `Server is running on http://localhost:4000` when it starts.


// ### Part 3 — Test in Postman

// From your project folder, run:
// npx tsx src/student-api.ts

// In Postman, select **GET** and leave the request body empty. Send each request and check the status code and response body.

// | URL | Expected status | Expected response |
// | --- | --- | --- |
// | `http://localhost:4000/students` | `200 OK` | An array containing all three students |
// | `http://localhost:4000/students/2` | `200 OK` | `{"id":2,"name":"David","course":"CSS"}` |
// | `http://localhost:4000/students/3` | `200 OK` | `{"id":3,"name":"Grace","course":"JavaScript"}` |
// | `http://localhost:4000/students/10` | `404 Not Found` | `{"message":"Student not found"}` |

// ### Check your understanding

// 1. For `GET /students/2`, what is the value of `req.params.id` before you use `Number()`?
// 2. Where does the `student` in `res.status(200).json(student)` come from?
// 3. What is the difference between the response from `/students` and the response from `/students/2`?
// 4. Why does `/students/10` return `404` even though it matches the `/students/:id` route?
// å

=====================================
In our Student API, a student is the resource. Postman sends a request, Express handles it, and the server returns a representation of the requested resource. In this example, that representation is JSON.

Read this request aloud as “Get the student whose ID is 2.”
http
GET /students/2

- `GET` is the HTTP method. It tells the server we want to read data.
- `/students/2` is the path. It identifies the student whose ID is `2`.
- `{"id":2,"name":"David","course":"CSS"}` is the JSON representation of that student.

### REST principles to introduce in class

| Principle | How to explain it with the Student API |
|---|---|
| Client–server | Postman sends the request. Express handles it and sends a response. |
| Stateless requests | Postman can send `GET /students/2` as its very first request. The URL already includes the ID the server needs. The server can still store student records. |
| Uniform interface | Use resource paths, standard HTTP methods and meaningful status codes so clients can predict how the API works. |
| Cacheability | A response can tell clients whether they may reuse it. For example, a server can specify how long a student list may be reused. |
| Layered system | A request can pass through an intermediary, such as a proxy, before it reaches Express. The client can still send the same request. |


## 2. Design the endpoints around the student resource

Use `/students` for the collection and `/students/:id` as the Express route pattern for one student. In Postman, replace `:id` with a value, such as `/students/2`.

| Method and path | Operation | Success status |
|-----------------|-----------|-----------------|
| `GET /students` | Return the student collection | `200 OK` |
| `GET /students/:id` | Return one student | `200 OK` |
| `POST /students` | Create a student | `201 Created` |
| `PUT /students/:id` | Replace both editable fields, `name` and `course` | `200 OK` |
| `PATCH /students/:id` | Update the editable field or fields supplied | `200 OK` |
| `DELETE /students/:id` | Remove a student | `204 No Content` |




### Discussion questions and answers

| Question                | Answer            |
|------------------------------------|--------|
| What is the resource? | A student. `/students` represents the collection of student records. |
| What is the difference between `GET /students` and `GET /students/2`? | The first returns an array. The second returns David’s record as one object. |
| Which part tells the server the action, and which part identifies the resource? | `GET` is the action. `/students/2` identifies the student. |
| Why does `/students/10` return `404` if the route exists? | Express finds the route handler, but the handler finds no student with ID `10`. |

## 4. Handle route parameters, query parameters and request bodies

| Input | Example | Where to read it | Purpose |
|-------|---------|------------------|---------|
| Route parameter | `GET /students/2` | `req.params.id` | Identify one student. |
| Query parameter | `GET /students?course=CSS` | `req.query.course` | Filter the student collection by course. |
| Request body | `POST /students` with `{"name":"Lola","course":"HTML"}` | `req.body` | Supply values to create or update a student. |

Before adding `POST`, `PUT` and `PATCH`, put `app.use(express.json())` above the routes so Express can parse incoming JSON. In Postman, use Body → raw → JSON for these requests.

## 5. Apply API best practices

### Validate input before using it

- Route ID: Convert it to a number and check that it is a positive safe integer. Return `400` for `/students/abc` or `/students/0`. Return `404` for a valid ID that is missing, such as `10`. The starter demo performs the lookup only. Students will add the `400` check in the extension.
- Query filter: If `course` is supplied, check that it is a non-blank string. A valid filter with zero matches returns `200` with an empty list.
- Request body: Check fields at runtime. `typeof name === "string"` checks the type, and `name.trim().length > 0` checks for meaningful content. A TypeScript `Student` interface does not validate data sent from Postman.



### Use consistent responses and handle errors
The starter demo returns an array or an object directly. In the extension, use the following format for all routes so the client knows where to look for the data or error message.

| Outcome          | Response           |
|------------------|--------------------|
| Successful read, creation or update | `{ "success": true, "data": ... }` |
| Invalid input or missing student | `{ "success": false, "message": "Explain what went wrong." }` |
| Successful deletion | `204 No Content` with an empty body. Use `res.status(204).end()`. |

Handle expected problems, such as a missing student, inside the relevant handler. For shared error handling, register error middleware after the routes with `(err, req, res, next)`. A call to `next(error)` passes an error to that middleware. It can send a consistent `400` for malformed JSON or log unexpected errors and send a general `500` message.







=================================================
CONTINUATION OF MIDDLEWARE: 
# Task 3 — Add a Timestamp to the Request - REQUEST AUGMENTATION

Question: Can you add a timestamp to each incoming request and include it in the response from `GET /students`?

Continue in the same `src/student-api.ts` file from Tasks 1 and 2. Keep your student array and `logRequest` middleware. You’ll add a second middleware called `addRequestTime`.

## Step 1 — Tell TypeScript about `req.requestTime`

Add this exact block below the Express import and above `const app = express()`.
declare global {
  namespace Express {
    interface Request {
      requestTime?: string;
    }
  }
}

This tells TypeScript that an Express request can have a property called `requestTime`. The `?` means the property is optional. You’ll give it a value in the next step.

## Step 2 — Create `addRequestTime` middleware

1. Use `app.use()` to register a custom middleware function named `addRequestTime`. Place it below `logRequest` and above `app.get("/students", ...)`.
2. Give the function three parameters in this order `(req, res, next)`.
3. Inside the middleware, use `new Date().toISOString()` to generate the current timestamp.
4. Assign that value to `req.requestTime`. Adding a property to `req` is the request augmentation in this task.
5. Call `next()` so Express continues to the GET handler.

## Step 3 — Update `GET /students`

Your GET handler currently returns the student array directly. Update it to return `200 OK` with a JSON object containing two properties:

- `students` — the existing array of Ada, David, and Grace.
- `requestTime` — the timestamp you read from `req.requestTime`.

Read the timestamp from `req` inside the GET handler. The middleware is responsible for generating it.

## Step 4 — Test in Postman

1. Send `GET http://localhost:4900/students` with no request body.
2. Check the terminal. It should still show `GET /students`.
3. Check Postman. It should show `200 OK` and a response like the one below, with the actual time of your request.
4. Wait a few seconds and send the request again. Confirm that the timestamp changes.
{
  "students": [
    { "id": 1, "name": "Ada", "course": "HTML" },
    { "id": 2, "name": "David", "course": "CSS" },
    { "id": 3, "name": "Grace", "course": "JavaScript" }
  ],
  "requestTime": "2026-12-06T10:15:30.000Z"
}


### Check your understanding

1. Which function prints the request in the terminal, which adds the timestamp, and which sends the response?
2. What does the `declare global` block tell TypeScript? Which line actually gives `requestTime` a value?
3. What would happen in Postman if you removed `next()` from `addRequestTime`?

SOLUTION:
import express from "express";

// TO ADD TIMESTAMP, TELL TYPESCRIPT ABOUT IT
declare global {
  namespace Express {
    interface Request {
      requestTime?: string;
    }
  }
}


const app = express();

app.use(express.json());

interface Student {
    id: number;
    name: string;
    course: string;
}

const students: Student[] = [
    { id: 1, name: "Ada", course: "HTML" },
    { id: 2, name: "David", course: "CSS" },
    { id: 3, name: "Grace", course: "JavaScript" }
]

// LOGREQUEST MIDDLEWARE
app.use(function logRequest (req, res, next) {
    console.log(req.method, req.originalUrl);
    next();
});


// ADD TIMESTAMP MIDDLEWARE
app.use(function addRequestTime (req, res, next){
req.requestTime = new Date().toISOString();
next();
});


// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json({
        students,
        RequestTime: req.requestTime
    });
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});


## How it works

The `declare global` block tells TypeScript that `req` can have a `requestTime` property. The `?` means the property is optional. It can be absent before the middleware runs.

When you send `GET /students`, Express runs these functions in order:

1. `logRequest` prints `GET /students` in the terminal and calls `next()`.
2. `addRequestTime` creates a timestamp and assigns it to `req.requestTime`. This assignment is the request augmentation. It then calls `next()`.
3. The GET handler reads `requestTime` from the same request object and sends it alongside the student list.

If you remove `next()` from `addRequestTime`, Express reaches that middleware and sets the timestamp, but the GET handler never runs. Postman keeps waiting for a response.

## Test in Postman
Run `npx tsx watch src/student-api.ts` and send **`GET http://localhost:4900/students`**. The terminal should show `GET /students`. Postman should return `200 OK` with `students` and `requestTime`. Wait a few seconds and send the request again to see a new timestamp.





# Student API Practice — Add POST, Then Add Validation Middleware

Continue in `src/student-api.ts` from Task 3. Keep `GET /students`, `logRequest`, and `addRequestTime`. First, create a working POST route with the validation inside its handler. Then move that same check into custom middleware.

## Task 4 — Create `POST /students`

Question: Can you add a POST route that receives a student’s name and course, saves the student in the existing array, and returns the new record?

1. Add `app.use(express.json())` above your routes. This built-in middleware lets Express read the JSON sent from Postman through `req.body`.
2. Below the `students` array, declare `let nextId = 4` because the three existing students already use IDs `1`, `2`, and `3`.
3. Add `POST /students` using `app.post()` and one route handler. Inside the handler:
   - Read `name` and `course` from `req.body`. Use `req.body ?? {}` when destructuring so the check can also run if the body is absent.
   - If `course` is `undefined`, send `400 Bad Request` with `{"message":"Course is required."}`. Use `return` to exit the handler before it creates a student.
   - If the course is present, create a student object using `nextId`, `name`, and `course`.
   - Push the student into the existing `students` array, increase `nextId` by one, and return the new student as JSON with status `201`.
4. Test the route using the requests below. For this exercise, use a valid `name` in both requests so you can focus on one rule: the course must be supplied.

What you’re practising: One route handler does two jobs. It checks the request and creates the record if the check passes.

## Task 5 — Move the check into custom middleware

Question: Can you make Express check for the course *before* it runs the function that creates the student?

1. Keep the same `POST /students` route. Give `app.post()` two functions in this order: `validateStudent`, then `createStudent`.
2. Give `validateStudent` the parameters `(req, res, next)`. Move the missing-course check from Task 4 into this function.
   - If the course is missing, send the same `400` response and use `return` to exit.
   - If the course is present, call `next()` so Express runs `createStudent`.
3. Give `createStudent` the parameters `(req, res)`. In this function, read the body, create the student, save it, increase `nextId`, and send `201`.
4. Repeat the same Postman tests. For each request, identify **which function sends the response**.

What changed?** In Task 4, the POST handler checks the course and saves the record. In Task 5, `validateStudent` checks the course first. If it sends `400`, the request ends there. If it calls `next()`, `createStudent` saves the record and sends `201`.

## Postman tests for both tasks

Use `http://localhost:4900/students`. For POST requests, select Body → raw → JSON.

| Method | Request body | Expected result |
|---|---|---|
| `POST` | `{"name":"Tomi","course":"TypeScript"}` | `201 Created` with Tomi’s record. On a fresh run, his ID is `4`. |
| `POST` | `{"name":"Ife"}` | `400 Bad Request` with `{"message":"Course is required."}`. No student is added. |
| `GET` | No body | `200 OK` with the student list and the request timestamp. The list includes Tomi and has no entry for Ife. |

Check your understanding: When the course is missing in Task 5, why does `createStudent` never run?


---------------
SOLUTION:
import express from "express";

// TO ADD TIMESTAMP, TELL TYPESCRIPT ABOUT IT
declare global {
  namespace Express {
    interface Request {
      requestTime?: string;
    }
  }
}


const app = express();

app.use(express.json());

interface Student {
    id: number;
    name: string;
    course: string;
}

const students: Student[] = [
    { id: 1, name: "Ada", course: "HTML" },
    { id: 2, name: "David", course: "CSS" },
    { id: 3, name: "Grace", course: "JavaScript" }
]

let nextId = 4;

// LOGREQUEST MIDDLEWARE
app.use(function logRequest (req, res, next) {
    console.log(req.method, req.originalUrl);
    next();
});


// ADD TIMESTAMP MIDDLEWARE
app.use(function addRequestTime (req, res, next){
req.requestTime = new Date().toISOString();
next();
});


// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json({
        students,
        RequestTime: req.requestTime
    });
});

// POST ROUTE HANDLER
app.post("/students", (req, res) => {
     const { name, course } = req.body ?? {};

     if (course === undefined) {
        res.status(400).json({"message":"Course is required."});
        return;
     }

     const newStudent: Student = {
        id: nextId,
        name,
        course
     };

     students.push(newStudent);
     nextId++;

     res.status(201).json(newStudent);

});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});

-------------

How it works: `express.json()` parses the JSON from Postman before the request reaches the POST handler. The handler checks whether `course` is missing. If it is, the handler sends `400`, and `return` stops it before it reaches `students.push(student)`. If the course is present, the same handler creates the student and sends `201`.




==================================
## Task 5 — Move the check into custom middleware

Question: Can you make Express check for the course before it runs the function that creates the student?

1. Keep the same `POST /students` route. Give `app.post()` two functions in this order: `validateStudent`, then `createStudent`.
2. Give `validateStudent` the parameters `(req, res, next)`. Move the missing-course check from Task 4 into this function.
   - If the course is missing, send the same `400` response and use `return` to exit.
   - If the course is present, call `next()` so Express runs `createStudent`.
3. Give `createStudent` the parameters `(req, res)`. In this function, read the body, create the student, save it, increase `nextId`, and send `201`.
4. Repeat the same Postman tests. For each request, identify **which function sends the response**.

What changed? In Task 4, the POST handler checks the course and saves the record. In Task 5, `validateStudent` checks the course first. If it sends `400`, the request ends there. If it calls `next()`, `createStudent` saves the record and sends `201`.

## Postman tests for both tasks

Use `http://localhost:4900/students`. For POST requests, select **Body → raw → JSON**.

| Method | Request body | Expected result |
|---|---|---|
| `POST` | `{"name":"Tomi","course":"TypeScript"}` | `201 Created` with Tomi’s record. On a fresh run, his ID is `4`. |
| `POST` | `{"name":"Ife"}` | `400 Bad Request` with `{"message":"Course is required."}`. No student is added. |
| `GET` | No body | `200 OK` with the student list and the request timestamp. The list includes Tomi and has no entry for Ife. |

Check your understanding: When the course is missing in Task 5, why does `createStudent` never run?


====================
TASK 6 FOR ERROR REQUEST HANDLER
 // VERSION ERRORREQESTHAND
//  ## Task 6 — Send a Missing-Course Error to a Typed Express Error Handler

// Continue in `src/student-api.ts` from Task 5. Keep your existing `POST /students` route and `createStudent` handler. Update the `validateStudent` middleware so it passes a missing-course error to a separate function called `handleError`. Use Express’s `ErrorRequestHandler` type for that function.

// ### Step 1 — Import `ErrorRequestHandler`

// At the top of `src/student-api.ts`, keep your existing `express` import. Add this type import:
// import type { ErrorRequestHandler } from "express";


// ### Step 2 — Update `validateStudent`

// 1. Find the existing `if (course === undefined)` block.
// 2. Replace the direct `res.status(400).json(...)` response inside that block with a constant called `error`. Create it using `Object.assign(new Error("Course is required."), { status: 400 })`.
// 3. Call `next(error)` to pass the error to Express.
// 4. Write `return` immediately after `next(error)` to exit the validator.
// 5. Keep the plain `next()` after the `if` block** so a request that passes validation can reach `createStudent`.

// ### Step 3 — Define and register `handleError`

// 1. Below all your routes and above `app.listen()`, declare a constant called `handleError` and annotate it with `ErrorRequestHandler`.
// 2. Assign a named function expression called `handleError` to the constant. Give it four parameters in this exact order: `err`, `req`, `res`, `next`. The `ErrorRequestHandler` annotation supplies the parameter types.
// 3. Inside the function, check whether `err.status === 400`. If it is, send a `400` JSON response with a `message` property whose value is `err.message`. Write `return` after sending the response.
// 4. After the `if` block, send a `500` JSON response with `{"message":"Something went wrong."}` for any other error that reaches this handler.
// 5. Register the function with `app.use(handleError)` after its definition and before `app.listen()`.

// ### Step 4 — Test in Postman

// Send both requests to `POST /students` using **Body → raw → JSON**.

// | Request body | Expected status | Expected result |
// | --- | --- | --- |
// | `{"name":"Ada"}` | `400 Bad Request` | `handleError` sends `{"message":"Course is required."}`. |
// | `{"name":"Ada","course":"HTML"}` | `201 Created` | `createStudent` runs and sends your existing success response. |

// ### Check your understanding

// 1. Which function detects the missing `course`, and which function sends the `400` response?
// 2. What happens to `createStudent` when `validateStudent` calls `next(error)`?
// 3. Why does `handleError` declare four parameters even though it uses only `err` and `res`?
=====================




------------------------
## Task 6 — Send the Missing-Course Error to an Error Handler

Question: Can you make `validateStudent` pass the missing-course error to a separate error-handling middleware function, so that function sends the `400` response?

Continue in **`src/student-api.ts`** from Task 5. Use the same `POST /students` route and the same missing-course check.

### Step 1 — Update `validateStudent`

Find the `if` block that checks `course === undefined`. Replace the direct `res.status(400).json(...)` response with these steps:

1. Create an error with the message `"Course is required."` and attach a `status` of `400`. Use `Object.assign(new Error("Course is required."), { status: 400 })`. Store it in a constant called error.
2. Pass the error to `next(error)`.
3. Use `return` to exit the validator. Keep the plain `next()` below the `if` block so a valid request can still reach `createStudent`.

### Step 2 — Add the error-handling middleware

1. Register a function called `handleError` with `app.use()` below all your routes and above `app.listen()`.
2. Give it four parameters in this order `(err, req, res, next)`.
3. If `err.status` is `400`, send a JSON response with status `400` and `err.message` as the `message`. Use `return` after sending it.
4. For any other error that reaches this handler, send `500` with `{"message":"Something went wrong."}`.

### Step 3 — Test in Postman

Send `POST http://localhost:4900/students` with Body → raw → JSON selected.

| Request body | Expected result | Who sends the response? |
|---|---|---|
| `{"name":"Ife"}` | `400 Bad Request` with `{"message":"Course is required."}` | `handleError` |
| `{"name":"Tomi","course":"TypeScript"}` | `201 Created` with the new student record | `createStudent` |

Check your understanding: Ife gets the same `400` response as in Task 5. Which function detects the missing course, which function sends the response, and which line passes the error between them?





