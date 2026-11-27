import type { Course } from "../types/course.types.js";

export const courses: Course[] = [
    { id: 1, title: "html", duration: "2 weeks" },
    { id: 2, title: "css", duration: "3 weeks" },
    { id: 3, title: "JavaScript", duration: "4 weeks" }
]





// STEP 2: Student Task — Create and Export a Courses Array

// 1. Create a file named `src/data/courses.ts`.
// 2. Use `import type` to import the `Course` interface from `../types/course.types.js`.
// 3. Create and export a constant named `courses`. Give it the type `Course[]` so each item follows the `Course` interface.
// 4. Add these three course objects to the array.

// | `id` | `title` | `duration` |
// |---|---|---|
// | `1` | `"HTML Basics"` | `"2 weeks"` |
// | `2` | `"CSS Basics"` | `"3 weeks"` |
// | `3` | `"Node.js"` | `"4 weeks"` |

