import express from "express";


const app = express();

app.use(express.json());

app.get("/students/:name/:course", (req, res) => {
    const name = req.params.name;
    const course = req.params.course

    res.send(`${name} is studying ${course}.`)
});

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});






// ## 2.4 Example 3 — Multiple route parameters

// An endpoint can contain more than one route parameter.

// QUESTION:
// ## Student Task — Use Two Route Parameters

// Create an Express server that reads a student’s `name` and `course` from the URL and uses both values to send a sentence.

// ### Part 1 — Build the route

// 1. In your Express project, create `src/multiple-params.ts`.
// 2. Import `express` from `"express"` and call `express()` to create an app named `app`.
// 3. Use `app.get()` to define the route `/students/:name/:course`. The first segment after `/students/` supplies the `name`, and the next segment supplies the `course`.
// 4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.name` into a constant named `name` and `req.params.course` into a constant named `course`.
// 5. Use `res.send()` and a template literal to send a sentence in the format `<name> is studying <course>.` Include the full stop.
// 6. Start the server on port `4000` and log `Server is running on port 4000`.

// ### Part 2 — Run and test

// If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
// npx tsx src/multiple-params.ts

// Visit both URLs in your browser and check that the response uses the values from each URL.

// | URL                                             | Expected response                 |
// |-------------------------------------------------|-----------------------------------|
// | `http://localhost:4000/students/Ada/JavaScript` | `Ada is studying JavaScript.`     |
// | `http://localhost:4000/students/David/TypeScript` | `David is studying TypeScript.` |

// Check your understanding — Write the `req.params` object you expect when you visit `/students/Ada/JavaScript`. What would the object contain if you swapped `Ada` and `JavaScript` in the URL?