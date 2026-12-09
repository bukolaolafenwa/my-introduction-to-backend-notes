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


// MIDDLEWARE VERSION
app.post("/students",
    function validateStudent (req, res, next) {
     const { course } = req.body ?? {};
     if (course === undefined) {
        res.status(400).json({"message":"Course is required."});
        return;
     }

     next();
    },

    function createStudent (req, res) {
     const { name, course } = req.body;
        const newStudent: Student = {
        id: nextId,
        name,
        course
     };

     students.push(newStudent);
     nextId++;

     res.status(201).json(newStudent);

    }
);



// POST ROUTE HANDLER
// app.post("/students", (req, res) => {
//      const { name, course } = req.body ?? {};

//      if (course === undefined) {
//         res.status(400).json({"message":"Course is required."});
//         return;
//      }

//      const newStudent: Student = {
//         id: nextId,
//         name,
//         course
//      };

//      students.push(newStudent);
//      nextId++;

//      res.status(201).json(newStudent);

// });


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});
// 2. Use `app.use()` to register a custom middleware function named `logRequest`. Place it above `app.get("/students", ...)`.
// 3. Give `logRequest` three parameters in this order, `(req, _res, next)`.
// 4. Inside the middleware, use `console.log()` to print `req.method` and `req.originalUrl`.
// 5. Call `next()` after the log so Express continues to the GET handler.
// 6. Send `GET http://localhost:4900/students` again.





//   # Student API Practice — Tasks 1 and 2

// Use the same `src/student-api.ts` file** for both tasks. First, make sure `GET /students` works. Then add a logger and observe what happens when you send the same request again.

// ## Task 1 — Create a Student API with one GET route

// Question: Can you create an Express API that returns a list of students when someone sends a `GET /students` request?

// 1. In your existing Express and TypeScript project, create `src/student-api.ts`.
// 2. Import `express` and create the app with `express()`.
// 3. Define a `Student` interface with three properties:
//    - `id` — a number
//    - `name` — a string
//    - `course` — a string
// 4. Create a `students` array with the following records.

//    | ID | Name  | Course     |
//    |----|-------|------------|
//    | 1  | Ada   | HTML       |
//    | 2  | David | CSS        |
//    | 3  | Grace | JavaScript |

// 5. Use `app.get()` to register **`GET /students`**. In the route handler, send the `students` array as JSON with status `200`.
// 6. Start the server on port `4900` using `app.listen()`.
// 7. Run the file.
//    npx tsx watch src/student-api.ts

// 8. In Postman, send `GET http://localhost:4900/students`. Leave the request body empty.

// Expected result: Postman shows `200 OK` and a JSON array containing Ada, David, and Grace.

// Before moving on: Which line in your GET handler sends the student list to Postman?


// -----------
// ## Task 2 — Add `logRequest` middleware
// Question: Can you make the server print the HTTP method and URL in the terminal before the GET handler sends the student list?

// 1. Keep working in `src/student-api.ts`.
// 2. Use `app.use()` to register a custom middleware function named `logRequest`. Place it above `app.get("/students", ...)`.
// 3. Give `logRequest` three parameters in this order, `(req, _res, next)`.
// 4. Inside the middleware, use `console.log()` to print `req.method` and `req.originalUrl`.
// 5. Call `next()` after the log so Express continues to the GET handler.
// 6. Send `GET http://localhost:4900/students` again.

// | Where to look | Expected result |
// |------------------|---------------------------------------|
// | Server terminal  | `GET /students`                       |
// | Postman          | `200 OK` with the same three students |

// What changed? In Task 1, Express ran the GET handler and sent the student list. In Task 2, Express first runs `logRequest`. When the logger calls `next()`, Express continues to the GET handler, which sends the list.

// Check your understanding: Which function prints `GET /students` in the terminal? Which function sends the JSON response to Postman?



// # Task 3 — Add a Timestamp to the Request - REQUEST AUGMENTATION

// Question: Can you add a timestamp to each incoming request and include it in the response from `GET /students`?

// Continue in the same `src/student-api.ts` file from Tasks 1 and 2. Keep your student array and `logRequest` middleware. You’ll add a second middleware called `addRequestTime`.

// ## Step 1 — Tell TypeScript about `req.requestTime`

// Add this exact block below the Express import and above `const app = express()`.
// declare global {
//   namespace Express {
//     interface Request {
//       requestTime?: string;
//     }
//   }
// }

// This tells TypeScript that an Express request can have a property called `requestTime`. The `?` means the property is optional. You’ll give it a value in the next step.

// ## Step 2 — Create `addRequestTime` middleware

// 1. Use `app.use()` to register a custom middleware function named `addRequestTime`. Place it below `logRequest` and above `app.get("/students", ...)`.
// 2. Give the function three parameters in this order `(req, _res, next)`.
// 3. Inside the middleware, use `new Date().toISOString()` to generate the current timestamp.
// 4. Assign that value to `req.requestTime`. Adding a property to `req` is the request augmentation in this task.
// 5. Call `next()` so Express continues to the GET handler.

