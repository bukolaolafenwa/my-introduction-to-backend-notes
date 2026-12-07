import express from "express";


const app = express();

app.use(express.json());


app.get("/students/:id", (req, res) => {
    const id = req.params.id;
    res.send(`Student ID is ${id}`)
});

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});



// ### Part 1 — Build the route

// 1. In your Express project, create `src/route-params.ts`.
// 2. Import `express` from `"express"`. Call `express()` and store the result in a constant named `app`.
// 3. Use `app.get()` to register the route `/students/:id`. The `:id` part is a route parameter that captures the value after `/students/`.
// 4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.id` and store it in a constant named `id`.
// 5. Use `res.send()` and a template literal to send `Student ID is <id>`, where `<id>` is the value from the URL.
// 6. Start the server on port `4000`. In the `app.listen()` callback, log `Server is running on http://localhost:4000`.

// ### Part 2 — Run and test

// If another server is using port `4000`, stop it with `Ctrl+C`. From your project folder, run:
// npx tsx src/route-params.ts

// Open each URL in your browser or send a **GET** request in Postman. Verify the exact responses.

// | URL                                 | Expected response |
// |-------------------------------------|--------------|
// | `http://localhost:4000/students/1`  | `Student ID is 1` |
// | `http://localhost:4000/students/5`  | `Student ID is 5` |
// | `http://localhost:4000/students/20` | `Student ID is 20`|

// Check your understanding — When you visit `/students/20`, what value does `req.params.id` hold, and what is its JavaScript type?









