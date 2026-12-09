import express from "express";
import  courseRoutes from "./routes/course.routes.js";


const app = express();

app.use(express.json());

app.use("/courses", courseRoutes);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
});



// In `src/server.ts`:

// 1. Import `express` and import the router as `courseRoutes` from `./routes/course.routes.js`.
// 2. Create the Express app and mount the router at `/courses` using `app.use("/courses", courseRoutes)`.
// 3. Start the server on port `4000` and log `Server is running on port 4000`.


// ### Step 1 — Enable JSON request bodies

// In `src/server.ts`:

// 1. Keep the server running on port `4900`.
// 2. Add `app.use(express.json())` after creating the Express app and before `app.use("/courses", courseRoutes)`.
// 3. Keep the router mounted at `/courses`. The JSON middleware makes the incoming JSON available to your controller through `req.body`.



// 2. In `src/server.ts`, register `app.use(express.json())` before `app.use("/courses", courseRoutes)`.
// 3. Keep the server on port `4800`. Run `npm run dev` from the `course-api` folder.