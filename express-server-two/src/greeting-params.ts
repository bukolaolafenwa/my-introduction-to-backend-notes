import express from "express";

const app = express();

app.use(express.json());

app.get("/welcome/:name", (req, res) => {
    const name = req.params.name;
    res.send(`Welcome to backend development, ${name}!`)
});

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});



// ## Student Task — Use a Name as a Route Parameter

// Create an Express server that reads a name from the URL and uses it to send a personalised welcome message.

// ### Part 1 — Build the route

// 1. In your Express project, create `src/greeting-params.ts`.
// 2. Import `express` from `"express"` and call `express()` to create an app named `app`.
// 3. Use `app.get()` to define a route with the path `/welcome/:name`. The `:name` parameter captures the part of the URL immediately after `/welcome/`.
// 4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.name` and store it in a constant named `name`.
// 5. Use `res.send()` and a template literal to send `Welcome to backend development, <name>!`. Replace `<name>` with the value from the URL and include the exclamation mark.
// 6. Start the server on port `4000` and log `Server is running on port 4000`.

// ### Part 2 — Run and test

// If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
// npx tsx src/greeting-params.ts


// Visit both URLs in your browser and verify the exact responses.

// | URL | Expected response |
// |---|---|
// | `http://localhost:4000/welcome/Ada` | `Welcome to backend development, Ada!` |
// | `http://localhost:4000/welcome/David` | `Welcome to backend development, David!` |

// Check your understanding — What value does `req.params.name` hold when you visit `/welcome/David`?

