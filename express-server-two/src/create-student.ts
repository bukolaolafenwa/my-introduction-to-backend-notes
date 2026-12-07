import express from "express";


const app = express();

app.use(express.json());


interface Student {
    id: number;
    name: string;
    course: string;
};


const students: Student[] = [];

let nextId = 1;

app.post("/students", (req, res) => {
    const { name, course } = req.body ?? {};

    if (
        typeof name !== "string" || 
        name.trim() === "" ||
        typeof course !== "string" ||
        course.trim() === ""
    ) {
        res.status(400).json({
            message: "A valid name and course are required."
        })
        return;
    }

    const newStudent: Student = {
        id: nextId,
        name,
        course
    };

    students.push(newStudent);
    nextId++;

    res.status(201).json({
        message: "Student created successfully.",
        student: newStudent
    });
});

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});
// 5. If both fields pass, create an object named `newStudent` and type it as `Student`. Set its `id` to `nextId`, and its `name` and `course` to the values from the request body.
// 6. Use `.push()` to add `newStudent` to the `students` array. Then increase `nextId` by `1`.
// 7. Send `201 Created` with a JSON object containing two properties:
//    - `message` with the value `"Student created successfully."`
//    - `student` with the value of `newStudent`










// ### Part 2 — Create a student with `POST /students`

// 1. Register a `POST /students` route with `req` and `res`n as the handler parameters.
// 2. Use object destructuring to read `name` and `course` from `req.body ?? {}`.
// 3. Validate both fields. Each value must be a string and must contain at least one character after `.trim()`. Check the type of each value before calling `.trim()` on it.
// 4. If either field fails validation, send `400 Bad Request` with the JSON below. Add `return;` immediately after sending the response so the handler stops before creating a record.
//    {
//      "message": "A valid name and course are required."
//    }

// 5. If both fields pass, create an object named `newStudent` and type it as `Student`. Set its `id` to `nextId`, and its `name` and `course` to the values from the request body.
// 6. Use `.push()` to add `newStudent` to the `students` array. Then increase `nextId` by `1`.
// 7. Send `201 Created` with a JSON object containing two properties:
//    - `message` with the value `"Student created successfully."`
//    - `student` with the value of `newStudent`









// ## Example 6. Add a new student
// QUESTION:
// ## Example 6 — Student Task: Create and Retrieve Student Records

// Create an Express server in `src/create-student.ts`. Your server should use data from a POST request to create a student record, store it in an array, and return it when a client requests the student list.

// ### Part 1 — Set up the server and student data

// 1. Import `express` from `"express"`, call `express()`, and store the result in a constant named `app`.
// 2. Add `app.use(express.json())` before your routes so Express can parse JSON sent from Postman.
// 3. Define a TypeScript interface named `Student` with three properties: `id` as a number, `name` as a string, and `course` as a string.
// 4. Create an empty array named `students` and type it as `Student[]`.
// 5. Declare `nextId` with `let` and initialise it to `1`. Declare the array and `nextId` **outside the route handlers** so they keep their values between requests.

// ### Part 2 — Create a student with `POST /students`

// 1. Register a `POST /students` route with `req` and `res`n as the handler parameters.
// 2. Use object destructuring to read `name` and `course` from `req.body ?? {}`.
// 3. Validate both fields. Each value must be a string and must contain at least one character after `.trim()`. Check the type of each value before calling `.trim()` on it.
// 4. If either field fails validation, send **`400 Bad Request`** with the JSON below. Add `return;` immediately after sending the response so the handler stops before creating a record.
//    {
//      "message": "A valid name and course are required."
//    }

// 5. If both fields pass, create an object named `newStudent` and type it as `Student`. Set its `id` to `nextId`, and its `name` and `course` to the values from the request body.
// 6. Use `.push()` to add `newStudent` to the `students` array. Then increase `nextId` by `1`.
// 7. Send `201 Created` with a JSON object containing two properties:
//    - `message` with the value `"Student created successfully."`
//    - `student` with the value of `newStudent`


// ### Part 3 — Retrieve all students with `GET /students`

// 1. Register a `GET /students` route.
// 2. Inside the handler, use `res.status(200).json()` to send the entire `students` array.
// 3. Start the server on port `4000` and log `Server is running on port 4000`.

// ### Part 4 — Run and test in Postman

// If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
// npx tsx src/create-student.ts

// Use `http://localhost:4000/students` for every test. For each POST request, select Body → raw → JSON.

// Test 1 — Create Ada’s record
// Send a **POST** request with this body:
// {
//   "name": "Ada",
//   "course": "Backend Development"
// }


// Confirm that Postman shows `201 Created` and returns:
// {
//   "message": "Student created successfully.",
//   "student": {
//     "id": 1,
//     "name": "Ada",
//     "course": "Backend Development"
//   }
// }


// Test 2 — Retrieve the student list
// Send a GET request to the same URL. Confirm that you receive `200 OK` and this array:
// [
//   {
//     "id": 1,
//     "name": "Ada",
//     "course": "Backend Development"
//   }
// ]


// Test 3 — Create David’s record
// Send another POST request:
// {
//   "name": "David",
//   "course": "Frontend Development"
// }


// Confirm that you receive **`201 Created` and that David’s `id` is `2`. Send another **GET** request and confirm that the array contains both Ada and David.

// Test 4 — Check validation

// Send a POST** request with `{"name":"Grace","course":"   "}`. Confirm that you receive `400 Bad Request` with the validation message. Send a GET request and confirm that the list still contains only Ada and David.

// ### Check your understanding

// 1. Why are `students` and `nextId` declared outside the route handlers?
// 2. Why does the POST route use `201 Created` while the GET route uses `200 OK`?
// 3. Restart the server and send another GET request. What does it return, and why?


