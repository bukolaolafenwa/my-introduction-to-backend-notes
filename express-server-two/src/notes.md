### Practice task 4 — Validate a product's details

Create a POST route called `/products`.

- Require a non-empty product name.
- Require a price that is a number greater than zero.
- Return 400 Bad Request if either condition fails.
- Return 200 OK if the supplied information is valid.

QUESTION:
## Practice Task 4 — Validate a Product’s Details

Create a `POST /products` route that receives a product’s `name` and `price` from Postman. Validate both fields before sending a response.

### Part 1 — Build the route

1. In your Express project, create `src/product-validation.ts`.
2. Import `express`, create an app called `app`, and add `app.use(express.json())` before your route.
3. Create the `POST /products` route with `req` and `res` as the handler parameters. Use object destructuring to retrieve `name` and `price` from `req.body ?? {}`.
4. Validate the name first. Use `typeof` to check that `name` is a string. If it is a string, use `.trim()` to check whether it is empty or contains only spaces. If the name fails either check, return `400 Bad Request` with the JSON message `"Product name is required."` Use `return;` to stop the handler.
5. Validate the price next. Use `typeof` to check that `price` is a number, and check that it is greater than zero. If the price fails either check, return **`400 Bad Request`** with the JSON message `"Price must be a positive number."` Use `return;` to stop the handler.
6. If both fields pass validation, send `200 OK` with a JSON object containing `message`, `name`, and `price`. Set `message` to `"Valid product data received."` and use the `name` and `price` from the request.
7. Start the server on port `4000` and log `Server is running on port 4000`.

### Part 2 — Test in Postman

If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
npx tsx src/product-validation.ts


In Postman, send a **POST** request to `http://localhost:4000/products`. Select **Body → raw → JSON** and test each request body separately.
---------------------------------------------------------
| Request body    | Expected status | Expected `message`|
|----------------------|-----------------|-------------|
| `{"name":"Laptop","price":350000}` | `200 OK` | `Valid product data received.` |
| `{"price":350000}` | `400 Bad Request` | `Product name is required.` |
| `{"name":"Laptop","price":-5000}` | `400 Bad Request` | `Price must be a positive number.` |
| `{"name":"Laptop","price":"5000"}` | `400 Bad Request` | `Price must be a positive number.` |
| `{}` | `400 Bad Request` | `Product name is required.` |

For the successful request, also confirm that the response contains `"name": "Laptop"` and `"price": 350000`.

### Check your understanding

1. Why do we check that `name` is a string before calling `.trim()`?
2. Why does the route reject `"5000"` as a price?
3. When you send `{}`, why do you receive the name error first?

--------
SOLUTION:
import express from "express";


const app = express();

app.use(express.json());

app.post("/products", (req, res) => {
    const { name, price } = req.body ?? {};

    if (typeof name !== "string" || name.trim() === "") {
        res.status(400).json(
            {
              message:  "Product name is required."
            });
        return;
    };

    if (typeof price !== "number" || price <= 0) {
        res.status(400).json(
            {
              message:  "Price must be a positive number."
            });
        return;
    };

    res.status(200).json({
       message: "Valid product data received.",
       name,
       price
    });
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});





--------USING REQUEST BODY DATA TO CREATE A NEW RECORD
# 10. Using request body data to create a new record

So far, our examples have received and processed data. We can also use incoming data to create a record and store it in an array.

## Example 6. Add a new student
QUESTION:
## Example 6 — Student Task: Create and Retrieve Student Records

Create an Express server in `src/create-student.ts`. Your server should use data from a POST request to create a student record, store it in an array, and return it when a client requests the student list.

### Part 1 — Set up the server and student data

1. Import `express` from `"express"`, call `express()`, and store the result in a constant named `app`.
2. Add `app.use(express.json())` before your routes so Express can parse JSON sent from Postman.
3. Define a TypeScript interface named `Student` with three properties: `id` as a number, `name` as a string, and `course` as a string.
4. Create an empty array named `students` and type it as `Student[]`.
5. Declare `nextId` with `let` and initialise it to `1`. Declare the array and `nextId` **outside the route handlers** so they keep their values between requests.

