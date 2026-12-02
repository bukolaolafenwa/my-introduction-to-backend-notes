import express from "express";

const app = express();

app.listen(4000, () => {
    console.log("Server is running on port 4000.");
    
});


// Class Task — Create and Start Your First Express Server

// Your task: Write a TypeScript file that creates an Express application, starts it on port `4000`, and prints a message when the server is ready.
// 1. In your existing TypeScript project, create a file named `express-server.ts` inside the `src` folder.
// 2. At the top of the file, use a default import to import `express` from the `"express"` package.
// 3. Call `express()` to create an Express application. Store the result in a constant named `app`.
// 4. Call `app.listen()` to start the server. Pass `4000` as the first argument and an arrow function as the second argument. This function runs when the server starts listening.
// 5. Inside the arrow function, use `console.log()` to print this exact message:
//    Server is running on port 4000

// 6. From your project root, the folder containing `package.json`, run:
//    npx tsx src/express-server.ts

// 7. Check that the message appears in your terminal. If your earlier `node:http` server is still using port `4000`, stop it with **Ctrl+C** in its terminal before running the Express server.

// Your task is complete when the startup message appears and the server stays running.** You’ll add a route that responds to browser requests in the next exercise.



