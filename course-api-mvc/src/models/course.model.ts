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

export function findAllCourses (): Course[] {
    return courses;
};

export function addCourse(title: string): Course {
    const newCourse: Course = {
        id: nextId,
        title
    };

    courses.push(newCourse);
    nextId++;

return newCourse;
};




 
// 5. Create and export a function called `addCourse`. Give it one parameter, `title: string`, and set its return type to `Course`. Inside the function:
//    - Create a `newCourse` object using the current `nextId` and the `title` passed to the function.
//    - Add `newCourse` to the `courses` array.
//    - Increase `nextId` by `1`.
//    - Return `newCourse`.






// Create `src/models/course.model.ts`.

// 1. Move the `Course` interface into this file. Keep the two required properties `id: number` and `title: string`.
// 2. Move the `courses` array into this file and keep its type as `Course[]`. Start with these three records.

//    | `id` | `title` |
//    |---|---|
//    | 1 | HTML Basics |
//    | 2 | CSS Basics |
//    | 3 | JavaScript Basics |

// 3. Move `nextId` into this file and set its starting value to `4`.
// 4. Create and export a function called `findAllCourses`. Give it no parameters and set its return type to `Course[]`. Return the `courses` array.
// 5. Create and export a function called `addCourse`. Give it one parameter, `title: string`, and set its return type to `Course`. Inside the function:
//    - Create a `newCourse` object using the current `nextId` and the `title` passed to the function.
//    - Add `newCourse` to the `courses` array.
//    - Increase `nextId` by `1`.
//    - Return `newCourse`.