### Part 2 — Create a student with `POST /students`

1. Register a `POST /students` route with `req` and `res`n as the handler parameters.
2. Use object destructuring to read `name` and `course` from `req.body ?? {}`.
3. Validate both fields. Each value must be a string and must contain at least one character after `.trim()`. Check the type of each value before calling `.trim()` on it.
4. If either field fails validation, send **`400 Bad Request`** with the JSON below. Add `return;` immediately after sending the response so the handler stops before creating a record.
   {
     "message": "A valid name and course are required."
   }

5. If both fields pass, create an object named `newStudent` and type it as `Student`. Set its `id` to `nextId`, and its `name` and `course` to the values from the request body.
6. Use `.push()` to add `newStudent` to the `students` array. Then increase `nextId` by `1`.
7. Send `201 Created` with a JSON object containing two properties:
   - `message` with the value `"Student created successfully."`
   - `student` with the value of `newStudent`

### Part 3 — Retrieve all students with `GET /students`

1. Register a `GET /students` route.
2. Inside the handler, use `res.status(200).json()` to send the entire `students` array.
3. Start the server on port `4000` and log `Server is running on port 4000`.

### Part 4 — Run and test in Postman

If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
npx tsx src/create-student.ts

Use `http://localhost:4000/students` for every test. For each POST request, select Body → raw → JSON.

Test 1 — Create Ada’s record
Send a **POST** request with this body:
{
  "name": "Ada",
  "course": "Backend Development"
}


Confirm that Postman shows `201 Created` and returns:
{
  "message": "Student created successfully.",
  "student": {
    "id": 1,
    "name": "Ada",
    "course": "Backend Development"
  }
}


Test 2 — Retrieve the student list
Send a GET request to the same URL. Confirm that you receive `200 OK` and this array:
[
  {
    "id": 1,
    "name": "Ada",
    "course": "Backend Development"
  }
]


Test 3 — Create David’s record
Send another POST request:
{
  "name": "David",
  "course": "Frontend Development"
}


Confirm that you receive **`201 Created` and that David’s `id` is `2`. Send another **GET** request and confirm that the array contains both Ada and David.

Test 4 — Check validation

Send a POST** request with `{"name":"Grace","course":"   "}`. Confirm that you receive `400 Bad Request` with the validation message. Send a GET request and confirm that the list still contains only Ada and David.

### Check your understanding

1. Why are `students` and `nextId` declared outside the route handlers?
2. Why does the POST route use `201 Created` while the GET route uses `200 OK`?
3. Restart the server and send another GET request. What does it return, and why?

---------
SOLUTION:
import express from "express";


const app = express();

app.use(express.json());


interface Student {
    id: number;
    name: string;
    course: string;
};


const students: Student[] = [];

let nextId = 1;

app.post("/students", (req, res) => {
    const { name, course } = req.body ?? {};

    if (
        typeof name !== "string" || 
        name.trim() === "" ||
        typeof course !== "string" ||
        course.trim() === ""
    ) {
        res.status(400).json({
            message: "A valid name and course are required."
        })
        return;
    }

    const newStudent: Student = {
        id: nextId,
        name,
        course
    };

    students.push(newStudent);
    nextId++;

    res.status(201).json({
        message: "Student created successfully.",
        student: newStudent
    });
});

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});




# 13. Common errors and solutions

| Problem                   | Possible cause                    | Solution                    |
|---------------------------|-----------------------------------|-----------------------------|
| `req.body` is `undefined` | JSON middleware is missing or no body was parsed. | Add `app.use(express.json())` and check the request. |
| Properties are `undefined` | Incorrect property names. | Check that the JSON keys match your code. |
| 400 Bad Request | Invalid JSON syntax or failed validation. | Check the JSON and required fields. |
| `Cannot POST /students` | The POST route is missing or the URL is incorrect. | Check the route and HTTP method. |
| Request body is unread | Incorrect `Content-Type` header. | Select Body → raw → JSON in Postman. |
| `EADDRINUSE` | The port is already occupied. | Stop the previous server or choose another port. |