// ## Step 3 — Update `GET /students`

// Your GET handler currently returns the student array directly. Update it to return `200 OK` with a JSON object containing two properties:

// - `students` — the existing array of Ada, David, and Grace.
// - `requestTime` — the timestamp you read from `req.requestTime`.

// Read the timestamp from `req` inside the GET handler. The middleware is responsible for generating it.

// ## Step 4 — Test in Postman

// 1. Send `GET http://localhost:4900/students` with no request body.
// 2. Check the terminal. It should still show `GET /students`.
// 3. Check Postman. It should show `200 OK` and a response like the one below, with the actual time of your request.
// 4. Wait a few seconds and send the request again. Confirm that the timestamp changes.
// {
//   "students": [
//     { "id": 1, "name": "Ada", "course": "HTML" },
//     { "id": 2, "name": "David", "course": "CSS" },
//     { "id": 3, "name": "Grace", "course": "JavaScript" }
//   ],
//   "requestTime": "2026-12-06T10:15:30.000Z"
// }


// ### Check your understanding

// 1. Which function prints the request in the terminal, which adds the timestamp, and which sends the response?
// 2. What does the `declare global` block tell TypeScript? Which line actually gives `requestTime` a value?
// 3. What would happen in Postman if you removed `next()` from `addRequestTime`?



// # Student API Practice — Add POST, Then Add Validation Middleware

// Continue in `src/student-api.ts` from Task 3. Keep `GET /students`, `logRequest`, and `addRequestTime`. First, create a working POST route with the validation inside its handler. Then move that same check into custom middleware.

// ## Task 4 — Create `POST /students`

// Question: Can you add a POST route that receives a student’s name and course, saves the student in the existing array, and returns the new record?

// 1. Add `app.use(express.json())` above your routes. This built-in middleware lets Express read the JSON sent from Postman through `req.body`.
// 2. Below the `students` array, declare `let nextId = 4` because the three existing students already use IDs `1`, `2`, and `3`.
// 3. Add `POST /students` using `app.post()` and one route handler. Inside the handler:
//    - Read `name` and `course` from `req.body`. Use `req.body ?? {}` when destructuring so the check can also run if the body is absent.
//    - If `course` is `undefined`, send `400 Bad Request` with `{"message":"Course is required."}`. Use `return` to exit the handler before it creates a student.
//    - If the course is present, create a student object using `nextId`, `name`, and `course`.
//    - Push the student into the existing `students` array, increase `nextId` by one, and return the new student as JSON with status `201`.
// 4. Test the route using the requests below. For this exercise, use a valid `name` in both requests so you can focus on one rule: **the course must be supplied**.

// What you’re practising: One route handler does two jobs. It checks the request and creates the record if the check passes.

// ## Task 5 — Move the check into custom middleware

// Question: Can you make Express check for the course *before* it runs the function that creates the student?

// 1. Keep the same `POST /students` route. Give `app.post()` two functions in this order: `validateStudent`, then `createStudent`.
// 2. Give `validateStudent` the parameters `(req, res, next)`. Move the missing-course check from Task 4 into this function.
//    - If the course is missing, send the same `400` response and use `return` to exit.
//    - If the course is present, call `next()` so Express runs `createStudent`.
// 3. Give `createStudent` the parameters `(req, res)`. In this function, read the body, create the student, save it, increase `nextId`, and send `201`.
// 4. Repeat the same Postman tests. For each request, identify **which function sends the response**.

// What changed? In Task 4, the POST handler checks the course and saves the record. In Task 5, `validateStudent` checks the course first. If it sends `400`, the request ends there. If it calls `next()`, `createStudent` saves the record and sends `201`.

// ## Postman tests for both tasks

// Use `http://localhost:4900/students`. For POST requests, select **Body → raw → JSON**.

// | Method | Request body | Expected result |
// |---|---|---|
// | `POST` | `{"name":"Tomi","course":"TypeScript"}` | `201 Created` with Tomi’s record. On a fresh run, his ID is `4`. |
// | `POST` | `{"name":"Ife"}` | `400 Bad Request` with `{"message":"Course is required."}`. No student is added. |
// | `GET` | No body | `200 OK` with the student list and the request timestamp. The list includes Tomi and has no entry for Ife. |

// Check your understanding: When the course is missing in Task 5, why does `createStudent` never run?




// TASK 6 FOR ERROR REQUEST HANDLER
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
// 5. Keep the plain `next()` **after the `if` block** so a request that passes validation can reach `createStudent`.

// ### Step 3 — Define and register `handleError`

// 1. Below all your routes and above `app.listen()`, declare a constant called `handleError` and annotate it with `ErrorRequestHandler`.
// 2. Assign a named function expression called `handleError` to the constant. Give it four parameters in this exact order: `err`, `_req`, `res`, `_next`. The `ErrorRequestHandler` annotation supplies the parameter types.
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







