import express, {  ErrorRequestHandler } from "express";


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
     if (course === undefined || course.trim() === "") {
        // res.status(400).json({"message":"Course is required."});
        const error = Object.assign(new Error("Course is required."), { status: 400 });
        
        next(error);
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


const handleError: ErrorRequestHandler = function handleError (err, req, res, next) {
    if (err.status === 400) {
        res.status(400).json({message: err.message});
        return;
    }

    res.status(500).json({"message":"Something went wrong."});
};

app.use(handleError);

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});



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