Lesson summary

| Syntax                    | Purpose                                                    |
|---------------------------|------------------------------------------------------------|
| `app.use(express.json())` | Enables JSON request body processing. |
| `req.body`                | Accesses the processed request body. |
| `req.body.name`           | Accesses an individual property. |
| `const { name, email } = req.body` | Retrieves properties using destructuring. |
| `res.send()`              | Sends a response. |
| `res.json()`              | Sends a JSON response. |
| `res.status(200)`         | Indicates a successful request. |
| `res.status(201)`         | Indicates successful resource creation. |
| `res.status(400)`         | Indicates an invalid request. |
| `.push()`                 | Adds a new record to an array. |

Remember: `express.json()` processes the incoming JSON, and `req.body` gives your route handler or controller access to the processed data.




==================
NEXT LESSON: ROUTE PARAMETERS AND QUERY PARAMETERS

We now know how to create records and retrieve them collectively. Yet, we cannot retrieve individual records. This necessitates the study of route and query parameters.

# Express.js — Route Parameters and Query Parameters
## Learning objectives

By the end of this lesson, students should be able to:

- Explain what route parameters and query parameters are.
- Access route parameters using `req.params`.
- Access query parameters using `req.query`.
- Retrieve individual records using route parameters.
- Filter and search data using query parameters.
- Use route and query parameters in controller functions.
- Test endpoints using Postman.


# Request body versus route parameters versus query parameters

| Feature | Request body | Route parameters | Query parameters|
|--------------|------------|------------|---------------|
| Express property | `req.body`| `req.params`  | `req.query`                        |
| Location  | HTTP request body | URL path  | After `?` in the URL|
| Common use | Submit new or updated data | Identify a resource | Search and filter data |
| Example  | `{"name":"Ada"}`  | `/students/2`    | `/students?course=HTML`            |
| Common methods | POST, PUT, PATCH  | GET, PUT, PATCH, DELETE | GET|

Consider the following route:
app.patch("/students/:id", (req, res) => {
  const id = req.params.id;
  const { course } = req.body ?? {};

  res.json({
    studentId: id,
    newCourse: course
  });
});


The URL identifies which student the request concerns, while the body contains the new course information.


# 1. Introduction to parameters

Parameters allow clients to send additional information to a backend application through a URL.

Consider the following URLs:

| URL                        | Purpose                 |
|----------------------------|-------------------------|
| `/students`                | Retrieve all students.              |
| `/students/2`              | Retrieve the student with ID `2`.   |
| `/students?course=HTML`    | Retrieve students studying HTML.    |
| `/students?location=Lagos` | Retrieve students located in Lagos. |

Express provides two ways to access this information.

| Parameter type  | Express property | Example            |
|-----------------|------------------|--------------|
| Route parameter | `req.params`     | `/students/2`.     |
| Query parameter | `req.query`      | `/students?course=HTML` |



---------
# 2. Route parameters
## 2.1 What is a route parameter?

A route parameter is a dynamic value included as part of a URL path.

Route parameters are commonly used to identify a specific resource, such as a student, product, book or course.

Consider this URL:
http://localhost:4000/students/5

The value `5` represents the ID of the student the client wants to retrieve.

In Express, we define a route parameter using a colon (`:`).
app.get("/students/:id", (req, res) => {
  res.send(req.params.id);
});
The `:id` represents a dynamic part of the route. Its value can change depending on the URL entered by the client.


## 2.2 Example 1 — Access a route parameter
## Example 1 — Student Task: Read a Student ID from the URL

Create an Express server that reads a student ID from the URL and returns it in a plain-text response.

### Part 1 — Build the route

1. In your Express project, create `src/route-params.ts`.
2. Import `express` from `"express"`. Call `express()` and store the result in a constant named `app`.
3. Use `app.get()` to register the route `/students/:id`. The `:id` part is a route parameter that captures the value after `/students/`.
4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.id` and store it in a constant named `id`.
5. Use `res.send()` and a template literal to send `Student ID is <id>`, where `<id>` is the value from the URL.
6. Start the server on port `4000`. In the `app.listen()` callback, log `Server is running on http://localhost:4000`.

