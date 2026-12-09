import express from "express";
import radioRoutes from "./routes/radio.routes.js";


const app = express();


app.use("/", radioRoutes);


app.listen(4900, () => {
    console.log("Server is running on http://localhost:4900");
    
})

// 3.⁠ ⁠In ⁠ server.ts ⁠, create the Express app. Import the router, mount it at ⁠ / ⁠ and start the server on port ⁠ 4900 ⁠.
// 4.⁠ ⁠Test all three routes in your browser or Postman. Confirm that each route returns its exact message.

// Check your understanding. Which file connects ⁠ /schedule ⁠ to ⁠ getSchedule ⁠, and which function calls ⁠ res.send() ⁠?
