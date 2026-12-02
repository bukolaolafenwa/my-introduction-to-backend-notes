import express from "express";


const app = express();

app.use(express.json());

// ADD HANDLERS HERE
app.post("/students", (req, res) => {
    console.log(req.body);
    res.send("Student data received.");
});


app.listen(4400, () => {
    console.log("Server is running on http://localhost:4400");
    
}); 




// ## Question. Receive and display student data with `POST /students`

// Create an Express server that accepts student data sent from Postman. The server should display the data in your terminal and send a confirmation message back to Postman.

// ### Part 1. Write the server code

// 1. Inside your project’s `src` folder, create a file named `request-body.ts`.
// 2. At the top of the file, import `express` from the `"express"` package.
// 3. Call `express()` and store the result in a constant named `app`.
// 4. Below that line, add `app.use(express.json())`. Place it above your route so Express can read the incoming JSON and make it available as `req.body`.
// 5. Use `app.post()` to create a route for `/students`. Give `app.post()` two arguments:
//    - The route path, `"/students"`.
//    - An arrow function with two parameters, `req` and `res`.
// 6. Inside the arrow function, write two statements:
//    - Use `console.log(req.body)` to display the data sent by Postman in your terminal.
//    - Use `res.send()` to send the exact message `Student data received.` back to Postman.
// 7. After the route, use `app.listen()` to start the server on port `4400`. Inside its callback, use `console.log()` to display `Server is running on port 4400`.

// ### Part 2. Start the server

// 1. Open your terminal in the project folder that contains `package.json`.
// 2. Run this command:
//    npx tsx src/request-body.ts

// 3. Check that the terminal displays `Server is running on port 4000`. Keep the server running while you test it.

// ### Part 3. Send student data from Postman

// 1. Open a new HTTP request in Postman.
// 2. Change the request method from **GET** to **POST**.
// 3. Enter `http://localhost:4400/students` in the URL field.
// 4. Click Body, choose **raw**, and select **JSON** from the format dropdown.
// 5. Paste this data into the request body:
// json
//    {
//      "name": "Ada",
//      "course": "Backend Development"
//    }

// 6. Click Send.

// ### Part 4. Check your result

// | Where to look | What you should see |
// | --- | --- |
// | Terminal where the server is running | A student object containing `name: 'Ada'` and `course: 'Backend Development'` |
// | Postman response status | `200 OK` |
// | Postman response body | `Student data received.` |