### Part 2 — Run and test

If another server is using port `4000`, stop it with `Ctrl+C`. From your project folder, run:
npx tsx src/route-params.ts

Open each URL in your browser or send a **GET** request in Postman. Verify the exact responses.

| URL                                 | Expected response |
|-------------------------------------|--------------|
| `http://localhost:4000/students/1`  | `Student ID is 1` |
| `http://localhost:4000/students/5`  | `Student ID is 5` |
| `http://localhost:4000/students/20` | `Student ID is 20`|

Check your understanding — When you visit `/students/20`, what value does `req.params.id` hold, and what is its JavaScript type?

SOLUTION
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







## 2.3 Example 2 — Using names as route parameters

Route parameter values can also contain words.

QUESTION:
## Student Task — Use a Name as a Route Parameter

Create an Express server that reads a name from the URL and uses it to send a personalised welcome message.

### Part 1 — Build the route

1. In your Express project, create `src/greeting-params.ts`.
2. Import `express` from `"express"` and call `express()` to create an app named `app`.
3. Use `app.get()` to define a route with the path `/welcome/:name`. The `:name` parameter captures the part of the URL immediately after `/welcome/`.
4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.name` and store it in a constant named `name`.
5. Use `res.send()` and a template literal to send `Welcome to backend development, <name>!`. Replace `<name>` with the value from the URL and include the exclamation mark.
6. Start the server on port `4000` and log `Server is running on port 4000`.

### Part 2 — Run and test

If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
npx tsx src/greeting-params.ts


Visit both URLs in your browser and verify the exact responses.

| URL | Expected response |
|---|---|
| `http://localhost:4000/welcome/Ada` | `Welcome to backend development, Ada!` |
| `http://localhost:4000/welcome/David` | `Welcome to backend development, David!` |

Check your understanding — What value does `req.params.name` hold when you visit `/welcome/David`?

SOLUTION:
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






=================
## 2.4 Example 3 — Multiple route parameters

An endpoint can contain more than one route parameter.

QUESTION:
## Student Task — Use Two Route Parameters

Create an Express server that reads a student’s `name` and `course` from the URL and uses both values to send a sentence.

### Part 1 — Build the route

1. In your Express project, create `src/multiple-params.ts`.
2. Import `express` from `"express"` and call `express()` to create an app named `app`.
3. Use `app.get()` to define the route `/students/:name/:course`. The first segment after `/students/` supplies the `name`, and the next segment supplies the `course`.
4. Give the route handler two parameters, `req` and `res`. Inside the handler, read `req.params.name` into a constant named `name` and `req.params.course` into a constant named `course`.
5. Use `res.send()` and a template literal to send a sentence in the format `<name> is studying <course>.` Include the full stop.
6. Start the server on port `4000` and log `Server is running on port 4000`.

### Part 2 — Run and test

If another server is using port `4000`, stop it with `Ctrl+C`. Then run:
npx tsx src/multiple-params.ts

Visit both URLs in your browser and check that the response uses the values from each URL.

| URL                                             | Expected response                 |
|-------------------------------------------------|-----------------------------------|
| `http://localhost:4000/students/Ada/JavaScript` | `Ada is studying JavaScript.`     |
| `http://localhost:4000/students/David/TypeScript` | `David is studying TypeScript.` |

Check your understanding — Write the `req.params` object you expect when you visit `/students/Ada/JavaScript`. What would the object contain if you swapped `Ada` and `JavaScript` in the URL?

SOLUTION:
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




==========
# 3. Using route parameters to retrieve actual data

This is one of the most common uses of route parameters in backend development.

---------------
## Example 4 — Student Task: Retrieve an Individual Student by ID

Create an Express API that lets you retrieve a student’s record by putting their ID in the URL. For example, a request to `GET /students/2` should return David’s record from the `students` array.

### Part 1 — Set up the server and student data

