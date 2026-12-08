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
]

// LOGREQUEST MIDDLEWARE
app.use(function logRequest (req, res, next) {
    console.log(req.method, req.originalUrl);
    next();
});



// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json(students);
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});

// CONTINUES IN EXPRESS-SERVER-THREE FOLDER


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





