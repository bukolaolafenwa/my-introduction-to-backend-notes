import { Request, Response } from "express";
import { findAllCourses, addCourse } from "../models/course.model.js";


export const getCourses = (req: Request, res: Response) => {
    const courses = findAllCourses()
    res.status(200).json(courses);
};


export const createCourse = (req: Request, res: Response) => {
    const {title} = req.body ?? {};

    if (typeof title !== "string" || title.trim() === "") {
        res.status(400).json({
     "message": "A valid title is required."
   });
    return;
    }

    const newCourse = addCourse(title.trim());
    res.status(201).json(newCourse);
};


// ### Step 2 — Update the course controllers

// In `src/controllers/course.controller.ts`, keep the `Request` and `Response` type imports from `express`. Import `findAllCourses` and `addCourse` from `../models/course.model.js`.

// Update `getCourses`

// 1. Call `findAllCourses()` and store the returned array in a variable.
// 2. Send the array as JSON with `200 OK`.

// Update `createCourse`

// 1. Read the `title` property from the JSON request body using `const { title } = req.body ?? {}`.
// 2. Check whether `title` is a string and whether it contains any characters after trimming. Check the type before calling `.trim()`.
// 3. If the title is missing, is of the wrong type, or contains only spaces, send **`400 Bad Request`** with `{"message":"A valid title is required."}`. Use `return` to exit the controller.
// 4. Pass the trimmed title to `addCourse` and store the returned record in a variable called `newCourse`.
// 5. Send `newCourse` as JSON with **`201 Created`.