1. In your Express project, create `src/student-api.ts`.
2. Import `express` from `"express"`. Call `express()` and store the result in a constant named `app`.
3. Below the `app` declaration, create an array named `students`. Give each student an `id`, a `name`, and a `course`. Store the IDs as numbers.

   | `id` | `name` | `course` |
   | --- | --- | --- |
   | `1` | Ada | HTML |
   | `2` | David | CSS |
   | `3` | Grace | JavaScript |

### Part 2 — Create the routes

1. Create a `GET /students` route. Use `res.status(200).json()` to return the entire `students` array.
2. Create a `GET /students/:id` route with `req` and `res` as the handler parameters. The `:id` part lets the caller supply an ID in the URL.
3. Inside the second route handler, read the ID from `req.params.id`. Use `Number()` to convert it to a number so you can compare it with the numeric IDs in the array. Store the converted value in a constant named `id`.
4. Use `.find()` to search the `students` array for the first student whose `id` equals the requested `id`. Store the result in a constant named `student`.
5. If `student` is `undefined`, use `res.status(404).json()` to send `{ "message": "Student not found" }`. Add `return;` immediately after sending the response to end the handler.
6. After the `if` block, use `res.status(200).json(student)` to return the student you found.
7. Below both routes, start the server on port `4000` using `app.listen()`. Log `Server is running on http://localhost:4000` when it starts.


### Part 3 — Test in Postman

From your project folder, run:
npx tsx src/student-api.ts

In Postman, select **GET** and leave the request body empty. Send each request and check the status code and response body.

| URL | Expected status | Expected response |
| --- | --- | --- |
| `http://localhost:4000/students` | `200 OK` | An array containing all three students |
| `http://localhost:4000/students/2` | `200 OK` | `{"id":2,"name":"David","course":"CSS"}` |
| `http://localhost:4000/students/3` | `200 OK` | `{"id":3,"name":"Grace","course":"JavaScript"}` |
| `http://localhost:4000/students/10` | `404 Not Found` | `{"message":"Student not found"}` |

### Check your understanding

1. For `GET /students/2`, what is the value of `req.params.id` before you use `Number()`?
2. Where does the `student` in `res.status(200).json(student)` come from?
3. What is the difference between the response from `/students` and the response from `/students/2`?
4. Why does `/students/10` return `404` even though it matches the `/students/:id` route?

SOLUTION:
import express from "express";


const app = express();

app.use(express.json());

interface Student {
    id: number;
    name: string;
    course: string;
}

const students: Student[] = [
    { id: 1, name: "Ada", course: "HTML" },
    { id: 2, name: "David", course: "CSS" },
    { id: 3, name: "Grace", course: "JavaScript" }
]

// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET A SINGLE STUDENT BY ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (student === undefined) {
        res.status(404).json({
            "message": "Student not found"
        });
        return;
    }

    res.status(200).json(student);
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});





WITH MULTIPLE PARAMETERS:
## Student Task — Find a Product Using Two Route Parameters

Create an Express API that retrieves a product from an array using its category and ID. For example, `GET /products/electronics/1` should return the laptop, while `GET /products/furniture/1` should return the desk. Both products have ID `1`, so your search must check both values.

### Part 1 — Set up the server and product data

1. In your Express project, create `src/find-product.ts`.
2. Import `express` from `"express"` and call `express()` to create an app named `app`.
3. Create an array named `products`. Each product should have four properties. Store `id` and `price` as numbers.

   | `id` | `category`    | `name`   | `price`  |
   | -----| --------------| --- -----| -------- |
   | `1`  | `electronics` | Laptop   | `350000` |
   | `2`  | `electronics` | Keyboard | `15000`  |
   | `1`  | `furniture`   | Desk     | `75000`  |

### Part 2 — Find the product

