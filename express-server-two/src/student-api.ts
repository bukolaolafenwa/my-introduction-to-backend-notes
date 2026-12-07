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