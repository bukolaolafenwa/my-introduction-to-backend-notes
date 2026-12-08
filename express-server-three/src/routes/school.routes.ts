import {Router} from "express";

import { getHome, getAbout, getCourse } from "../controllers/school.controller.js";


const router = Router();

router.get("/", getHome);
router.get("/about", getAbout);
router.get("/courses", getCourse);


export default router;

// 2. Create the routes. In `school.routes.ts`, import `Router` from Express and the three controllers from `../controllers/school.controller.js`. Call `Router()` and store the result in `router`. Register each path with `router.get()`, passing the path first and the controller name second. Export `router` as the default export.