1. Create a `GET /products/:category/:id` route with `req` and `res` as the handler parameters.
2. Inside the handler, read the category from `req.params.category`. Read the ID from `req.params.id` and use `Number()` to convert it before comparing it with the numeric IDs in the array.
3. Use `.find()` to search the `products` array. Use `&&` so a product matches only when **its category equals the requested category** and its ID equals the requested ID. Store the result in a constant named `product`.
4. If no matching product is found, send **`404 Not Found`** with the JSON response `{"message":"Product not found."}`. Add `return;` immediately after sending it.
5. After the `if` block, send `200 OK` and return the matching product object as JSON. Include its `id`, `category`, `name`, and `price`.
6. Start the server on port `4900`.

----------------
### Part 3 — Test in Postman

Run the file from your project folder.
npx tsx src/find-product.ts


In Postman, select **GET**, leave the request body empty, and test the following URLs.

| URL                                            | Expected status   | Expected response |
| -----------------------------------------------| ----------------| --- |
| `http://localhost:4900/products/electronics/1` | `200 OK`        | `{"id":1,"category":"electronics","name":"Laptop","price":350000}` |
| `http://localhost:4900/products/furniture/1`   | `200 OK`        | `{"id":1,"category":"furniture","name":"Desk","price":75000}` |
| `http://localhost:4900/products/furniture/2`   | `404 Not Found` | `{"message":"Product not found."}` |

### Check your understanding

1. Why do `/products/electronics/1` and `/products/furniture/1` return different products even though both URLs contain ID `1`?
2. Why does `/products/furniture/2` return `404` even though the array contains a product with ID `2`?
3. Where does the `price` in the response come from?

SOLUTION: 
import express from "express";

const app = express();

app.use(express.json());


interface Product {
    id: number;
    category: string;
    name: string;
    price: number;
};


const products: Product[] = [
    { id: 1, category: "electronics", name: "laptop", price: 350000 },
    { id: 2, category: "electronics", name: "keyboard", price: 15000 },
    { id: 3, category: "furniture", name: "desk", price: 75000 },
]

app.get("/products/:category/:id", (req, res) => {
    const category = req.params.category;
    const id = Number(req.params.id);

    const product = products.find(p => p.category === category && p.id === id);

    if (!product) {
        res.status(404).json({
            "message":"Product not found."
        });
        return;
    }

    res.status(200).json(product);

});



app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});





