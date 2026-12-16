import { Request, Response } from "express";

export const welcomeUser = async (req: Request, res: Response): Promise<void> => {
 res.send("Welcome to Student Management API.")
};



// File — src/controllers/homeController.ts

// Create a controller function named welcomeUser that receives an HTTP request and sends a welcome message to anyone visiting the home endpoint of the Student Management API.
// Instructions
// 1. Open src/controllers/homeController.ts.
// 2. Import the Request and Response types from Express.
// 3. Create a function named welcomeUser.
// 4. Give the function two parameters.
//    - req of type Request.
//    - res of type Response.
// 5. Return a 200 HTTP status code.
// 6. Send the message "Welcome to Student Management API".
// 7. Export the function.