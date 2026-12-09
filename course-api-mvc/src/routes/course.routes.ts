import { Router } from "express";
import { getCourses, createCourse } from "../controllers/course.controller.js";


const router = Router();

router.get("/", getCourses);
router.post("/", createCourse);


export default router;


// ### Step 3 — Create the course router

// In `src/routes/course.routes.ts`:

// 1. Import `Router` from `express` and `getCourses` from `../controllers/course.controller.js`.
// 2. Call `Router()` and store the result in a variable called `router`.
// 3. Use `router.get()` to connect `/` to `getCourses`. Pass `getCourses` as the second argument without calling it.
// 4. Export `router` as the default export.


// In `src/routes/course.routes.ts`:

// 1. Import `createCourse` alongside `getCourses` from `../controllers/course.controller.js`.
// 2. Keep `router.get("/", getCourses)`.
// 3. Use `router.post()` to connect `/` to `createCourse`. Pass `createCourse` as the second argument without calling it.
// 4. Keep the default export of `router`. Since `server.ts` mounts the router at `/courses`, the full endpoint is `POST /courses`.

// ### Step 3 — Confirm the routes and server setup

// 1. In `src/routes/course.routes.ts`, confirm that `router.get("/", getCourses)` handles GET requests and `router.post("/", createCourse)` handles POST requests.