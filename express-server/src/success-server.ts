import express from "express";

const app = express();


app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to our API!"
    });
});

app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
});



// ### Example 6. Send a successful response

// QUESTION:
// ### Question 6 — Send a `200 OK` response with Express

// Create a file called `src/success-server.ts`. Build an Express server that returns a welcome message as JSON with an HTTP status code of `200`.

// 1. Import `express` from the `express` package.
// 2. Call `express()` and store the application in a variable named `app`.
// 3. Use `app.get()` to create a `GET` route for `/`.
// 4. Inside the route handler, use `res.status(200)` to set the status code. Chain `.json()` to send an object with a `message` property set to `"Welcome to our API!"`.
// 5. Use `app.listen()` to start the server on port `4000`. When it starts, log `Server is running on http://localhost:4000/` in the terminal.
// 6. If another server is running on port `4000`, stop it with `Ctrl + C`. Then run:
//    npx tsx src/success-server.ts

// 7. In Postman, select GET, enter `http://localhost:4000/`, and click Send. Confirm that the response status is 200 OK and that the body matches the JSON below.

// Expected response body
// {
//   "message": "Welcome to our API!"
// }
