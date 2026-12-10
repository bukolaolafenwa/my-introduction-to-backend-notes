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

// GET
export const getCourses = (req: Request, res: Response) => {
    res.status(200).json(courses);
};

// PUT
export const replaceCourse = (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
         res.status(400).json({
     "message": "Invalid course ID."
   });
   return;
    };
        // destructuring
     const { title } = req.body;
     if (typeof title !== "string" || title.trim().length === 0) {
        res.status(400).json({
     "message": "A valid title is required."
   });
   return;
     };

     const course = courses.find(c => c.id === id);
        if (!course) {
            res.status(404).json( {
     "message": "Course not found."
   });
   return;
        };

    course.title  = title.trim();

    res.status(200).json(course);
};


// PATCH
// PATCH /courses/:id
// 1. Define the controller function
export const updateCourse = (req: Request, res: Response): void => {
    // 2. Read and convert the ID
  const id = Number(req.params.id);

//   3. Check the ID
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid course ID."
    });
    return;
  }
//   4. Read the new title
  const { title } = req.body ?? {};
//   5. Validate the title
  if (typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({
      message: "A valid title is required."
    });
    return;
  }
    // 6. Find the course
  const course = courses.find((item) => item.id === id);
    // 7. Handle a missing course
  if (!course) {
    res.status(404).json({
      message: "Course not found."
    });
    return;
  }
    // 8. Update the title
  course.title = title.trim();
    // 9. Send the updated course
  res.status(200).json(course);
};


// DELETE
export const deleteCourse = (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid course ID."
    });
    return;
  }

  const courseIndex = courses.findIndex( c => c.id === id);
  
  if (courseIndex <= -1) {
    res.status(404).json({
        "message": "Course not found."
    });
    return;
  };

  courses.splice(courseIndex, 1);

  res.status(200).json({"message": "Course deleted successfully."});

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
