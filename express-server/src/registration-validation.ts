import express from "express";

const app = express();


app.use(express.json());


// post route handler
app.post("/register", (req, res) => {
    const { name, email } = req.body ?? {};

    if (!name || !email) {
        res.status(400).json({
            message: "Name and email are required."
        });
        return;
    }

    res.status(200).json({
        message: "Registration details received.",
        name,
        email
    });

})

app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});


// # Student Task — Check for Missing Registration Details

// Build an Express route that receives a `name` and an `email` from Postman. If either field is omitted or sent as an empty string (`""`), respond with **`400 Bad Request`**. If both fields are provided, respond with **`200 OK`** and send the submitted details back as JSON.

// # Part 1 — Set up the Express server

// 1. Open your existing Express and TypeScript project.
// 2. Inside the `src` folder, create a file named `registration-validation.ts`.
// 3. Import `express` from `"express"`.
// 4. Call `express()` and store the result in a constant named `app`.
// 5. Add `app.use(express.json());` below the `app` declaration and **above your route**. This middleware reads the incoming JSON so your route handler can access it through `req.body`.

// ### Part 2 — Build the `POST /register` route

// 1. Use `app.post()` to create a route for `"/register"`. Give the route handler two parameters, `req` and `res`.
// 2. Inside the handler, use object destructuring to get `name` and `email`:
//    const { name, email } = req.body ?? {};

//    If `req.body` is `undefined` or `null`, `?? {}` gives the handler an empty object to read from. In that case, both `name` and `email` will be `undefined`.

// 3. Directly below the destructuring line, write an `if` statement with the condition `!name || !email`. The `||` means **or**, so the condition is true when at least one of the two values is missing or empty.

// 4. Inside the `if` block, use `res.status(400).json()` to send an object with one property, `message`. Set its value to `"Name and email are required."`.

// 5. Still inside the `if` block, write `return;` immediately after sending the error response. This ends the handler before it reaches the success response.

// 6. After the closing brace of the `if` block, use `res.status(200).json()` to send an object with three properties:

//    | Property  | Value                                |
//    |-----------|--------------------------------------|
//    | `message` | `"Registration details received."`   |
//    | `name`    | The value of `name` from `req.body`  |
//    | `email`   | The value of `email` from `req.body` |

// 7. Below the entire route, call `app.listen()` to start the server on port `4000`. Inside its callback, print `Server is running on port 4000`.

// #Part 3 — Run the server and set up Postman

// 1. If one of your previous practice servers is using port `4000`, go to the terminal where it is running and press **Ctrl+C**.
// 2. From the root of your Express project, run:
//    npx tsx src/registration-validation.ts

// 3. Confirm that the terminal prints `Server is running on port 4000`. Keep that terminal running during your tests.
// 4. In Postman, open a new HTTP request. Select POST and enter `http://localhost:4000/register`.
// 5. Select Body → raw → JSON. For each test below, replace the entire request body, click Send, and check both the status code and the **response body**.

// #Part 4 — Test the route

// Test 1 — Send both fields

// Request body
// {
//   "name": "Fawaz",
//   "email": "fawaz@example.com"
// }

// Expected status `200 OK`

// Expected response body
// {
//   "message": "Registration details received.",
//   "name": "Fawaz",
//   "email": "fawaz@example.com"
// }

// Test 2 — Omit the email

// Request body
// {
//   "name": "Ada"
// }


// Expected status `400 Bad Request`

// Expected response body**
// {
//   "message": "Name and email are required."
// }


// Test 3 — Omit the name

// Send `{"email": "ada@example.com"}`. Expect `400 Bad Request` and the same error message as in Test 2.

// #### Test 4 — Send an empty email

// Send `{"name": "Ada", "email": ""}`. Expect `400 Bad Request` and the same error message as in Test 2. Here, the `email` property is present, but its value is an empty string.

// Check your understanding

// 1. What does `express.json()` do before the `POST /register` handler runs?
// 2. In Test 2, what value does `email` have after destructuring?
// 3. Why does the condition use `||`? What would happen in Test 2 if you changed it to `&&`?
// 4. If you removed `return;` and sent the request from Test 2 again, which response would the handler try to send after the `400 Bad Request` response?
// 5. Compare Tests 2 and 4. What is the difference between omitting the `email` property and setting it to `""`?