import { Router } from "express";
import { getCourses, replaceCourse, deleteCourse } from "../controllers/course.controller.js";


const router = Router();

router.get("/", getCourses);
router.put("/:id", replaceCourse);
router.delete("/:id", deleteCourse);


export default router;


// ### Step 3 — Create the course router

// In `src/routes/course.routes.ts`:

// 1. Import `Router` from `express` and `getCourses` from `../controllers/course.controller.js`.
// 2. Call `Router()` and store the result in a variable called `router`.
// 3. Use `router.get()` to connect `/` to `getCourses`. Pass `getCourses` as the second argument without calling it.
// 4. Export `router` as the default export.
