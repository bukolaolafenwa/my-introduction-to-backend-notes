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


// ## Example 3. Create a simple school server

// QUESTION:
// ### Question — Build a simple school server with Express

// Create a file called `src/school-server.ts`. Build an Express server that displays a different message for each school page.

// 1. Import `express` from the `express` package.
// 2. Call `express()` and store the application in a variable named `app`.
// 3. Use `app.get()` to create the four `GET` routes below. In each route handler, use `res.send()` to send the matching message.

//    | Route      | Expected browser output |
//    | -----------| ----------------------- |
//    | `/`        | Welcome to our school. |
//    | `/about`   | We provide quality education. |
//    | `/courses` | We offer HTML, CSS and JavaScript. |
//    | `/contact` | Contact us at school@example.com. |

// 4. Use `app.listen()` to start the server on port `4000`. When the server starts, log `Server is running on http://localhost:4400` in the terminal.
// 5. If your previous server is still running on port `4000`, stop it with `Ctrl + C`. Then run:
//    npx tsx src/school-server.ts

// 6. Open `http://localhost:4400` in your browser. Then visit `/about`, `/courses`, and `/contact` on the same server and check that each page displays the expected message.

