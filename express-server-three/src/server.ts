import express from "express";
import studentRoute from "./routes/school.routes.js";


const app = express();

app.use("/", studentRoute);

app.listen(4900, () => {
  console.log("Server is running on http://localhost:4900")
});



// 3. Connect the router. In `server.ts`, import `express` and the router from `./routes/school.routes.js`. Create `app` and mount the router at `/` using `app.use("/", schoolRouter)`. Start the server on port `4000` and log `Server is running on port 4000`.


