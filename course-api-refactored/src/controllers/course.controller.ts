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

let nextId = 4;

export const getCourses = (req: Request, res: Response) => {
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

    const newCourse: Course = {
        id: nextId,
        title
    }

    courses.push(newCourse);
    nextId++;

    res.status(201).json(newCourse);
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




// ### Step 2 — Create the `createCourse` controller

// In `src/controllers/course.controller.ts`:

// 1. Keep the `Course` interface with `id: number` and `title: string`. Keep the three existing records in the `courses` array and the `getCourses` controller.
// 2. Below the `courses` array, declare a variable called `nextId` using `let`. Set its initial value to `4` because the existing courses use IDs `1`, `2`, and `3`.
// 3. Create and export an arrow function called `createCourse`. Give it `req: Request` and `res: Response` as parameters. Reuse your existing type imports from `express`.
// 4. Inside `createCourse`, read `title` from `req.body`. Use `req.body ?? {}` when destructuring so your validation can still run if the body is missing.
// 5. Check whether `title` is missing, is a value other than a string, or is empty after trimming. Check its type before calling `.trim()`. If the title is invalid, send `400 Bad Request` with the JSON below, then use `return` to exit the controller.


//    {
//      "message": "A valid title is required."
//    }


// 6. For a valid title, create an object called `newCourse` and give it the type `Course`. Set its `id` to the current value of `nextId` and its `title` to the trimmed title.
// 7. Add `newCourse` to the `courses` array and increase `nextId` by `1`.
// 8. Send **`201 Created`** and return the `newCourse` object as JSON.
