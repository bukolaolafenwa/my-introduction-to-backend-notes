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
