import express from "express";


const app = express();


app.use(express.json());


// post route handler
app.post("/students", (req, res) => {
    // OPTION ONE: DOT NOTATION
    // const name = req.body.name;
    // const course = req.body.course;

    // OPTION TWO: USING OBJECT DESTRUCTURING
    const { name, course } = req.body;
    res.send(`${name} is studying ${course}`)
});

app.listen(4800, () => {
    console.log("Server is running on http://localhost:4800");
    
});

// 5. Inside the route handler, read `req.body.name` into a variable called `name` and `req.body.course` into a variable called `course`.
// 6. Use `res.send()` and a template literal to return a plain-text sentence in the format `<name> is studying <course>.` Include the full stop.


// QUESTION:
// ## Student Task — Read Student Details from a POST Request

// Create an Express server that receives a student’s name and course from Postman and returns a sentence using those values.
// ### Part 1 — Create the Express server
// 1. In your existing Express project, create a file called `src/student-details.ts`.
// 2. Import `express` and call `express()` to create an app called `app`.
// 3. Add `app.use(express.json())` **above your route** so Express can read the JSON request body.
// 4. Create a `POST /students` route using `app.post()`. Give the route handler two parameters, `req` and `res`.
// 5. Inside the route handler, read `req.body.name` into a variable called `name` and `req.body.course` into a variable called `course`.
// 6. Use `res.send()` and a template literal to return a plain-text sentence in the format `<name> is studying <course>.` Include the full stop.
// 7. Start the server on port `4000`. When it starts, display `Server is running on port 4000` in the terminal.

// ==============

// ### Part 2 — Run and test your server
// 1. Open the terminal in your project folder and run:
//    npx tsx src/student-details.ts

// 2. In Postman, create a new request and select **POST**.
// 3. Enter `http://localhost:4000/students` as the request URL.
// 4. Open the **Body** tab, select **raw**, and choose **JSON** from the dropdown.
// 5. Enter this request body and click Send:
//    {
//      "name": "David",
//      "course": "JavaScript"
//    }
   

// 6. Confirm that Postman shows **`200 OK`** and the response body displays:
//    David is studying JavaScript.

// 7. Change the name to `Ada` and the course to `TypeScript` **in Postman**, then send the request again. The same route should return `Ada is studying TypeScript.` without any changes to your server code.
