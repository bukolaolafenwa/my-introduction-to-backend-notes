import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();

// reading the .env content using process.env
const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Classroom Library API is running!")
});

// start server function to facilittate connection to mongodb. also caters for validation. Also contains the app listening on the port.
async function startServer(): Promise<void>{
    if (!mongoUri) {
        throw new Error("MONGODB_URI is missing from the environment.");
    }

    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB!");
    
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
        
    });
}; 

// call the sartserver function and attach a catch handler.
startServer().catch((error: unknown) => {
    console.error("Could not start the application:", error);
    process.exitCode = 1;
   
});

// ----------------------------------------------------
// | Exit code | Meaning                           |
// |-----------|-----------------------------------|
// | `0`       | The program finished successfully. |
// | `1`       | The program failed or encountered a general error. |
// ----------------------------------------------------


// ## VERSION ONE: SINGLE FILE: Part 2: Set up the server

// Open `src/server.ts` and complete the following steps.

// ### Step 3: Import the packages

// At the top of the file:

// 1. Import `"dotenv/config"` to load values from `.env`.
// 2. Import `express` from `"express"`.
// 3. Import `mongoose` from `"mongoose"`.

// ### Step 4: Create the app and read the settings

// 1. Call `express()` and store the result in a constant named `app`.
// 2. Read `PORT` from `process.env`.
// 3. Convert the port to a number and store it in a constant named `port`.
// 4. Use `3000` as the fallback if no usable port is supplied.
// 5. Read `MONGODB_URI` from `process.env` and store it in a constant named `mongoUri`.

// Check: The environment variable name in your code must match the name in `.env` exactly.

// ### Step 5: Add JSON middleware
// Use `app.use()` to add `express.json()` middleware.

// This will allow the API to read JSON request bodies when you add more routes later.

// ### Step 6: Create a home route

// Use `app.get()` to create a route for:
// GET /

// The route should send this plain-text response:
// Classroom Library API is running!

// ---

// ## Part 3: Connect to MongoDB and start the server

// ### Step 7: Create `startServer`

// Create an asynchronous function named `startServer` with the TypeScript return type `Promise<void>`.

// Inside the function:

// 1. Check whether `mongoUri` is missing.
// 2. If it is missing, throw an error with this message:
//    MONGODB_URI is missing from the environment.

// 3. Call `mongoose.connect()` and pass `mongoUri`.
// 4. Use `await` to wait for MongoDB to connect.
// 5. After a successful connection, print:
//    Connected to MongoDB!
   

// 6. Inside `startServer`, after the connection, call `app.listen()` using the `port` variable.
// 7. Inside the `app.listen()` callback, print the server address. If the port is `3000`, the message should be:
//    Server running at http://localhost:3000

// Check: Do not place `app.listen()` outside `startServer`. The server should start listening only after the database connects.

// ### Step 8: Call the function and handle errors

// After defining `startServer`:

// 1. Call `startServer()`.
// 2. Add a `.catch()` handler.
// 3. Print `Could not start the application:` followed by the error.
// 4. Set `process.exitCode` to `1`.

// ---

// ## Part 4: Run and test

// ### Test 1: Start the application

// Make sure MongoDB is available, then run:
// npm run dev


// You should see:
// Connected to MongoDB!
// Server running at http://localhost:3000


// ### Test 2: Open the home route

// Open this address in your browser:
// http://localhost:3000


// You should see:
// Classroom Library API is running!






// 