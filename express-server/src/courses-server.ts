import express from "express";


const app = express();


// Array
const courses = [
    { id: 1, title: "HTML"},
    { id: 2, title: "CSS"},
    { id: 3, title: "JavaScript"}
];

// get route handler
app.get("/courses", (req, res) => {
    res.json(courses);
});


app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
});



// ### Class Task — Return an array of courses with Express

// Create a file called `src/courses-server.ts`. Build an Express server that returns a list of courses as JSON when you visit `/courses`.

// 1. Import `express` from the `express` package.
// 2. Call `express()` and store the application in a variable named `app`.
// 3. Below `const app = express()`, create an array called `courses`. Add three objects with the following `id` and `title` values.
//    ------------------------- 
//    | `id` | `title`        |
//    | -----| ---------------|
//    | `1`  | `"HTML"`       |
//    | `2`  | `"CSS"`        |
//    | `3`  | `"JavaScript"` |
//    ------------------------- 
// 4. Use `app.get()` to define a `GET` route for `/courses`. Inside the route handler, use `res.json()` to send the entire `courses` array.
// 5. Use `app.listen()` to start the server on port `4000`. When the server starts, log `Server is running on port 4000` in the terminal.
// 6. If your previous server is still running on port `4000`, stop it with `Ctrl + C`. Then run the new server.
//    npx tsx src/courses-server.ts

// 7. Visit http://localhost:4000/courses in your browser and check that the response contains all three courses.

// Expected JSON response
// [
//   { "id": 1, "title": "HTML" },
//   { "id": 2, "title": "CSS" },
//   { "id": 3, "title": "JavaScript" }
// ]