======================================
NEXT LESSON: MIDDLEWARE
1. What is middleware?
Middleware is a function that Express can run while processing a request. It can log the request, parse the request body, check incoming data, add information to the request, or send a response. A regular middleware function receives req, res, and next. Express.js
app.use((req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

| Parameter   | What it gives you | Example      |
|-------|------------------|---------------------|
| `req` | Information about the incoming request | `req.method` gives you `"GET"` or `"POST"`. |
| `res` | Methods for sending a response | `res.status(400).json({ message: "Invalid input." })` |
| `next` | A function Express supplies to continue processing | `next()` continues through the stack. `next(error)` goes to error handling. |

What is NextFunction? In TypeScript, NextFunction is the type of the next parameter. next is the actual function Express gives you. You write next: NextFunction when declaring a parameter, and you write next() when calling it.

A middleware should either send a response or pass control onward. If it does neither, Postman keeps waiting. After sending a response, use return if you need to stop the rest of that function from running.

Express.js TYPES OF MIDDLEWARE:
2. Built-in middleware — read JSON with express.json()
Register this line above the routes and middleware that use req.body.
app.use(express.json());

In Postman, send a POST request with Body → raw → JSON selected.
{
  "name": "Ada",
  "course": "Backend Development"
}


For a request with Content-Type: application/json, express.json() parses the incoming JSON so that later functions can read req.body.name and req.body.course. The parentheses in express.json() call the factory that creates the middleware you register with app.use(). The parser handles JSON formatting. Your validation middleware checks rules such as whether a name is blank. 


Other built-in middleware students may meet includes express.urlencoded() for URL-encoded form submissions and express.static() for serving files such as images or CSS.



3. Custom middleware — decide where it runs
Application-level example. Register a logger with app.use() near the top so it can log requests to both student routes.
app.use(logRequest);


Route-specific example. Put validateStudent between the route path and the controller to validate only requests that create a student.
app.post("/students", validateStudent, createStudent);


For POST /students, Express runs validateStudent before createStudent. When validation calls next(), the controller can run. When validation calls next(error), Express skips the controller and looks for error-handling middleware. GET /students has its own route and does not run validateStudent. Express.js


4. Request augmentation — add information to req.
Request augmentation means adding a property to the current request so another middleware or controller can use it.
req.requestTime = new Date().toISOString();
next();

A later controller can read req.requestTime and include it in the response. The property belongs to that request. When the next request arrives, the middleware sets a new timestamp on its request object. In TypeScript, declare the property on Express’s Request interface so TypeScript knows it exists. Making it optional allows for routes where the middleware may never run. Express.js

5. Error-handling middleware — send errors from one place
Ordinary middleware uses (req, res, next). Error-handling middleware uses four parameters in this order (err, req, res, next). Register it after the routes and middleware whose errors it should handle. Express.js

For example, if course is missing, validateStudent can pass a 400 error to next(). The error handler sends the JSON response. A synchronous middleware can do this with an if statement. async is useful when you need to await something, such as a database query. In Express 5, a rejected promise returned by a route handler or middleware also reaches error handling automatically.


QUESTION:
# Student API Practice — Tasks 1 and 2

Use the same `src/student-api.ts` file** for both tasks. First, make sure `GET /students` works. Then add a logger and observe what happens when you send the same request again.

## Task 1 — Create a Student API with one GET route

Question: Can you create an Express API that returns a list of students when someone sends a `GET /students` request?

1. In your existing Express and TypeScript project, create `src/student-api.ts`.
2. Import `express` and create the app with `express()`.
3. Define a `Student` interface with three properties:
   - `id` — a number
   - `name` — a string
   - `course` — a string
4. Create a `students` array with the following records.

   | ID | Name  | Course     |
   |----|-------|------------|
   | 1  | Ada   | HTML       |
   | 2  | David | CSS        |
   | 3  | Grace | JavaScript |

5. Use `app.get()` to register **`GET /students`**. In the route handler, send the `students` array as JSON with status `200`.
6. Start the server on port `4900` using `app.listen()`.
7. Run the file.
   npx tsx watch src/student-api.ts

8. In Postman, send `GET http://localhost:4900/students`. Leave the request body empty.

Expected result: Postman shows `200 OK` and a JSON array containing Ada, David, and Grace.

Before moving on: Which line in your GET handler sends the student list to Postman?


-----------
## Task 2 — Add `logRequest` middleware
Question: Can you make the server print the HTTP method and URL in the terminal before the GET handler sends the student list?

1. Keep working in `src/student-api.ts`.
2. Use `app.use()` to register a custom middleware function named `logRequest`. Place it above `app.get("/students", ...)`.
3. Give `logRequest` three parameters in this order, `(req, _res, next)`.
4. Inside the middleware, use `console.log()` to print `req.method` and `req.originalUrl`.
5. Call `next()` after the log so Express continues to the GET handler.
6. Send `GET http://localhost:4900/students` again.

| Where to look | Expected result |
|------------------|---------------------------------------|
| Server terminal  | `GET /students`                       |
| Postman          | `200 OK` with the same three students |

What changed? In Task 1, Express ran the GET handler and sent the student list. In Task 2, Express first runs `logRequest`. When the logger calls `next()`, Express continues to the GET handler, which sends the list.

Check your understanding: Which function prints `GET /students` in the terminal? Which function sends the JSON response to Postman?
SOLUTION:
import express from "express";


const app = express();

app.use(express.json());

interface Student {
    id: number;
    name: string;
    course: string;
}

const students: Student[] = [
    { id: 1, name: "Ada", course: "HTML" },
    { id: 2, name: "David", course: "CSS" },
    { id: 3, name: "Grace", course: "JavaScript" }
]

// LOGREQUEST MIDDLEWARE
app.use(function logRequest (req, res, next) {
    console.log(req.method, req.originalUrl);
    next();
});



// GET ALL STUDENTS
app.get("/students", (req, res) => {
    res.status(200).json(students);
});


app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});
















