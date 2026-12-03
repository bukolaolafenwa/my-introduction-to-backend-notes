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
    });
});

app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});


// ### Part 1 — Create the Express server
// 1. In your existing Express project, create a file called `src/student-json.ts`.
// 2. Import `express` and call `express()` to create an app called `app`.
// 3. Add `app.use(express.json())` above your routes so Express can read the incoming JSON request body.
// 4. Create a `POST /students` route using `app.post()`. Give the route handler two parameters, `req` and `res`.
// 5. Inside the route handler, use object destructuring to retrieve `name` and `course` from `req.body`.
// 6. Use `res.status(200).json()` to return an object with three properties:
//    - `message` with the value `"Student data received"`
//    - `name` with the value retrieved from the request body
//    - `course` with the value retrieved from the request body
// 7. Start the server on port `4000` and display `Server is running on port 4000` in the terminal.



// ### Part 2 — Test your route in Postman
// 1. If your previous server is still running on port `4000`, stop it with `Ctrl+C` in its terminal. Then run:
//    npx tsx src/student-json.ts

// 2. In Postman, send a **POST** request to `http://localhost:4000/students`.
// 3. Select Body → raw → JSON and enter:
//    {
//      "name": "Ada",
//      "course": "Node.js"
//    }

// 4. Click Send. Confirm that the status is **`200 OK`** and the response body contains:
//    {
//      "message": "Student data received",
//      "name": "Ada",
//      "course": "Node.js"
//    }

// 5. Change only the `course` value in Postman to `"Express"` and send the request again. Confirm that the response shows `"course": "Express"`.

// Check your understanding:** Which line reads the incoming JSON, and which line sends the JSON response?
