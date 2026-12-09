import { Request, Response } from "express";

interface Course {
    id: number;
    title: string;
};


const courses: Course[] = [
    { id: 1, title: "HTML Basics" },
    { id: 2, title: "CSS Basics" },
    { id: 3, title: "JavaScript Basics" }
];


export const getCourses = (req: Request, res: Response) => {
    res.status(200).json(courses);
};


// ### Step 2 — Define the interface and create the controller

// In `src/controllers/course.controller.ts`:

// 1. Import `Request` and `Response` as types from `express`.
// 2. Define an interface called `Course` with two required properties: `id` of type `number` and `title` of type `string`.
// 3. Below the interface, declare an array called `courses` and give it the type **`Course[]`**. Add these records.

//    | `id` | `title` |
//    |---|---|
//    | 1 | HTML Basics |
//    | 2 | CSS Basics |
//    | 3 | JavaScript Basics |

// 4. Define and export an arrow function called `getCourses`. Give it `req: Request` and `res: Response` as parameters.
// 5. Inside `getCourses`, use `res.status(200).json(courses)` to send **`200 OK`** with the array as JSON.
